import type { Topic } from './types';
import { LLViz } from '#lib/ds/ll.ts';
import { randInt } from '#lib/ds/core.ts';

const L = (vals: number[] = [12, 7, 31, 5], o: ConstructorParameters<typeof LLViz>[1] = {}) =>
	new LLViz(vals, o);

export const linkedList: Topic = {
	id: 'linked-list',
	title: 'Linked List',
	short: 'List',
	section: 'Linear structures',
	glyph: '→→',
	blurb: 'A **linear** sequence of nodes ordered by references; O(1) splicing, O(n) access.',
	slides: [
		{
			title: 'Linked list',
			kicker: 'Definition',
			lead: 'A **linked list** is a linear collection of nodes in which each node stores an element and a **reference to the next node**. The logical order is defined by the references; the list is accessed through a `head` pointer and ends at `NULL`.',
			blocks: [
				{
					type: 'defs',
					items: [
						['head', 'External reference to the first node (`NULL` ⇔ empty list).'],
						['tail', 'Optional reference to the last node — makes append O(1).'],
						['NULL terminator', 'The last node’s `next` is `NULL` (∅).'],
						[
							'Sequential access',
							'The k-th element is reached only by following k references: **no random access**.'
						]
					]
				},
				{
					type: 'badges',
					items: [
						['Access', 'O(n)'],
						['Insert at head', 'O(1)'],
						['Space', 'O(n)']
					]
				}
			],
			figure: () =>
				L([12, 7, 31, 5], { captions: true, showTail: true }).frame({
					caption: 'Singly linked list: head → 12 → 7 → 31 → 5 → NULL'
				}),
			minW: 560,
			minH: 200
		},
		{
			title: 'Types of linked lists',
			kicker: 'Variants',
			lead: 'The variants differ in **how many references** each node has and whether the chain is **closed**.',
			blocks: [
				{
					type: 'cards',
					cols: 1,
					items: [
						{
							title: 'Singly linked list (SLL)',
							text: 'One `next` reference per node. Forward traversal only.'
						},
						{
							title: 'Doubly linked list (DLL)',
							text: '`prev` and `next` per node. Bidirectional traversal; delete a known node in O(1).'
						},
						{
							title: 'Circular linked list (CLL)',
							text: 'The last node references the first (`tail.next = head`). No NULL; any node can be the entry point.'
						}
					]
				}
			],
			viz: () => [
				{
					label: 'Singly',
					anim: {
						frames: [
							L([12, 7, 31, 5]).frame({
								caption: 'Singly linked: each node knows only its **successor**.'
							})
						]
					}
				},
				{
					label: 'Doubly',
					anim: {
						frames: [
							L([12, 7, 31, 5], { kind: 'doubly', showTail: true }).frame({
								caption:
									'Doubly linked: each node knows its **predecessor and successor**; `head.prev = tail.next = NULL`.'
							})
						]
					}
				},
				{
					label: 'Circular',
					anim: {
						frames: [
							L([12, 7, 31, 5], { kind: 'circular' }).frame({
								caption: 'Circular singly linked: `tail.next = head`, so the chain has **no end**.'
							})
						]
					}
				}
			],
			steps: false,
			minW: 640,
			minH: 240
		},
		{
			title: 'Traversal & search',
			kicker: 'Operation',
			lead: 'A cursor `cur` starts at `head` and follows `next` until `NULL`. This **linear scan** is the basis of search, length, print and positional access.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Traverse', 'Θ(n)'],
						['Search (worst)', 'O(n)'],
						['Aux. space', 'O(1)']
					]
				}
			],
			viz: () => [
				{ label: 'Traverse', anim: L().traverse() },
				{ label: 'search(31)', anim: L().search(31) },
				{ label: 'search(9) — miss', anim: L().search(9) }
			],
			minW: 560
		},
		{
			title: 'Insertion at the head',
			kicker: 'Operation',
			lead: 'The cheapest insertion: two pointer assignments, independent of the list length.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(1)'],
						['Space', 'O(1)']
					]
				},
				{
					type: 'callout',
					tone: 'tip',
					title: 'Stack connection',
					text: 'Insert-at-head + delete-at-head on a singly linked list is exactly a **linked stack** (push / pop).'
				}
			],
			viz: () => L().insertHead(40),
			minW: 640
		},
		{
			title: 'Insertion at the tail',
			kicker: 'Operation',
			lead: 'Appending needs the **last node**. Without a `tail` reference it must be found by traversal.',
			blocks: [
				{
					type: 'badges',
					items: [
						['No tail ref', 'O(n)'],
						['With tail ref', 'O(1)']
					]
				}
			],
			viz: () => [
				{ label: 'Traverse to the end', anim: L().insertTail(40) },
				{
					label: 'Using a tail pointer',
					anim: L([12, 7, 31, 5], { showTail: true }).insertTail(40, true)
				}
			],
			minW: 680
		},
		{
			title: 'Insertion at a position',
			kicker: 'Operation',
			lead: 'To insert at index `k`, stop at the **predecessor** (index `k − 1`) and splice the new node in.',
			blocks: [
				{
					type: 'callout',
					tone: 'warn',
					title: 'Order of assignments',
					text: 'Set `new.next ← prev.next` **before** `prev.next ← new`. Reversing them loses the reference to the rest of the list.'
				},
				{
					type: 'badges',
					items: [
						['Find position', 'O(k)'],
						['Splice', 'O(1)']
					]
				}
			],
			viz: () => L().insertAt(2, 19),
			minW: 640
		},
		{
			title: 'Deletion',
			kicker: 'Operation',
			lead: 'Deleting a node means making its predecessor **bypass** it, then deallocating it. A singly linked list needs the predecessor, so a trailing `prev` pointer is kept during the search.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Delete head', 'O(1)'],
						['Delete by key', 'O(n)'],
						['Delete given node (DLL)', 'O(1)']
					]
				}
			],
			viz: () => [
				{ label: 'delete(31)', anim: L().deleteVal(31) },
				{ label: 'delete head (12)', anim: L().deleteVal(12) }
			],
			minW: 640
		},
		{
			title: 'Doubly linked list operations',
			kicker: 'Operation',
			lead: 'Every node carries `prev` and `next`. Insertion and deletion update **up to four** references, but no predecessor search is needed when the node is known.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'Insertion between `a` and `b`: `new.prev ← a`, `new.next ← b`, `b.prev ← new`, `a.next ← new`.',
						'Deletion of `x`: `x.prev.next ← x.next`, `x.next.prev ← x.prev`.',
						'Cost: one extra pointer per node (**O(n)** extra space).'
					]
				}
			],
			viz: () => [
				{ label: 'insertAt(2, 19)', anim: L([12, 7, 31, 5], { kind: 'doubly' }).insertAt(2, 19) },
				{ label: 'delete(31)', anim: L([12, 7, 31, 5], { kind: 'doubly' }).deleteVal(31) }
			],
			minW: 720
		},
		{
			title: 'Circular linked list',
			kicker: 'Operation',
			lead: 'With `tail.next = head` there is no `NULL`. Traversal must stop when it **returns to the starting node**, and updates at the head must also fix the tail’s reference.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'Implementations often keep only a `last` pointer: `last.next` *is* the head, so both ends are O(1).',
						'Natural model for **round-robin** scheduling and circular buffers.'
					]
				}
			],
			viz: () => [
				{ label: 'Traverse', anim: L([12, 7, 31, 5], { kind: 'circular' }).traverse() },
				{ label: 'Insert at head', anim: L([12, 7, 31, 5], { kind: 'circular' }).insertHead(40) },
				{ label: 'Delete head', anim: L([12, 7, 31, 5], { kind: 'circular' }).deleteVal(12) }
			],
			minW: 640,
			minH: 260
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'table',
					head: ['Operation', 'Singly', 'Doubly', 'Array (for contrast)'],
					rows: [
						['Access k-th element', 'O(n)', 'O(n)', 'O(1)'],
						['Search', 'O(n)', 'O(n)', 'O(n) · O(log n) if sorted'],
						['Insert at head', 'O(1)', 'O(1)', 'O(n)'],
						['Insert at tail', 'O(1) with tail · O(n) without', 'O(1)', 'O(1) amortised'],
						['Insert after a known node', 'O(1)', 'O(1)', 'O(n)'],
						['Delete head', 'O(1)', 'O(1)', 'O(n)'],
						['Delete tail', 'O(n)', 'O(1)', 'O(1)'],
						['Delete a known node', 'O(n) (need predecessor)', 'O(1)', 'O(n)'],
						['Extra space', 'n pointers', '2n pointers', 'none (may over-allocate)']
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
					cols: 3,
					items: [
						{
							tag: 'Use',
							title: 'Stacks & queues',
							text: 'Unbounded linked stack (insert/delete at head) and queue (insert at tail, delete at head).'
						},
						{
							tag: 'Use',
							title: 'Hash tables',
							text: '**Separate chaining**: each bucket is a linked list of colliding keys.'
						},
						{
							tag: 'Use',
							title: 'LRU cache',
							text: 'Doubly linked list + hash map: move-to-front and evict-from-tail in O(1).'
						},
						{
							tag: 'Use',
							title: 'Polynomials & sparse data',
							text: 'Store only non-zero terms / entries as nodes.'
						},
						{
							tag: 'Use',
							title: 'Undo / browser history',
							text: 'Doubly linked navigation backward and forward.'
						},
						{
							tag: 'Impl',
							title: 'Sentinel nodes',
							text: 'A dummy head (and tail) removes the empty-list and head special cases.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'**Floyd’s cycle detection** (tortoise and hare) finds a cycle in O(n) time and O(1) space.',
						'Reversing a singly linked list in place needs only three pointers: `prev`, `cur`, `next`.',
						'**Merge sort** is the preferred sort for linked lists: O(n log n) with O(1) extra space for merging (no random access needed).',
						'A **skip list** adds express lanes of forward pointers to a sorted list, giving expected O(log n) search.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Run operations on a singly or doubly linked list. Leave the key empty for a random value.',
			play: (['singly', 'doubly', 'circular'] as const).map((kind) => ({
				label: kind[0].toUpperCase() + kind.slice(1),
				make: () => {
					const v = new LLViz([12, 7, 31], { kind, showTail: kind !== 'circular' });
					return {
						frame: () => v.frame({ caption: 'Current list.' }),
						random: () => randInt(1, 99),
						minW: 640,
						minH: 260,
						ops: [
							{
								id: 'h',
								label: 'Insert head',
								arg: true,
								primary: true,
								run: (k: number) => v.insertHead(k)
							},
							{
								id: 't',
								label: 'Insert tail',
								arg: true,
								run: (k: number) => v.insertTail(k, kind !== 'circular')
							},
							{ id: 'd', label: 'Delete', arg: true, run: (k: number) => v.deleteVal(k) },
							{ id: 's', label: 'Search', arg: true, run: (k: number) => v.search(k) },
							{ id: 'tr', label: 'Traverse', run: () => v.traverse() }
						]
					};
				}
			}))
		}
	]
};
