import {
	nid,
	Rec,
	type Animation,
	type Frame,
	type Tone,
	type VEdge,
	type VNode,
	type VText
} from './core';
import { slotX, DY } from './tree';

export type Mode = 'max' | 'min';

interface Item {
	id: string;
	val: number;
	tag?: string;
}

const LEVELS = 4;
const LEAF = 64;
const ARR_Y = 3 * DY + 112;
const CELL_W = 46;

export const HEAP_INSERT = [
	'Place `x` at `A[n]` — the next free leaf (keeps the **shape** property); `n ← n + 1`',
	'**Sift-up**: compare `A[i]` with its parent `A[⌊(i − 1)/2⌋]`',
	'If the order is violated → swap, `i ← parent`, repeat',
	'Stop at the root or when the parent already dominates'
];
export const HEAP_EXTRACT = [
	'If `n = 0` → **underflow**',
	'Save `A[0]`; move the last element `A[n − 1]` to the root; `n ← n − 1`',
	'**Sift-down**: find the dominant child of `A[i]`',
	'If that child dominates `A[i]` → swap, `i ← child`, repeat; else stop',
	'Return the saved root'
];
export const HEAP_BUILD = [
	'Copy all n keys into the array in arbitrary order',
	'Leaves (`i ≥ ⌊n/2⌋`) are already one-element heaps',
	'For `i ← ⌊n/2⌋ − 1` **down to** 0: sift-down(i)',
	'Total work Σ (height of each node) = **O(n)**'
];
export const HEAP_SORT = [
	'Build a max-heap from the array — O(n)',
	'Swap `A[0]` (current max) with `A[n − 1]`; `n ← n − 1`',
	'Sift-down(0) to repair the heap — O(log n)',
	'Repeat until n = 1 → array sorted ascending, **in place**'
];

export class HeapViz {
	a: Item[] = [];
	mode: Mode;
	cap: number;
	rec = new Rec();
	heapSize = -1; // for heapsort; -1 = whole array
	pq = false;
	constructor(vals: (number | [number, string])[], mode: Mode = 'max', cap = 15) {
		this.mode = mode;
		this.cap = cap;
		for (const v of vals) {
			if (Array.isArray(v)) this.a.push({ id: nid('h'), val: v[0], tag: v[1] });
			else this.a.push({ id: nid('h'), val: v });
		}
	}
	get n() {
		return this.heapSize < 0 ? this.a.length : this.heapSize;
	}
	beats(x: Item, y: Item) {
		return this.mode === 'max' ? x.val > y.val : x.val < y.val;
	}
	rel() {
		return this.mode === 'max' ? '>' : '<';
	}
	word() {
		return this.mode === 'max' ? 'larger' : 'smaller';
	}
	cellX(i: number) {
		return (i - (this.cap - 1) / 2) * CELL_W;
	}

	frame(
		caption: string,
		line?: number,
		tones: Record<string, Tone | undefined> = {},
		extraTexts: VText[] = [],
		extra: VNode[] = []
	): Frame {
		const nodes: VNode[] = [];
		const edges: VEdge[] = [];
		const n = this.n;
		for (let i = 0; i < this.cap; i++) {
			const s = slotX(i, LEVELS, LEAF);
			nodes.push({ id: `s${i}`, shape: 'anchor', x: s.x, y: s.y });
			if (i > 0 && i < n)
				edges.push({ id: `e${i}`, from: `s${Math.floor((i - 1) / 2)}`, to: `s${i}` });
			nodes.push({
				id: `cell${i}`,
				shape: 'cell',
				x: this.cellX(i),
				y: ARR_Y,
				w: 42,
				h: 42,
				sub: String(i),
				subPos: 'below',
				subTone: 'muted',
				tone: i >= this.a.length ? 'ghost' : undefined,
				z: 0
			});
		}
		this.a.forEach((it, i) => {
			const s = slotX(i, LEVELS, LEAF);
			const sorted = i >= n;
			const t = tones[it.id] ?? (sorted ? 'found' : undefined);
			if (!sorted) {
				nodes.push({
					id: `T${it.id}`,
					x: s.x,
					y: s.y,
					label: String(it.val),
					tone: t,
					sub: it.tag,
					subPos: 'right',
					subTone: 'muted',
					z: 2,
					enter: { x: s.x, y: s.y + 40 },
					exit: this.heapSize < 0 ? { x: slotX(0, LEVELS, LEAF).x, y: -80 } : undefined
				});
			}
			nodes.push({
				id: `A${it.id}`,
				shape: 'chip',
				x: this.cellX(i),
				y: ARR_Y,
				w: 36,
				h: 34,
				label: String(it.val),
				tone: t,
				z: 2,
				enter: { x: this.cellX(i), y: ARR_Y + 70 },
				exit: { x: this.cellX(0), y: ARR_Y + 70 }
			});
		});
		nodes.push(...extra);
		const texts: VText[] = [
			{
				id: 'mode',
				x: this.cellX(0) - 30,
				y: -28,
				text: `${this.mode}-heap · n = ${n}`,
				anchor: 'start',
				mono: true,
				size: 12.5,
				tone: 'muted'
			},
			{
				id: 'arrl',
				x: this.cellX(0) - 28,
				y: ARR_Y + 5,
				text: 'A',
				anchor: 'end',
				mono: true,
				size: 13,
				tone: 'muted',
				weight: 700
			},
			...extraTexts
		];
		return { nodes, edges, texts, caption, line };
	}
	snap(
		caption: string,
		line?: number,
		tones: Record<string, Tone | undefined> = {},
		texts: VText[] = [],
		extra: VNode[] = []
	) {
		this.rec.push(this.frame(caption, line, tones, texts, extra));
	}
	take(steps?: string[], title?: string): Animation {
		const r = this.rec.anim(steps, title);
		this.rec = new Rec();
		return r;
	}
	swap(i: number, j: number) {
		[this.a[i], this.a[j]] = [this.a[j], this.a[i]];
	}
	name(it: Item) {
		return it.tag ? `${it.tag}(${it.val})` : String(it.val);
	}

	siftUp(i: number, line0 = 1) {
		while (i > 0) {
			const p = Math.floor((i - 1) / 2);
			const c = this.a[i];
			const par = this.a[p];
			const viol = this.beats(c, par);
			this.snap(
				`Compare ${this.name(c)} with its parent ${this.name(par)} (index ${p}): \`${c.val} ${viol ? this.rel() : this.mode === 'max' ? '≤' : '≥'} ${par.val}\` → ${viol ? '**violation**' : 'order holds'}.`,
				line0,
				{ [c.id]: 'active', [par.id]: 'compare' }
			);
			if (!viol) {
				this.snap(
					`Heap-order property restored — stop. Sift-up made ${Math.floor(Math.log2(this.n))} comparisons at most (the height).`,
					line0 + 2,
					{ [c.id]: 'found' }
				);
				return;
			}
			this.swap(i, p);
			this.snap(
				`Swap: ${this.name(c)} moves up to index ${p}, ${this.name(par)} moves down to index ${i} — in **both** the tree and the array.`,
				line0 + 1,
				{ [c.id]: 'active', [par.id]: 'compare' }
			);
			i = p;
		}
		this.snap(
			`${this.name(this.a[0])} reached the root — it is the new ${this.mode === 'max' ? 'maximum' : 'minimum'}.`,
			line0 + 2,
			{ [this.a[0].id]: 'found' }
		);
	}

	siftDown(i: number, lineFind = 2, lineSwap = 3) {
		const n = this.n;
		for (;;) {
			const l = 2 * i + 1;
			const r = 2 * i + 2;
			const x = this.a[i];
			if (l >= n) {
				this.snap(
					`${this.name(x)} at index ${i} is a **leaf** (2i + 1 = ${l} ≥ n) — stop.`,
					lineSwap,
					{ [x.id]: 'found' }
				);
				return;
			}
			let c = l;
			if (r < n && this.beats(this.a[r], this.a[l])) c = r;
			const kids =
				r < n
					? `children ${this.name(this.a[l])} and ${this.name(this.a[r])}`
					: `only child ${this.name(this.a[l])}`;
			this.snap(
				`At index ${i} (${this.name(x)}): ${kids} → the ${this.word()} child is **${this.name(this.a[c])}**.`,
				lineFind,
				{
					[x.id]: 'active',
					[this.a[l].id]: 'compare',
					...(r < n ? { [this.a[r].id]: 'compare' } : {})
				}
			);
			if (!this.beats(this.a[c], x)) {
				this.snap(
					`\`${x.val} ${this.mode === 'max' ? '≥' : '≤'} ${this.a[c].val}\` → heap order holds — stop.`,
					lineSwap,
					{ [x.id]: 'found' }
				);
				return;
			}
			const cc = this.a[c];
			this.swap(i, c);
			this.snap(
				`Swap ${this.name(x)} ↔ ${this.name(cc)}; continue sifting down from index ${c}.`,
				lineSwap,
				{ [x.id]: 'active', [cc.id]: 'compare' }
			);
			i = c;
		}
	}

	insert(v: number, tag?: string): Animation {
		if (this.a.length >= this.cap) {
			this.snap(
				`The array is full (capacity ${this.cap}) — **overflow**. A dynamic array would double its capacity.`,
				0
			);
			return this.take(HEAP_INSERT, `insert(${v})`);
		}
		const it: Item = { id: nid('h'), val: v, tag };
		this.a.push(it);
		const i = this.a.length - 1;
		this.snap(
			`Insert **${this.name(it)}** at \`A[${i}]\` — the leftmost free position of the last level, so the tree stays **complete**.`,
			0,
			{ [it.id]: 'new' }
		);
		this.siftUp(i, 1);
		return this.take(HEAP_INSERT, `insert(${v})`);
	}

	extract(): Animation {
		if (!this.a.length) {
			this.snap('Heap is empty — **underflow**.', 0);
			return this.take(HEAP_EXTRACT, 'extract');
		}
		const root = this.a[0];
		const what = this.mode === 'max' ? 'max' : 'min';
		this.snap(
			`extract-${what}(): the root **${this.name(root)}** is the ${what === 'max' ? 'maximum' : 'minimum'} — read it in O(1).`,
			1,
			{ [root.id]: 'remove' }
		);
		if (this.a.length === 1) {
			this.a.pop();
			this.snap(`Removed the only element; heap is now empty.`, 4, {}, [
				{ id: 'ret', x: 0, y: -60, text: `returned ${this.name(root)}`, tone: 'remove', mono: true }
			]);
			return this.take(HEAP_EXTRACT, `extract-${what}`);
		}
		const last = this.a[this.a.length - 1];
		this.snap(
			`Move the **last** element ${this.name(last)} (index ${this.a.length - 1}) to the root so the shape stays complete.`,
			1,
			{ [root.id]: 'remove', [last.id]: 'active' }
		);
		this.a[0] = last;
		this.a.pop();
		this.snap(
			`Root removed; ${this.name(last)} now sits at index 0 and probably violates the heap order.`,
			1,
			{ [last.id]: 'active' },
			[{ id: 'ret', x: 0, y: -60, text: `returned ${this.name(root)}`, tone: 'remove', mono: true }]
		);
		this.siftDown(0, 2, 3);
		this.snap(`Heap restored in O(log n). Returned **${this.name(root)}**.`, 4, {}, [
			{ id: 'ret', x: 0, y: -60, text: `returned ${this.name(root)}`, tone: 'remove', mono: true }
		]);
		return this.take(HEAP_EXTRACT, `extract-${what}`);
	}

	peek(): Animation {
		if (!this.a.length) this.snap('Empty heap — nothing to peek.', 0);
		else
			this.snap(
				`peek(): \`A[0]\` = **${this.name(this.a[0])}** is the ${this.mode === 'max' ? 'maximum' : 'minimum'}. **O(1)**, no restructuring.`,
				0,
				{ [this.a[0].id]: 'found' }
			);
		return this.take(['Return `A[0]`'], 'peek');
	}

	build(): Animation {
		const n = this.a.length;
		this.snap(
			`Start from an **arbitrary** array of ${n} keys. Interpreted as a complete tree, it violates the ${this.mode}-heap property.`,
			0
		);
		const leaves: Record<string, Tone> = {};
		for (let i = Math.floor(n / 2); i < n; i++) leaves[this.a[i].id] = 'visited';
		this.snap(
			`Indices ${Math.floor(n / 2)}…${n - 1} are **leaves** — already valid heaps. Begin at the last internal node, \`i = ⌊n/2⌋ − 1 = ${Math.floor(n / 2) - 1}\`.`,
			1,
			leaves
		);
		for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
			this.snap(
				`sift-down(${i}) on ${this.a[i].val}: make the subtree rooted at index ${i} a heap.`,
				2,
				{ [this.a[i].id]: 'active' }
			);
			this.siftDown(i, 2, 2);
		}
		this.snap(
			`Every subtree is now a heap → the whole array is a **${this.mode}-heap**. Floyd’s bottom-up method costs **O(n)**, not O(n log n).`,
			3
		);
		return this.take(HEAP_BUILD, 'build-heap');
	}

	sort(): Animation {
		this.mode = 'max';
		const b = this.build();
		const frames: Frame[] = b.frames.map((f) => ({ ...f, line: 0 }));
		this.heapSize = this.a.length;
		while (this.heapSize > 1) {
			const last = this.heapSize - 1;
			const top = this.a[0];
			this.snap(
				`Swap the max **${top.val}** (root) with \`A[${last}]\` = ${this.a[last].val}.`,
				1,
				{ [top.id]: 'remove', [this.a[last].id]: 'active' }
			);
			this.swap(0, last);
			this.heapSize -= 1;
			this.snap(
				`${top.val} is now in its **final** position (index ${last}); shrink the heap to n = ${this.heapSize}.`,
				1,
				{ [top.id]: 'found' }
			);
			this.siftDown(0, 2, 2);
		}
		this.heapSize = -1;
		this.snap(
			'Sorted ascending **in place** — O(n log n) time, O(1) extra space, **not stable**.',
			3,
			Object.fromEntries(this.a.map((x) => [x.id, 'found' as Tone]))
		);
		frames.push(...this.rec.frames);
		this.rec = new Rec();
		return { frames, steps: HEAP_SORT, title: 'Heapsort' };
	}

	/** highlight index relations */
	mapping(): Animation {
		const n = this.a.length;
		const pick = [1, 2, 4].filter((i) => i < n);
		this.snap(
			'A heap is a **complete binary tree** stored **implicitly** in an array — no child pointers.',
			0
		);
		this.snap(
			`\`A[0]\` is the root: the ${this.mode === 'max' ? 'maximum' : 'minimum'} element.`,
			0,
			{ [this.a[0].id]: 'found' }
		);
		for (const i of pick) {
			const l = 2 * i + 1;
			const r = 2 * i + 2;
			const t: Record<string, Tone> = {
				[this.a[i].id]: 'active',
				[this.a[Math.floor((i - 1) / 2)].id]: 'visited'
			};
			if (l < n) t[this.a[l].id] = 'compare';
			if (r < n) t[this.a[r].id] = 'compare';
			this.snap(
				`i = ${i}: parent = ⌊(${i} − 1)/2⌋ = ${Math.floor((i - 1) / 2)}, left = 2·${i}+1 = ${l}, right = 2·${i}+2 = ${r}.`,
				1,
				t
			);
		}
		this.snap(
			`Heap-order: every parent ${this.mode === 'max' ? '≥' : '≤'} its children. Siblings are **unordered** — a heap is *not* a sorted array.`,
			2
		);
		return this.take(
			[
				'Level-order layout: root at index 0',
				'`parent(i) = ⌊(i − 1)/2⌋`, `left(i) = 2i + 1`, `right(i) = 2i + 2`',
				'Heap-order property between parent and child only'
			],
			'array ↔ tree'
		);
	}

	current(caption = 'Current heap.'): Frame {
		return this.frame(caption);
	}
}
