import {
	nid,
	Rec,
	type Animation,
	type Frame,
	type Tone,
	type VNode,
	type VPointer,
	type VText
} from './core';

interface Item {
	id: string;
	val: string;
}

const CELL = 52;

/* =====================================================================
   Array-based stack (vertical)
   ===================================================================== */

export const PUSH_STEPS = [
	'If `top = capacity − 1` → **overflow**',
	'`top ← top + 1`',
	'`A[top] ← x`'
];
export const POP_STEPS = [
	'If `top = −1` → **underflow**',
	'`x ← A[top]`',
	'`top ← top − 1`; return `x`'
];
export const STACK_STEPS = [
	...PUSH_STEPS.map((s) => 'push — ' + s),
	...POP_STEPS.map((s) => 'pop — ' + s)
];

export class StackViz {
	items: Item[] = [];
	cap: number;
	rec = new Rec();
	constructor(vals: (number | string)[], cap = 6) {
		this.cap = cap;
		for (const v of vals) this.items.push({ id: nid('s'), val: String(v) });
	}
	y(i: number) {
		return -i * CELL;
	}
	frame(o: {
		caption: string;
		line?: number;
		tones?: Record<string, Tone | undefined>;
		extra?: VNode[];
		texts?: VText[];
		warn?: boolean;
	}): Frame {
		const nodes: VNode[] = [];
		for (let i = 0; i < this.cap; i++) {
			nodes.push({
				id: `cell${i}`,
				shape: 'cell',
				x: 0,
				y: this.y(i),
				w: 84,
				h: 48,
				sub: String(i),
				subPos: 'left',
				tone: o.warn ? 'warn' : undefined,
				z: 0
			});
		}
		this.items.forEach((it, i) => {
			nodes.push({
				id: it.id,
				shape: 'chip',
				x: 0,
				y: this.y(i),
				w: 74,
				h: 38,
				label: it.val,
				tone: o.tones?.[it.id] ?? 'default',
				z: 2,
				enter: { x: 0, y: this.y(this.cap) - 40 },
				exit: { x: 0, y: this.y(this.cap) - 40 }
			});
		});
		nodes.push({ id: 'base', shape: 'anchor', x: 0, y: this.y(-1) + 8, r: 2 });
		if (o.extra) nodes.push(...o.extra);
		const top = this.items.length - 1;
		const ptrs: VPointer[] = [
			{
				id: 'top',
				target: top >= 0 ? `cell${top}` : 'base',
				label: 'top',
				side: 'right',
				tone: 'active'
			}
		];
		const texts: VText[] = [
			{
				id: 'topv',
				x: 0,
				y: this.y(-1) + 22,
				text: `top = ${top}`,
				mono: true,
				tone: 'active',
				size: 14,
				weight: 700
			},
			...(o.texts ?? [])
		];
		return { nodes, pointers: ptrs, texts, caption: o.caption, line: o.line };
	}
	snap(o: Parameters<StackViz['frame']>[0]) {
		this.rec.push(this.frame(o));
	}
	take(steps?: string[], title?: string): Animation {
		const a = this.rec.anim(steps, title);
		this.rec = new Rec();
		return a;
	}
	pushOp(v: number | string, frames = this): void {
		if (this.items.length >= this.cap) {
			frames.snap({
				caption: `\`top = ${this.items.length - 1} = capacity − 1\` → **stack overflow**. A static array cannot grow; a dynamic array would reallocate (amortised O(1)).`,
				line: 0,
				warn: true
			});
			return;
		}
		frames.snap({
			caption: `push(**${v}**): check \`top < capacity − 1\` → space available.`,
			line: 0
		});
		const it = { id: nid('s'), val: String(v) };
		this.items.push(it);
		frames.snap({
			caption: `\`top ← ${this.items.length - 1}\`, then \`A[top] ← ${v}\`. The new element sits **on top** — LIFO order.`,
			line: 2,
			tones: { [it.id]: 'new' }
		});
	}
	push(v: number | string): Animation {
		this.pushOp(v);
		return this.take(STACK_STEPS, `push(${v})`);
	}
	popOp(): string | null {
		if (!this.items.length) {
			this.snap({
				caption: '`top = −1` → **stack underflow**: nothing to pop.',
				line: 3,
				warn: true
			});
			return null;
		}
		const it = this.items[this.items.length - 1];
		this.snap({
			caption: `pop(): the element at \`A[top]\` is **${it.val}** — the most recently pushed.`,
			line: 4,
			tones: { [it.id]: 'remove' }
		});
		this.items.pop();
		this.snap({
			caption: `\`top ← ${this.items.length - 1}\`; return **${it.val}**. (The slot is logically free; its old contents need not be erased.)`,
			line: 5,
			texts: [
				{
					id: 'ret',
					x: 130,
					y: this.y(this.items.length),
					text: `returned ${it.val}`,
					tone: 'remove',
					mono: true,
					anchor: 'start'
				}
			]
		});
		return it.val;
	}
	pop(): Animation {
		this.popOp();
		return this.take(STACK_STEPS, 'pop()');
	}
	peek(): Animation {
		const it = this.items[this.items.length - 1];
		if (!it)
			this.snap({ caption: 'Empty stack — `peek` is undefined (underflow).', line: 0, warn: true });
		else
			this.snap({
				caption: `peek()/top(): read \`A[top]\` = **${it.val}** without removing it. O(1).`,
				line: 1,
				tones: { [it.id]: 'found' }
			});
		return this.take(
			['If `top = −1` → underflow', 'Return `A[top]` (no change to `top`)'],
			'peek()'
		);
	}
	demo(): Animation {
		const frames: Frame[] = [];
		const add = (a: Animation) => frames.push(...a.frames);
		this.snap({
			caption: `An empty stack backed by an array of capacity ${this.cap}. \`top = −1\` means empty.`,
			line: 0
		});
		add(this.take());
		for (const v of [12, 7, 31]) {
			this.pushOp(v);
			add(this.take());
		}
		this.popOp();
		add(this.take());
		this.pushOp(19);
		add(this.take());
		this.popOp();
		add(this.take());
		this.popOp();
		add(this.take());
		return { frames, steps: STACK_STEPS, title: 'push / pop' };
	}
}

export function stackDemo(): Animation {
	return new StackViz([], 6).demo();
}

export function overflowDemo(): Animation {
	const s = new StackViz([4, 8, 15, 16], 4);
	s.snap({ caption: 'A full stack: `top = capacity − 1 = 3`.', line: 0 });
	s.pushOp(23);
	const a = s.take(STACK_STEPS);
	const s2 = new StackViz([], 4);
	s2.snap({ caption: 'An empty stack: `top = −1`.', line: 3 });
	s2.popOp();
	const b = s2.take(STACK_STEPS);
	return { frames: [...a.frames, ...b.frames], steps: STACK_STEPS, title: 'Overflow / underflow' };
}

/* =====================================================================
   Balanced-parentheses checker
   ===================================================================== */

export function bracketCheck(expr: string): Animation {
	const rec = new Rec();
	const chars = [...expr];
	const stack: Item[] = [];
	const pair: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
	const W = 44;
	const x0 = -((chars.length - 1) * W) / 2;
	const SX = x0 + chars.length * W + 70;
	const steps = [
		'Scan the expression left → right',
		'Opening bracket → **push** it',
		'Closing bracket → if stack empty → **unbalanced**; else **pop** and check it matches',
		'At the end: balanced ⇔ stack is **empty**'
	];
	const frame = (
		i: number,
		caption: string,
		line: number,
		tones: Record<number, Tone> = {},
		stTones: Record<string, Tone> = {},
		warn = false
	) => {
		const nodes: VNode[] = chars.map((c, k) => ({
			id: `c${k}`,
			shape: 'cell' as const,
			x: x0 + k * W,
			y: -150,
			w: 40,
			h: 40,
			label: c,
			tone: tones[k] ?? (k < i ? 'visited' : undefined)
		}));
		for (let k = 0; k < 5; k++)
			nodes.push({
				id: `sc${k}`,
				shape: 'cell',
				x: SX,
				y: -k * 46,
				w: 64,
				h: 42,
				tone: warn ? 'warn' : undefined,
				z: 0
			});
		stack.forEach((it, k) =>
			nodes.push({
				id: it.id,
				shape: 'chip',
				x: SX,
				y: -k * 46,
				w: 54,
				h: 34,
				label: it.val,
				tone: stTones[it.id] ?? 'default',
				z: 2,
				enter: { x: x0 + Math.min(i, chars.length - 1) * W, y: -150 },
				exit: { x: SX + 90, y: -k * 46 }
			})
		);
		nodes.push({ id: 'sbase', shape: 'anchor', x: SX, y: 46, r: 2 });
		const ptrs: VPointer[] = [];
		if (i < chars.length)
			ptrs.push({ id: 'i', target: `c${i}`, label: 'i', side: 'above', tone: 'compare' });
		ptrs.push({
			id: 'top',
			target: stack.length ? stack[stack.length - 1].id : 'sbase',
			label: 'top',
			side: 'right',
			tone: 'active'
		});
		const texts: VText[] = [{ id: 'lbl', x: SX, y: 64, text: 'stack', tone: 'muted', size: 12 }];
		rec.push({ nodes, pointers: ptrs, texts, caption, line });
	};
	frame(0, `Check whether **${expr}** is balanced using a stack.`, 0);
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i];
		if ('([{'.includes(c)) {
			frame(i, `\`${c}\` is an opening bracket → push.`, 1, { [i]: 'active' });
			stack.push({ id: nid('b'), val: c });
			frame(
				i,
				`Pushed \`${c}\`. Stack holds the brackets still waiting to be closed.`,
				1,
				{ [i]: 'active' },
				{ [stack[stack.length - 1].id]: 'new' }
			);
		} else if (c in pair) {
			if (!stack.length) {
				frame(
					i,
					`\`${c}\` but the stack is **empty** → no matching opener → **unbalanced**.`,
					2,
					{ [i]: 'remove' },
					{},
					true
				);
				return rec.anim(steps, expr);
			}
			const t = stack[stack.length - 1];
			const ok = t.val === pair[c];
			frame(
				i,
				`\`${c}\` is a closing bracket → compare with \`top = ${t.val}\`: ${ok ? '**match**' : '**mismatch**'}.`,
				2,
				{ [i]: ok ? 'found' : 'remove' },
				{ [t.id]: ok ? 'found' : 'remove' }
			);
			if (!ok) {
				frame(
					i,
					`\`${t.val}\` cannot be closed by \`${c}\` → **unbalanced**.`,
					2,
					{ [i]: 'remove' },
					{ [t.id]: 'remove' },
					true
				);
				return rec.anim(steps, expr);
			}
			stack.pop();
			frame(i + 1, `Pop \`${t.val}\` — this pair is closed.`, 2);
		} else {
			frame(i, `\`${c}\` is not a bracket → ignore.`, 0, { [i]: 'muted' });
		}
	}
	if (stack.length)
		frame(
			chars.length,
			`End of input but the stack still holds ${stack.length} unmatched opener(s) → **unbalanced**.`,
			3,
			{},
			{},
			true
		);
	else
		frame(
			chars.length,
			`End of input and the stack is **empty** → the expression is **balanced**. Time O(n), space O(n).`,
			3
		);
	return rec.anim(steps, expr);
}

/* =====================================================================
   Queues: linear array & circular array
   ===================================================================== */

export const ENQ_STEPS = ['If queue full → **overflow**', '`rear ← rear + 1`', '`A[rear] ← x`'];
export const DEQ_STEPS = [
	'If queue empty → **underflow**',
	'`x ← A[front]`',
	'`front ← front + 1`; return `x`'
];
export const LQ_STEPS = [
	...ENQ_STEPS.map((s) => 'enqueue — ' + s),
	...DEQ_STEPS.map((s) => 'dequeue — ' + s)
];
export const CENQ_STEPS = [
	'If `(rear + 1) mod N = front` → **full**',
	'`rear ← (rear + 1) mod N`',
	'`A[rear] ← x`'
];
export const CDEQ_STEPS = [
	'If `count = 0` → **empty**',
	'`x ← A[front]`',
	'`front ← (front + 1) mod N`; return `x`'
];
export const CQ_STEPS = [
	...CENQ_STEPS.map((s) => 'enqueue — ' + s),
	...CDEQ_STEPS.map((s) => 'dequeue — ' + s)
];

export class LinearQueue {
	slots: (Item | null)[];
	front = 0;
	rear = -1;
	cap: number;
	rec = new Rec();
	constructor(cap = 7) {
		this.cap = cap;
		this.slots = Array(cap).fill(null);
	}
	x(i: number) {
		return (i - (this.cap - 1) / 2) * 58;
	}
	frame(
		caption: string,
		line?: number,
		tones: Record<string, Tone> = {},
		warn = false,
		texts: VText[] = []
	): Frame {
		const nodes: VNode[] = [];
		for (let i = 0; i < this.cap; i++) {
			const wasted = i < this.front && !this.slots[i];
			nodes.push({
				id: `q${i}`,
				shape: 'cell',
				x: this.x(i),
				y: 0,
				w: 52,
				h: 52,
				sub: String(i),
				subPos: 'below',
				tone: warn ? 'warn' : wasted ? 'ghost' : undefined,
				z: 0
			});
		}
		this.slots.forEach((it, i) => {
			if (it)
				nodes.push({
					id: it.id,
					shape: 'chip',
					x: this.x(i),
					y: 0,
					w: 42,
					h: 42,
					label: it.val,
					tone: tones[it.id] ?? 'default',
					z: 2,
					enter: { x: this.x(i), y: -110 },
					exit: { x: this.x(i), y: 110 }
				});
		});
		nodes.push({ id: 'qL', shape: 'anchor', x: this.x(-1), y: 0, r: 26 });
		const ptrs: VPointer[] = [];
		const fT = this.front < this.cap ? `q${this.front}` : 'qL';
		ptrs.push({
			id: 'front',
			target: fT,
			label: `front=${this.front}`,
			side: 'below',
			tone: 'found',
			offset: 18
		});
		ptrs.push({
			id: 'rear',
			target: this.rear >= 0 ? `q${this.rear}` : 'qL',
			label: `rear=${this.rear}`,
			side: 'above',
			tone: 'active'
		});
		return { nodes, pointers: ptrs, texts, caption, line };
	}
	enq(v: number | string) {
		if (this.rear === this.cap - 1) {
			const free = this.slots.filter((s) => !s).length;
			this.rec.push(
				this.frame(
					`\`rear = N − 1\` → reported **full**, yet ${free} slot(s) at the front are empty. This is the **false overflow** problem of the linear array queue.`,
					0,
					{},
					true
				)
			);
			return;
		}
		this.rear += 1;
		const it = { id: nid('q'), val: String(v) };
		this.slots[this.rear] = it;
		this.rec.push(
			this.frame(
				`enqueue(**${v}**): \`rear ← ${this.rear}\`, \`A[${this.rear}] ← ${v}\`. Elements join at the **rear**.`,
				2,
				{ [it.id]: 'new' }
			)
		);
	}
	deq() {
		if (this.front > this.rear) {
			this.rec.push(this.frame('`front > rear` → queue is **empty** (underflow).', 3, {}, true));
			return;
		}
		const it = this.slots[this.front]!;
		this.rec.push(
			this.frame(
				`dequeue(): the element at \`front\` (**${it.val}**) is the **oldest** — FIFO.`,
				4,
				{ [it.id]: 'remove' }
			)
		);
		this.slots[this.front] = null;
		this.front += 1;
		this.rec.push(
			this.frame(
				`\`front ← ${this.front}\`. Slot ${this.front - 1} is now unusable in a linear queue.`,
				5
			)
		);
	}
}

export function linearQueueDemo(): Animation {
	const q = new LinearQueue(6);
	q.rec.push(q.frame('Empty queue: `front = 0`, `rear = −1`. Capacity N = 6.', 0));
	for (const v of [5, 9, 2, 7]) q.enq(v);
	q.deq();
	q.deq();
	q.enq(4);
	q.enq(8);
	q.enq(1);
	const frames = q.rec.frames;
	return { frames, steps: LQ_STEPS, title: 'Linear queue' };
}

export class CircularQueue {
	slots: (Item | null)[];
	front = 0;
	rear: number;
	count = 0;
	N: number;
	rec = new Rec();
	R: number;
	constructor(N = 8) {
		this.N = N;
		this.rear = N - 1;
		this.slots = Array(N).fill(null);
		this.R = 120;
	}
	pos(i: number, r = this.R) {
		const a = -Math.PI / 2 + (i / this.N) * Math.PI * 2;
		return { x: Math.cos(a) * r, y: Math.sin(a) * r, a };
	}
	side(i: number): 'above' | 'below' | 'left' | 'right' {
		const { a } = this.pos(i);
		const c = Math.cos(a);
		const s = Math.sin(a);
		if (Math.abs(s) >= Math.abs(c)) return s < 0 ? 'above' : 'below';
		return c < 0 ? 'left' : 'right';
	}
	frame(
		caption: string,
		line?: number,
		tones: Record<string, Tone> = {},
		warn = false,
		extra: VText[] = []
	): Frame {
		const nodes: VNode[] = [];
		for (let i = 0; i < this.N; i++) {
			const p = this.pos(i);
			nodes.push({
				id: `c${i}`,
				shape: 'cell',
				x: p.x,
				y: p.y,
				w: 50,
				h: 50,
				tone: warn ? 'warn' : undefined,
				z: 0
			});
			const ip = this.pos(i, this.R - 50);
			nodes.push({ id: `ci${i}`, shape: 'anchor', x: ip.x, y: ip.y, r: 1 });
		}
		this.slots.forEach((it, i) => {
			if (!it) return;
			const p = this.pos(i);
			const out = this.pos(i, this.R + 90);
			nodes.push({
				id: it.id,
				shape: 'chip',
				x: p.x,
				y: p.y,
				w: 40,
				h: 40,
				label: it.val,
				tone: tones[it.id] ?? 'default',
				z: 2,
				enter: out,
				exit: { x: 0, y: 0 }
			});
		});
		const texts: VText[] = [];
		for (let i = 0; i < this.N; i++) {
			const ip = this.pos(i, this.R - 44);
			texts.push({
				id: `ix${i}`,
				x: ip.x,
				y: ip.y + 4,
				text: String(i),
				size: 11,
				tone: 'muted',
				mono: true
			});
		}
		texts.push({
			id: 'cnt',
			x: 0,
			y: -6,
			text: `count = ${this.count}`,
			mono: true,
			size: 14,
			weight: 700,
			tone: 'active'
		});
		texts.push({
			id: 'cap',
			x: 0,
			y: 16,
			text: `N = ${this.N}`,
			mono: true,
			size: 12,
			tone: 'muted'
		});
		texts.push(...extra);
		const sameSpot = this.front === this.rear;
		const ptrs: VPointer[] = [
			{
				id: 'front',
				target: `c${this.front}`,
				label: 'front',
				side: this.side(this.front),
				tone: 'found'
			},
			{
				id: 'rear',
				target: `c${this.rear}`,
				label: 'rear',
				side: this.side(this.rear),
				tone: 'active',
				offset: sameSpot ? 28 : 0
			}
		];
		return { nodes, pointers: ptrs, texts, caption, line };
	}
	enq(v: number | string) {
		if (this.count === this.N) {
			this.rec.push(
				this.frame(
					`\`count = N\` → queue is **full** — every slot is in use; no space is wasted.`,
					0,
					{},
					true
				)
			);
			return;
		}
		const old = this.rear;
		this.rear = (this.rear + 1) % this.N;
		const it = { id: nid('c'), val: String(v) };
		this.slots[this.rear] = it;
		this.count++;
		this.rec.push(
			this.frame(
				`enqueue(**${v}**): \`rear ← (${old} + 1) mod ${this.N} = ${this.rear}\`${old === this.N - 1 ? ' — **wraps around** to index 0' : ''}; store ${v}.`,
				1,
				{ [it.id]: 'new' }
			)
		);
	}
	deq() {
		if (!this.count) {
			this.rec.push(this.frame('`count = 0` → **underflow**.', 3, {}, true));
			return;
		}
		const it = this.slots[this.front]!;
		this.rec.push(
			this.frame(`dequeue(): remove **${it.val}** from \`A[front = ${this.front}]\`.`, 4, {
				[it.id]: 'remove'
			})
		);
		this.slots[this.front] = null;
		const old = this.front;
		this.front = (this.front + 1) % this.N;
		this.count--;
		this.rec.push(
			this.frame(
				`\`front ← (${old} + 1) mod ${this.N} = ${this.front}\`. The freed slot can be **reused** when \`rear\` wraps around.`,
				5
			)
		);
	}
}

export function circularQueueDemo(): Animation {
	const q = new CircularQueue(8);
	q.rec.push(
		q.frame(
			'A circular queue treats the array as a **ring**: index N − 1 is followed by index 0. Empty: `front = 0`, `rear = N − 1`.',
			0
		)
	);
	for (const v of [3, 8, 1, 6, 4, 9]) q.enq(v);
	for (let i = 0; i < 4; i++) q.deq();
	for (const v of [2, 7, 5]) q.enq(v);
	q.rec.push(
		q.frame(
			'`rear` wrapped past index 7 to reuse slots freed by dequeues — the **false overflow** of the linear queue is gone.',
			1
		)
	);
	return { frames: q.rec.frames, steps: CQ_STEPS, title: 'Circular queue' };
}
