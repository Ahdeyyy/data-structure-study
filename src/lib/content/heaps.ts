import type { Topic } from './types';
import { HeapViz, type Mode } from '#lib/ds/heap.ts';
import { randInt } from '#lib/ds/core.ts';

const H = (vals: number[], mode: Mode = 'max') => new HeapViz(vals, mode);
const MAXV = [90, 75, 80, 40, 60, 50, 35, 10, 25];
const MINV = [5, 12, 8, 30, 20, 15, 9, 41, 33];
const PQV: [number, string][] = [
	[9, 'IRQ'],
	[7, 'disk'],
	[8, 'net'],
	[3, 'log'],
	[5, 'ui'],
	[6, 'gc']
];

export const heap: Topic = {
	id: 'heap',
	title: 'Heaps',
	short: 'Heap',
	section: 'Heaps & priority queues',
	glyph: '△',
	blurb: '**Complete binary tree** + **heap-order** property, stored implicitly in an array.',
	slides: [
		{
			title: 'Heap',
			kicker: 'Definition',
			lead: 'A (binary) **heap** is a **complete binary tree** that satisfies the **heap-order property**: the key of every node *dominates* the keys of its children. It is stored **implicitly** in an array, with no pointers.',
			blocks: [
				{
					type: 'defs',
					items: [
						[
							'Shape property',
							'The tree is **complete**: all levels full except the last, filled left to right ⇒ height **⌊log₂ n⌋**.'
						],
						[
							'Heap-order property',
							'Max-heap: `A[parent(i)] ≥ A[i]`. Min-heap: `A[parent(i)] ≤ A[i]`.'
						],
						['Implicit storage', 'Level-order array; relatives found by index arithmetic.']
					]
				},
				{
					type: 'callout',
					tone: 'warn',
					title: 'Not a BST',
					text: 'There is **no** left/right ordering between siblings. A heap supports fast access to the extreme element only — searching for an arbitrary key is O(n).'
				}
			],
			figure: () =>
				H(MAXV).current('A max-heap shown as a tree and as the array that actually stores it.'),
			minW: 640,
			minH: 380
		},
		{
			title: 'Array ↔ tree mapping',
			kicker: 'How it works',
			lead: 'Because the tree is complete, level-order positions are dense, so parent and child indices are pure arithmetic (0-based).',
			blocks: [
				{
					type: 'formula',
					items: [
						['parent(i)', '⌊(i − 1) / 2⌋'],
						['left(i)', '2i + 1'],
						['right(i)', '2i + 2'],
						['leaves', 'indices ⌊n/2⌋ … n − 1'],
						['height', '⌊log₂ n⌋']
					]
				},
				{
					type: 'text',
					text: 'With 1-based arrays the formulas become `i/2`, `2i`, `2i + 1` — shifts in hardware.'
				}
			],
			viz: () => H(MAXV).mapping(),
			minW: 640,
			minH: 380
		},
		{
			title: 'Build-heap (heapify)',
			kicker: 'Operation',
			lead: '**Floyd’s algorithm** turns an arbitrary array into a heap by sifting down every internal node, **from the last internal node back to the root**.',
			blocks: [
				{
					type: 'callout',
					tone: 'key',
					title: 'Why O(n), not O(n log n)?',
					text: 'Most nodes are near the bottom: ≈ n/2 nodes sift 0 levels, n/4 sift 1, n/8 sift 2… Σ h·n/2^h+1^ = **O(n)**.'
				},
				{
					type: 'badges',
					items: [
						['Time', 'O(n)'],
						['Space', 'O(1)']
					]
				}
			],
			viz: () => [
				{ label: 'Max-heap', anim: H([10, 25, 35, 40, 60, 50, 80, 75, 90]).build() },
				{ label: 'Min-heap', anim: H([41, 33, 15, 30, 20, 12, 9, 8, 5], 'min').build() }
			],
			minW: 640,
			minH: 380
		},
		{
			title: 'Heapsort',
			kicker: 'Application',
			lead: 'Build a max-heap, then repeatedly swap the root (maximum) into the end of the array and shrink the heap by one. The array is sorted **in place**.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(n log n)'],
						['Extra space', 'O(1)'],
						['Stable', 'no']
					]
				},
				{
					type: 'text',
					text: 'Guaranteed O(n log n) in **every** case — no quicksort-style worst case — but poorer cache behaviour than quicksort in practice.'
				}
			],
			viz: () => H([35, 10, 80, 25, 60, 40, 90]).sort(),
			minW: 640,
			minH: 380
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{ op: 'peek (find-max / find-min)', avg: 'O(1)', worst: 'O(1)' },
						{
							op: 'insert (sift-up)',
							avg: 'O(1)',
							worst: 'O(log n)',
							note: 'average O(1): most new keys stay near the bottom'
						},
						{ op: 'extract root (sift-down)', avg: 'O(log n)', worst: 'O(log n)' },
						{ op: 'build-heap', avg: 'O(n)', worst: 'O(n)' },
						{
							op: 'increase / decrease key',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'given the index'
						},
						{ op: 'search arbitrary key', avg: 'O(n)', worst: 'O(n)' },
						{ op: 'heapsort', avg: 'O(n log n)', worst: 'O(n log n)' }
					],
					space: '**O(n)** array; operations need **O(1)** auxiliary space (iterative sifting).'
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
							title: 'Priority queues',
							text: 'The standard implementation: `std::priority_queue`, Java `PriorityQueue`, Python `heapq`.'
						},
						{
							tag: 'Use',
							title: 'Graph algorithms',
							text: '**Dijkstra** shortest paths and **Prim** MST extract the minimum tentative distance.'
						},
						{
							tag: 'Use',
							title: 'Top-k / k-th largest',
							text: 'Maintain a min-heap of size k: O(n log k).'
						},
						{
							tag: 'Use',
							title: 'Running median',
							text: 'A max-heap of the lower half + a min-heap of the upper half.'
						},
						{
							tag: 'Use',
							title: 'k-way merge',
							text: 'Merge k sorted lists (external sorting) in O(n log k).'
						},
						{
							tag: 'Use',
							title: 'Schedulers & timers',
							text: 'Event simulation and OS timer queues pop the earliest deadline.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'The binary heap was introduced by **J. W. J. Williams (1964)** together with heapsort; Floyd gave the O(n) build the same year.',
						'**d-ary heaps** (d children per node) make insert O(log_d n) — useful when inserts dominate (e.g. Dijkstra on dense graphs).',
						'**Fibonacci heaps** give amortised O(1) insert and decrease-key, improving Dijkstra to O(E + V log V).',
						'“Heap” memory (dynamic allocation) is **unrelated** to the heap data structure — a historical naming clash.'
					]
				}
			]
		}
	]
};

export const minmaxHeap: Topic = {
	id: 'max-min-heap',
	title: 'Max & Min Heaps',
	short: 'Max/Min',
	section: 'Heaps & priority queues',
	glyph: '⤒⤓',
	blurb: 'The two orderings of a heap: the root is the **maximum** or the **minimum**.',
	slides: [
		{
			title: 'Max-heap vs min-heap',
			kicker: 'Definition',
			lead: 'Both are complete binary trees in an array; they differ only in the **direction** of the heap-order comparison.',
			blocks: [
				{
					type: 'table',
					head: ['', 'Max-heap', 'Min-heap'],
					rows: [
						['Order property', '`A[parent(i)] ≥ A[i]`', '`A[parent(i)] ≤ A[i]`'],
						['Root holds', 'the **maximum**', 'the **minimum**'],
						['Extract', '`extractMax()`', '`extractMin()`'],
						['Any root→leaf path', 'non-increasing', 'non-decreasing'],
						[
							'Typical use',
							'heapsort (ascending), max-priority queues',
							'Dijkstra, Prim, event schedulers, top-k'
						]
					]
				},
				{
					type: 'callout',
					tone: 'tip',
					title: 'One implementation, both heaps',
					text: 'Negate the keys (or flip the comparator) to turn a min-heap into a max-heap — that is how Python’s `heapq` (min-only) is used as a max-heap.'
				}
			],
			viz: () => [
				{
					label: 'Max-heap',
					anim: {
						frames: [H(MAXV).current('Max-heap: every parent ≥ its children; 90 is the maximum.')]
					}
				},
				{
					label: 'Min-heap',
					anim: {
						frames: [
							H(MINV, 'min').current('Min-heap: every parent ≤ its children; 5 is the minimum.')
						]
					}
				}
			],
			steps: false,
			minW: 640,
			minH: 380
		},
		{
			title: 'Insert (sift-up)',
			kicker: 'Operation',
			lead: 'Append at the first free leaf to keep the tree complete, then **bubble the key up** while it dominates its parent.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Swaps', '≤ height']
					]
				}
			],
			viz: () => [
				{ label: 'Max-heap · insert(85)', anim: H(MAXV).insert(85) },
				{ label: 'Min-heap · insert(3)', anim: H(MINV, 'min').insert(3) }
			],
			minW: 640,
			minH: 380
		},
		{
			title: 'Extract root (sift-down)',
			kicker: 'Operation',
			lead: 'Remove the root, move the **last** element into its place, then **sink it down** by swapping with the dominant child until order is restored.',
			blocks: [
				{
					type: 'callout',
					tone: 'info',
					title: 'Why the dominant child?',
					text: 'Swapping with the larger child (max-heap) guarantees the new parent dominates **both** children. Picking the smaller one would create a new violation.'
				},
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Comparisons', '≤ 2 per level']
					]
				}
			],
			viz: () => [
				{ label: 'Max-heap · extractMax', anim: H(MAXV).extract() },
				{ label: 'Min-heap · extractMin', anim: H(MINV, 'min').extract() }
			],
			minW: 640,
			minH: 380
		},
		{
			title: 'Peek & other operations',
			kicker: 'Operation',
			blocks: [
				{
					type: 'defs',
					items: [
						['`peek()`', 'Return `A[0]` — O(1).'],
						['`increaseKey(i, k)` (max)', 'Raise `A[i]` to k, then **sift-up** — O(log n).'],
						[
							'`decreaseKey(i, k)` (min)',
							'Lower `A[i]` to k, then **sift-up** — O(log n). Core of Dijkstra/Prim.'
						],
						[
							'`delete(i)`',
							'Replace `A[i]` with the last element, then sift-up **or** sift-down — O(log n).'
						],
						['`replace(x)`', 'Pop the root and push x in one sift-down — cheaper than pop + push.'],
						[
							'`merge(H₁, H₂)`',
							'Concatenate arrays and build-heap — O(n). (Binomial / Fibonacci heaps do better.)'
						]
					]
				}
			],
			viz: () => [
				{ label: 'Max · peek', anim: H(MAXV).peek() },
				{ label: 'Min · peek', anim: H(MINV, 'min').peek() }
			],
			steps: false,
			minW: 640,
			minH: 380
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{ op: 'peek max / min', worst: 'O(1)' },
						{ op: 'insert', avg: 'O(1)', worst: 'O(log n)' },
						{ op: 'extractMax / extractMin', avg: 'O(log n)', worst: 'O(log n)' },
						{ op: 'increaseKey / decreaseKey', avg: 'O(log n)', worst: 'O(log n)' },
						{
							op: 'find the **opposite** extreme',
							avg: 'O(n)',
							worst: 'O(n)',
							note: 'the minimum of a max-heap is among the ⌈n/2⌉ leaves'
						},
						{ op: 'build', avg: 'O(n)', worst: 'O(n)' }
					],
					space: '**O(n)**, in place.'
				},
				{
					type: 'facts',
					items: [
						'In a max-heap, the **second** largest element is always one of the root’s two children.',
						'A sorted array (ascending) is already a valid **min-heap**; a descending one is a max-heap.',
						'A **min-max heap** alternates min and max levels, supporting both extractMin and extractMax in O(log n).',
						'The number of distinct max-heaps on keys 1…n grows super-exponentially (1, 1, 2, 3, 8, 20, 80…).'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert keys and extract the root. Switch between max- and min-heap ordering. Capacity: 15.',
			play: (['max', 'min'] as const).map((mode) => ({
				label: mode === 'max' ? 'Max-heap' : 'Min-heap',
				make: () => {
					const h = H(mode === 'max' ? [80, 50, 60, 20, 30] : [10, 25, 15, 40, 30], mode);
					return {
						frame: () => h.current(`Current ${mode}-heap.`),
						random: () => randInt(1, 99),
						minW: 640,
						minH: 380,
						ops: [
							{
								id: 'ins',
								label: 'Insert',
								arg: true,
								primary: true,
								run: (k: number) => h.insert(k)
							},
							{
								id: 'ext',
								label: mode === 'max' ? 'Extract max' : 'Extract min',
								run: () => h.extract()
							},
							{ id: 'peek', label: 'Peek', run: () => h.peek() }
						]
					};
				}
			}))
		}
	]
};

export const priorityQueue: Topic = {
	id: 'priority-queue',
	title: 'Priority Queue',
	short: 'PQ',
	section: 'Heaps & priority queues',
	glyph: '⇡',
	blurb: '**ADT** that always removes the element of **highest priority**; usually a binary heap.',
	slides: [
		{
			title: 'Priority queue',
			kicker: 'Definition',
			lead: 'A **priority queue** is an **abstract data type** in which every element has an associated **priority**; `dequeue` removes the element with the **highest** priority (max-PQ) or **lowest** key (min-PQ), regardless of arrival order.',
			blocks: [
				{
					type: 'defs',
					title: 'ADT interface',
					items: [
						['`insert(x, p)`', 'Add element x with priority p.'],
						['`extractMax()` / `extractMin()`', 'Remove and return the highest-priority element.'],
						['`peek()`', 'Return it without removal.'],
						['`changePriority(x, p)`', 'Increase / decrease the key of an existing element.'],
						['`isEmpty()`, `size()`', 'Bookkeeping.']
					]
				},
				{
					type: 'callout',
					tone: 'info',
					title: 'ADT vs data structure',
					text: 'A priority queue is the **interface**; a binary heap is the usual **implementation**. A regular queue is a PQ whose priority is arrival time.'
				}
			],
			figure: () =>
				new HeapViz(PQV, 'max').current(
					'A max-priority queue of tasks stored as a max-heap (number = priority).'
				),
			minW: 640,
			minH: 380
		},
		{
			title: 'Implementations compared',
			kicker: 'Implementation',
			blocks: [
				{
					type: 'table',
					head: ['Implementation', 'insert', 'peek', 'extract', 'Notes'],
					rows: [
						['Unsorted array / list', 'O(1)', 'O(n)', 'O(n)', 'scan for the max on every extract'],
						['Sorted array', 'O(n)', 'O(1)', 'O(1)', 'shift to insert; extract from the end'],
						['Sorted linked list', 'O(n)', 'O(1)', 'O(1)', 'walk to the insertion point'],
						['Balanced BST', 'O(log n)', 'O(log n)', 'O(log n)', 'also supports ordered iteration'],
						[
							'**Binary heap**',
							'O(log n)',
							'O(1)',
							'O(log n)',
							'array-based, in place, cache-friendly'
						],
						['Fibonacci heap', 'O(1)*', 'O(1)', 'O(log n)*', '*amortised; decrease-key O(1)*']
					],
					note: 'The binary heap balances both operations at O(log n), which is why it is the default.'
				}
			]
		},
		{
			title: 'Enqueue',
			kicker: 'Operation',
			lead: 'A new task is placed at the next free leaf and **sifts up** past every task with a lower priority.',
			viz: () => new HeapViz(PQV, 'max').insert(10, 'NMI'),
			minW: 640,
			minH: 380
		},
		{
			title: 'Dequeue (serve highest priority)',
			kicker: 'Operation',
			lead: 'The root is always the most urgent task. Serving it is an **extract-max** followed by a sift-down.',
			viz: () => {
				const h = new HeapViz(PQV, 'max');
				const a = h.extract();
				const b = h.extract();
				return { frames: [...a.frames, ...b.frames], steps: a.steps, title: 'serve ×2' };
			},
			minW: 640,
			minH: 380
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
							title: 'Dijkstra & Prim',
							text: 'Min-PQ keyed by tentative distance / edge weight: O((V + E) log V) with a binary heap.'
						},
						{ tag: 'Use', title: 'A* search', text: 'Open set ordered by f(n) = g(n) + h(n).' },
						{
							tag: 'Use',
							title: 'Huffman coding',
							text: 'Repeatedly merge the two lowest-frequency trees.'
						},
						{
							tag: 'Use',
							title: 'OS scheduling',
							text: 'Run the highest-priority ready process; interrupt handling.'
						},
						{
							tag: 'Use',
							title: 'Discrete-event simulation',
							text: 'Events processed in timestamp order.'
						},
						{
							tag: 'Use',
							title: 'Bandwidth / QoS',
							text: 'Routers transmit high-priority packets first.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'Any comparison-based PQ can sort (insert all, extract all), so insert + extract cannot both be o(log n) — **Ω(n log n)** total.',
						'**Stable** priority queues break ties by insertion order (attach a sequence number).',
						'**Starvation**: low-priority items may wait forever; **ageing** gradually raises their priority.',
						'An **indexed** priority queue maps element → heap index so that decrease-key can find the element in O(1).'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Enqueue priorities and serve the most urgent one. (Key = priority; higher = more urgent.)',
			play: [
				{
					label: 'Max-PQ (heap)',
					make: () => {
						const h = new HeapViz(
							[
								[8, 't1'],
								[5, 't2'],
								[6, 't3']
							],
							'max'
						);
						let n = 3;
						return {
							frame: () => h.current('Current priority queue.'),
							random: () => randInt(1, 20),
							minW: 640,
							minH: 380,
							max: 99,
							ops: [
								{
									id: 'enq',
									label: 'Enqueue',
									arg: true,
									primary: true,
									run: (k: number) => h.insert(k, `t${++n}`)
								},
								{ id: 'deq', label: 'Dequeue', run: () => h.extract() },
								{ id: 'peek', label: 'Peek', run: () => h.peek() }
							]
						};
					}
				}
			]
		}
	]
};
