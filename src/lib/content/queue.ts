import type { Topic } from './types';
import {
	CircularQueue,
	circularQueueDemo,
	LinearQueue,
	linearQueueDemo,
	CQ_STEPS
} from '#lib/ds/linear.ts';
import { LLViz } from '#lib/ds/ll.ts';
import { randInt } from '#lib/ds/core.ts';

function linkedQueue() {
	const v = new LLViz([5, 9, 2], { headLabel: 'front', tailLabel: 'rear', showTail: true });
	const a = v.insertTail(7, true);
	const b = v.deleteHead();
	a.frames.forEach((f) => (f.line = 0));
	b.frames.forEach((f) => (f.line = 1));
	return {
		frames: [...a.frames, ...b.frames],
		steps: [
			'enqueue: `rear.next ← new`; `rear ← new` (insert at tail)',
			'dequeue: `x ← front.data`; `front ← front.next` (delete head); if `front = NULL` then `rear ← NULL`'
		],
		title: 'Linked queue'
	};
}

export const queue: Topic = {
	id: 'queue',
	title: 'Queue',
	short: 'Queue',
	section: 'Linear structures',
	glyph: '⇥',
	blurb: '**FIFO** abstract data type: enqueue at the **rear**, dequeue from the **front**.',
	slides: [
		{
			title: 'Queue',
			kicker: 'Definition',
			lead: 'A **queue** is a linear **ADT** that follows **FIFO** — *First In, First Out*. Elements are inserted at the **rear** (`enqueue`) and removed from the **front** (`dequeue`), so they leave in arrival order.',
			blocks: [
				{
					type: 'defs',
					title: 'ADT interface',
					items: [
						['`enqueue(x)`', 'Insert `x` at the rear.'],
						['`dequeue()`', 'Remove and return the front element.'],
						['`front()` / `peek()`', 'Return the front element without removing it.'],
						['`isEmpty()` / `isFull()`', 'Test the boundary conditions (underflow / overflow).']
					]
				}
			],
			figure: () => {
				const q = new LinearQueue(6);
				for (const v of [5, 9, 2, 7]) q.enq(v);
				return q.frame('Array queue holding 5, 9, 2, 7 — 5 arrived first and will leave first.');
			},
			minW: 420,
			minH: 220
		},
		{
			title: 'Linear array queue',
			kicker: 'Operation',
			lead: 'Two indices: `front` (next element to remove) and `rear` (last element inserted). Both only **increase**.',
			blocks: [
				{
					type: 'callout',
					tone: 'warn',
					title: 'False overflow',
					text: 'After some dequeues the cells before `front` are free, but `rear = N − 1` reports *full*. Shifting all elements left fixes it in O(n) — a **circular queue** fixes it in O(1).'
				},
				{
					type: 'badges',
					items: [
						['enqueue', 'O(1)'],
						['dequeue', 'O(1)']
					]
				}
			],
			viz: linearQueueDemo,
			minW: 440,
			minH: 240
		},
		{
			title: 'Circular queue (ring buffer)',
			kicker: 'Operation',
			lead: 'Indices advance with **modular arithmetic**: `i ← (i + 1) mod N`. After index N − 1 comes index 0, so freed cells are reused.',
			blocks: [
				{
					type: 'formula',
					items: [
						['enqueue', 'rear ← (rear + 1) mod N'],
						['dequeue', 'front ← (front + 1) mod N'],
						['full (with count)', 'count = N'],
						['full (no count)', '(rear + 1) mod N = front'],
						['size (no count)', '(rear − front + 1 + N) mod N']
					]
				},
				{
					type: 'callout',
					tone: 'info',
					title: 'Full vs empty',
					text: 'Without a `count`, `front = (rear + 1) mod N` holds for **both** full and empty — so implementations keep a counter or leave one slot unused.'
				}
			],
			viz: circularQueueDemo,
			minW: 420,
			minH: 380
		},
		{
			title: 'Linked-list implementation',
			kicker: 'Implementation',
			lead: 'Keep `front` = head and `rear` = tail of a singly linked list. Enqueue = insert at tail, dequeue = delete head — both **O(1)**, no capacity limit.',
			blocks: [
				{
					type: 'callout',
					tone: 'tip',
					title: 'Why not the other way round?',
					text: 'Deleting the **tail** of a singly linked list is O(n) (no predecessor pointer), so the rear must be the insertion end.'
				}
			],
			viz: linkedQueue,
			minW: 620
		},
		{
			title: 'Queue variants',
			kicker: 'Variants',
			blocks: [
				{
					type: 'cards',
					cols: 2,
					items: [
						{
							title: 'Simple (linear) queue',
							text: 'Insert at rear, delete at front; suffers false overflow when array-based.'
						},
						{
							title: 'Circular queue',
							text: 'Array treated as a ring with modular indices; O(1) operations with no wasted space.'
						},
						{
							title: 'Deque (double-ended queue)',
							text: 'Insert and delete at **both** ends: `pushFront`, `pushBack`, `popFront`, `popBack`. Generalises stack and queue.'
						},
						{
							title: 'Input- / output-restricted deque',
							text: 'Insertion allowed at only one end (input-restricted) or deletion at only one end (output-restricted).'
						},
						{
							title: 'Priority queue',
							text: 'Dequeues the **highest-priority** element instead of the oldest — usually a heap. See its own topic.'
						},
						{
							title: 'Blocking / concurrent queue',
							text: 'Thread-safe queue whose `dequeue` waits when empty — producer/consumer pipelines.'
						}
					]
				}
			]
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'table',
					head: ['Operation', 'Linear array', 'Circular array', 'Linked list'],
					rows: [
						['enqueue', 'O(1)', 'O(1)', 'O(1)'],
						['dequeue', 'O(1) · O(n) if shifting', 'O(1)', 'O(1)'],
						['front / peek', 'O(1)', 'O(1)', 'O(1)'],
						['isEmpty', 'O(1)', 'O(1)', 'O(1)'],
						['Space', 'O(N) fixed', 'O(N) fixed', 'O(n) + n pointers']
					]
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
							title: 'Breadth-first search',
							text: 'BFS and level-order traversal visit vertices in FIFO order of discovery.'
						},
						{
							tag: 'Use',
							title: 'CPU scheduling',
							text: 'Ready queue; **round-robin** cycles a circular queue of processes.'
						},
						{
							tag: 'Use',
							title: 'I/O buffers',
							text: 'Keyboard, network and audio ring buffers between producer and consumer.'
						},
						{ tag: 'Use', title: 'Print / disk spooling', text: 'Jobs served in arrival order.' },
						{
							tag: 'Use',
							title: 'Message queues',
							text: 'Asynchronous communication between services (Kafka, RabbitMQ).'
						},
						{
							tag: 'Use',
							title: 'Simulation',
							text: 'Customers in a bank / packets at a router (queueing theory).'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'A queue can be built from **two stacks**: push onto `in`; when `out` is empty, pour `in` into it. Each element moves at most twice → amortised O(1).',
						'Ring buffers with a **power-of-two** capacity replace `mod N` by a bitwise AND: `i & (N − 1)`.',
						'**Little’s law** (L = λW) relates average queue length, arrival rate and waiting time.',
						'Java’s `ArrayDeque` and Python’s `collections.deque` are circular-array / block-linked deques.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Enqueue and dequeue on a circular queue of capacity 8 and watch the indices wrap around.',
			play: [
				{
					label: 'Circular queue',
					make: () => {
						const q = new CircularQueue(8);
						q.enq(3);
						q.enq(8);
						q.rec.frames = [];
						const take = () => {
							const a = { frames: q.rec.frames, steps: CQ_STEPS };
							q.rec.frames = [];
							return a;
						};
						return {
							frame: () => q.frame('Current circular queue.'),
							random: () => randInt(1, 99),
							minW: 420,
							minH: 400,
							ops: [
								{
									id: 'enq',
									label: 'Enqueue',
									arg: true,
									primary: true,
									run: (k: number) => (q.enq(k), take())
								},
								{ id: 'deq', label: 'Dequeue', run: () => (q.deq(), take()) }
							]
						};
					}
				},
				{
					label: 'Linked queue',
					make: () => {
						const v = new LLViz([5, 9], { headLabel: 'front', tailLabel: 'rear', showTail: true });
						return {
							frame: () => v.frame({ caption: 'Current linked queue.' }),
							random: () => randInt(1, 99),
							minW: 560,
							ops: [
								{
									id: 'enq',
									label: 'Enqueue',
									arg: true,
									primary: true,
									run: (k: number) => v.insertTail(k, true)
								},
								{ id: 'deq', label: 'Dequeue', run: () => v.deleteHead() }
							]
						};
					}
				}
			]
		}
	]
};
