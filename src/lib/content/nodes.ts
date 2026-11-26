import type { Topic } from './types';
import { anatomy, arrayContrast, memoryDemo, variants } from '#lib/ds/nodes.ts';

export const nodes: Topic = {
	id: 'nodes',
	title: 'Nodes',
	short: 'Node',
	section: 'Foundations',
	glyph: '[•]',
	blurb: 'The **self-referential record** every linked structure is built from: data + references.',
	slides: [
		{
			title: 'What is a node?',
			kicker: 'Definition',
			lead: 'A **node** is a record (struct / object) that stores one or more **data fields** plus one or more **reference (pointer) fields** holding the memory address of other nodes.',
			blocks: [
				{
					type: 'defs',
					items: [
						['Data field', 'The payload — a key, a value, or a key–value pair (satellite data).'],
						[
							'Reference field',
							'A pointer / reference containing the address of another node, or `NULL` if there is none.'
						],
						[
							'Self-referential type',
							'The node type contains references to its own type (`Node *next` inside `struct Node`).'
						],
						[
							'Dynamic allocation',
							'Nodes are created at run time on the **heap** (`malloc`, `new`) and linked together.'
						]
					]
				},
				{
					type: 'callout',
					tone: 'key',
					title: 'Key idea',
					text: 'Structure is expressed by **references**, not by physical adjacency. That is what makes linked structures grow and shrink in O(1) per node.'
				}
			],
			figure: anatomy,
			minW: 480,
			minH: 200
		},
		{
			title: 'Nodes in memory',
			kicker: 'How it works',
			lead: 'Each allocation returns a block at an arbitrary heap address. Linking a node means **storing that address** in another node’s reference field.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'Nodes are **non-contiguous** — no address arithmetic between them.',
						'A node is reachable only by following references from some **external pointer** (e.g. `head`, `root`).',
						'An unreachable node is a **memory leak** (manual memory) or **garbage** (managed runtimes).'
					]
				}
			],
			viz: () => [
				{ label: 'Linked nodes', anim: memoryDemo() },
				{ label: 'Contrast: array', anim: arrayContrast() }
			],
			minW: 760,
			minH: 300
		},
		{
			title: 'Node variants',
			kicker: 'Structure',
			lead: 'The **number and meaning** of reference fields determines which data structure the nodes form.',
			blocks: [
				{
					type: 'table',
					head: ['Node type', 'References', 'Used in'],
					rows: [
						['Singly linked', '`next`', 'Singly linked list, linked stack/queue, hash chaining'],
						['Doubly linked', '`prev`, `next`', 'Doubly linked list, deque, LRU cache'],
						[
							'Binary tree',
							'`left`, `right` (+`parent`)',
							'BST, AVL, Red-Black tree, heap (pointer form)'
						],
						['Multiway', 'up to m child pointers', 'M-way tree, B-tree, B+ tree, trie'],
						['Graph vertex', 'adjacency list head', 'Adjacency-list graph representation']
					]
				}
			],
			viz: variants,
			steps: false,
			minW: 520,
			minH: 240
		},
		{
			title: 'Operations on nodes',
			kicker: 'Methods',
			lead: 'All node-level operations are **constant time** — the cost of a linked structure comes from *reaching* a node, not from manipulating it.',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{
							op: '`create(x)`',
							worst: 'O(1)',
							note: 'allocate a block, initialise data, set references to NULL'
						},
						{ op: '`access(p)`', worst: 'O(1)', note: 'dereference: read `p.data` / `p.next`' },
						{ op: '`link(a, b)`', worst: 'O(1)', note: '`a.next ← b` — store b’s address in a' },
						{
							op: '`unlink(a)`',
							worst: 'O(1)',
							note: '`a.next ← a.next.next` — bypass the successor'
						},
						{
							op: '`destroy(p)`',
							worst: 'O(1)',
							note: '`free(p)` / become eligible for garbage collection'
						},
						{
							op: 'reach the k-th node',
							worst: 'O(k)',
							note: 'must follow k references from the entry point'
						}
					],
					space:
						'Per node: **sizeof(data) + r · sizeof(pointer)** — e.g. an `int` + one 64-bit pointer = 4 + 8 bytes (16 with alignment padding).'
				}
			]
		},
		{
			title: 'Ways to implement a node',
			kicker: 'Implementation',
			blocks: [
				{
					type: 'cards',
					cols: 2,
					items: [
						{
							tag: 'C / C++',
							title: 'struct + raw pointers',
							text: 'A `struct` with a pointer to its own type. Allocation with `malloc`/`new`, explicit `free`/`delete`.'
						},
						{
							tag: 'Java / Python / C#',
							title: 'class + references',
							text: 'An object whose fields reference other objects; memory reclaimed by the **garbage collector**.'
						},
						{
							tag: 'Array-based',
							title: 'cursor implementation',
							text: 'Parallel arrays `data[]` and `next[]` where links are **indices**. Useful without dynamic memory (embedded systems) and cache-friendlier.'
						},
						{
							tag: 'Modern C++ / Rust',
							title: 'smart pointers',
							text: '`unique_ptr` / `Box` express ownership; `weak_ptr` / raw back-pointers avoid reference cycles in doubly linked structures.'
						}
					]
				},
				{
					type: 'snippet',
					title: 'Minimal declaration (C)',
					code: 'struct Node {\n    int          data;\n    struct Node *next;   // address of the next node, or NULL\n};'
				}
			]
		},
		{
			title: 'Applications & facts',
			kicker: 'In practice',
			blocks: [
				{
					type: 'bullets',
					title: 'Where nodes appear',
					items: [
						'Linked lists, stacks and queues (linked implementations)',
						'All pointer-based trees: BST, AVL, Red-Black, B-trees, tries',
						'Graphs (adjacency lists) and hash tables with **separate chaining**',
						'Free-lists inside memory allocators and OS kernels (e.g. Linux `list_head`)'
					]
				},
				{
					type: 'facts',
					items: [
						'A **sentinel (dummy) node** at the head/tail removes special cases for empty lists and boundary insertions.',
						'Pointer-chasing has poor **cache locality**: each hop may be a cache miss, which is why arrays often beat lists in practice.',
						'An **intrusive** node embeds the link fields inside the data object itself (Linux kernel lists), avoiding a second allocation.',
						'The **XOR linked list** stores `prev ⊕ next` in a single field to make a doubly linked list with one pointer per node.'
					]
				}
			]
		}
	]
};
