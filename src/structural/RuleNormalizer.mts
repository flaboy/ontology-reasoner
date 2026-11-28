// ---------------------------------------------------------------------------
// structural/RuleNormalizer.mts — SWRL rule normalization.
//
// Port of OWLNormalization.RuleNormalizer and OWLNormalization.Rule2FactConverter.
//
// Two jobs:
//   1. A rule with an EMPTY body is really a set of facts, so it is converted
//      directly into ClassAssertion / ObjectPropertyAssertion / ... axioms
//      (Rule2FactConverter).
//   2. A rule with a body is split into one rule per head atom (Lloyd-Topor),
//      every non-atomic class expression / data range in an atom is replaced by
//      a fresh named class or datatype plus a defining inclusion, individuals
//      are replaced by variables constrained by `ObjectOneOf({ind})` atoms, and
//      sameAs/differentFrom atoms are used to canonicalise variables.
//
// The normalized atoms are plain objects with the same shape as protege-js's
// SWRL atoms (`src/model/SWRL.js`), so this module has no dependency on it.
// ---------------------------------------------------------------------------

import * as E from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange, OWLClass, OWLDatatype, Individual, ObjectPropertyExpression, OWLDataProperty} from '../owl/OWLExpressions.mjs';
import {SWRLVariable, isVariable, variableName, individualOf, literalOf} from '../owl/SWRLModel.mjs';
import type {SWRLAtom, SWRLRule, IndividualArgument, DataArgument} from '../owl/SWRLModel.mjs';
import type {OWLAxioms, Fact} from './OWLAxioms.mjs';
export {SWRLVariable, isVariable, variableName, individualOf, literalOf} from '../owl/SWRLModel.mjs';
import * as EM from './ExpressionManager.mjs';
import {DisjunctiveRule} from './OWLAxioms.mjs';

export const SWRLAtomType = Object.freeze({
  CLASS: 'ClassAtom',
  OBJECT_PROPERTY: 'ObjectPropertyAtom',
  DATA_PROPERTY: 'DataPropertyAtom',
  SAME_AS: 'SameAsAtom',
  DIFFERENT_FROM: 'DifferentFromAtom',
  DATA_RANGE: 'DataRangeAtom',
  BUILTIN: 'BuiltInAtom'
} as const);

export const classAtom = (classExpression: ClassExpression, arg: IndividualArgument) =>
  _atom({ type: SWRLAtomType.CLASS, classExpression, arg });
export const objectPropertyAtom = (property: ObjectPropertyExpression, arg1: IndividualArgument, arg2: IndividualArgument) =>
  _atom({ type: SWRLAtomType.OBJECT_PROPERTY, property, arg1, arg2 });
export const dataPropertyAtom = (property: OWLDataProperty, arg1: IndividualArgument, arg2: DataArgument) =>
  _atom({ type: SWRLAtomType.DATA_PROPERTY, property, arg1, arg2 });
export const sameAsAtom = (arg1: IndividualArgument, arg2: IndividualArgument) =>
  _atom({ type: SWRLAtomType.SAME_AS, arg1, arg2 });
export const differentFromAtom = (arg1: IndividualArgument, arg2: IndividualArgument) =>
  _atom({ type: SWRLAtomType.DIFFERENT_FROM, arg1, arg2 });
export const dataRangeAtom = (dataRange: DataRange, arg: DataArgument) =>
  _atom({ type: SWRLAtomType.DATA_RANGE, dataRange, arg });

/** Attach a readable `toString` so normalized atoms can be printed/debugged. */
function _atom<Atom extends SWRLAtom>(a: Atom): Atom {
  a.toString = function (): string { return atomText(this); };
  return a;
}
function atomText(atom: SWRLAtom): string {
  switch (atom.type) {
    case SWRLAtomType.CLASS: return `${atom.classExpression}(${atom.arg})`;
    case SWRLAtomType.DATA_RANGE: return `${atom.dataRange}(${atom.arg})`;
    case SWRLAtomType.OBJECT_PROPERTY:
    case SWRLAtomType.DATA_PROPERTY: return `${atom.property}(${atom.arg1},${atom.arg2})`;
    case SWRLAtomType.SAME_AS: return `sameAs(${atom.arg1},${atom.arg2})`;
    case SWRLAtomType.DIFFERENT_FROM: return `differentFrom(${atom.arg1},${atom.arg2})`;
    default: return `${atom.type}(${JSON.stringify(Object.keys(atom))})`;
  }
}

export type DefinitionResult<Definition, Operand> =
  {definition: Definition; alreadyExists: false; definingInclusion: Operand[]} |
  {definition: Definition; alreadyExists: true; definingInclusion: null};
export interface RuleNormalizationContext {
  readonly axioms: OWLAxioms;
  negative(description: ClassExpression): ClassExpression;
  negativeDataRange(description: DataRange): DataRange;
  getDefinitionFor(description: ClassExpression): DefinitionResult<ClassExpression, ClassExpression>;
  getClassFor(description: ClassExpression): DefinitionResult<OWLClass, ClassExpression>;
  getDefinitionForDataRange(description: DataRange): DefinitionResult<OWLDatatype, DataRange>;
}
interface RuleState {
  bodyAtoms: SWRLAtom[];
  headAtoms: SWRLAtom[];
  normalizedBodyAtoms: Set<SWRLAtom>;
  normalizedHeadAtoms: Set<SWRLAtom>;
  variableRepresentative: Map<string, SWRLVariable>;
  individualsToVariables: Map<string, SWRLVariable>;
  bodyDataRangeVariables: Set<string>;
  headDataRangeVariables: Set<string>;
  isPositive: boolean;
}

// ===========================================================================
// Shared helpers
// ===========================================================================

function isSimple(d: ClassExpression): boolean {
  const t = E.exprType(d);
  if (t === E.ClassExpressionType.OWL_CLASS) return true;
  return t === E.ClassExpressionType.OBJECT_COMPLEMENT_OF && E.exprType(E.operandOf(d)) === E.ClassExpressionType.OWL_CLASS;
}

function isAnonymousIndividual(ind: Individual | null): boolean {
  if (!ind) return false;
  if (typeof ind.isAnonymous === 'function') return !!ind.isAnonymous();
  return typeof ind === 'object' && 'nodeId' in ind && ind.nodeId !== undefined;
}

// ===========================================================================
// Rule2FactConverter — rules with an empty body become facts.
// ===========================================================================

export class Rule2FactConverter {
  readonly normalization: RuleNormalizationContext;
  readonly axioms: OWLAxioms;
  readonly newInclusions: ClassExpression[][];
  freshDataProperties: number;
  freshIndividuals: number;
  constructor(normalization: RuleNormalizationContext, newInclusions: ClassExpression[][]) {
    this.normalization = normalization;
    this.axioms = normalization.axioms;
    this.newInclusions = newInclusions;
    this.freshDataProperties = 0;
    this.freshIndividuals = 0;
  }

  getFreshIndividual() {
    const ind = E.namedIndividual(`internal:nom#swrlfact${this.freshIndividuals++}`);
    this.axioms.namedIndividuals.add(ind);
    return ind;
  }

  getFreshDataProperty() {
    return E.dataProperty(`internal:freshDP#${++this.freshDataProperties}`);
  }

  addFact(fact: Fact) { this.axioms.facts.push(fact); }

  convert(atom: SWRLAtom): void {
    switch (atom.type) {
      case SWRLAtomType.CLASS: {
        const ind = individualOf(atom.arg);
        if (ind === null) {
          throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
        }
        if (isAnonymousIndividual(ind)) this._throwAnon(atom);
        if (!isSimple(atom.classExpression)) {
          const { definition, alreadyExists } = this.normalization.getDefinitionFor(atom.classExpression);
          if (!alreadyExists) {
            this.newInclusions.push([this.normalization.negative(definition), atom.classExpression]);
          }
          this.addFact(E.classAssertion(definition, ind));
        } else {
          this.addFact(E.classAssertion(atom.classExpression, ind));
        }
        return;
      }
      case SWRLAtomType.DATA_RANGE: {
        const ind = individualOf(atom.arg);
        if (ind === null || isVariable(atom.arg)) {
          throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
        }
        // dr(literal) :- becomes
        //   ClassAssertion(DataSomeValuesFrom(freshDP, DataOneOf(literal)), freshIndividual)
        //   ⊤ ⊑ ∀freshDP.dr
        const lit = E.literal(literalOf(atom.arg));
        const freshIndividual = this.getFreshIndividual();
        const freshDP = this.getFreshDataProperty();
        const some = E.dataSomeValuesFrom(freshDP, E.dataOneOf([lit]));
        const { definition, alreadyExists } = this.normalization.getDefinitionFor(some);
        if (!alreadyExists) {
          this.newInclusions.push([this.normalization.negative(definition), some]);
        }
        this.addFact(E.classAssertion(definition, freshIndividual));
        this.newInclusions.push([E.dataAllValuesFrom(freshDP, atom.dataRange)]);
        return;
      }
      case SWRLAtomType.OBJECT_PROPERTY: {
        const first = individualOf(atom.arg1);
        const second = individualOf(atom.arg2);
        if (first === null || second === null) {
          throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
        }
        if (isAnonymousIndividual(first) || isAnonymousIndividual(second)) this._throwAnon(atom);
        const ope = atom.property;
        if (E.isAnonymousProperty(ope)) {
          this.addFact(E.objectPropertyAssertion(E.namedPropertyOf(ope), second, first));
        } else {
          this.addFact(E.objectPropertyAssertion(ope, first, second));
        }
        return;
      }
      case SWRLAtomType.DATA_PROPERTY: {
        const ind = individualOf(atom.arg1);
        if (ind === null || isVariable(atom.arg2)) {
          throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
        }
        if (isAnonymousIndividual(ind)) this._throwAnon(atom);
        this.addFact(E.dataPropertyAssertion(atom.property, ind, E.literal(literalOf(atom.arg2))));
        return;
      }
      case SWRLAtomType.BUILTIN:
        throw new Error(`Error: A rule uses built-in atoms (${atom}), but built-in atoms are not supported yet.`);
      case SWRLAtomType.SAME_AS: {
        const inds = new Set<Individual>();
        for (const arg of [atom.arg1, atom.arg2]) {
          const ind = individualOf(arg);
          if (ind === null) {
            throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
          }
          if (isAnonymousIndividual(ind)) this._throwAnon(atom);
          inds.add(ind);
        }
        this.addFact(E.sameIndividual([...inds]));
        return;
      }
      case SWRLAtomType.DIFFERENT_FROM: {
        const inds = new Set<Individual>();
        for (const arg of [atom.arg1, atom.arg2]) {
          const ind = individualOf(arg);
          if (ind === null) {
            throw new Error(`A SWRL rule contains a head atom ${atom} with a variable that does not occur in the body.`);
          }
          if (isAnonymousIndividual(ind)) this._throwAnon(atom);
          inds.add(ind);
        }
        this.addFact(E.differentIndividuals([...inds]));
        return;
      }
      default:
        throw new Error(`Unsupported SWRL head atom: ${atom}`);
    }
  }

  _throwAnon(atom: SWRLAtom): never {
    throw new Error(`A SWRL rule contains a fact (${atom}) with an anonymous individual, which is not allowed.`);
  }
}

// ===========================================================================
// RuleNormalizer — Lloyd-Topor splitting + atom normalization.
// ===========================================================================

export class RuleSafetyError extends TypeError {}

export class RuleNormalizer {
  readonly normalization: RuleNormalizationContext;
  readonly axioms: OWLAxioms;
  readonly classExpressionInclusions: ClassExpression[][];
  readonly dataRangeInclusions: DataRange[][];
  newVariableIndex: number;
  /** Shared worklists also normalize definitions introduced by rules. */
  constructor(normalization: RuleNormalizationContext, classExpressionInclusions: ClassExpression[][], dataRangeInclusions: DataRange[][]) {
    this.normalization = normalization;
    this.axioms = normalization.axioms;
    this.classExpressionInclusions = classExpressionInclusions;
    this.dataRangeInclusions = dataRangeInclusions;
    this.newVariableIndex = 0;
  }

  /**
   * Normalize one SWRL rule, pushing the results into `axioms.rules`.
   */
  normalize(rule: SWRLRule): void {
    // Process head atoms one-by-one, thereby breaking up the head conjunction.
    // An empty conjunction in the head denotes false in SWRL, so it still
    // requires one normalized constraint rather than zero generated rules.
    const heads:readonly (SWRLAtom|null)[]=rule.head.length===0?[null]:rule.head;
    for (const headAtom of heads) {
      const state: RuleState = {
        isPositive: false,
        bodyAtoms: rule.body.slice(),
        headAtoms: headAtom===null?[]:[headAtom],
        normalizedBodyAtoms: new Set(),
        normalizedHeadAtoms: new Set(),
        variableRepresentative: new Map(),
        individualsToVariables: new Map(),
        bodyDataRangeVariables: new Set(),
        headDataRangeVariables: new Set()
      };

      // First process sameAs atoms in the body to set up variable canonicalisation.
      const remainingBody: SWRLAtom[] = [];
      for (const atom of state.bodyAtoms) {
        if (atom.type === SWRLAtomType.SAME_AS) {
          const v1 = this._getVariableFor(state, atom.arg1);
          const arg2 = atom.arg2;
          if (isVariable(arg2)) {
            state.variableRepresentative.set(variableName(arg2), v1);
          } else {
            const ind = individualOf(arg2);
            if (isAnonymousIndividual(ind)) {
              throw new Error('Internal error: Rules with anonymous individuals are not supported.');
            }
            state.individualsToVariables.set(E.atomKey(ind), v1);
            state.bodyAtoms.push(classAtom(E.objectOneOf([ind]), v1));
          }
        } else {
          remainingBody.push(atom);
        }
      }
      state.bodyAtoms = remainingBody;

      // Head atoms first: processing them may add body atoms.
      state.isPositive = true;
      while (state.headAtoms.length > 0) this._processAtom(state, state.headAtoms.shift()!);

      // Then body atoms.
      state.isPositive = false;
      while (state.bodyAtoms.length > 0) this._processAtom(state, state.bodyAtoms.shift()!);

      for (const v of state.headDataRangeVariables) {
        if (!state.bodyDataRangeVariables.has(v)) {
          throw new RuleSafetyError('A SWRL rule contains data range variables in the head, but not in the body, and this is not supported.');
        }
      }

      this.axioms.rules.push(new DisjunctiveRule(
        [...state.normalizedBodyAtoms], [...state.normalizedHeadAtoms]));
    }
  }

  _processAtom(state: RuleState, atom: SWRLAtom): void {
    switch (atom.type) {
      case SWRLAtomType.CLASS: {
        const c = EM.getNNF(EM.getSimplified(atom.classExpression));
        const variable = this._getVariableFor(state, atom.arg);
        if (state.isPositive) {
          if (E.exprType(c) === E.ClassExpressionType.OWL_CLASS) {
            state.normalizedHeadAtoms.add(classAtom(c, variable));
          } else {
            const { definition, alreadyExists } = this.normalization.getClassFor(atom.classExpression);
            if (!alreadyExists) {
              this.classExpressionInclusions.push(
                [this.normalization.negative(definition), atom.classExpression]);
            }
            state.normalizedHeadAtoms.add(classAtom(definition, variable));
          }
        } else if (E.exprType(c) === E.ClassExpressionType.OWL_CLASS) {
          state.normalizedBodyAtoms.add(classAtom(c, variable));
        } else {
          const { definition, alreadyExists } = this.normalization.getClassFor(atom.classExpression);
          if (!alreadyExists) {
            this.classExpressionInclusions.push(
              [this.normalization.negative(atom.classExpression), definition]);
          }
          state.normalizedBodyAtoms.add(classAtom(definition, variable));
        }
        return;
      }

      case SWRLAtomType.DATA_RANGE: {
        const argument = atom.arg;
        if (!isVariable(argument)) {
          throw new RuleSafetyError('A SWRL rule contains a data range with an argument that is not a literal, and such rules are not supported.');
        }
        let dr = atom.dataRange;
        if (!state.isPositive) dr = E.dataComplementOf(dr);
        // NOTE: HermiT's `ExpressionManager` overloads `getNNF`/`getSimplified`
        // for `OWLDataRange`, so `visit(SWRLDataRangeAtom)` dispatches to the
        // *data-range* visitors. The class-expression visitors have no case for
        // DataIntersectionOf / DataUnionOf / DataComplementOf and would return
        // the node untouched, leaving a raw connective in the normalized atom
        // that `OWLClausification.DataRangeConverter.convertDataRange` then
        // rejects with "invalid normal form". Use the data-range variants.
        dr = EM.getDataRangeNNF(EM.getDataRangeSimplified(dr));
        const t = E.exprType(dr);
        if (t === E.ClassExpressionType.DATA_INTERSECTION_OF || t === E.ClassExpressionType.DATA_UNION_OF) {
          const { definition, alreadyExists } = this.normalization.getDefinitionForDataRange(dr);
          if (!alreadyExists) {
            this.dataRangeInclusions.push([this.normalization.negativeDataRange(definition), dr]);
          }
          dr = definition;
        }
        state.normalizedHeadAtoms.add(dataRangeAtom(dr, argument));
        state.headDataRangeVariables.add(variableName(argument));
        return;
      }

      case SWRLAtomType.OBJECT_PROPERTY: {
        const ope = atom.property;
        const op = E.namedPropertyOf(ope);
        let variable1;
        let variable2;
        if (E.isAnonymousProperty(ope)) {
          variable1 = this._getVariableFor(state, atom.arg2);
          variable2 = this._getVariableFor(state, atom.arg1);
        } else {
          variable1 = this._getVariableFor(state, atom.arg1);
          variable2 = this._getVariableFor(state, atom.arg2);
        }
        const newAtom = objectPropertyAtom(op, variable1, variable2);
        if (state.isPositive) state.normalizedHeadAtoms.add(newAtom);
        else state.normalizedBodyAtoms.add(newAtom);
        this.axioms.objectProperties.add(op);
        // Rule roles enter the signature, but their graph/ordinary category is
        // inferred by NormalizedRuleClausifier from actual OWL uses and graphs.
        return;
      }

      case SWRLAtomType.DATA_PROPERTY: {
        const dp = atom.property;
        const variable1 = this._getVariableFor(state, atom.arg1);
        const argument2 = atom.arg2;
        if (isVariable(argument2)) {
          const variable2 = this._getVariableFor(state, argument2);
          if (state.isPositive) {
            state.normalizedHeadAtoms.add(dataPropertyAtom(dp, variable1, variable2));
            state.headDataRangeVariables.add(variable2.name);
          } else if (state.bodyDataRangeVariables.has(variable2.name)) {
            // The same data variable already occurs in the body: introduce a
            // fresh one and require the two to differ (HermiT's encoding of
            // "at most one value per data property atom in the body").
            const fresh = this._getFreshVariable();
            state.normalizedBodyAtoms.add(dataPropertyAtom(dp, variable1, fresh));
            state.normalizedHeadAtoms.add(differentFromAtom(variable2, fresh));
          } else {
            state.bodyDataRangeVariables.add(variable2.name);
            state.normalizedBodyAtoms.add(dataPropertyAtom(dp, variable1, variable2));
          }
        } else {
          const lit = E.literal(literalOf(argument2));
          const newAtom = classAtom(E.dataHasValue(dp, lit), variable1);
          if (state.isPositive) state.headAtoms.push(newAtom);
          else state.bodyAtoms.push(newAtom);
        }
        this.axioms.dataProperties.add(dp);
        return;
      }

      case SWRLAtomType.BUILTIN:
        throw new Error(`A SWRL rule uses a built-in atom (${atom}), but built-in atoms are not supported yet.`);

      case SWRLAtomType.SAME_AS:
        if (state.isPositive) {
          state.normalizedHeadAtoms.add(sameAsAtom(
            this._getVariableFor(state, atom.arg1), this._getVariableFor(state, atom.arg2)));
        } else {
          throw new Error('Internal error: this SameAsAtom should have been processed earlier.');
        }
        return;

      case SWRLAtomType.DIFFERENT_FROM:
        if (state.isPositive) {
          state.normalizedHeadAtoms.add(differentFromAtom(
            this._getVariableFor(state, atom.arg1), this._getVariableFor(state, atom.arg2)));
        } else {
          // ¬differentFrom(x,y) in the body is sameAs(x,y) in the head.
          state.normalizedHeadAtoms.add(sameAsAtom(
            this._getVariableFor(state, atom.arg1), this._getVariableFor(state, atom.arg2)));
        }
        return;

      default:
        throw new Error(`Unsupported SWRL atom: ${atom}`);
    }
  }

  _getVariableFor(state: RuleState, term: IndividualArgument): SWRLVariable {
    let variable: SWRLVariable | undefined;
    if (isVariable(term)) {
      variable = term instanceof SWRLVariable ? term : new SWRLVariable(variableName(term));
    } else {
      const ind = individualOf(term);
      if (isAnonymousIndividual(ind)) {
        throw new Error('Internal error: Rules with anonymous individuals are not supported.');
      }
      variable = state.individualsToVariables.get(E.atomKey(ind));
      if (!variable) {
        variable = this._getFreshVariable();
        state.individualsToVariables.set(E.atomKey(ind), variable);
        state.bodyAtoms.push(classAtom(E.objectOneOf([ind]), variable));
      }
    }
    const representative = state.variableRepresentative.get(variable.name);
    return representative || variable;
  }

  _getFreshVariable() {
    return new SWRLVariable(`internal:swrl#${this.newVariableIndex++}`);
  }
}
