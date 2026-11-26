import type { Topic } from './types';
import { gFrame, lcrs, terminology } from '#lib/ds/gtree.ts';

const T = {
	id: 'A',
	children: [
		{
			id: 'B',
			children: [
				{ id: 'E', children: [] },
				{ id: 'F', children: [] }
			]
		},
		{ id: 'C', children: [] },
		{
			id: 'D',
			children: [
				{ id: 'G', children: [] },
				{ id: 'H', children: [] },
				{ id: 'I', children: [] }
			]
		}
	]
};

export const trees: Topic = {
	id: 'trees',
	title: 'Trees',
	short: 'Tree',
	section: 'Trees',
	glyph: '⋔',
	blurb:
		'**Hierarchical**, non-linear structure: a connected acyclic graph with a distinguished root.',
	slides: [
		{
			title: 'Tree',
			kicker: 'Definition',
			lead: 'A **tree** is a non-linear, hierarchical data structure: a finite set of **nodes** connected by **edges** such that there is one distinguished **root** and every other node has **exactly one parent**.',
			blocks: [
				{
					type: 'bullets',
					title: 'Equivalent characterisations',
					items: [
						'**Recursive**: a tree is empty, or a root with zero or more disjoint **subtrees**, each itself a tree.',
						'**Graph-theoretic**: a connected, **acyclic**, undirected graph (a rooted tree picks one vertex as root).',
						'n nodes ⇒ exactly **n − 1 edges**, and a **unique path** between any two nodes.'
					]
				},
				{
					type: 'callout',
					tone: 'info',
					title: 'Why trees?',
					text: 'Hierarchies (file systems, DOM, org charts) and **fast search**: a balanced tree with branching factor b reaches n keys in **O(log_b n)** levels.'
				}
			],
			figure: () => gFrame(T, 'A rooted tree with 9 nodes and 8 edges.', { levels: true }),
			minW: 460,
			minH: 280
		},
		{
			title: 'Terminology',
			kicker: 'Vocabulary',
			lead: 'Step through each term — the relevant nodes and edges are highlighted on the tree.',
			viz: terminology,
			minW: 520,
			minH: 320
		},
		{
			title: 'Properties',
			kicker: 'Facts to know',
			blocks: [
				{
					type: 'formula',
					title: 'Counting',
					items: [
						['Edges in a tree of n nodes', 'n − 1'],
						['Degree of a tree', 'max over nodes of deg(v)'],
						['Max nodes, degree d, height h', '(d^h+1^ − 1) / (d − 1)'],
						['Height of a single node', '0   (empty tree: −1)'],
						['Sum of degrees', 'n − 1   (each edge counted once, at its parent)']
					]
				},
				{
					type: 'defs',
					title: 'Kinds of trees',
					items: [
						['General / n-ary tree', 'Any number of children per node.'],
						['Binary tree', 'At most two children, distinguished as **left** and **right**.'],
						['Ordered tree', 'The children of every node have a defined left-to-right order.'],
						['Forest', 'A disjoint collection of trees (remove the root of a tree → a forest).']
					]
				}
			]
		},
		{
			title: 'Representing general trees',
			kicker: 'Implementation',
			lead: 'A node in an n-ary tree has a *variable* number of children. The **left-child right-sibling** (LCRS) representation turns any tree into a binary tree.',
			blocks: [
				{
					type: 'cards',
					cols: 1,
					items: [
						{
							title: 'Array / list of children',
							text: 'Each node holds a dynamic array of child references. Direct child indexing; overhead per node.'
						},
						{
							title: 'Left-child right-sibling',
							text: 'Two fixed references: `firstChild` and `nextSibling`. Uniform node size; finding the k-th child is O(k).'
						},
						{
							title: 'Parent array',
							text: '`parent[i]` = index of i’s parent (root: −1). Compact; used by **union-find**. Finding children costs O(n).'
						}
					]
				}
			],
			viz: lcrs,
			minW: 480,
			minH: 300
		},
		{
			title: 'Applications & facts',
			kicker: 'In practice',
			blocks: [
				{
					type: 'cards',
					cols: 3,
					items: [
						{
							tag: 'Use',
							title: 'File systems',
							text: 'Directories are internal nodes, files are leaves; paths are root-to-node paths.'
						},
						{
							tag: 'Use',
							title: 'DOM / XML / JSON',
							text: 'Documents parsed into element trees and traversed by renderers and selectors.'
						},
						{
							tag: 'Use',
							title: 'Compilers',
							text: '**Parse trees** and **abstract syntax trees** (AST) represent program structure.'
						},
						{
							tag: 'Use',
							title: 'Search structures',
							text: 'BST, AVL, Red-Black, B-trees and tries support ordered search.'
						},
						{
							tag: 'Use',
							title: 'Decision trees',
							text: 'Machine-learning classifiers and game trees (minimax).'
						},
						{
							tag: 'Use',
							title: 'Networking',
							text: '**Spanning trees** for loop-free routing (STP), multicast trees.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'**Cayley’s formula**: there are nⁿ⁻² distinct labelled (unrooted) trees on n vertices.',
						'Adding any edge to a tree creates exactly **one cycle**; removing any edge disconnects it.',
						'Traversals generalise: pre-order and post-order exist for any tree; in-order is only natural for binary trees.',
						'Computer-science trees are drawn **upside down** — root at the top, leaves at the bottom.'
					]
				}
			]
		}
	]
};
