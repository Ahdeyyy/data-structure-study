import {
	Rec,
	type Animation,
	type Frame,
	type Tone,
	type VEdge,
	type VNode,
	type VPointer,
	type VText
} from './core';
import { slotX, DY } from './tree';

const LEVELS = 4;
const GAP = 58;

function slotFrame(
	slots: Set<number>,
	caption: string,
	o: {
		tones?: Record<number, Tone>;
		labels?: Record<number, string>;
		texts?: VText[];
		extra?: VNode[];
		line?: number;
		pointers?: VPointer[];
		edgeTones?: Record<number, Tone>;
	} = {}
): Frame {
	const nodes: VNode[] = [];
	const edges: VEdge[] = [];
	for (const i of [...slots].sort((a, b) => a - b)) {
		const s = slotX(i, LEVELS, GAP);
		nodes.push({
			id: `b${i}`,
			x: s.x,
			y: s.y,
			label: o.labels?.[i] ?? '',
			tone: o.tones?.[i],
			z: 1
		});
		if (i > 0) {
			const p = Math.floor((i - 1) / 2);
			if (slots.has(p))
				edges.push({ id: `e${i}`, from: `b${p}`, to: `b${i}`, tone: o.edgeTones?.[i] });
		}
	}
	if (o.extra) nodes.push(...o.extra);
	return { nodes, edges, texts: o.texts, caption, line: o.line, pointers: o.pointers };
}

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

function heightOf(slots: Set<number>) {
	let h = -1;
	for (const i of slots) h = Math.max(h, Math.floor(Math.log2(i + 1)));
	return h;
}

export function binaryTypes(): Animation {
	const frames: Frame[] = [];
	const mk = (s: number[], name: string, def: string, line: number) => {
		const set = new Set(s);
		const n = set.size;
		const h = heightOf(set);
		frames.push(
			slotFrame(set, `**${name}** — ${def}`, {
				line,
				texts: [
					{
						id: 'stat',
						x: 0,
						y: 4 * DY - 18,
						text: `n = ${n}   ·   h = ${h}   ·   leaves = ${[...set].filter((i) => !set.has(2 * i + 1) && !set.has(2 * i + 2)).length}`,
						mono: true,
						size: 13,
						tone: 'muted'
					}
				]
			})
		);
	};
	mk(
		[0, 1, 2, 3, 4, 9, 10],
		'Full (strict / proper) binary tree',
		'every node has **0 or 2** children. Leaves = internal nodes + 1.',
		0
	);
	mk(
		range(0, 9),
		'Complete binary tree',
		'every level is full except possibly the last, which is filled **left to right**. Ideal for array storage (heaps).',
		1
	);
	mk(
		range(0, 14),
		'Perfect binary tree',
		'all internal nodes have 2 children and all leaves are at the **same depth**: n = 2^h+1^ − 1.',
		2
	);
	mk(
		[0, 1, 2, 4, 5, 6, 13],
		'Balanced (height-balanced) binary tree',
		'for every node, the heights of its left and right subtrees differ by **at most 1** → h = O(log n).',
		3
	);
	mk(
		[0, 2, 6, 14],
		'Degenerate (pathological / skewed) tree',
		'every internal node has **one** child — structurally a linked list; h = n − 1.',
		4
	);
	mk(
		[0, 1, 3, 7],
		'Left-skewed tree',
		'a degenerate tree where every node has only a left child.',
		4
	);
	return {
		frames,
		steps: ['Full', 'Complete', 'Perfect', 'Balanced', 'Degenerate / skewed'],
		title: 'Types'
	};
}

/* ---------- traversals ---------- */

const T_LABELS: Record<number, string> = {
	0: 'A',
	1: 'B',
	2: 'C',
	3: 'D',
	4: 'E',
	5: 'F',
	6: 'G',
	9: 'H',
	14: 'I'
};
const T_SLOTS = new Set(Object.keys(T_LABELS).map(Number));

type Order = 'pre' | 'in' | 'post';

export function dfsTraversal(order: Order): Animation {
	const rec = new Rec();
	const out: number[] = [];
	const stack: number[] = [];
	const names = { pre: 'Pre-order (NLR)', in: 'In-order (LNR)', post: 'Post-order (LRN)' };
	const steps = {
		pre: [
			'If `node = NULL` → return',
			'**Visit** `node`',
			'Traverse `node.left`',
			'Traverse `node.right`'
		],
		in: [
			'If `node = NULL` → return',
			'Traverse `node.left`',
			'**Visit** `node`',
			'Traverse `node.right`'
		],
		post: [
			'If `node = NULL` → return',
			'Traverse `node.left`',
			'Traverse `node.right`',
			'**Visit** `node`'
		]
	}[order];
	const visitLine = { pre: 1, in: 2, post: 3 }[order];
	const outY = 4 * DY - 10;
	const snap = (cur: number | null, caption: string, line: number, justVisited?: number) => {
		const tones: Record<number, Tone> = {};
		for (const s of stack) tones[s] = 'path';
		for (const o of out) tones[o] = 'visited';
		if (cur !== null) tones[cur] = justVisited === cur ? 'found' : 'active';
		const extra: VNode[] = out.map((i, k) => {
			const s = slotX(i, LEVELS, GAP);
			return {
				id: `o${i}`,
				shape: 'chip',
				x: (k - (T_SLOTS.size - 1) / 2) * 46,
				y: outY,
				w: 38,
				h: 34,
				label: T_LABELS[i],
				tone: i === justVisited ? 'found' : 'visited',
				enter: { x: s.x, y: s.y },
				z: 3
			};
		});
		const texts: VText[] = [
			{
				id: 'outl',
				x: -((T_SLOTS.size - 1) / 2) * 46 - 34,
				y: outY + 5,
				text: 'output',
				anchor: 'end',
				size: 12,
				tone: 'muted'
			},
			{
				id: 'stk',
				x: 0,
				y: -46,
				text: `call stack: ${stack.length ? stack.map((s) => T_LABELS[s]).join(' → ') : '∅'}`,
				mono: true,
				size: 12.5,
				tone: 'muted'
			}
		];
		rec.push(slotFrame(T_SLOTS, caption, { tones, labels: T_LABELS, extra, texts, line }));
	};
	snap(
		null,
		`**${names[order]}**: a depth-first traversal. The recursion’s call stack is shown above the tree.`,
		0
	);
	const visit = (i: number) => {
		out.push(i);
		snap(
			i,
			`**Visit ${T_LABELS[i]}** → output: ${out.map((o) => T_LABELS[o]).join(' ')}`,
			visitLine,
			i
		);
	};
	const rec_ = (i: number) => {
		if (!T_SLOTS.has(i)) return;
		stack.push(i);
		snap(i, `Call on **${T_LABELS[i]}**.`, 0);
		const L = 2 * i + 1;
		const R = 2 * i + 2;
		if (order === 'pre') visit(i);
		if (T_SLOTS.has(L)) {
			snap(
				i,
				`${T_LABELS[i]}: traverse the **left** subtree (${T_LABELS[L]}).`,
				order === 'pre' ? 2 : 1
			);
			rec_(L);
		} else snap(i, `${T_LABELS[i]}.left = NULL → return immediately.`, 0);
		if (order === 'in') visit(i);
		if (T_SLOTS.has(R)) {
			snap(
				i,
				`${T_LABELS[i]}: traverse the **right** subtree (${T_LABELS[R]}).`,
				order === 'post' ? 2 : 3
			);
			rec_(R);
		} else snap(i, `${T_LABELS[i]}.right = NULL → return.`, 0);
		if (order === 'post') visit(i);
		stack.pop();
	};
	rec_(0);
	snap(
		null,
		`Done. **${names[order]}** = ${out.map((o) => T_LABELS[o]).join(' ')} — each node visited exactly once: **Θ(n)** time, **O(h)** stack space.`,
		visitLine
	);
	// compress: drop the "return immediately" chatter for leaves to keep pace brisk
	const frames = rec.frames.filter((f) => !/= NULL → return/.test(f.caption));
	return { frames, steps, title: names[order] };
}

export function levelOrder(): Animation {
	const rec = new Rec();
	const out: number[] = [];
	const q: number[] = [];
	const steps = [
		'Enqueue the root',
		'While the queue is not empty: **dequeue** `x` and visit it',
		'Enqueue `x.left` and `x.right` if they exist'
	];
	const outY = 4 * DY - 10;
	const qY = -70;
	const snap = (cur: number | null, caption: string, line: number) => {
		const tones: Record<number, Tone> = {};
		for (const o of out) tones[o] = 'visited';
		for (const s of q) tones[s] = 'compare';
		if (cur !== null) tones[cur] = 'found';
		const extra: VNode[] = [
			...out.map((i, k) => {
				const s = slotX(i, LEVELS, GAP);
				return {
					id: `o${i}`,
					shape: 'chip' as const,
					x: (k - (T_SLOTS.size - 1) / 2) * 46,
					y: outY,
					w: 38,
					h: 34,
					label: T_LABELS[i],
					tone: (i === cur ? 'found' : 'visited') as Tone,
					enter: { x: s.x, y: s.y },
					z: 3
				};
			}),
			...q.map((i, k) => {
				const s = slotX(i, LEVELS, GAP);
				return {
					id: `q${i}`,
					shape: 'chip' as const,
					x: (k - 1.5) * 46,
					y: qY,
					w: 38,
					h: 34,
					label: T_LABELS[i],
					tone: 'compare' as Tone,
					enter: { x: s.x, y: s.y },
					exit: { x: -3 * 46, y: qY },
					z: 3
				};
			})
		];
		const texts: VText[] = [
			{
				id: 'outl',
				x: -((T_SLOTS.size - 1) / 2) * 46 - 34,
				y: outY + 5,
				text: 'output',
				anchor: 'end',
				size: 12,
				tone: 'muted'
			},
			{
				id: 'ql',
				x: -1.5 * 46 - 34,
				y: qY + 5,
				text: 'queue (front →)',
				anchor: 'end',
				size: 12,
				tone: 'muted'
			}
		];
		rec.push(slotFrame(T_SLOTS, caption, { tones, labels: T_LABELS, extra, texts, line }));
	};
	q.push(0);
	snap(
		null,
		'**Level-order (breadth-first)** traversal uses a **FIFO queue**. Start by enqueuing the root.',
		0
	);
	while (q.length) {
		const x = q.shift()!;
		out.push(x);
		snap(x, `Dequeue and visit **${T_LABELS[x]}** (level ${Math.floor(Math.log2(x + 1))}).`, 1);
		const kids = [2 * x + 1, 2 * x + 2].filter((c) => T_SLOTS.has(c));
		if (kids.length) {
			q.push(...kids);
			snap(x, `Enqueue its children: ${kids.map((k) => T_LABELS[k]).join(', ')}.`, 2);
		}
	}
	snap(
		null,
		`Done: ${out.map((o) => T_LABELS[o]).join(' ')} — nodes appear **level by level**. Time Θ(n); queue holds up to one full level → O(w) space (w = max width).`,
		1
	);
	return { frames: rec.frames, steps, title: 'Level-order (BFS)' };
}

/* ---------- array representation ---------- */

export function arrayRep(): Animation {
	const labels: Record<number, string> = {
		0: 'A',
		1: 'B',
		2: 'C',
		3: 'D',
		4: 'E',
		5: 'F',
		6: 'G',
		8: 'H',
		9: 'I'
	};
	const slots = new Set(Object.keys(labels).map(Number));
	const N = 10;
	const ay = 4 * DY;
	const cells = (hi: Record<number, Tone>): VNode[] =>
		range(0, N - 1).map((i) => ({
			id: `c${i}`,
			shape: 'cell',
			x: (i - (N - 1) / 2) * 50,
			y: ay,
			w: 46,
			h: 46,
			label: labels[i] ?? '',
			tone: hi[i] ?? (labels[i] ? undefined : 'ghost'),
			sub: String(i),
			subPos: 'below',
			subTone: 'muted'
		}));
	const frames: Frame[] = [];
	const f = (caption: string, hi: Record<number, Tone>, line?: number) =>
		frames.push(slotFrame(slots, caption, { tones: hi, labels, extra: cells(hi), line }));
	f(
		'Store the tree in an array in **level order**: the node at index `i` has fixed positions for its relatives (0-based).',
		{},
		0
	);
	f('Root at index **0**.', { 0: 'found' }, 0);
	f(
		'Node B is at `i = 1`: left child at `2i + 1 = 3` (D), right child at `2i + 2 = 4` (E).',
		{ 1: 'active', 3: 'compare', 4: 'compare' },
		1
	);
	f(
		'Node D is at `i = 3`: children at 7 and 8 — index 7 is **empty** (no left child) but its slot is still reserved.',
		{ 3: 'active', 7: 'warn', 8: 'compare' },
		1
	);
	f(
		'Parent of I (`i = 9`) is at `⌊(9 − 1) / 2⌋ = 4` → E. No pointers are stored at all.',
		{ 9: 'active', 4: 'compare' },
		2
	);
	f(
		'Efficient for **complete** trees (heaps). For sparse or skewed trees, a tree of height h needs up to **2^h+1^ − 1** slots — mostly empty.',
		{ 7: 'warn' },
		3
	);
	return {
		frames,
		steps: [
			'`root` at index 0',
			'`left(i) = 2i + 1`, `right(i) = 2i + 2`',
			'`parent(i) = ⌊(i − 1) / 2⌋`',
			'Space: 2^h+1^ − 1 slots for height h'
		],
		title: 'Array representation'
	};
}

export const TRAVERSAL_TREE = { labels: T_LABELS, slots: T_SLOTS };
