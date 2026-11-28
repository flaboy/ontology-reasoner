import {internAtMostConcept} from '../../lib/model/AtMostConcept.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {BlockingValidator} from '../../lib/blocking/BlockingValidator.mjs';
import {ValidatedSingleDirectBlockingChecker} from '../../lib/blocking/ValidatedDirectBlockingChecker.mjs';
import {BlockingStrategy} from '../../lib/tableau/BlockingStrategy.mjs';
import {CreationOrderStrategy} from '../../lib/tableau/ExpansionStrategy.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {Node} from '../../lib/tableau/Node.mjs';
import type {ExistentialRestriction} from '../../lib/tableau/Node.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createVariable} from '../../lib/model/Term.mjs';
import {PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const A=P.internAtomicConcept('urn:validator:A'),B=P.internAtomicConcept('urn:validator:B'),C=P.internAtomicConcept('urn:validator:C');
const R=P.internAtomicRole('urn:validator:R'),S=P.internAtomicRole('urn:validator:S');
const X=createVariable('X'),Y=createVariable('Y1'),Y2=createVariable('Y2'),Z=createVariable('Z1');
class Events extends BlockingStrategy {
  readonly validated: ValidatedSingleDirectBlockingChecker;
  constructor(validated=new ValidatedSingleDirectBlockingChecker(false)){super(validated);this.validated=validated;}
  override computeBlocking():void {throw new Error('Validator component fixture does not implement a strategy');}
  override nodeInitialized(node:Node):void {this.validated.nodeInitialized(node);}
  override nodeDestroyed(node:Node):void {this.validated.nodeDestroyed(node);}
  override assertionAddedConcept(concept:P.LiteralConcept|ExistentialRestriction,node:Node,core=true):void {this.validated.assertionAddedConcept(concept,node,core);}
}
function fixture(){
  const events=new Events(), tableau=new Tableau({permanentDLOntology:new DLOntology({}),existentialExpansionStrategy:new CreationOrderStrategy(events)});
  const root=tableau.createNewNamedNode(PERMANENT),a=tableau.createNewTreeNode(PERMANENT,root),b=tableau.createNewTreeNode(PERMANENT,root);
  const blocker=tableau.createNewTreeNode(PERMANENT,a),blocked=tableau.createNewTreeNode(PERMANENT,b),em=tableau.extensionManager;
  blocked.setBlocked(blocker,true);
  const concept=(c:P.LiteralConcept|ExistentialRestriction,n:Node)=>em.addConceptAssertion(c,n,PERMANENT,false);
  const edge=(r:P.AtomicRole,f:Node,t:Node)=>em.addRoleAssertion(r,f,t,PERMANENT,false);
  return {events,tableau,root,a,b,blocker,blocked,em,concept,edge,child:(parent:Node)=>tableau.createNewTreeNode(PERMANENT,parent)};
}
test('blocked X uses the real parent edge and the copied blocker label for a GCI consequence',()=>{
  const f=fixture(),clause=createDLClause([createAtom(B,X)],[createAtom(A,Y),createAtom(R,Y,X)]);
  f.concept(A,f.b);f.edge(R,f.b,f.blocked);
  const validator=new BlockingValidator(f.tableau,[clause]);assert.equal(validator.isBlockValid(f.blocked),false);
  f.concept(B,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
test('a missing concept or self-role premise makes a blocked-X clause inapplicable',()=>{
  const f=fixture(),clause=createDLClause([createAtom(B,X)],[createAtom(C,X),createAtom(S,X,X),createAtom(R,Y,X),createAtom(A,Y)]);
  f.concept(A,f.b);f.edge(R,f.b,f.blocked);
  const validator=new BlockingValidator(f.tableau,[clause]);assert.equal(validator.isBlockValid(f.blocked),true);
  f.concept(C,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
  f.edge(S,f.blocker,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),false);
});
test('blocked existentials cannot borrow the blocker parent when the actual parent is unsuitable',()=>{
  const f=fixture(),atleast=P.internAtLeastConcept(1,R,A);f.concept(atleast,f.blocker);f.edge(R,f.blocker,f.a);f.concept(A,f.a);
  const validator=new BlockingValidator(f.tableau,[]);assert.equal(validator.isBlockValid(f.blocked),false);
  const child=f.child(f.blocker);f.edge(R,f.blocker,child);f.concept(A,child);
  validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
test('inverse existentials accept the real parent instead of requiring a copied child',()=>{
  const f=fixture(),inverse=P.internInverseRole(R),atleast=P.internAtLeastConcept(1,inverse,A);
  f.concept(atleast,f.blocker);f.edge(R,f.a,f.blocker);f.concept(A,f.a);
  const validator=new BlockingValidator(f.tableau,[]);assert.equal(validator.isBlockValid(f.blocked),false);
  f.edge(R,f.b,f.blocked);f.concept(A,f.b);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
test('parent at-least constraints invalidate blocks that erase a required filler label',()=>{
  const f=fixture();f.concept(P.internAtLeastConcept(1,R,A),f.b);f.edge(R,f.b,f.blocked);f.concept(A,f.blocked);
  const validator=new BlockingValidator(f.tableau,[]);assert.equal(validator.isBlockValid(f.blocked),false);
  assert.equal(f.blocked.blockingObject?.blockViolatesParentConstraints(),true);
  f.concept(A,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
  assert.equal(f.blocked.blockingObject?.blockViolatesParentConstraints(),false);
});
test('parent GCI premises gained from mirroring invalidate the responsible child block',()=>{
  const f=fixture(),clause=createDLClause([createAtom(B,X)],[createAtom(R,X,Y),createAtom(A,Y)]);
  f.edge(R,f.b,f.blocked);f.concept(A,f.blocker);
  const validator=new BlockingValidator(f.tableau,[clause]);assert.equal(validator.isBlockValid(f.blocked),false);
  f.concept(B,f.b);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
test('a mirrored child consequence lost by copying invalidates the child block',()=>{
  const f=fixture(),clause=createDLClause([createAtom(B,Y)],[createAtom(A,X),createAtom(R,X,Y)]);
  f.concept(A,f.b);f.edge(R,f.b,f.blocked);f.concept(B,f.blocked);
  const validator=new BlockingValidator(f.tableau,[clause]);assert.equal(validator.isBlockValid(f.blocked),false);
  f.concept(B,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
test('all Z assignments are checked for a blocked X and no nominal guard means no rule application',()=>{
  const f=fixture(),clause=createDLClause([createAtom(P.EQUALITY,X,Z)],[createAtom(R,Y,X),createAtom(A,Y),createAtom(C,Z)]);
  f.edge(R,f.b,f.blocked);f.concept(A,f.b);
  // Equality-only heads are not classified as GCIs by HermiT; a second concept head keeps the nominal rule a GCI.
  const guarded=createDLClause([...clause.headAtoms,createAtom(B,X)],clause.bodyAtoms),validator=new BlockingValidator(f.tableau,[guarded]);
  assert.equal(validator.isBlockValid(f.blocked),true);
  f.concept(C,f.blocker);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
  const other=f.child(f.root);f.concept(C,other);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),false);
});
test('annotated equality checks node identity when copied successor assignments include the real parent',()=>{
  const f=fixture(),eq=P.internAnnotatedEquality(1,R,P.THING),clause=createDLClause([createAtom(eq,Y,Y2,X)],[createAtom(R,X,Y),createAtom(R,X,Y2)]);
  f.edge(R,f.blocked,f.b);f.edge(R,f.blocker,f.a);
  const validator=new BlockingValidator(f.tableau,[clause]);assert.equal(validator.isBlockValid(f.blocked),true);
  const child=f.child(f.blocker);f.edge(R,f.blocker,child);validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),false);
});
test('GCI recognition distinguishes inclusions, role rules, keys and data restrictions',()=>{
  assert.equal(createDLClause([createAtom(A,X)],[createAtom(B,X)]).isGeneralConceptInclusion(),true);
  assert.equal(createDLClause([createAtom(S,X,Y)],[createAtom(R,X,Y)]).isGeneralConceptInclusion(),false);
  assert.equal(createDLClause([],[createAtom(R,X,Y),createAtom(R,Y,X)]).isGeneralConceptInclusion(),false);
  assert.equal(createDLClause([createAtom(P.EQUALITY,X,Z)],[createAtom(P.INTERNAL_NAMED,X),createAtom(P.INTERNAL_NAMED,Z)]).isGeneralConceptInclusion(),false);
});

test('compact cardinality validation requires full labels, both parent labels and connecting role directions',()=>{
 const f=fixture(),maximum=internAtMostConcept(1000000000,R,A),clause=createDLClause([createAtom(maximum,X)],[createAtom(A,X)]),validator=new BlockingValidator(f.tableau,[clause]);
 f.concept(maximum,f.blocker);assert.equal(validator.isBlockValid(f.blocked),false);
 f.concept(maximum,f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
 f.concept(A,f.a);assert.equal(validator.isBlockValid(f.blocked),false);f.concept(A,f.b);
 f.edge(R,f.a,f.blocker);assert.equal(validator.isBlockValid(f.blocked),false);f.edge(R,f.b,f.blocked);
 f.edge(S,f.blocker,f.a);assert.equal(validator.isBlockValid(f.blocked),false);f.edge(S,f.blocked,f.b);
 validator.blockerChanged(f.blocked);assert.equal(validator.isBlockValid(f.blocked),true);
});
