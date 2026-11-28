import test from 'node:test';
import assert from 'node:assert/strict';
import {HierarchyNode, getAncestorNodes, getDescendantNodes, transitiveClosure} from '../../lib/hierarchy/HierarchyNode.mjs';
import {Hierarchy, SortedSet} from '../../lib/hierarchy/Hierarchy.mjs';
import {findPosition, SearchCache, search} from '../../lib/hierarchy/HierarchySearch.mjs';

function diamond() {
  const top = new HierarchyNode('top'), bottom = new HierarchyNode('bottom');
  const a = new HierarchyNode('a'), b = new HierarchyNode('b'), c = new HierarchyNode('c', new Set(['c', 'alias']));
  for (const [parent, child] of [[top,a], [top,b], [a,c], [b,c], [c,bottom]]) {
    assert(parent && child); parent.childNodes.add(child); child.parentNodes.add(parent);
  }
  const hierarchy = new Hierarchy(top, bottom);
  for (const node of [a,b,c]) for (const value of node.equivalentElements) hierarchy.nodesByElements.set(value, node);
  return {hierarchy, top, bottom, a, b, c};
}

test('hierarchy node closures include seeds, preserve live construction sets and terminate cycles', () => {
  const {a,b,c,top,bottom} = diamond();
  assert.deepEqual(getAncestorNodes([c]), new Set([c,a,b,top]));
  assert.deepEqual(getDescendantNodes([a,b]), new Set([a,b,c,bottom]));
  assert.equal(c.isAncestorElement('alias'), true); assert.equal(c.isDescendantElement('bottom'), true);
  assert.equal(c.getParentNodes(), c.parentNodes); assert.equal(c.getEquivalentElements(), c.equivalentElements);
  const edges = new Map([[1,[2]], [2,[1,3]], [3,[]]]);
  assert.deepEqual(transitiveClosure([1], value => edges.get(value) ?? []), new Set([1,2,3]));
});

test('hierarchy maps equivalences and creates trivial and inconsistent collapsed structures', () => {
  const {hierarchy,c} = diamond();
  assert.equal(hierarchy.getNodeForElement('alias'), c); assert.equal(hierarchy.getAllNodesSet().size, 5);
  assert.equal(hierarchy.getAllElements().size, 6); assert.equal(hierarchy.getDepth(), 3);
  assert.equal(hierarchy.getNodeForElement('missing'), undefined);
  const trivial = Hierarchy.trivialHierarchy('top','bottom'); assert.equal(trivial.isEmpty(), true);
  assert.equal(trivial.getBottomNode().parentNodes.has(trivial.getTopNode()), true);
  const collapsed = Hierarchy.emptyHierarchy(['a','b'],'top','bottom');
  assert.equal(collapsed.getTopNode(), collapsed.getBottomNode());
  assert.equal(collapsed.getNodeForElement('a'), collapsed.getTopNode());
});

test('hierarchy traversal records shared-node revisits and honors pruning and redirection', () => {
  const {hierarchy,c,a,b,bottom} = diamond();
  const visits: {node:HierarchyNode<string>;first:boolean}[] = [];
  hierarchy.traverseDepthFirst({redirect:() => true,visit:(_level,node,_parent,first) => { visits.push({node,first}); }});
  assert.deepEqual(visits.filter(v => v.node === c).map(v => v.first), [true,false]);
  assert.equal(visits.filter(v => v.node === bottom).length, 1);
  const pruned: string[] = [];
  hierarchy.traverseDepthFirst({redirect:buffer => { if(buffer[0] === a) return false; if(buffer[0] === c) buffer[0] = bottom; return true; },visit:(_level,node) => { pruned.push(node.representative); }});
  assert.deepEqual(pruned, ['top',b.representative,'bottom']);
  assert.match(hierarchy.toString(), /c\[alias\] -> a/);
});

test('hierarchy transformation preserves shared DAG edges, changes element types and sorts equivalents', () => {
  const {hierarchy} = diamond();
  const ranks: ReadonlyMap<string,number> = new Map([['top',0],['a',1],['b',2],['c',3],['alias',4],['bottom',5]]);
  const transformed = hierarchy.transform({transform:value => { const rank=ranks.get(value); assert.notEqual(rank,undefined); return rank!; },determineRepresentative:old => { const rank=ranks.get(old); assert.notEqual(rank,undefined); return rank!; }}, (a,b) => a-b);
  const node = transformed.getNodeForElement(3); assert(node);
  assert.equal(transformed.getNodeForElement(4),node); assert.deepEqual([...node.equivalentElements],[3,4]);
  assert.deepEqual([...node.parentNodes].map(parent => parent.representative),[1,2]);
  assert.equal(transformed.getDepth(),3); assert.equal(hierarchy.getNodeForElement('c')?.representative,'c');
  const unsorted = hierarchy.transform({transform:value => value,determineRepresentative:old => old}, null);
  assert.notEqual(unsorted.getTopNode(),hierarchy.getTopNode());
});

test('sorted hierarchy sets deduplicate by comparator equality and retain sorted mutation semantics', () => {
  const set = new SortedSet<string>((a,b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  set.add('b').add('A').add('a'); assert.deepEqual([...set],['A','b']); assert.equal(set.has('B'),true);
  assert.equal(set.delete('a'),true); assert.equal(set.delete('missing'),false);
  assert.deepEqual(set.toSet(),new Set(['b'])); const items:string[]=[];set.forEach(value => {items.push(value);}); assert.deepEqual(items,['b']);
  set.clear(); assert.equal(set.size,0);
});

test('hierarchy search caches positives and negatives, and excludes nodes outside possibilities', () => {
  let calls = 0;
  const cache = new SearchCache<number>({getSuccessorElements:() => [],getPredecessorElements:value => value === 2 ? [1] : [],trueOf:value => {calls++;return value !== 1;}},new Set([1,2,3]));
  assert.equal(cache.trueOf(2),false); assert.equal(cache.trueOf(2),false); assert.equal(calls,1);
  assert.equal(cache.trueOf(3),true); assert.equal(cache.trueOf(3),true); assert.equal(calls,2);
  assert.equal(cache.trueOf(4),false); assert.equal(calls,2);
});

test('hierarchy location intersects multiple-parent descendants and reuses equivalent positions', () => {
  const {top,bottom,a,b,c} = diamond();
  const ancestors: ReadonlyMap<string,ReadonlySet<string>> = new Map([
    ['top',new Set(['top'])],['a',new Set(['top','a'])],['b',new Set(['top','b'])],
    ['c',new Set(['top','a','b','c','same'])],['same',new Set(['top','a','b','c','same'])],
    ['new',new Set(['top','a','b','new'])],['bottom',new Set(['top','a','b','c','same','new','bottom'])]
  ]);
  const relation = {doesSubsume:(parent:string,child:string) => ancestors.get(child)?.has(parent) ?? false};
  const position = findPosition(relation,'new',top,bottom);
  assert.deepEqual(new Set(position.parentNodes),new Set([a,b])); assert.deepEqual(new Set(position.childNodes),new Set([bottom]));
  assert.equal(a.childNodes.has(position),false);
  assert.equal(findPosition(relation,'same',top,bottom),c);
});

test('generic hierarchy search consumes a single-use start iterable once', () => {
  function* seeds() { yield 1; }
  assert.deepEqual(search({getSuccessorElements:(value:number) => value < 3 ? [value+1] : [],getPredecessorElements:value => value > 1 ? [value-1] : [],trueOf:() => true},seeds(),null),new Set([3]));
});
