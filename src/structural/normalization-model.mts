import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
import type * as E from '../owl/OWLExpressions.mjs';
import type {SWRLRule} from '../owl/SWRLModel.mjs';

export type NormalizationEntity = E.OWLClass | E.OWLObjectProperty | E.OWLDataProperty | E.OWLNamedIndividual | E.OWLDatatype | E.OWLEntity<typeof S.AnnotationProperty>;
type InverseFields = {firstProperty: E.ObjectPropertyExpression; secondProperty: E.ObjectPropertyExpression; property1?: E.ObjectPropertyExpression; property2?: E.ObjectPropertyExpression} | {firstProperty?: E.ObjectPropertyExpression; secondProperty?: E.ObjectPropertyExpression; property1: E.ObjectPropertyExpression; property2: E.ObjectPropertyExpression};
type DataAssertionFields = {property: E.OWLDataProperty; subject: E.Individual} & ({literal: E.LiteralInput; object?: E.LiteralInput} | {object: E.LiteralInput; literal?: E.LiteralInput});
type InputFields = Omit<E.AxiomFields, typeof S.Declaration | typeof S.InverseObjectProperties | typeof S.DataPropertyAssertion | typeof S.NegativeDataPropertyAssertion | typeof S.HasKey> & {
  [S.Declaration]: {entity: NormalizationEntity};
  [S.HasKey]: E.AxiomFields[typeof S.HasKey] & {readonly objectPropertyExpressions?:readonly E.ObjectPropertyExpression[];readonly dataPropertyExpressions?:readonly E.OWLDataProperty[]};
  [S.InverseObjectProperties]: InverseFields;
  [S.DataPropertyAssertion]: DataAssertionFields;
  [S.NegativeDataPropertyAssertion]: DataAssertionFields;
};
export type NormalizationAxiom<K extends E.AxiomKind = E.AxiomKind> = {[Tag in K]: {readonly axiomType: Tag; getAxiomType?(): Tag} & InputFields[Tag]}[K];
export type ImportsDeclaration = {readonly axiomType: 'ImportsDeclaration'; getAxiomType?(): 'ImportsDeclaration'};
export type InputAxiom = NormalizationAxiom | ImportsDeclaration | SWRLRule;
export interface NormalizationState {
  classInclusions: E.ClassExpression[][];
  dataRangeInclusions: E.DataRange[][];
  rules: SWRLRule[];
}
export type OntologyID = E.IRIInput | {readonly ontologyIRI?: E.IRIInput | null};
export interface OntologyDocument {
  getImportsClosure?(): Iterable<OntologyDocument>;
  getAxioms?(): Iterable<InputAxiom>;
  getLogicalAxioms?(): Iterable<InputAxiom>;
  readonly _axioms?: Iterable<InputAxiom>;
  getClassesInSignature?(): Iterable<E.OWLClass> | null;
  getObjectPropertiesInSignature?(): Iterable<E.ObjectPropertyReference> | null;
  getDataPropertiesInSignature?(): Iterable<E.OWLDataProperty> | null;
  getIndividualsInSignature?(): Iterable<E.Individual> | null;
  getOntologyID?(): OntologyID | null;
  readonly id?: OntologyID | null;
}
export type OntologyInput = readonly InputAxiom[] | OntologyDocument;
export function isAxiomArray(value: OntologyInput): value is readonly InputAxiom[] { return Array.isArray(value); }
export function isRule(value: InputAxiom): value is SWRLRule {
  return 'body' in value && 'head' in value && Array.isArray(value.body) && Array.isArray(value.head);
}
export function axiomWithType<K extends E.AxiomKind>(value: NormalizationAxiom | ImportsDeclaration, kind: K): NormalizationAxiom<K> & typeof value {
  if (hasAxiomType(value, kind)) return value;
  throw new TypeError('Axiom visitor tag mismatch');
}
function hasAxiomType<K extends E.AxiomKind>(value: NormalizationAxiom | ImportsDeclaration, kind: K): value is NormalizationAxiom<K> & typeof value {
  return axiomKindOf(value) === kind;
}

/** Read parser aliases without casting an unknown object to a native model. */
export function axiomKindOf(value: {readonly axiomType?: E.AxiomKind | 'ImportsDeclaration'; getAxiomType?(): E.AxiomKind | 'ImportsDeclaration'}): E.AxiomKind | 'ImportsDeclaration' | undefined {
  return value.axiomType || value.getAxiomType?.();
}
export function hasEntityType<K extends NormalizationEntity['entityType']>(value: NormalizationEntity, kind: K): value is NormalizationEntity & {readonly entityType: K} {
  return entityKindOf(value) === kind;
}
function entityKindOf(value: {readonly entityType?: E.EntityKind; getEntityType?(): E.EntityKind}): E.EntityKind | undefined {
  return value.entityType || value.getEntityType?.();
}
