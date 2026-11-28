// OWLAPI dee53400 OWL2Datatype vocabulary; Apache-2.0 alternative.
import * as E from '../owl/OWLExpressions.mjs';
export const builtInDatatypeIRIs:ReadonlySet<string>=new Set([
  ...['XMLLiteral','PlainLiteral','langString'].map(name=>E.RDF_NS+name),E.IRI_RDFS_LITERAL,
  ...['real','rational'].map(name=>E.OWL_NS+name),
  ...['string','normalizedString','token','language','Name','NCName','NMTOKEN','decimal','integer','nonNegativeInteger',
    'nonPositiveInteger','positiveInteger','negativeInteger','long','int','short','byte','unsignedLong','unsignedInt',
    'unsignedShort','unsignedByte','double','float','boolean','hexBinary','base64Binary','anyURI','dateTime','dateTimeStamp'].map(name=>E.XSD_NS+name)
]);
export const builtInValueSpaces=():E.DataRange=>E.dataUnionOf([...builtInDatatypeIRIs].filter(iri=>iri!==E.IRI_RDFS_LITERAL).map(E.datatype));
