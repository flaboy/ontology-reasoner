import type {ClassExpression, DataRange, Individual, ObjectPropertyExpression, OWLDataProperty,
  OWLLiteral, LiteralInput, IRIInput} from './OWLExpressions.mjs';

/** Named variables and parser IRI variables are distinct from entity/literal arguments. */
export class SWRLVariable {
  // Runtime recognition uses constructor identity; this erased brand preserves that nominal contract.
  declare private readonly variableIdentity: void;
  readonly name: string;
  constructor(name: string) { this.name = String(name).replace(/^\?/, ''); }
  toString(): string { return `?${this.name}`; }
}
export type SWRLVariableInput = SWRLVariable |
  {readonly type: 'SWRLVariable'; readonly name: string} |
  {readonly iri: IRIInput; readonly name?: string; readonly entityType?: never; readonly nodeId?: never; readonly individual?: never; readonly literal?: never};
export type GroundIndividualArgument = Individual | {readonly individual: Individual};
export type IndividualArgument = SWRLVariableInput | GroundIndividualArgument;
export type GroundDataArgument = LiteralInput | {readonly literal: OWLLiteral};
export type DataArgument = SWRLVariableInput | GroundDataArgument;
export type RuleArgument = IndividualArgument | DataArgument;
export interface SWRLRule {readonly type?: 'SWRLRule'; readonly body: readonly SWRLAtom[]; readonly head: readonly SWRLAtom[]}
export type SWRLAtom =
  {readonly type: 'ClassAtom'; readonly classExpression: ClassExpression; readonly arg: IndividualArgument} |
  {readonly type: 'ObjectPropertyAtom'; readonly property: ObjectPropertyExpression; readonly arg1: IndividualArgument; readonly arg2: IndividualArgument} |
  {readonly type: 'DataPropertyAtom'; readonly property: OWLDataProperty; readonly arg1: IndividualArgument; readonly arg2: DataArgument} |
  {readonly type: 'SameAsAtom' | 'DifferentFromAtom'; readonly arg1: IndividualArgument; readonly arg2: IndividualArgument} |
  {readonly type: 'DataRangeAtom'; readonly dataRange: DataRange; readonly arg: DataArgument} |
  {readonly type: 'BuiltInAtom'; readonly builtin: IRIInput; readonly args: readonly DataArgument[]};

function read(value: unknown, key: string): unknown {
  return value !== null && (typeof value === 'object' || typeof value === 'function') ? Reflect.get(value, key) : undefined;
}
export function isVariable(arg: RuleArgument): arg is SWRLVariableInput;
export function isVariable(arg: unknown): boolean;
export function isVariable(arg: unknown): boolean {
  if (!arg || typeof arg !== 'object') return false;
  if (arg instanceof SWRLVariable) return true;
  if (read(arg, 'type') === 'SWRLVariable') return true;
  if (read(arg, 'iri') === undefined) return false;
  return read(arg, 'entityType') === undefined && read(arg, 'nodeId') === undefined &&
    read(arg, 'individual') === undefined && read(arg, 'literal') === undefined;
}
export function variableName(arg: SWRLVariableInput): string;
export function variableName(arg: RuleArgument): string | null;
export function variableName(arg: unknown): unknown;
export function variableName(arg: unknown): unknown {
  return isVariable(arg) ? read(arg, 'name') || String(read(arg, 'iri') || arg) : null;
}
export function individualOf(arg: GroundIndividualArgument): Individual;
export function individualOf(arg: IndividualArgument): Individual | null;
export function individualOf(arg: GroundDataArgument): GroundDataArgument;
export function individualOf(arg: DataArgument): GroundDataArgument | null;
export function individualOf(arg: unknown): unknown;
export function individualOf(arg: unknown): unknown {
  if (isVariable(arg)) return null;
  const individual = read(arg, 'individual');
  return arg && individual !== undefined ? individual : arg;
}
export function literalOf(arg: GroundDataArgument): LiteralInput;
export function literalOf(arg: DataArgument): LiteralInput | SWRLVariableInput;
export function literalOf(arg: unknown): unknown;
export function literalOf(arg: unknown): unknown {
  const literal = read(arg, 'literal'); return arg && literal !== undefined ? literal : arg;
}
