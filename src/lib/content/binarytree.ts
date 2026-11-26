import type { Topic } from './types';
import { arrayRep, binaryTypes, dfsTraversal, levelOrder } from '#lib/ds/binary.ts';
import { fromLevel, treeFrame } from '#lib/ds/tree.ts';

export const binaryTree: Topic = {
	id: 'binary-tree',
	title: 'Binary Trees',
	short: 'Binary',
	section: 'Trees',
	glyph: 'ᛘ',
	blurb: 'Every node has **at most two** children, a **left** and a **right** subtree.',
	slides: [
		{
			title: 'Binary tree',
			kicker: 'Definition',
			lead: 'A **binary tree** is either **empty**, or a node called the **root** together with two disjoint binary trees: the **left subtree** and the **right subtree**. Each node therefore has **degree ≤ 2**, and the two children are **ordered** (left ≠ right).',
			blocks: [
				{
					type: 'formula',
					title: 'Properties (height h, n nodes, root at level 0)',
					items: [
						['Max nodes at level l', '2^l^'],
						['Max nodes in height h', '2^h+1^ − 1'],
						['Min height for n nodes', '⌈log₂(n + 1)⌉ − 1'],
						['Max height for n nodes', 'n − 1   (degenerate)'],
						['Leaves vs degree-2 nodes', 'n₀ = n₂ + 1'],
						['NULL child pointers', 'n + 1']
					]
				}
			],
			figure: () =>
				treeFrame(fromLevel([1, 2, 3, 4, 5, 6, null, null, 7]), {
					layout: 'slots',
					caption: 'Each node has a left and/or right child (or neither).'
				}),
			minW: 440,
			minH: 260
		},
		{
			title: 'Types of binary trees',
			kicker: 'Classification',
			lead: 'Shape classes matter because they bound the **height**, and height bounds the cost of every operation.',
			viz: binaryTypes,
			minW: 520,
			minH: 300
		},
		{
			title: 'Depth-first traversals',
			kicker: 'Operation',
			lead: 'A **traversal** visits every node exactly once. The three DFS orders differ only in **when** the node is visited relative to its subtrees.',
			blocks: [
				{
					type: 'defs',
					items: [
						['Pre-order (NLR)', 'Node, Left, Right — copies a tree, prefix (Polish) notation.'],
						['In-order (LNR)', 'Left, Node, Right — **sorted order** in a BST, infix notation.'],
						[
							'Post-order (LRN)',
							'Left, Right, Node — deletes / frees a tree, postfix (RPN), directory sizes.'
						]
					]
				},
				{
					type: 'badges',
					items: [
						['Time', 'Θ(n)'],
						['Space', 'O(h) stack']
					]
				}
			],
			viz: () => [
				{ label: 'Pre-order', anim: dfsTraversal('pre') },
				{ label: 'In-order', anim: dfsTraversal('in') },
				{ label: 'Post-order', anim: dfsTraversal('post') }
			],
			minW: 520,
			minH: 360
		},
		{
			title: 'Level-order traversal',
			kicker: 'Operation',
			lead: '**Breadth-first** traversal visits nodes level by level, left to right, using a **FIFO queue** instead of recursion.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'Θ(n)'],
						['Space', 'O(w)']
					]
				},
				{
					type: 'callout',
					tone: 'tip',
					title: 'Stack vs queue',
					text: 'Replace the queue by a **stack** (pushing right before left) and the same loop produces **pre-order**.'
				}
			],
			viz: levelOrder,
			minW: 520,
			minH: 380
		},
		{
			title: 'Representations',
			kicker: 'Implementation',
			lead: 'Binary trees are stored either **explicitly** with child pointers or **implicitly** in an array by level-order index.',
			blocks: [
				{
					type: 'table',
					head: ['', 'Linked (pointers)', 'Array (sequential)'],
					rows: [
						['Node layout', '`left | key | right` (+ `parent`)', 'index i only'],
						['Find children', 'follow pointers', '`2i + 1`, `2i + 2`'],
						['Find parent', 'needs a `parent` field', '`⌊(i − 1) / 2⌋`'],
						['Space', 'n nodes + 2n pointers', 'up to 2^h+1^ − 1 slots'],
						['Best for', 'any shape, dynamic updates', 'complete trees (heaps)']
					]
				}
			],
			viz: arrayRep,
			minW: 520,
			minH: 360
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{ op: 'Traversal (any order)', avg: 'Θ(n)', worst: 'Θ(n)' },
						{
							op: 'Search (unordered binary tree)',
							avg: 'O(n)',
							worst: 'O(n)',
							note: 'no ordering ⇒ may need to visit every node'
						},
						{ op: 'Insert (at a known free child)', avg: 'O(1)', worst: 'O(1)' },
						{ op: 'Height / size computation', avg: 'Θ(n)', worst: 'Θ(n)' },
						{
							op: 'Recursive traversal stack',
							avg: 'O(log n)',
							worst: 'O(n)',
							note: 'O(h): balanced vs degenerate'
						}
					],
					space:
						'**O(n)** nodes. Morris traversal achieves in-order with **O(1)** extra space by temporarily threading the tree.'
				}
			]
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
							title: 'Expression trees',
							text: 'Operators internal, operands leaves; post-order evaluates, in-order prints infix.'
						},
						{
							tag: 'Use',
							title: 'Huffman coding',
							text: 'Optimal prefix codes: left edge = 0, right edge = 1.'
						},
						{
							tag: 'Use',
							title: 'Binary search trees',
							text: 'Add an ordering invariant → O(h) search.'
						},
						{
							tag: 'Use',
							title: 'Heaps',
							text: 'Complete binary tree in an array → priority queues, heapsort.'
						},
						{
							tag: 'Use',
							title: 'Decision / game trees',
							text: 'Yes/no branching; minimax with α-β pruning.'
						},
						{
							tag: 'Use',
							title: 'Syntax trees',
							text: 'Binary operators in compilers and calculators.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'The number of structurally different binary trees with n nodes is the **Catalan number** Cₙ = (2n choose n) / (n + 1): 1, 1, 2, 5, 14, 42…',
						'A tree is uniquely determined by its **in-order + pre-order** (or in-order + post-order) sequences, but not by pre-order + post-order alone.',
						'In any binary tree, **n₀ = n₂ + 1**: leaves outnumber two-child nodes by exactly one.',
						'A **threaded binary tree** reuses its n + 1 NULL pointers to point to in-order predecessors/successors.'
					]
				}
			]
		}
	]
};
