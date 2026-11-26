import type { Animation, Frame, VEdge, VNode, VPointer, VText } from './core';

/** anatomy of a singly-linked node */
export function anatomy(): Frame {
	return {
		nodes: [
			{
				id: 'a',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ value: '42', label: 'data / key' },
					{ pointer: true, value: '', label: 'next' }
				],
				tone: 'active'
			},
			{
				id: 'b',
				shape: 'record',
				x: 210,
				y: 0,
				fields: [{ value: '17' }, { pointer: true, value: 'null' }],
				tone: 'muted'
			}
		],
		edges: [
			{ id: 'e', from: 'a', to: 'b', arrow: true, fromField: 1, toSide: 'left', tone: 'active' }
		],
		texts: [
			{ id: 't1', x: -26, y: -52, text: 'payload', tone: 'muted', size: 12 },
			{ id: 't2', x: 26, y: -52, text: 'reference', tone: 'muted', size: 12 },
			{
				id: 't3',
				x: 210,
				y: -52,
				text: 'another node (elsewhere in memory)',
				tone: 'muted',
				size: 12
			}
		],
		caption:
			'A node = data field(s) + reference field(s). The reference stores the **address** of another node; `NULL` (∅) means “no node”.'
	};
}

const COLS = 5;
const ROWS = 3;
const CW = 136;
const CH = 74;

function memCells(fade = false): VNode[] {
	const out: VNode[] = [];
	for (let r = 0; r < ROWS; r++)
		for (let c = 0; c < COLS; c++)
			out.push({
				id: `m${r}${c}`,
				shape: 'cell',
				x: c * CW,
				y: r * CH,
				w: 124,
				h: 62,
				tone: fade ? 'ghost' : undefined,
				z: 0,
				dim: fade
			});
	return out;
}
function memTexts(): VText[] {
	const out: VText[] = [];
	for (let r = 0; r < ROWS; r++)
		for (let c = 0; c < COLS; c++) {
			const addr = 0x100 + (r * COLS + c) * 0x40;
			out.push({
				id: `ma${r}${c}`,
				x: c * CW - 56,
				y: r * CH - 20,
				text: '0x' + addr.toString(16).toUpperCase(),
				anchor: 'start',
				size: 9.5,
				tone: 'muted',
				mono: true
			});
		}
	out.push({
		id: 'heapLbl',
		x: ((COLS - 1) * CW) / 2,
		y: -52,
		text: 'heap memory (dynamically allocated)',
		tone: 'muted',
		size: 12.5
	});
	return out;
}
const addrOf = (r: number, c: number) =>
	'0x' + (0x100 + (r * COLS + c) * 0x40).toString(16).toUpperCase();

interface MNode {
	id: string;
	r: number;
	c: number;
	val: string;
	next: string | null;
}

export function memoryDemo(): Animation {
	const frames: Frame[] = [];
	const ns: MNode[] = [];
	let head: string | null = null;
	const HX = -230;
	const steps = [
		'`p ← allocate(sizeof(Node))` — request a block from the heap',
		'`p.data ← x`, `p.next ← NULL`',
		'Link: `a.next ← address of b`',
		'Keep an external reference (`head`) to the first node'
	];
	const snap = (caption: string, line: number, toneId?: string, logical = false) => {
		const nodes: VNode[] = logical ? [] : memCells();
		const texts: VText[] = logical ? [] : memTexts();
		const edges: VEdge[] = [];
		const order: string[] = [];
		if (logical) {
			let c = head;
			while (c) {
				order.push(c);
				c = ns.find((n) => n.id === c)!.next;
			}
		}
		for (const n of ns) {
			const li = order.indexOf(n.id);
			const target = n.next ? ns.find((m) => m.id === n.next)! : null;
			nodes.push({
				id: n.id,
				shape: 'record',
				x: logical ? li * 170 : n.c * CW,
				y: logical ? 0 : n.r * CH + 6,
				w: 108,
				fields: [
					{ value: n.val },
					{ value: target ? (logical ? '' : addrOf(target.r, target.c)) : 'NULL', pointer: logical }
				],
				tone: toneId === n.id ? 'new' : undefined,
				sub: logical ? undefined : `@${addrOf(n.r, n.c)}`,
				subPos: 'below',
				subTone: 'muted',
				z: 2
			});
			if (target)
				edges.push({
					id: `e${n.id}`,
					from: n.id,
					to: target.id,
					fromField: 1,
					arrow: true,
					toSide: logical ? 'left' : undefined,
					tone: toneId === n.id ? 'new' : 'active'
				});
		}
		const headNode = head ? ns.find((n) => n.id === head)! : null;
		nodes.push({
			id: 'head',
			shape: 'record',
			x: logical ? -170 : HX,
			y: logical ? 0 : CH,
			w: logical ? 60 : 92,
			fields: [
				{
					value: headNode ? (logical ? '' : addrOf(headNode.r, headNode.c)) : 'NULL',
					pointer: logical,
					label: 'head'
				}
			],
			tone: 'active'
		});
		if (!logical)
			texts.push({
				id: 'stackLbl',
				x: HX,
				y: CH - 52,
				text: 'stack variable',
				tone: 'muted',
				size: 12.5
			});
		if (headNode)
			edges.push({
				id: 'ehead',
				from: 'head',
				to: headNode.id,
				fromField: 0,
				arrow: true,
				toSide: logical ? 'left' : undefined,
				tone: 'active'
			});
		frames.push({ nodes, edges, texts, caption, line });
	};
	snap(
		'The program has a pointer variable `head` (on the call stack) and a pool of free **heap** memory.',
		0
	);
	const add = (id: string, r: number, c: number, val: string) => {
		ns.push({ id, r, c, val, next: null });
	};
	add('A', 0, 3, '12');
	snap(
		`Allocate node **A** (data = 12). The allocator returns an arbitrary free address: **${addrOf(0, 3)}**.`,
		0,
		'A'
	);
	add('B', 2, 1, '7');
	snap(
		`Allocate node **B** (data = 7) at **${addrOf(2, 1)}** — not adjacent to A. Nodes are **non-contiguous**.`,
		1,
		'B'
	);
	ns[0].next = 'B';
	snap(
		`\`A.next ← ${addrOf(2, 1)}\`. A’s reference field now holds B’s **address** — that stored address *is* the link.`,
		2,
		'A'
	);
	add('C', 1, 4, '31');
	snap(`Allocate node **C** (data = 31) at **${addrOf(1, 4)}**.`, 1, 'C');
	ns[1].next = 'C';
	snap(`\`B.next ← ${addrOf(1, 4)}\`; C’s next stays **NULL**, terminating the chain.`, 2, 'B');
	head = 'A';
	snap(
		`\`head ← ${addrOf(0, 3)}\`. Without this external reference the nodes would be unreachable (a **memory leak**, or garbage-collected).`,
		3
	);
	snap(
		'The **logical** order 12 → 7 → 31 is defined purely by references, independent of **physical** placement.',
		3,
		undefined,
		true
	);
	return { frames, steps, title: 'Nodes in memory' };
}

export function arrayContrast(): Animation {
	const frames: Frame[] = [];
	const vals = ['12', '7', '31', '5', '22'];
	const mk = (hi: number | null, caption: string): Frame => {
		const nodes: VNode[] = vals.map((v, i) => ({
			id: `a${i}`,
			shape: 'cell',
			x: i * 64,
			y: 0,
			w: 60,
			h: 52,
			label: v,
			tone: hi === i ? 'active' : undefined,
			sub: '0x' + (0x200 + i * 4).toString(16).toUpperCase(),
			subPos: 'below',
			subTone: 'muted'
		}));
		const ptrs: VPointer[] =
			hi !== null
				? [{ id: 'i', target: `a${hi}`, label: `A[${hi}]`, side: 'above', tone: 'active' }]
				: [];
		return {
			nodes,
			pointers: ptrs,
			texts: [
				{
					id: 'f',
					x: 128,
					y: 92,
					text:
						hi !== null
							? `address = 0x200 + ${hi} × 4 = 0x${(0x200 + hi * 4).toString(16).toUpperCase()}`
							: 'address(A[i]) = base + i × sizeof(element)',
					mono: true,
					size: 13,
					tone: 'muted'
				}
			],
			caption
		};
	};
	frames.push(
		mk(
			null,
			'An **array** stores elements in one **contiguous** block: consecutive indices → consecutive addresses (4-byte ints).'
		)
	);
	frames.push(
		mk(
			3,
			'Random access: the address of `A[3]` is computed arithmetically → **O(1)**. No links are needed.'
		)
	);
	frames.push(
		mk(
			3,
			'Trade-off: arrays have a fixed size and O(n) insertion in the middle; linked nodes grow freely but only allow **sequential access**.'
		)
	);
	return { frames, title: 'Contrast: arrays' };
}

/** the common node layouts */
export function variants(): Animation {
	const frames: Frame[] = [];
	const ghost = (id: string, x: number, y: number): VNode => ({
		id,
		shape: 'box',
		x,
		y,
		w: 54,
		h: 34,
		tone: 'ghost',
		label: '…'
	});
	frames.push({
		nodes: [
			{
				id: 's',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ value: 'data', label: 'data' },
					{ pointer: true, label: 'next' }
				],
				tone: 'active'
			},
			ghost('s1', 170, 0)
		],
		edges: [{ id: 'se', from: 's', to: 's1', fromField: 1, arrow: true, toSide: 'left' }],
		caption:
			'**Singly linked node** — one reference (`next`). Used by singly linked lists, stacks, queues, hash-chain buckets.'
	});
	frames.push({
		nodes: [
			ghost('d0', -190, 0),
			{
				id: 'd',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ pointer: true, label: 'prev' },
					{ value: 'data', label: 'data' },
					{ pointer: true, label: 'next' }
				],
				tone: 'active'
			},
			ghost('d1', 190, 0)
		],
		edges: [
			{ id: 'de1', from: 'd', to: 'd1', fromField: 2, arrow: true, toSide: 'left' },
			{ id: 'de0', from: 'd', to: 'd0', fromField: 0, arrow: true, toSide: 'right' }
		],
		caption:
			'**Doubly linked node** — `prev` and `next`. Enables backward traversal and O(1) deletion given the node, at the cost of one extra reference.'
	});
	frames.push({
		nodes: [
			{
				id: 't',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ pointer: true, label: 'left' },
					{ value: 'key', label: 'key' },
					{ pointer: true, label: 'right' }
				],
				tone: 'active'
			},
			ghost('tl', -120, 110),
			ghost('tr', 120, 110)
		],
		edges: [
			{ id: 'te1', from: 't', to: 'tl', fromField: 0, arrow: true },
			{ id: 'te2', from: 't', to: 'tr', fromField: 2, arrow: true }
		],
		caption:
			'**Binary tree node** — `left` and `right` child references (optionally `parent`). Building block of BSTs, AVL, Red-Black trees and expression trees.'
	});
	frames.push({
		nodes: [
			{
				id: 'm',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ pointer: true, label: 'c0' },
					{ value: 'k1' },
					{ pointer: true, label: 'c1' },
					{ value: 'k2' },
					{ pointer: true, label: 'c2' },
					{ value: 'k3' },
					{ pointer: true, label: 'c3' }
				],
				tone: 'active'
			},
			ghost('m0', -210, 120),
			ghost('m1', -70, 120),
			ghost('m2', 70, 120),
			ghost('m3', 210, 120)
		],
		edges: [0, 2, 4, 6].map((f, i) => ({
			id: `me${i}`,
			from: 'm',
			to: `m${i}`,
			fromField: f,
			arrow: true
		})),
		caption:
			'**Multiway (B-tree) node** — up to m − 1 sorted keys interleaved with m child references. Sized to fit a disk page.'
	});
	frames.push({
		nodes: [
			{
				id: 'g',
				shape: 'record',
				x: 0,
				y: 0,
				fields: [
					{ value: 'v', label: 'vertex' },
					{ pointer: true, label: 'adj' }
				],
				tone: 'active'
			},
			{ id: 'g1', shape: 'record', x: 160, y: 0, fields: [{ value: 'u' }, { pointer: true }] },
			{
				id: 'g2',
				shape: 'record',
				x: 320,
				y: 0,
				fields: [{ value: 'w' }, { pointer: true, value: 'null' }]
			}
		],
		edges: [
			{ id: 'ge1', from: 'g', to: 'g1', fromField: 1, arrow: true, toSide: 'left' },
			{ id: 'ge2', from: 'g1', to: 'g2', fromField: 1, arrow: true, toSide: 'left' }
		],
		caption:
			'**Adjacency-list node** — a graph vertex heads a linked list of its neighbours. Same node idea, different meaning of the reference.'
	});
	return { frames, title: 'Node variants' };
}
