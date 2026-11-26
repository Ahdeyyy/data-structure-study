import type { Topic } from './types';
import { RBViz, rbCase, rbFrom, rbProperties } from '#lib/ds/rbt.ts';
import { randInt } from '#lib/ds/core.ts';

export const rbt: Topic = {
	id: 'red-black',
	title: 'Red-Black Tree',
	short: 'RB',
	section: 'Balanced search trees',
	glyph: '●○',
	blurb: 'Self-balancing BST using one **colour bit** per node; height ≤ 2·log₂(n+1).',
	slides: [
		{
			title: 'Red-Black tree',
			kicker: 'Definition',
			lead: 'A **red-black tree** is a binary search tree in which every node carries a **colour** (red or black) and the colouring obeys five properties that keep the tree **approximately balanced**.',
			blocks: [
				{
					type: 'defs',
					items: [
						['P1', 'Every node is **red** or **black**.'],
						['P2', 'The **root** is black.'],
						['P3', 'Every leaf (**NIL**) is black.'],
						['P4', 'A red node has **two black children** (no red-red edge).'],
						[
							'P5',
							'All simple paths from a node to descendant NIL leaves contain the same number of black nodes — its **black-height** `bh(x)`.'
						]
					]
				},
				{
					type: 'callout',
					tone: 'key',
					title: 'Why it is balanced',
					text: 'P4 + P5 ⇒ no path is more than **twice** as long as any other ⇒ **h ≤ 2 log₂(n + 1)**.'
				}
			],
			figure: () =>
				rbFrom([20, 10, 30, 5, 15, 25, 40, 35]).frame('A red-black tree (NIL leaves omitted).'),
			minW: 460,
			minH: 260
		},
		{
			title: 'The five properties',
			kicker: 'Invariants',
			lead: 'Step through each property on a tree with explicit **NIL** sentinels.',
			viz: () => rbProperties([20, 10, 30, 5, 15, 25, 40]),
			minW: 480,
			minH: 300
		},
		{
			title: 'Insertion fix-up cases',
			kicker: 'Operation',
			lead: 'A new node is inserted **red**. The only property that can break is **P4** (red parent). The fix depends on the colour of the **uncle** (parent’s sibling).',
			blocks: [
				{
					type: 'defs',
					items: [
						[
							'Case 1 · uncle red',
							'**Recolour** parent and uncle black, grandparent red; continue from the grandparent.'
						],
						[
							'Case 2 · uncle black, triangle',
							'Rotate at the parent to turn the zig-zag into a straight line → Case 3.'
						],
						[
							'Case 3 · uncle black, line',
							'Rotate at the grandparent and **swap** the colours of parent and grandparent. Done.'
						]
					]
				}
			],
			viz: () => [
				{ label: 'Case 1', anim: rbCase(1) },
				{ label: 'Case 2 → 3', anim: rbCase(2) },
				{ label: 'Case 3', anim: rbCase(3) }
			],
			minW: 400,
			minH: 280
		},
		{
			title: 'Insertion sequence',
			kicker: 'Operation',
			lead: 'Watch recolourings and rotations while inserting 10, 20, 30, 15, 25, 5, 1.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Rotations', '≤ 2'],
						['Recolourings', 'O(log n)']
					]
				}
			],
			viz: () => new RBViz(null).insertAll([10, 20, 30, 15, 25, 5, 1]),
			minW: 440,
			minH: 300
		},
		{
			title: 'Deletion',
			kicker: 'Operation',
			lead: 'Delete as in a BST. If the node physically removed was **black**, one path is short of a black node: the node that took its place carries an **extra black** (“double black”). The fix-up looks at the **sibling** `w` and either pushes the extra black upward or eliminates it.',
			blocks: [
				{
					type: 'defs',
					items: [
						['Removed node red', 'Nothing to fix.'],
						[
							'Case 1 · w red',
							'Rotate at the parent + recolour → sibling becomes black (go to 2–4).'
						],
						[
							'Case 2 · w black, both children black',
							'Recolour w red; the double black moves up to the parent.'
						],
						['Case 3 · w black, near child red', 'Rotate at w + recolour → becomes Case 4.'],
						['Case 4 · w black, far child red', 'Rotate at the parent + recolour → **done**.']
					]
				},
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Rotations', '≤ 3']
					]
				}
			],
			viz: () => [
				{ label: 'Red leaf', anim: rbFrom([10, 20, 30, 40, 50, 60, 70, 80]).delete(80) },
				{ label: 'Case 1 → 2', anim: rbFrom([90, 20, 10, 30, 50, 70]).delete(10) },
				{ label: 'Case 2', anim: rbFrom([80, 10, 90, 70, 60, 20, 30, 40]).delete(80) },
				{ label: 'Case 3 → 4', anim: rbFrom([50, 90, 20, 60]).delete(20) },
				{ label: 'Case 4', anim: rbFrom([60, 20, 30, 70]).delete(20) },
				{ label: 'Two children', anim: rbFrom([20, 10, 30, 5, 15, 25, 40, 35]).delete(20) }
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
							note: '≤ 2 rotations; amortised O(1) restructuring'
						},
						{ op: 'Delete', avg: 'O(log n)', worst: 'O(log n)', note: '≤ 3 rotations' },
						{ op: 'Min / Max / Successor', avg: 'O(log n)', worst: 'O(log n)' },
						{ op: 'In-order traversal', avg: 'Θ(n)', worst: 'Θ(n)' }
					],
					space:
						'**O(n)** — just **1 extra bit** per node for the colour (often packed into a pointer’s low bit).'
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
							title: 'Standard libraries',
							text: 'C++ `std::map` / `std::set`, Java `TreeMap` / `TreeSet`, .NET `SortedDictionary`.'
						},
						{
							tag: 'Use',
							title: 'Linux kernel',
							text: 'The **CFS** scheduler orders runnable tasks by virtual runtime; also memory areas (VMAs) and epoll.'
						},
						{
							tag: 'Use',
							title: 'Java HashMap',
							text: 'Buckets with many collisions are converted from lists into red-black trees (“treeification”).'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'Red-black trees are an encoding of **2-3-4 trees** (B-trees of order 4): a black node with its red children forms one 2-3-4 node.',
						'Invented by **Rudolf Bayer** (1972) as “symmetric binary B-trees”; the red/black naming is due to **Guibas & Sedgewick** (1978).',
						'**Left-leaning red-black trees** (Sedgewick, 2008) restrict red links to the left, cutting the number of cases.',
						'Every red-black tree with n internal nodes has height **≤ 2 log₂(n + 1)**; a subtree rooted at x has at least **2^bh(x)^ − 1** internal nodes.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert and delete keys: watch recolourings, rotations and the double-black fix-up.',
			play: [
				{
					label: 'Red-Black',
					make: () => {
						const v = rbFrom([20, 10, 30]);
						return {
							frame: () => v.frame('Current red-black tree.'),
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
