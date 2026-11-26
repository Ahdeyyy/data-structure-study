import type { Topic } from './types';
import { nodes } from './nodes.ts';
import { linkedList } from './linkedlist.ts';
import { stack } from './stack.ts';
import { queue } from './queue.ts';
import { trees } from './trees.ts';
import { binaryTree } from './binarytree.ts';
import { bst } from './bst.ts';
import { avl } from './avl.ts';
import { rbt } from './rbt.ts';
import { heap, minmaxHeap, priorityQueue } from './heaps.ts';
import { mway, btree, bplus } from './multiway.ts';

export const sections = [
	'Foundations',
	'Linear structures',
	'Trees',
	'Balanced search trees',
	'Heaps & priority queues',
	'Multiway trees'
];

/** teaching order: each topic only depends on the ones before it */
export const topics: Topic[] = [
	nodes,
	linkedList,
	stack,
	queue,
	trees,
	binaryTree,
	bst,
	avl,
	rbt,
	heap,
	minmaxHeap,
	priorityQueue,
	mway,
	btree,
	bplus
];
