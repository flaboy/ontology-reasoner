// Namespace-aware XML tree reader shared by ontology import adapters.
// It never resolves external entities or performs I/O.
export const XML_NAMESPACE='http://www.w3.org/XML/1998/namespace';
export const XMLNS_NAMESPACE='http://www.w3.org/2000/xmlns/';
export interface XMLName {readonly qualifiedName:string;readonly localName:string;readonly prefix:string;readonly namespaceURI:string}
export interface XMLAttribute extends XMLName {readonly value:string}
export interface XMLComment {readonly kind:'comment';readonly value:string}
export interface XMLProcessingInstruction {readonly kind:'processingInstruction';readonly target:string;readonly value:string}
export type XMLContent=XMLElement|XMLComment|XMLProcessingInstruction|string;
export interface XMLElement extends XMLName {
 readonly kind:'element';
 readonly attributes:readonly XMLAttribute[];
 readonly children:readonly XMLContent[];
 readonly namespaces:ReadonlyMap<string,string>;
 readonly baseIRI:string;
 readonly language:string|null;
}
export interface XMLReadOptions {readonly documentIRI?:string;readonly maximumDepth?:number;readonly maximumExpandedCharacters?:number}
export class XMLSyntaxError extends SyntaxError {
 readonly offset:number;
 constructor(message:string,offset:number){super(message+' at XML offset '+offset);this.name='XMLSyntaxError';this.offset=offset;}
}
const namePattern=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}][:\-\.0-9A-Z_a-z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0300-\u036F\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}]*/u;
const validCharacter=(point:number):boolean=>point===9||point===10||point===13||point>=0x20&&point<=0xD7FF||point>=0xE000&&point<=0xFFFD||point>=0x10000&&point<=0x10FFFF;
export const isXMLNCName=(value:string):boolean=>!value.includes(':')&&namePattern.exec(value)?.[0]===value;
export function resolveXMLIRI(reference:string,base:string):string {
 if(/^[A-Za-z][A-Za-z0-9+.-]*:/.test(reference))return reference;
 if(reference==='')return base.replace(/#.*$/,'');
 if(reference.startsWith('#'))return base.replace(/#.*$/,'')+reference;
 const value=new URL(reference,base).href;return /^file:\/(?!\/)/.test(base)?value.replace(/^file:\/\/\//,'file:/'):value;
}
export function xmlAttribute(element:XMLElement,namespaceURI:string,localName:string):string|null{return element.attributes.find(attribute=>attribute.namespaceURI===namespaceURI&&attribute.localName===localName)?.value??null;}
export function xmlElements(element:XMLElement):XMLElement[]{return element.children.filter((child):child is XMLElement=>typeof child!=='string'&&child.kind==='element');}
export function xmlText(element:XMLElement):string{return element.children.map(child=>typeof child==='string'?child:child.kind==='element'?xmlText(child):'').join('');}
export function readXMLDocument(input:string,options:XMLReadOptions={}):XMLElement {
 const source=input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'),maximumDepth=options.maximumDepth??512,maximumExpandedCharacters=options.maximumExpandedCharacters??64*1024*1024;
 let offset=0,expandedCharacters=0;const entities=new Map<string,string>();
 for(const character of source)if(!validCharacter(character.codePointAt(0)!))throw new XMLSyntaxError('Invalid XML character',offset);
 const fail=(message:string):never=>{throw new XMLSyntaxError(message,offset);};
 const starts=(value:string)=>source.startsWith(value,offset);
 const consume=(value:string):void=>{if(!starts(value))fail('Expected '+value);offset+=value.length;};
 const space=():number=>{const start=offset;while(/[\t\n ]/.test(source[offset]??'\0'))offset++;return offset-start;};
 const name=():string=>{const value=namePattern.exec(source.slice(offset))?.[0];if(!value)return fail('Expected XML name');offset+=value.length;return value;};
 function decode(value:string,ancestry:ReadonlySet<string>=new Set()):string {
  let result='',cursor=0;
  while(cursor<value.length){const amp=value.indexOf('&',cursor);if(amp<0){result+=value.slice(cursor);break;}result+=value.slice(cursor,amp);const end=value.indexOf(';',amp+1);if(end<0)return fail('Unterminated entity reference');const key=value.slice(amp+1,end);let replacement:string;
   if(key.startsWith('#')){if(!/^#(?:[0-9]+|x[0-9A-Fa-f]+)$/.test(key))return fail('Invalid character reference');const point=key.startsWith('#x')?Number.parseInt(key.slice(2),16):Number.parseInt(key.slice(1),10);if(!validCharacter(point))return fail('Invalid referenced XML character');replacement=String.fromCodePoint(point);}
   else {const predefined:Readonly<Record<string,string>>={lt:'<',gt:'>',amp:'&',quot:'"',apos:"'"};if(Object.hasOwn(predefined,key))replacement=predefined[key]!;else{if(ancestry.has(key)||ancestry.size>=32)return fail('Recursive XML entity');const definition=entities.get(key);if(definition===undefined)return fail('Undefined XML entity '+key);replacement=decode(definition,new Set([...ancestry,key]));}}
   result+=replacement;expandedCharacters+=replacement.length;if(expandedCharacters>maximumExpandedCharacters)return fail('XML entity expansion limit');cursor=end+1;
  }
  return result;
 }
 function quoted():string {const quote=source[offset];if(quote!=='"'&&quote!=="'")return fail('Expected quoted attribute');offset++;const end=source.indexOf(quote,offset);if(end<0)return fail('Unterminated XML attribute');const value=source.slice(offset,end);if(value.includes('<'))return fail('Raw less-than in attribute');offset=end+1;return decode(value.replace(/[\t\n]/g,' '));}
 function comment():XMLComment{consume('<!--');const end=source.indexOf('-->',offset);if(end<0)return fail('Unterminated XML comment');if(source.slice(offset,end).includes('--')||source[end-1]==='-')return fail('Invalid XML comment');const value=source.slice(offset,end);offset=end+3;return {kind:'comment',value};}
 function processing():XMLProcessingInstruction{consume('<?');const target=name();if(target.toLowerCase()==='xml'&&(target!=='xml'||offset-target.length!==2))return fail('Misplaced XML declaration');if(!starts('?>')&&!/[\t\n ]/.test(source[offset]??''))return fail('Processing instruction separation required');const end=source.indexOf('?>',offset);if(end<0)return fail('Unterminated processing instruction');const value=source.slice(offset,end).replace(/^[\t\n ]+/,'');offset=end+2;return {kind:'processingInstruction',target,value};}
 function doctype():void {
  consume('<!DOCTYPE');if(!space())return fail('DOCTYPE name separation');name();space();
  if(starts('SYSTEM')||starts('PUBLIC'))return fail('External XML DTD is not supported');
  if(starts('[')){
   offset++;while(true){space();if(starts(']')){offset++;break;}if(starts('<!--')){comment();continue;}
    consume('<!ENTITY');if(!space())return fail('ENTITY name separation');const key=name();if(!space())return fail('ENTITY value separation');const quote=source[offset];if(quote!=='"'&&quote!=="'")return fail('External or parameter entity is not supported');offset++;const end=source.indexOf(quote,offset);if(end<0)return fail('Unterminated entity declaration');const value=source.slice(offset,end);if(value.includes('<')||value.includes('%'))return fail('Markup or parameter entity is not supported');offset=end+1;space();consume('>');if(!entities.has(key))entities.set(key,value);
   }
   space();
  }
  consume('>');
 }
 function expandedName(qualifiedName:string,namespaces:ReadonlyMap<string,string>,attribute:boolean):XMLName {
  const parts=qualifiedName.split(':');if(parts.length>2||parts.some(part=>!part||namePattern.exec(part)?.[0]!==part))return fail('Invalid XML qualified name');const prefix=parts.length===2?parts[0]!:'';const localName=parts.at(-1)!;
  const namespaceURI=prefix?namespaces.get(prefix):attribute?'':namespaces.get('')??'';if(namespaceURI===undefined||prefix&&namespaceURI==='')return fail('Unbound XML namespace prefix '+prefix);return {qualifiedName,prefix,localName,namespaceURI};
 }
 function element(parentNamespaces:ReadonlyMap<string,string>,parentBase:string,parentLanguage:string|null,depth:number):XMLElement {
  if(depth>maximumDepth)return fail('XML nesting limit');consume('<');const qualifiedName=name(),rawAttributes:{name:string;value:string}[]=[],names=new Set<string>();let empty=false;
  while(true){const separator=space();if(starts('/>')){offset+=2;empty=true;break;}if(starts('>')){offset++;break;}if(!separator)return fail('Attribute separation required');const attributeName=name();if(names.has(attributeName))return fail('Duplicate XML attribute');names.add(attributeName);space();consume('=');space();rawAttributes.push({name:attributeName,value:quoted()});}
  const namespaces=new Map(parentNamespaces);
  for(const attribute of rawAttributes){if(attribute.name==='xmlns'){if(attribute.value===XML_NAMESPACE||attribute.value===XMLNS_NAMESPACE)return fail('Reserved XML namespace binding');namespaces.set('',attribute.value);}else if(attribute.name.startsWith('xmlns:')){const prefix=attribute.name.slice(6);if(!prefix||prefix.includes(':')||namePattern.exec(prefix)?.[0]!==prefix||prefix==='xmlns'||attribute.value===XMLNS_NAMESPACE||prefix==='xml'&&attribute.value!==XML_NAMESPACE||prefix!=='xml'&&attribute.value===XML_NAMESPACE||attribute.value==='')return fail('Invalid XML namespace declaration');namespaces.set(prefix,attribute.value);}}
  const attributes:XMLAttribute[]=[],expandedAttributes=new Set<string>();for(const raw of rawAttributes){if(raw.name==='xmlns'||raw.name.startsWith('xmlns:'))continue;const attribute={...expandedName(raw.name,namespaces,true),value:raw.value},key=attribute.namespaceURI+'\0'+attribute.localName;if(expandedAttributes.has(key))return fail('Duplicate expanded XML attribute');expandedAttributes.add(key);attributes.push(attribute);}
  let baseIRI=parentBase,language=parentLanguage;for(const attribute of attributes)if(attribute.namespaceURI===XML_NAMESPACE){if(attribute.localName==='base'){try{baseIRI=resolveXMLIRI(attribute.value,parentBase);}catch{return fail('Invalid xml:base');}}else if(attribute.localName==='lang')language=attribute.value||null;}
  const nodeName=expandedName(qualifiedName,namespaces,false),children:XMLContent[]=[];
  if(!empty)while(true){
   if(offset>=source.length)return fail('Unclosed XML element');if(starts('</')){offset+=2;const close=name();space();consume('>');if(close!==qualifiedName)return fail('Mismatched XML closing element');break;}
   if(starts('<!--')){children.push(comment());continue;}if(starts('<?')){children.push(processing());continue;}if(starts('<![CDATA[')){offset+=9;const end=source.indexOf(']]>',offset);if(end<0)return fail('Unclosed CDATA');children.push(source.slice(offset,end));offset=end+3;continue;}
   if(starts('<')){children.push(element(namespaces,baseIRI,language,depth+1));continue;}
   const end=source.indexOf('<',offset);if(end<0)return fail('Unclosed XML text');const raw=source.slice(offset,end);if(raw.includes(']]>'))return fail('CDATA terminator in XML text');children.push(decode(raw));offset=end;
  }
  return {kind:'element',...nodeName,attributes,children,namespaces,baseIRI,language};
 }
 let sawDoctype=false;
 while(true){space();if(starts('<?'))processing();else if(starts('<!--'))comment();else if(starts('<!DOCTYPE')&&!sawDoctype){doctype();sawDoctype=true;}else break;}
 const root=element(new Map([['xml',XML_NAMESPACE]]),options.documentIRI??'urn:xml:document',null,0);
 while(true){space();if(starts('<!--'))comment();else if(starts('<?'))processing();else break;}if(offset!==source.length)fail('Content after XML root');return root;
}
export interface XMLSerializeOptions {readonly namespaceMode?:'inclusive'|'exclusive';readonly comments?:boolean}
const escapeXMLText=(value:string):string=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\r','&#xD;');
const escapeXMLAttribute=(value:string):string=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('\r','&#xD;').replaceAll('\t','&#x9;').replaceAll('\n','&#xA;');
/** Canonical fragment rendering, with an independent namespace axis at its apex. */
function compareXMLText(a:string,b:string):number {
 const left=[...a],right=[...b];for(let index=0;index<Math.min(left.length,right.length);index++){const difference=left[index]!.codePointAt(0)!-right[index]!.codePointAt(0)!;if(difference)return difference;}return left.length-right.length;
}
export function serializeXML(content:readonly XMLContent[],options:XMLSerializeOptions={}):string {
 const render=(item:XMLContent,parent:ReadonlyMap<string,string>):string=>{
  if(typeof item==='string')return escapeXMLText(item);
  if(item.kind==='comment')return options.comments===false?'':'<!--'+item.value.replaceAll('\r','&#xD;')+'-->';
  if(item.kind==='processingInstruction')return '<?'+item.target+(item.value?' '+item.value.replaceAll('\r','&#xD;'):'')+'?>';
  const wanted=new Map<string,string>();
  if(options.namespaceMode==='exclusive'){
   wanted.set(item.prefix,item.namespaceURI);for(const attribute of item.attributes)if(attribute.prefix&&attribute.prefix!=='xml')wanted.set(attribute.prefix,attribute.namespaceURI);
  }else for(const [prefix,uri]of item.namespaces)if(prefix!=='xml')wanted.set(prefix,uri);
  const namespaceAttributes:string[]=[],current=new Map(parent);
  for(const [prefix,uri]of [...wanted].sort(([a],[b])=>compareXMLText(a,b)))if((parent.get(prefix)??'')!==uri){if(uri&&!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(uri))throw new XMLSyntaxError('Relative namespace in canonical XML',0);namespaceAttributes.push((prefix?'xmlns:'+prefix:'xmlns')+'="'+escapeXMLAttribute(uri)+'"');current.set(prefix,uri);}
  const attributes=[...item.attributes].sort((a,b)=>compareXMLText(a.namespaceURI,b.namespaceURI)||compareXMLText(a.localName,b.localName)).map(attribute=>attribute.qualifiedName+'="'+escapeXMLAttribute(attribute.value)+'"');
  const all=[...namespaceAttributes,...attributes];return '<'+item.qualifiedName+(all.length?' '+all.join(' '):'')+'>'+item.children.map(child=>render(child,current)).join('')+'</'+item.qualifiedName+'>';
 };
 return content.map(item=>render(item,new Map([['xml',XML_NAMESPACE]]))).join('');
}
