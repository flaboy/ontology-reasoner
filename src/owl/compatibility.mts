import {Semantic as S,semanticCode} from './SemanticVocabulary.mjs';
import {isVariable,variableName} from './SWRLModel.mjs';
import type {LiteralInput} from './OWLExpressions.mjs';
/** Boundary readers for local OWL models and external parser objects. */
import {ClassExpressionType as T, EntityType, OWLLiteral, IRI_THING, IRI_NOTHING,
  IRI_RDFS_LITERAL, IRI_TOP_OBJECT_PROPERTY, IRI_BOTTOM_OBJECT_PROPERTY,
  IRI_TOP_DATA_PROPERTY, IRI_BOTTOM_DATA_PROPERTY, objectInverseOf, topDatatype, owlThing} from './OWLExpressions.mjs';
import type {IRIInput, NativeExpression, OWLClass, OWLDataProperty,
  OWLDatatype, OWLObjectInverseOf, ObjectPropertyExpression, ObjectPropertyReference, OWLObjectCardinalityRestriction,
  OWLDataCardinalityRestriction, ClassExpression, DataRange, OWLObjectIntersectionOf, OWLObjectUnionOf,
  OWLDataIntersectionOf, OWLDataUnionOf, OWLObjectOneOf, OWLDataOneOf, Individual, Axiom, OWLObjectComplementOf, OWLDataComplementOf} from './OWLExpressions.mjs';

function read(value: unknown, key: string): unknown {
  return value !== null && (typeof value === 'object' || typeof value === 'function') ? Reflect.get(value, key) : undefined;
}
function call(value: unknown, key: string): unknown {
  const method: unknown = read(value, key);
  return typeof method === 'function' ? Reflect.apply(method, value, []) : undefined;
}
function array(value: unknown): readonly unknown[] { return Array.isArray(value) ? value : []; }

export function iriString(value: IRIInput): string;
export function iriString(value: unknown): string | null;
export function iriString(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  if (typeof read(value, 'getIRI') === 'function') return iriString(call(value, 'getIRI'));
  const iri = read(value, 'iri');
  if (iri !== undefined && iri !== null) return iriString(iri);
  const internal = read(value, '_iri');
  if (internal !== undefined) return String(internal);
  if (typeof read(value, 'toString') === 'function') return String(call(value, 'toString'));
  return String(value);
}
export function exprType(value: unknown): string | number | null {
  if (value === null || value === undefined) return null;
  const type = read(value, 'type');
  if (typeof type === 'number') return type;
  if (typeof type === 'string' && type) return semanticCode(type)??type;
  const raw = read(value, 'entityType');
  const entityType=typeof raw==='string'?semanticCode(raw):raw;
  if (typeof entityType === 'number') return entityType === EntityType.CLASS ? T.OWL_CLASS : entityType;
  return null;
}
// A tag narrows a known native union. Unknown parser inputs receive a boolean,
// never a false promise that their remaining fields/methods have been validated.
export function isNamedClass(value: NativeExpression): value is OWLClass;
export function isNamedClass(value: unknown): boolean;
export function isNamedClass(value: unknown): boolean { const type = exprType(value); return type === T.OWL_CLASS || type === EntityType.CLASS; }
export function isObjectProperty(value: NativeExpression): value is ObjectPropertyReference;
export function isObjectProperty(value: unknown): boolean;
export function isObjectProperty(value: unknown): boolean { return exprType(value) === EntityType.OBJECT_PROPERTY; }
export function isDataProperty(value: NativeExpression): value is OWLDataProperty;
export function isDataProperty(value: unknown): boolean;
export function isDataProperty(value: unknown): boolean { return exprType(value) === EntityType.DATA_PROPERTY; }
export function isDatatype(value: NativeExpression): value is OWLDatatype;
export function isDatatype(value: unknown): boolean;
export function isDatatype(value: unknown): boolean { return exprType(value) === T.DATATYPE; }
export function isObjectInverseOf(value: ObjectPropertyExpression): value is OWLObjectInverseOf;
export function isObjectInverseOf(value: unknown): boolean;
export function isObjectInverseOf(value: unknown): boolean { return exprType(value) === T.OBJECT_INVERSE_OF; }
function entityIRI(value: unknown): string | null { return iriString(read(value, 'iri') || call(value, 'getIRI')); }
/** Preserve the field-before-getter priority used by normalized property scans. */
export function propertyIdentityIRI(value: ObjectPropertyReference): string | null { return entityIRI(value); }
export function isOWLThing(value: unknown): boolean { return isNamedClass(value) && entityIRI(value) === IRI_THING; }
export function isOWLNothing(value: unknown): boolean { return isNamedClass(value) && entityIRI(value) === IRI_NOTHING; }
export function isTopDatatype(value: unknown): boolean { return isDatatype(value) && entityIRI(value) === IRI_RDFS_LITERAL; }
export function isBottomDataRange(value: unknown): boolean { return exprType(value) === T.DATA_COMPLEMENT_OF && isTopDatatype(operandOf(value)); }
export function isTopObjectProperty(value: unknown): boolean { return isObjectProperty(value) && entityIRI(value) === IRI_TOP_OBJECT_PROPERTY; }
export function isBottomObjectProperty(value: unknown): boolean { return isObjectProperty(value) && entityIRI(value) === IRI_BOTTOM_OBJECT_PROPERTY; }
export function isTopDataProperty(value: unknown): boolean { return isDataProperty(value) && entityIRI(value) === IRI_TOP_DATA_PROPERTY; }
export function isBottomDataProperty(value: unknown): boolean { return isDataProperty(value) && entityIRI(value) === IRI_BOTTOM_DATA_PROPERTY; }

export function operandOf(value: OWLObjectComplementOf): ClassExpression;
export function operandOf(value: OWLDataComplementOf): DataRange;
export function operandOf(value: OWLObjectComplementOf | OWLDataComplementOf): ClassExpression | DataRange;
export function operandOf(value: unknown): unknown;
export function operandOf(value: unknown): unknown {
  const operand = read(value, 'operand'); return operand !== undefined ? operand : read(value, 'dataRange');
}
export function operandsOf(value: OWLObjectIntersectionOf | OWLObjectUnionOf): readonly ClassExpression[];
export function operandsOf(value: OWLDataIntersectionOf | OWLDataUnionOf): readonly DataRange[];
export function operandsOf(value: OWLObjectOneOf): readonly Individual[];
export function operandsOf(value: OWLDataOneOf): readonly OWLLiteral[];
export function operandsOf(value: OWLObjectIntersectionOf | OWLObjectUnionOf | OWLDataIntersectionOf | OWLDataUnionOf): readonly (ClassExpression | DataRange)[];
export function operandsOf(value: Axiom<typeof S.SameIndividual | typeof S.DifferentIndividuals>): readonly Individual[];
export function operandsOf(value: unknown): readonly unknown[];
export function operandsOf(value: unknown): readonly unknown[] {
  for (const key of ['operands', 'individuals', 'values', 'classExpressions']) {
    const field = read(value, key); if (Array.isArray(field)) return field;
  }
  return [];
}
export function isAnonymousProperty(value: unknown): boolean {
  return typeof read(value, 'isAnonymous') === 'function' ? !!call(value, 'isAnonymous') : isObjectInverseOf(value);
}
export function namedPropertyOf(value: ObjectPropertyExpression): ObjectPropertyReference;
export function namedPropertyOf(value: unknown): unknown;
export function namedPropertyOf(value: unknown): unknown {
  if (typeof read(value, 'getNamedProperty') === 'function' && !isObjectInverseOf(value)) return call(value, 'getNamedProperty');
  if (isObjectInverseOf(value)) return namedPropertyOf(operandOf(value) || read(value, 'property') || read(value, 'inverse'));
  return value;
}
export function inversePropertyOf(value: ObjectPropertyExpression): ObjectPropertyExpression;
export function inversePropertyOf(value: unknown): unknown;
export function inversePropertyOf(value: unknown): unknown {
  if (typeof read(value, 'getInverseProperty') === 'function' && !isObjectInverseOf(value)) {
    const inverse = call(value, 'getInverseProperty'); if (inverse && inverse !== value) return inverse;
  }
  if (isObjectInverseOf(value)) return namedPropertyOf(value);
  if (isPropertyReference(value)) return objectInverseOf(value);
  throw new TypeError('Invalid object property expression');
}
function isIRIInput(value: unknown): value is IRIInput {
  if (typeof value === 'string') return true;
  if (typeof read(value, '_iri') === 'string') return true;
  return typeof read(value, 'getIRI') === 'function' && isIRIInput(call(value, 'getIRI'));
}
function isPropertyReference(value: unknown): value is ObjectPropertyReference {
  if (!isObjectProperty(value)) return false;
  const iri = read(value, 'iri');
  if (iri !== undefined) return isIRIInput(iri);
  return typeof read(value, 'getIRI') === 'function' && isIRIInput(call(value, 'getIRI'));
}
export function propertyShortForm(value: ObjectPropertyReference): string {
  const result = call(value, 'getShortForm');
  if (typeof result !== 'string') throw new TypeError('Object property does not provide a short form');
  return result;
}

export function cardinalityFiller(value: OWLObjectCardinalityRestriction, dataSide: false): ClassExpression;
export function cardinalityFiller(value: OWLDataCardinalityRestriction, dataSide: true): DataRange;
export function cardinalityFiller(value: unknown, dataSide: boolean): unknown;
export function cardinalityFiller(value: unknown, dataSide: boolean): unknown {
  const filler = read(value, 'filler'); return filler !== undefined && filler !== null ? filler : dataSide ? topDatatype() : owlThing();
}
export function isObjectCardinality(value: NativeExpression): value is OWLObjectCardinalityRestriction;
export function isObjectCardinality(value: unknown): boolean;
export function isObjectCardinality(value: unknown): boolean {
  const type = exprType(value); return type === T.OBJECT_MIN_CARDINALITY || type === T.OBJECT_MAX_CARDINALITY || type === T.OBJECT_EXACT_CARDINALITY;
}
export function isDataCardinality(value: NativeExpression): value is OWLDataCardinalityRestriction;
export function isDataCardinality(value: unknown): boolean;
export function isDataCardinality(value: unknown): boolean {
  const type = exprType(value); return type === T.DATA_MIN_CARDINALITY || type === T.DATA_MAX_CARDINALITY || type === T.DATA_EXACT_CARDINALITY;
}
export function atomKey(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'string') return `s:${value}`;
  const lexical = read(value, 'lexicalValue'), datatype = read(value, 'datatype'), lang = read(value, 'lang');
  if (value instanceof OWLLiteral || (lexical !== undefined && datatype !== undefined && !read(value, 'type'))) {
    return `lit:${lexical}|${lang || ''}|${iriString(datatype) || ''}`;
  }
  if (lexical !== undefined) return `lit:${lexical}|${lang || ''}|${call(value, 'getDatatypeIRI') || iriString(datatype) || ''}`;
  const nodeId = read(value, 'nodeId'); if (nodeId !== undefined) return `anon:${nodeId}`;
  const entityType = read(value, 'entityType'); if (entityType !== undefined) return `${entityType}:${entityIRI(value)}`;
  if (typeof read(value, 'getIRI') === 'function') return `iri:${call(value, 'getIRI')}`;
  return `o:${String(value)}`;
}
export function structuralKey(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  const axiomType=read(value,'axiomType')??call(value,'getAxiomType');
  if((typeof axiomType==='number'||typeof axiomType==='string')||Array.isArray(read(value,'body'))&&Array.isArray(read(value,'head'))||exprType(value)===null&&read(value,'property')!==undefined&&read(value,'value')!==undefined)return canonicalAxiomValue(value,'',new Set());
  const type = exprType(value);
  switch (type) {
    case T.OWL_CLASS: case EntityType.CLASS: case T.DATATYPE:
    case EntityType.OBJECT_PROPERTY: case EntityType.DATA_PROPERTY: case EntityType.NAMED_INDIVIDUAL: case EntityType.ANNOTATION_PROPERTY:
      return atomKey(value);
    case T.OBJECT_INVERSE_OF: return `inv(${structuralKey(operandOf(value) || read(value, 'property'))})`;
    case T.OBJECT_COMPLEMENT_OF: case T.DATA_COMPLEMENT_OF: return `not(${structuralKey(operandOf(value))})`;
    case T.OBJECT_INTERSECTION_OF: case T.DATA_INTERSECTION_OF: return `and(${operandsOf(value).map(structuralKey).sort().join(',')})`;
    case T.OBJECT_UNION_OF: case T.DATA_UNION_OF: return `or(${operandsOf(value).map(structuralKey).sort().join(',')})`;
    case T.OBJECT_ONE_OF: case T.DATA_ONE_OF: return `oneOf(${operandsOf(value).map(atomKey).sort().join(',')})`;
    case T.OBJECT_SOME_VALUES_FROM: return `some(${atomKey(read(value, 'property'))},${structuralKey(read(value, 'filler'))})`;
    case T.OBJECT_ALL_VALUES_FROM: return `only(${atomKey(read(value, 'property'))},${structuralKey(read(value, 'filler'))})`;
    case T.OBJECT_HAS_VALUE: return `value(${atomKey(read(value, 'property'))},${atomKey(read(value, 'value') !== undefined ? read(value, 'value') : read(value, 'filler'))})`;
    case T.OBJECT_HAS_SELF: return `self(${atomKey(read(value, 'property'))})`;
    case T.DATA_SOME_VALUES_FROM: return `dsome(${atomKey(read(value, 'property'))},${structuralKey(read(value, 'filler'))})`;
    case T.DATA_ALL_VALUES_FROM: return `donly(${atomKey(read(value, 'property'))},${structuralKey(read(value, 'filler'))})`;
    case T.DATA_HAS_VALUE: return `dvalue(${atomKey(read(value, 'property'))},${atomKey(read(value, 'value') !== undefined ? read(value, 'value') : read(value, 'filler'))})`;
    case T.DATATYPE_RESTRICTION: {
      const facets = array(read(value, 'facetRestrictions')).map(f => `${iriString(read(f, 'facet'))}:${atomKey(read(f, 'value'))}`).sort();
      return `dtres(${atomKey(read(value, 'datatype'))},${facets.join(',')})`;
    }
    default:
      if (isObjectCardinality(value) || isDataCardinality(value)) {
        const filler = read(value, 'filler');
        return `card(${type},${read(value, 'cardinality')},${atomKey(read(value, 'property'))},${filler === undefined || filler === null ? 'null' : structuralKey(filler)})`;
      }
      return `?${type}:${String(value)}`;
  }
}
// Axiom and rule identity must include fields, not Object.toString(). Expression
// interning keys retain their established representation above.
const axiomSetFields=new Set(['annotations','classExpressions','properties','individuals','propertyExpressions','body','head']);
let axiomExpressionTypes:ReadonlySet<string|number>|null=null;
function canonicalAxiomValue(value:unknown,field:string,ancestry:ReadonlySet<object>):string {
 if(value===undefined)return 'undefined';if(value===null)return 'null';
 if(typeof value==='string'||typeof value==='boolean')return JSON.stringify(value);
 if(typeof value==='number')return 'number:'+String(value);if(typeof value==='bigint')return 'bigint:'+String(value);
 if(typeof value!=='object')throw new TypeError('Unsupported axiom key value');
 if(ancestry.has(value))throw new TypeError('Cyclic axiom structure');const next=new Set([...ancestry,value]);
 if(Array.isArray(value)||value instanceof Set){const items:readonly unknown[]=Array.isArray(value)?value:[...value];const keys=items.map(item=>canonicalAxiomValue(item,'',next));return '['+(axiomSetFields.has(field)?[...new Set(keys)].sort():keys).join(',')+']';}
 if(isVariable(value)){const explicit=read(value,'name'),iri=read(value,'iri'),name=typeof explicit==='string'?explicit.replace(/^\?/, ''):iri===undefined?variableName(value):iriString(iri);return 'variable:'+JSON.stringify(name);}
 const type=exprType(value);axiomExpressionTypes??=new Set<string|number>([...Object.values(T),...Object.values(EntityType)]);
 if(type!==null&&axiomExpressionTypes.has(type))return 'expression:'+structuralKey(value);
 const lexical=read(value,'lexicalValue');
 if(lexical!==undefined){const language=String(read(value,'lang')??call(value,'getLang')??'').toLowerCase(),datatype=call(value,'getDatatypeIRI')??iriString(read(value,'datatype'))??(language?'http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral':'http://www.w3.org/2001/XMLSchema#string');return 'literal:'+JSON.stringify([String(lexical),datatype,language]);}
 const nodeID=read(value,'nodeId');if(nodeID!==undefined)return 'anonymous:'+JSON.stringify(nodeID);
 if(typeof read(value,'getIRI')==='function'||typeof read(value,'_iri')==='string')return 'iri:'+JSON.stringify(iriString(value));
 const fields=new Map<string,unknown>();for(const key of Object.keys(value)){const item=read(value,key);if(typeof item!=='function')fields.set(key,item);}
 const kind=read(value,'axiomType')??call(value,'getAxiomType');
 if(typeof kind==='number'||typeof kind==='string'){
  fields.set('axiomType',kind);if(!fields.has('annotations'))fields.set('annotations',[]);
  if(kind===S.InverseObjectProperties){const properties=[read(value,'firstProperty')??read(value,'property1'),read(value,'secondProperty')??read(value,'property2')].sort((a,b)=>{const left=canonicalAxiomValue(a,'',next),right=canonicalAxiomValue(b,'',next);return left<right?-1:left>right?1:0;});fields.set('firstProperty',properties[0]);fields.set('secondProperty',properties[1]);fields.delete('property1');fields.delete('property2');}
  if(kind===S.DataPropertyAssertion||kind===S.NegativeDataPropertyAssertion){fields.set('literal',read(value,'literal')??read(value,'object'));fields.delete('object');}
  if(kind===S.HasKey){if(!fields.has('propertyExpressions'))fields.set('propertyExpressions',[...array(read(value,'objectPropertyExpressions')),...array(read(value,'dataPropertyExpressions'))]);fields.delete('objectPropertyExpressions');fields.delete('dataPropertyExpressions');}
 }else if(Array.isArray(read(value,'body'))&&Array.isArray(read(value,'head'))){fields.delete('type');fields.set('axiomType','SWRLRule');}
 else if(fields.has('property')&&fields.has('value')&&!fields.has('type')){
  fields.set('property',iriString(read(value,'property')));if(!fields.has('annotations'))fields.set('annotations',[]);
 }
 return '{'+[...fields].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([key,item])=>JSON.stringify(key)+':'+canonicalAxiomValue(item,key,next)).join(',')+'}';
}

export function exprEquals(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a === null || b === null || a === undefined || b === undefined) return false;
  return structuralKey(a) === structuralKey(b);
}
export function assertionLiteral(value: Axiom<typeof S.DataPropertyAssertion | typeof S.NegativeDataPropertyAssertion>): OWLLiteral;
export function assertionLiteral(value: {readonly literal: LiteralInput; readonly object?: LiteralInput} | {readonly object: LiteralInput; readonly literal?: LiteralInput}): LiteralInput;
export function assertionLiteral(value: unknown): unknown;
export function assertionLiteral(value: unknown): unknown {
  const literal = read(value, 'literal'); return literal !== undefined ? literal : read(value, 'object');
}
