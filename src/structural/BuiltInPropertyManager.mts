// ---------------------------------------------------------------------------
// structural/BuiltInPropertyManager.mts
//
// Port of org.semanticweb.HermiT.structural.BuiltInPropertyManager.
//
// owl:topObjectProperty / owl:bottomObjectProperty / owl:topDataProperty /
// owl:bottomDataProperty have no axioms in an ontology — their semantics come
// from the OWL 2 specification. HermiT injects equivalent axioms *only when the
// property is actually used*, so that ordinary ontologies pay nothing for them.
//
// The injected axioms are:
//   topObjectProperty    Transitive(topObjectProperty)
//                        topObjectProperty ⊑ topObjectProperty⁻      (symmetric)
//                        ⊤ ⊑ ∃topObjectProperty.{internal:nam#topIndividual}
//   bottomObjectProperty ⊤ ⊑ ∀bottomObjectProperty.⊥
//   topDataProperty      ⊤ ⊑ ∃topDataProperty.{"internal:constant"^^internal:anonymous-constants}
//   bottomDataProperty   ⊤ ⊑ ∀bottomDataProperty.¬rdfs:Literal
// ---------------------------------------------------------------------------

import * as E from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange, ObjectPropertyExpression, OWLObjectProperty, OWLDataProperty} from '../owl/OWLExpressions.mjs';
import {propertyIdentityIRI} from '../owl/compatibility.mjs';
import type {OWLAxioms, Fact} from './OWLAxioms.mjs';
import {expressionWithType} from './expression-kind.mjs';
import {ComplexObjectPropertyInclusion} from './OWLAxioms.mjs';

export const IRI_TOP_INDIVIDUAL = 'internal:nam#topIndividual';
export const IRI_ANONYMOUS_CONSTANTS_DATATYPE = 'internal:anonymous-constants';
export const IRI_ANONYMOUS_CONSTANT = 'internal:constant';

export interface BuiltInPropertyOptions {
  readonly skipTopObjectProperty?: boolean;
  readonly skipBottomObjectProperty?: boolean;
  readonly skipTopDataProperty?: boolean;
  readonly skipBottomDataProperty?: boolean;
}
export class BuiltInPropertyManager {
  readonly topObjectProperty: OWLObjectProperty;
  readonly bottomObjectProperty: OWLObjectProperty;
  readonly topDataProperty: OWLDataProperty;
  readonly bottomDataProperty: OWLDataProperty;
  constructor() {
    this.topObjectProperty = E.objectProperty(E.IRI_TOP_OBJECT_PROPERTY);
    this.bottomObjectProperty = E.objectProperty(E.IRI_BOTTOM_OBJECT_PROPERTY);
    this.topDataProperty = E.dataProperty(E.IRI_TOP_DATA_PROPERTY);
    this.bottomDataProperty = E.dataProperty(E.IRI_BOTTOM_DATA_PROPERTY);
  }

  axiomatizeBuiltInPropertiesAsNeeded(axioms: OWLAxioms, opts: BuiltInPropertyOptions = {}): Checker {
    const checker = new Checker(axioms);
    if (checker.usesTopObjectProperty && !opts.skipTopObjectProperty) {
      this.axiomatizeTopObjectProperty(axioms);
    }
    if (checker.usesBottomObjectProperty && !opts.skipBottomObjectProperty) {
      this.axiomatizeBottomObjectProperty(axioms);
    }
    if (checker.usesTopDataProperty && !opts.skipTopDataProperty) {
      this.axiomatizeTopDataProperty(axioms);
    }
    if (checker.usesBottomDataProperty && !opts.skipBottomDataProperty) {
      this.axiomatizeBottomDataProperty(axioms);
    }
    return checker;
  }

  axiomatizeTopObjectProperty(axioms: OWLAxioms): void {
    const top = this.topObjectProperty;
    // TransitiveObjectProperty(owl:topObjectProperty)
    axioms.complexObjectPropertyInclusions.push(new ComplexObjectPropertyInclusion(top));
    // SymmetricObjectProperty(owl:topObjectProperty)
    axioms.simpleObjectPropertyInclusions.push([top, E.inversePropertyOf(top)]);
    // ⊤ ⊑ ∃topObjectProperty.{internal:nam#topIndividual}
    const individual = E.namedIndividual(IRI_TOP_INDIVIDUAL);
    const oneOf = E.objectOneOf([individual]);
    const hasTop = E.objectSomeValuesFrom(top, oneOf);
    axioms.conceptInclusions.push([hasTop]);
    axioms.namedIndividuals.add(individual);
  }

  axiomatizeBottomObjectProperty(axioms: OWLAxioms): void {
    // ⊤ ⊑ ∀bottomObjectProperty.⊥
    axioms.conceptInclusions.push([
      E.objectAllValuesFrom(this.bottomObjectProperty, E.owlNothing())
    ]);
  }

  axiomatizeTopDataProperty(axioms: OWLAxioms): void {
    // ⊤ ⊑ ∃topDataProperty.{"internal:constant"^^internal:anonymous-constants}
    const dt = E.datatype(IRI_ANONYMOUS_CONSTANTS_DATATYPE);
    const constant = E.literal(IRI_ANONYMOUS_CONSTANT, dt);
    const oneOf = E.dataOneOf([constant]);
    const hasTop = E.dataSomeValuesFrom(this.topDataProperty, oneOf);
    axioms.conceptInclusions.push([hasTop]);
  }

  axiomatizeBottomDataProperty(axioms: OWLAxioms): void {
    // ⊤ ⊑ ∀bottomDataProperty.¬rdfs:Literal
    axioms.conceptInclusions.push([
      E.dataAllValuesFrom(this.bottomDataProperty, E.dataComplementOf(E.topDatatype()))
    ]);
  }
}

// ===========================================================================
// Checker — does the normalized axiom set mention any built-in property?
// ===========================================================================

export class Checker {
  usesTopObjectProperty: boolean;
  usesBottomObjectProperty: boolean;
  usesTopDataProperty: boolean;
  usesBottomDataProperty: boolean;
  constructor(axioms: OWLAxioms) {
    this.usesTopObjectProperty = false;
    this.usesBottomObjectProperty = false;
    this.usesTopDataProperty = false;
    this.usesBottomDataProperty = false;

    for (const inclusion of axioms.conceptInclusions) {
      for (const description of inclusion) this.visitDescription(description);
    }
    for (const inclusion of axioms.simpleObjectPropertyInclusions) {
      this.visitObjectProperty(inclusion[0]);
      this.visitObjectProperty(inclusion[1]);
    }
    for (const inclusion of axioms.complexObjectPropertyInclusions) {
      for (const sub of inclusion.subObjectProperties) this.visitObjectProperty(sub);
      this.visitObjectProperty(inclusion.superObjectProperty);
    }
    for (const disjoint of axioms.disjointObjectProperties) {
      for (const p of disjoint) this.visitObjectProperty(p);
    }
    for (const p of axioms.reflexiveObjectProperties) this.visitObjectProperty(p);
    for (const p of axioms.irreflexiveObjectProperties) this.visitObjectProperty(p);
    for (const p of axioms.asymmetricObjectProperties) this.visitObjectProperty(p);
    for (const inclusion of axioms.dataPropertyInclusions) {
      this.visitDataProperty(inclusion[0]);
      this.visitDataProperty(inclusion[1]);
    }
    for (const disjoint of axioms.disjointDataProperties) {
      for (const p of disjoint) this.visitDataProperty(p);
    }
    for (const fact of axioms.facts) this.visitFact(fact);
  }

  visitObjectProperty(p: ObjectPropertyExpression | undefined): void {
    if (!p) return;
    const named = E.namedPropertyOf(p);
    const iri = propertyIdentityIRI(named);
    if (iri === E.IRI_TOP_OBJECT_PROPERTY) this.usesTopObjectProperty = true;
    else if (iri === E.IRI_BOTTOM_OBJECT_PROPERTY) this.usesBottomObjectProperty = true;
  }

  visitDataProperty(p: OWLDataProperty | undefined): void {
    if (!p) return;
    const iri = E.iriString(p.iri || (p.getIRI && p.getIRI()));
    if (iri === E.IRI_TOP_DATA_PROPERTY) this.usesTopDataProperty = true;
    else if (iri === E.IRI_BOTTOM_DATA_PROPERTY) this.usesBottomDataProperty = true;
  }

  visitDescription(d: ClassExpression | DataRange | null | undefined): void {
    if (!d) return;
    switch (E.exprType(d)) {
      case E.ClassExpressionType.OWL_CLASS:
      case E.ClassExpressionType.DATATYPE:
      case E.ClassExpressionType.OBJECT_ONE_OF:
        return;
      case E.ClassExpressionType.OBJECT_COMPLEMENT_OF:
      case E.ClassExpressionType.DATA_COMPLEMENT_OF: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_COMPLEMENT_OF, E.ClassExpressionType.DATA_COMPLEMENT_OF);
        this.visitDescription(E.operandOf(expression));
        return;
      }
      case E.ClassExpressionType.OBJECT_INTERSECTION_OF:
      case E.ClassExpressionType.OBJECT_UNION_OF:
      case E.ClassExpressionType.DATA_INTERSECTION_OF:
      case E.ClassExpressionType.DATA_UNION_OF: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_INTERSECTION_OF, E.ClassExpressionType.OBJECT_UNION_OF, E.ClassExpressionType.DATA_INTERSECTION_OF, E.ClassExpressionType.DATA_UNION_OF);
        for (const op of E.operandsOf(expression)) this.visitDescription(op);
        return;
      }
      case E.ClassExpressionType.OBJECT_SOME_VALUES_FROM: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_SOME_VALUES_FROM);
        this.visitObjectProperty(expression.property);
        this.visitDescription(expression.filler);
        return;
      }
      case E.ClassExpressionType.OBJECT_ALL_VALUES_FROM: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_ALL_VALUES_FROM);
        this.visitObjectProperty(expression.property);
        this.visitDescription(expression.filler);
        return;
      }
      case E.ClassExpressionType.OBJECT_HAS_VALUE: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_HAS_VALUE);
        this.visitObjectProperty(expression.property);
        return;
      }
      case E.ClassExpressionType.OBJECT_HAS_SELF: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_HAS_SELF);
        this.visitObjectProperty(expression.property);
        return;
      }
      case E.ClassExpressionType.OBJECT_MIN_CARDINALITY:
      case E.ClassExpressionType.OBJECT_MAX_CARDINALITY:
      case E.ClassExpressionType.OBJECT_EXACT_CARDINALITY: {
        const expression = expressionWithType(d, E.ClassExpressionType.OBJECT_MIN_CARDINALITY, E.ClassExpressionType.OBJECT_MAX_CARDINALITY, E.ClassExpressionType.OBJECT_EXACT_CARDINALITY);
        this.visitObjectProperty(expression.property);
        this.visitDescription(expression.filler);
        return;
      }
      case E.ClassExpressionType.DATA_SOME_VALUES_FROM: {
        const expression = expressionWithType(d, E.ClassExpressionType.DATA_SOME_VALUES_FROM);
        this.visitDataProperty(expression.property);
        return;
      }
      case E.ClassExpressionType.DATA_ALL_VALUES_FROM: {
        const expression = expressionWithType(d, E.ClassExpressionType.DATA_ALL_VALUES_FROM);
        this.visitDataProperty(expression.property);
        return;
      }
      case E.ClassExpressionType.DATA_HAS_VALUE: {
        const expression = expressionWithType(d, E.ClassExpressionType.DATA_HAS_VALUE);
        this.visitDataProperty(expression.property);
        return;
      }
      case E.ClassExpressionType.DATA_MIN_CARDINALITY:
      case E.ClassExpressionType.DATA_MAX_CARDINALITY:
      case E.ClassExpressionType.DATA_EXACT_CARDINALITY: {
        const expression = expressionWithType(d, E.ClassExpressionType.DATA_MIN_CARDINALITY, E.ClassExpressionType.DATA_MAX_CARDINALITY, E.ClassExpressionType.DATA_EXACT_CARDINALITY);
        this.visitDataProperty(expression.property);
        return;
      }
      default:
        return;
    }
  }

  visitFact(fact: Fact): void {
    switch (fact.axiomType) {
      case E.AxiomType.CLASS_ASSERTION:
        this.visitDescription(fact.classExpression);
        return;
      case E.AxiomType.OBJECT_PROPERTY_ASSERTION:
      case E.AxiomType.NEGATIVE_OBJECT_PROPERTY_ASSERTION:
        this.visitObjectProperty(fact.property);
        return;
      case E.AxiomType.DATA_PROPERTY_ASSERTION:
      case E.AxiomType.NEGATIVE_DATA_PROPERTY_ASSERTION:
        this.visitDataProperty(fact.property);
        return;
      default:
        return; // SameIndividual / DifferentIndividuals carry no properties
    }
  }
}
