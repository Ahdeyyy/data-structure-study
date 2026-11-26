import type { Topic } from './types';
import { bstViz, degenerate, BSTViz } from '#lib/ds/bst.ts';
import { bstFrom, inorder, treeFrame } from '#lib/ds/tree.ts';
import { randInt } from '#lib/ds/core.ts';

const BASE = [50, 30, 70, 20, 40, 60, 80, 35, 65];

export const bst: Topic = {
	id: 'bst',
	title: 'Binary Search Tree',
	short: 'BST',
	section: 'Trees',
	glyph: '<>',
	blurb: 'Binary tree with the **ordering invariant** left < node < right → search in O(h).',
	slides: [
		{
			title: 'Binary Search Tree (BST)',
			kicker: 'Definition',
			lead: 'A **binary search tree** is a binary tree in which every node `x` satisfies the **BST property**: all keys in `x.left` are **less than** `x.key`, and all keys in `x.right` are **greater than** `x.key`.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'The property holds **recursively** — every subtree is itself a BST.',
						'An **in-order traversal** visits keys in **ascending sorted order** (notice the x-axis of the diagram).',
						'Each comparison discards one subtree, so operations cost **O(h)** where `h` is the height.',
						'`h` ranges from **⌊log₂ n⌋** (balanced) to **n − 1** (degenerate).'
					]
				},
				{
					type: 'badges',
					items: [
						['Search', 'O(h)'],
						['Insert', 'O(h)'],
						['Delete', 'O(h)'],
						['Space', 'O(n)']
					]
				}
			],
			figure: () => {
				const r = bstFrom(BASE);
				const ord = inorder(r)
					.map((n) => n.key)
					.join(' < ');
				return treeFrame(r, { caption: `In-order: ${ord}` });
			}
		},
		{
			title: 'Search',
			kicker: 'Operation',
			lead: 'Start at the root; at each node compare and descend into **one** subtree. The number of comparisons is at most **h + 1**.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Average', 'O(log n)'],
						['Worst', 'O(n)'],
						['Aux. space', 'O(1) iterative']
					]
				},
				{
					type: 'callout',
					tone: 'tip',
					title: 'Recursive vs iterative',
					text: 'The recursive form uses **O(h)** call-stack space; the iterative form uses **O(1)**.'
				}
			],
			viz: () => [
				{ label: 'Hit · search(65)', anim: bstViz(BASE).search(65) },
				{ label: 'Miss · search(45)', anim: bstViz(BASE).search(45) }
			]
		},
		{
			title: 'Insertion',
			kicker: 'Operation',
			lead: 'Insertion is an **unsuccessful search** followed by attaching a new **leaf** at the NULL pointer where the search ended.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Average', 'O(log n)'],
						['Worst', 'O(n)']
					]
				}
			],
			viz: () => bstViz(BASE).insert(45)
		},
		{
			title: 'Deletion — three cases',
			kicker: 'Operation',
			lead: 'Deletion must remove the node **and** preserve the BST property. The strategy depends on the node’s **degree** (number of children).',
			blocks: [
				{
					type: 'defs',
					items: [
						['Degree 0', 'Leaf → simply unlink it.'],
						['Degree 1', 'Bypass it: link its parent directly to its only child.'],
						[
							'Degree 2',
							'Replace it with its **in-order successor** (min of right subtree) or **predecessor** (max of left subtree), then delete that node — which has degree ≤ 1.'
						]
					]
				}
			],
			viz: () => [
				{ label: 'Leaf · delete(35)', anim: bstViz(BASE).delete(35) },
				{ label: 'One child · delete(40)', anim: bstViz(BASE).delete(40) },
				{ label: 'Two children · delete(50)', anim: bstViz(BASE).delete(50) }
			]
		},
		{
			title: 'Minimum & maximum',
			kicker: 'Operation',
			lead: 'The minimum is the **leftmost** node and the maximum is the **rightmost** node — follow one pointer type until it is NULL.',
			viz: () => bstViz(BASE).minmax()
		},
		{
			title: 'The degenerate case',
			kicker: 'Why balancing matters',
			lead: 'A plain BST has **no balancing guarantee**. Its shape depends entirely on insertion order.',
			blocks: [
				{
					type: 'callout',
					tone: 'warn',
					title: 'Worst case',
					text: 'Sorted (or reverse-sorted) input builds a chain of height **n − 1**: every operation becomes **O(n)**.'
				},
				{
					type: 'text',
					text: '**Self-balancing BSTs** (AVL, Red-Black) restructure with **rotations** after updates to keep `h = O(log n)`.'
				}
			],
			viz: () => degenerate([10, 20, 30, 40, 50, 60]),
			steps: false
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{ op: 'Search', best: 'O(1)', avg: 'O(log n)', worst: 'O(n)' },
						{ op: 'Insert', best: 'O(1)', avg: 'O(log n)', worst: 'O(n)' },
						{ op: 'Delete', best: 'O(1)', avg: 'O(log n)', worst: 'O(n)' },
						{ op: 'Min / Max', avg: 'O(log n)', worst: 'O(n)' },
						{ op: 'Successor / Predecessor', avg: 'O(log n)', worst: 'O(n)' },
						{ op: 'In-order traversal', avg: 'O(n)', worst: 'O(n)' }
					],
					space: '**O(n)** for nodes; recursion depth **O(h)**.'
				},
				{
					type: 'callout',
					tone: 'info',
					title: 'Average case',
					text: 'For keys inserted in **random order**, expected height is **≈ 2.99 · log₂ n**, so expected cost is O(log n).'
				}
			]
		},
		{
			title: 'Applications, implementation & facts',
			kicker: 'In practice',
			blocks: [
				{
					type: 'cards',
					cols: 3,
					items: [
						{
							tag: 'Use',
							title: 'Ordered maps / sets',
							text: 'Dictionary ADT supporting ordered iteration, floor/ceiling and range queries.'
						},
						{
							tag: 'Use',
							title: 'Range queries',
							text: 'Report all keys in `[a, b]` in O(h + k) for k results.'
						},
						{
							tag: 'Use',
							title: 'Foundation',
							text: 'Base of AVL, Red-Black, Splay and Treap trees, and of order-statistic trees.'
						},
						{
							tag: 'Impl',
							title: 'Linked nodes',
							text: 'Each node stores `key`, `left`, `right` (optionally `parent` for O(1) upward moves).'
						},
						{
							tag: 'Impl',
							title: 'Array (implicit)',
							text: 'Possible with index 2i+1 / 2i+2, but wastes space on sparse trees.'
						},
						{
							tag: 'Impl',
							title: 'Threaded BST',
							text: 'NULL pointers replaced by in-order predecessor/successor threads → stackless traversal.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'The number of structurally distinct BSTs on n keys is the **Catalan number** Cₙ = (2n)! / ((n+1)! n!).',
						'In-order traversal of a BST is an **O(n)** way to sort, so building a BST from n keys costs **Ω(n log n)** comparisons.',
						'Hibbard deletion (successor replacement) repeated randomly makes trees drift to height **≈ √n**.',
						'Java’s `TreeMap` and C++’s `std::map` are BSTs — balanced as Red-Black trees.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert, delete and search your own keys. Leave the key field empty for a random key.',
			play: [
				{
					label: 'BST',
					make: () => {
						const v = new BSTViz(bstFrom([50, 30, 70, 20, 40, 60, 80]));
						return {
							frame: () => v.frame('Current tree. Pick an operation.'),
							random: () => randInt(1, 99),
							ops: [
								{ id: 'ins', label: 'Insert', arg: true, primary: true, run: (k) => v.insert(k) },
								{ id: 'del', label: 'Delete', arg: true, run: (k) => v.delete(k) },
								{ id: 'find', label: 'Search', arg: true, run: (k) => v.search(k) },
								{ id: 'mm', label: 'Min / Max', run: () => v.minmax() }
							]
						};
					}
				}
			]
		}
	]
};
