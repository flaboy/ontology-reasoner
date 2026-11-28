import {Graph} from '../../lib/graph/Graph.mjs';
import {SetFactory} from '../../lib/blocking/SetFactory.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
const graph=new Graph<number>();
graph.addEdge(1,2);
// @ts-expect-error negative type oracle: graph elements are numbers
 graph.addEdge('invalid',2);
// @ts-expect-error negative type oracle: read-only successors need explicit mutableSuccessors
 graph.getSuccessors(1).add(3);
const labels=new SetFactory<string>();
// @ts-expect-error negative type oracle: label elements must match the factory generic
 labels.getSet([1]);
const dependencies=new DependencySetFactory();
// @ts-expect-error negative type oracle: branching levels are numbers
 dependencies.addBranchingPoint(dependencies.emptySet(),'invalid');
