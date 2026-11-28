import type {ClassExpression, DataRange, Individual, ObjectPropertyExpression, OWLDataProperty,
  OWLLiteral, LiteralInput, IRIInput} from './OWLExpressions.mjs';

/** Named variables and parser IRI variables are distinct from entity/literal arguments. */
export type SWRLVariable = {readonly name: string; toString(): string} |
  {readonly type: 'SWRLVariable'; readonly name: string} |
  {readonly iri: IRIInput; readonly entityType?: never; readonly nodeId?: never; readonly individual?: never; readonly literal?: never};
export type IndividualArgument = SWRLVariable | Individual | {readonly individual: Individual};
export type DataArgument = SWRLVariable | LiteralInput | {readonly literal: OWLLiteral};
export type SWRLAtom =
  {readonly type: 'ClassAtom'; readonly classExpression: ClassExpression; readonly arg: IndividualArgument} |
  {readonly type: 'ObjectPropertyAtom'; readonly property: ObjectPropertyExpression; readonly arg1: IndividualArgument; readonly arg2: IndividualArgument} |
  {readonly type: 'DataPropertyAtom'; readonly property: OWLDataProperty; readonly arg1: IndividualArgument; readonly arg2: DataArgument} |
  {readonly type: 'SameAsAtom' | 'DifferentFromAtom'; readonly arg1: IndividualArgument; readonly arg2: IndividualArgument} |
  {readonly type: 'DataRangeAtom'; readonly dataRange: DataRange; readonly arg: DataArgument} |
  {readonly type: 'BuiltInAtom'; readonly builtin: IRIInput; readonly args: readonly DataArgument[]};
