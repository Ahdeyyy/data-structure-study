import type { Topic } from './types';
import { AVLViz, avlCase, avlFrom } from '#lib/ds/avl.ts';
import { randInt } from '#lib/ds/core.ts';

export const avl: Topic = {
	id: 'avl',
	title: 'AVL Tree',
	short: 'AVL',
	section: 'Balanced search trees',
	glyph: '±1',
	blurb:
		'Self-balancing BST: every node’s **balance factor ∈ {−1, 0, +1}**, restored by rotations.',
	slides: [
		{
			title: 'AVL tree',
			kicker: 'Definition',
			lead: 'An **AVL tree** (Adelson-Velsky & Landis, 1962) is a **height-balanced binary search tree**: for every node, the heights of its left and right subtrees differ by **at most one**.',
			blocks: [
				{
					type: 'formula',
					items: [
						['Balance factor', 'bf(x) = height(x.left) − height(x.right)'],
						['AVL invariant', 'bf(x) ∈ {−1, 0, +1} for every node'],
						['Height bound', 'h < 1.4405 · log₂(n + 2) − 0.328'],
						['Height of NULL', '−1']
					]
				},
				{
					type: 'text',
					text: 'The numbers next to each node are its **balance factors**. Positive = left-heavy, negative = right-heavy.'
				},
				{
					type: 'badges',
					items: [
						['Search', 'O(log n)'],
						['Insert', 'O(log n)'],
						['Delete', 'O(log n)']
					]
				}
			],
			figure: () =>
				avlFrom([40, 20, 60, 10, 30, 50, 70, 25, 65]).frame('A valid AVL tree — every |bf| ≤ 1.'),
			minW: 480,
			minH: 260
		},
		{
			title: 'Rotations',
			kicker: 'Rebalancing primitive',
			lead: 'A **rotation** is an O(1) local restructuring that changes the shape (and heights) of a subtree while **preserving the in-order sequence** — so the BST property is never broken.',
			blocks: [
				{
					type: 'defs',
					items: [
						['LL → right rotation', 'Inserted into the left subtree of the left child.'],
						['RR → left rotation', 'Inserted into the right subtree of the right child.'],
						[
							'LR → left-right',
							'Inserted into the **right** subtree of the left child: rotate left at the child, then right at the pivot.'
						],
						['RL → right-left', 'Mirror image of LR.']
					]
				},
				{
					type: 'callout',
					tone: 'key',
					title: 'Watch the subtree move',
					text: 'In a single rotation the middle subtree (keys between the two rotating nodes) changes parent — that is the only pointer besides the two nodes themselves.'
				}
			],
			viz: () => [
				{ label: 'LL', anim: avlCase([40, 20, 50, 10, 30], 5, 'LL') },
				{ label: 'RR', anim: avlCase([20, 10, 40, 30, 50], 60, 'RR') },
				{ label: 'LR', anim: avlCase([40, 20, 50, 10, 30], 25, 'LR') },
				{ label: 'RL', anim: avlCase([20, 10, 40, 30, 50], 35, 'RL') }
			],
			minW: 420,
			minH: 300
		},
		{
			title: 'Insertion',
			kicker: 'Operation',
			lead: 'Insert as in a BST, then walk back toward the root updating heights. The **first** unbalanced ancestor is fixed with one single or double rotation — after which the whole tree is balanced.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Rotations', '≤ 1 (single or double)']
					]
				}
			],
			viz: () => [
				{ label: 'insert 10, 20, 30', anim: new AVLViz(null).insertAll([10, 20, 30]) },
				{
					label: '… then 40, 50, 25',
					anim: (() => {
						const v = avlFrom([10, 20, 30]);
						return v.insertAll([40, 50, 25]);
					})()
				}
			],
			minW: 420,
			minH: 300
		},
		{
			title: 'Deletion',
			kicker: 'Operation',
			lead: 'Delete as in a BST, then retrace from the parent of the removed position. Unlike insertion, a rotation may **shorten** the subtree, so imbalance can propagate: up to **O(log n)** rotations.',
			blocks: [
				{
					type: 'callout',
					tone: 'info',
					title: 'Choosing the case',
					text: 'At pivot `z` with taller child `y`: if bf(y) has the same sign as bf(z) (or is 0) → single rotation; otherwise → double rotation.'
				}
			],
			viz: () => [
				{ label: 'delete(10) → RR', anim: avlFrom([30, 10, 40, 50]).delete(10) },
				{ label: 'delete(60) → LR', anim: avlFrom([40, 20, 60, 30]).delete(60) },
				{
					label: 'delete(40) — two children',
					anim: avlFrom([40, 20, 60, 10, 30, 50, 70, 5]).delete(40)
				}
			],
			minW: 420,
			minH: 300
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{ op: 'Search', avg: 'O(log n)', worst: 'O(log n)' },
						{
							op: 'Insert',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'at most one (single or double) rotation'
						},
						{ op: 'Delete', avg: 'O(log n)', worst: 'O(log n)', note: 'up to O(log n) rotations' },
						{ op: 'Rotation', avg: 'O(1)', worst: 'O(1)' },
						{ op: 'Min / Max / Successor', avg: 'O(log n)', worst: 'O(log n)' }
					],
					space: '**O(n)**, plus a height (or 2-bit balance factor) field per node.'
				},
				{
					type: 'table',
					title: 'AVL vs Red-Black',
					head: ['', 'AVL', 'Red-Black'],
					rows: [
						['Balance', 'strict: |bf| ≤ 1', 'loose: longest path ≤ 2 × shortest'],
						['Height', '≤ 1.44 log₂ n', '≤ 2 log₂(n + 1)'],
						['Lookups', 'faster (shallower)', 'slightly slower'],
						['Rotations per delete', 'O(log n)', '≤ 3'],
						['Best for', 'read-heavy workloads', 'write-heavy workloads']
					]
				}
			]
		},
		{
			title: 'Applications, implementation & facts',
			kicker: 'In practice',
			blocks: [
				{
					type: 'cards',
					cols: 2,
					items: [
						{
							tag: 'Use',
							title: 'Lookup-intensive indexes',
							text: 'In-memory dictionaries, symbol tables and databases where searches dominate updates.'
						},
						{
							tag: 'Use',
							title: 'Ordered sets with guarantees',
							text: 'Worst-case O(log n) range queries, rank/select (with subtree sizes).'
						},
						{
							tag: 'Impl',
							title: 'Store height',
							text: 'Each node keeps `height`; `bf` is computed on demand. Simplest to reason about.'
						},
						{
							tag: 'Impl',
							title: 'Store balance factor',
							text: 'Only 2 bits per node (−1, 0, +1); update rules are trickier but memory is minimal.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'The AVL tree was the **first** self-balancing BST ever published.',
						'The sparsest AVL tree of height h is a **Fibonacci tree**: N(h) = N(h − 1) + N(h − 2) + 1, which is where the 1.44 log₂ n bound comes from (1/log₂ φ ≈ 1.44).',
						'Every AVL tree can be coloured to be a valid **Red-Black tree**, but not vice versa.',
						'Rotations are also used by splay trees, treaps and Red-Black trees — they are the universal BST rebalancing tool.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert keys (try increasing sequences!) and watch the rotations keep the tree balanced. Balance factors are shown beside each node.',
			play: [
				{
					label: 'AVL',
					make: () => {
						const v = avlFrom([30, 20, 40]);
						return {
							frame: () => v.frame('Current AVL tree.'),
							random: () => randInt(1, 99),
							ops: [
								{
									id: 'ins',
									label: 'Insert',
									arg: true,
									primary: true,
									run: (k: number) => v.insert(k)
								},
								{ id: 'del', label: 'Delete', arg: true, run: (k: number) => v.delete(k) },
								{ id: 'find', label: 'Search', arg: true, run: (k: number) => v.search(k) }
							]
						};
					}
				}
			]
		}
	]
};
