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

export type MKind = 'mway' | 'btree' | 'bplus';

interface MKey {
	id: string;
	v: number;
}
interface MNode {
	id: string;
	keys: MKey[];
	kids: (MNode | null)[]; // empty for B-tree / B+ leaves
	next?: MNode | null; // B+ leaf chain
	_sw?: number;
	_x?: number;
	_y?: number;
}

const KW = 36;
const PAD = 6;
const H = 40;
const GAP = 22;
const DY = 96;

const width = (n: MNode) => Math.max(1, n.keys.length) * KW + PAD * 2;

export const BT_INSERT = [
	'Search down to the **leaf** where the key belongs',
	'Insert the key into the leaf in **sorted** position',
	'If the node now has **m keys** (overflow) → split around the median',
	'Left half stays, right half becomes a **new sibling**; the **median moves up** into the parent',
	'If the parent overflows, split it too; a split **root** creates a new root (height + 1)'
];

export const BT_DELETE = [
	'Locate the key; if it is in an **internal** node, replace it with its in-order **predecessor** (max of left subtree) and delete that from the leaf',
	'Remove the key from the leaf',
	'If the node has fewer than ⌈m/2⌉ − 1 keys (**underflow**):',
	'**Borrow** — a sibling with spare keys lends one through the parent (rotation)',
	'**Merge** — otherwise join the node, the parent separator and a sibling; repeat upward',
	'If the root becomes empty, its only child is the new root (height − 1)'
];

export const BP_INSERT = [
	'Descend using separators (`key ≥ separator` → go right) to a **leaf**',
	'Insert into the leaf in sorted order',
	'Leaf overflow → split; **copy** the first key of the right leaf up into the parent',
	'Link leaves: `left.next ← right`',
	'Internal overflow → split and **move** (push) the median up, as in a B-tree'
];

export const BP_DELETE = [
	'Descend to the **leaf** that should contain the key (data lives only in leaves)',
	'Remove the key from the leaf. A separator above may keep a stale copy — it still routes correctly',
	'Leaf **underflow** (< ⌈m/2⌉ − 1 keys) → **borrow** a key from an adjacent leaf and **update the separator** to the new boundary key',
	'Otherwise **merge** with a sibling leaf, repair the leaf chain, and **delete** the separator between them from the parent',
	'Internal underflow → borrow / merge exactly as in a B-tree; an empty root is removed (height − 1)'
];

export const MW_INSERT = [
	'Search for the key; the search ends at a **NULL child pointer** in node `x`',
	'If `x` has fewer than m − 1 keys → insert the key into `x` (sorted)',
	'Otherwise create a **new child node** at that NULL pointer containing the key'
];

export const MW_SEARCH = [
	'In node `x`, compare the key with `k₁ < k₂ < … < kⱼ`',
	'Equal → **found**',
	'If `kᵢ < key < kᵢ₊₁` → descend into child `cᵢ` (between the two keys)',
	'NULL child → **not found**'
];

export class MultiwayViz {
	kind: MKind;
	m: number;
	root: MNode | null = null;
	rec = new Rec();

	constructor(kind: MKind, m: number) {
		this.kind = kind;
		this.m = m;
	}

	get maxKeys() {
		return this.m - 1;
	}
	get minKeys() {
		return Math.ceil(this.m / 2) - 1;
	}

	isLeaf(n: MNode) {
		if (this.kind === 'mway') return n.kids.every((k) => !k);
		return n.kids.length === 0;
	}

	newNode(keys: MKey[] = [], kids: (MNode | null)[] = []): MNode {
		return { id: nid('B'), keys, kids, next: null };
	}
	key(v: number): MKey {
		return { id: nid('k'), v };
	}

	/* ----- layout & frames ----- */

	layout() {
		const measure = (n: MNode): number => {
			const kids = n.kids.filter(Boolean) as MNode[];
			const cw = kids.reduce((a, c) => a + measure(c), 0) + GAP * Math.max(0, kids.length - 1);
			n._sw = Math.max(width(n), cw);
			return n._sw;
		};
		const place = (n: MNode, left: number, d: number) => {
			const kids = n.kids.filter(Boolean) as MNode[];
			const cw = kids.reduce((a, c) => a + c._sw!, 0) + GAP * Math.max(0, kids.length - 1);
			let x = left + (n._sw! - cw) / 2;
			for (const c of kids) {
				place(c, x, d + 1);
				x += c._sw! + GAP;
			}
			n._x = kids.length ? (kids[0]._x! + kids[kids.length - 1]._x!) / 2 : left + n._sw! / 2;
			n._y = d * DY;
		};
		if (!this.root) return;
		measure(this.root);
		place(this.root, 0, 0);
		const off = this.root._x!;
		const shift = (n: MNode) => {
			n._x! -= off;
			n.kids.forEach((c) => c && shift(c));
		};
		shift(this.root);
	}

	all(): MNode[] {
		const out: MNode[] = [];
		const w = (n: MNode | null) => {
			if (!n) return;
			out.push(n);
			n.kids.forEach(w);
		};
		w(this.root);
		return out;
	}

	frame(
		caption: string,
		line?: number,
		o: {
			nodeTones?: Record<string, Tone | undefined>;
			keyTones?: Record<string, Tone | undefined>;
			edgeTones?: Record<string, Tone | undefined>;
			float?: { key: MKey; x: number; y: number; tone?: Tone }[];
			texts?: VText[];
			enterFrom?: Record<string, { x: number; y: number }>;
		} = {}
	): Frame {
		this.layout();
		const nodes: VNode[] = [];
		const edges: VEdge[] = [];
		for (const n of this.all()) {
			const w = width(n);
			const over = n.keys.length > this.maxKeys;
			nodes.push({
				id: n.id,
				shape: 'box',
				x: n._x!,
				y: n._y!,
				w,
				h: H,
				tone: o.nodeTones?.[n.id] ?? (over ? 'warn' : undefined),
				z: 0
			});
			n.keys.forEach((k, j) => {
				nodes.push({
					id: k.id,
					shape: 'key',
					x: n._x! - w / 2 + PAD + (j + 0.5) * KW,
					y: n._y!,
					w: KW - 4,
					h: H - 10,
					label: String(k.v),
					tone: o.keyTones?.[k.id],
					z: 2,
					enter: o.enterFrom?.[k.id]
				});
			});
			n.kids.forEach((c, i) => {
				if (!c) return;
				edges.push({
					id: `e:${c.id}`,
					from: n.id,
					to: c.id,
					fromDx: -w / 2 + PAD + i * KW,
					toSide: 'top',
					tone: o.edgeTones?.[c.id]
				});
			});
			if (this.kind === 'bplus' && n.next && this.isLeaf(n)) {
				edges.push({
					id: `l:${n.id}`,
					from: n.id,
					to: n.next.id,
					fromSide: 'right',
					toSide: 'left',
					arrow: true,
					tone: o.edgeTones?.[`l:${n.id}`] ?? 'muted'
				});
			}
		}
		for (const f of o.float ?? []) {
			nodes.push({
				id: f.key.id,
				shape: 'key',
				x: f.x,
				y: f.y,
				w: KW - 4,
				h: H - 10,
				label: String(f.key.v),
				tone: f.tone ?? 'new',
				z: 3
			});
		}
		const texts: VText[] = [...(o.texts ?? [])];
		if (!this.root)
			texts.push({
				id: 'empty',
				x: 0,
				y: 0,
				text: 'root = NULL (empty tree)',
				mono: true,
				tone: 'muted'
			});
		const badge =
			this.kind === 'mway'
				? `m-way search tree · m = ${this.m}`
				: this.kind === 'btree'
					? `B-tree · order m = ${this.m} · keys/node ${this.minKeys}…${this.maxKeys}`
					: `B+ tree · order m = ${this.m}`;
		const top = this.root ? this.root._y! - 60 : -60;
		texts.push({ id: 'badge', x: 0, y: top, text: badge, mono: true, size: 12, tone: 'muted' });
		return { nodes, edges, texts, caption, line };
	}

	snap(caption: string, line?: number, o: Parameters<MultiwayViz['frame']>[2] = {}) {
		this.rec.push(this.frame(caption, line, o));
	}
	take(steps?: string[], title?: string): Animation {
		const a = this.rec.anim(steps, title);
		this.rec = new Rec();
		return a;
	}
	probeAt(n: MNode, key: MKey, tone: Tone = 'new') {
		this.layout();
		return { key, x: n._x! + width(n) / 2 + 26, y: n._y! - 34, tone };
	}

	/* ----- bulk build without frames ----- */
	static build(kind: MKind, m: number, keys: number[]) {
		const v = new MultiwayViz(kind, m);
		for (const k of keys) v.insert(k);
		v.rec = new Rec();
		return v;
	}

	/* ----- search ----- */

	childIndex(n: MNode, k: number) {
		let i = 0;
		if (this.kind === 'bplus' && !this.isLeaf(n)) {
			while (i < n.keys.length && k >= n.keys[i].v) i++;
		} else {
			while (i < n.keys.length && k > n.keys[i].v) i++;
		}
		return i;
	}

	describeRange(n: MNode, i: number) {
		const lo = i > 0 ? n.keys[i - 1].v : null;
		const hi = i < n.keys.length ? n.keys[i].v : null;
		if (lo === null && hi !== null) return `< ${hi}`;
		if (hi === null && lo !== null) return `> ${lo}`;
		return `between ${lo} and ${hi}`;
	}

	search(k: number): Animation {
		const steps =
			this.kind === 'bplus'
				? [
						'At an internal node, find the first separator `> key`; descend into the child on its left',
						'Internal equality does **not** stop the search: data lives only in leaves',
						'At the leaf, scan for the key'
					]
				: MW_SEARCH;
		const probe = this.key(k);
		let cur = this.root;
		const pathTones: Record<string, Tone> = {};
		if (!cur) {
			this.snap('Empty tree.', 0);
			return this.take(steps, `search(${k})`);
		}
		while (cur) {
			const keyT: Record<string, Tone> = {};
			let found = false;
			for (const key of cur.keys) {
				if (key.v === k) {
					if (this.kind === 'bplus' && !this.isLeaf(cur)) break;
					keyT[key.id] = 'found';
					found = true;
					break;
				}
				if (key.v > k) break;
				keyT[key.id] = 'visited';
			}
			if (found) {
				this.snap(`**${k} found** in this node.`, this.kind === 'bplus' ? 2 : 1, {
					nodeTones: { ...pathTones, [cur.id]: 'found' },
					keyTones: keyT,
					float: [this.probeAt(cur, probe, 'found')]
				});
				return this.take(steps, `search(${k})`);
			}
			if (this.isLeaf(cur) && this.kind !== 'mway') {
				this.snap(
					`Leaf reached and ${k} is not among its keys → **not found**.`,
					this.kind === 'bplus' ? 2 : 3,
					{
						nodeTones: { ...pathTones, [cur.id]: 'remove' },
						keyTones: keyT,
						float: [this.probeAt(cur, probe, 'remove')]
					}
				);
				return this.take(steps, `search(${k})`);
			}
			const i = this.childIndex(cur, k);
			const child: MNode | null = cur.kids[i] ?? null;
			const eq = this.kind === 'bplus' && cur.keys[i - 1]?.v === k;
			this.snap(
				`${k} is ${this.describeRange(cur, i)}${eq ? ' (equal to a separator → go **right**)' : ''} → follow child pointer c${i}${child ? '' : ' = **NULL**'}.`,
				this.kind === 'bplus' ? (eq ? 1 : 0) : child ? 2 : 3,
				{
					nodeTones: { ...pathTones, [cur.id]: 'compare' },
					keyTones: keyT,
					float: [this.probeAt(cur, probe)],
					edgeTones: child ? { [child.id]: 'active' } : {}
				}
			);
			if (!child) {
				this.snap(`NULL child pointer → **${k} not found**.`, 3, {
					nodeTones: pathTones,
					float: [this.probeAt(cur, probe, 'remove')]
				});
				return this.take(steps, `search(${k})`);
			}
			pathTones[cur.id] = 'path';
			cur = child;
		}
		return this.take(steps, `search(${k})`);
	}

	/* ----- insertion ----- */

	descend(k: number, probe: MKey, line: number): { leaf: MNode; path: MNode[]; dup: boolean } {
		let cur = this.root!;
		const path: MNode[] = [];
		const tones: Record<string, Tone> = {};
		for (;;) {
			path.push(cur);
			if (cur.keys.some((x) => x.v === k) && !(this.kind === 'bplus' && !this.isLeaf(cur))) {
				return { leaf: cur, path, dup: true };
			}
			const i = this.childIndex(cur, k);
			const child = cur.kids[i] ?? null;
			if (!child || (this.kind !== 'mway' && this.isLeaf(cur))) {
				return { leaf: cur, path, dup: false };
			}
			this.snap(`${k} is ${this.describeRange(cur, i)} → descend to child c${i}.`, line, {
				nodeTones: { ...tones, [cur.id]: 'compare' },
				float: [this.probeAt(cur, probe)],
				edgeTones: { [child.id]: 'active' }
			});
			tones[cur.id] = 'path';
			cur = child;
		}
	}

	insertSorted(n: MNode, key: MKey) {
		let i = 0;
		while (i < n.keys.length && n.keys[i].v < key.v) i++;
		n.keys.splice(i, 0, key);
		return i;
	}

	insert(k: number): Animation {
		const steps = this.kind === 'mway' ? MW_INSERT : this.kind === 'btree' ? BT_INSERT : BP_INSERT;
		const key = this.key(k);
		if (!this.root) {
			this.root = this.newNode([key], this.kind === 'mway' ? [null, null] : []);
			this.snap(
				`Empty tree → create the root node holding **${k}**.`,
				this.kind === 'mway' ? 1 : 1,
				{ keyTones: { [key.id]: 'new' } }
			);
			return this.take(steps, `insert(${k})`);
		}
		this.snap(`Insert **${k}**: start at the root.`, 0, { float: [this.probeAt(this.root, key)] });
		const { leaf, dup } = this.descend(k, key, 0);
		if (dup) {
			this.snap(`${k} is already present → duplicates are not stored.`, 0, {
				nodeTones: { [leaf.id]: 'warn' },
				float: [this.probeAt(leaf, key, 'remove')]
			});
			return this.take(steps, `insert(${k})`);
		}
		if (this.kind === 'mway') {
			const i = this.childIndex(leaf, k);
			if (leaf.keys.length < this.maxKeys) {
				this.insertSorted(leaf, key);
				leaf.kids.splice(i + 1, 0, null);
				this.snap(
					`The search stopped at a NULL pointer in a node with **room** (${leaf.keys.length - 1} < m − 1 = ${this.maxKeys}) → insert ${k} into it.`,
					1,
					{ keyTones: { [key.id]: 'new' }, nodeTones: { [leaf.id]: 'active' } }
				);
			} else {
				const c = this.newNode([key], [null, null]);
				leaf.kids[i] = c;
				this.snap(
					`The node is **full** (m − 1 = ${this.maxKeys} keys) → create a new child at pointer c${i} holding ${k}. No rebalancing ever happens, so the tree can grow tall and skinny.`,
					2,
					{ keyTones: { [key.id]: 'new' }, nodeTones: { [c.id]: 'new' } }
				);
			}
			return this.take(steps, `insert(${k})`);
		}
		this.insertSorted(leaf, key);
		this.snap(`Leaf reached → insert **${k}** in sorted position.`, 1, {
			keyTones: { [key.id]: 'new' },
			nodeTones: { [leaf.id]: 'active' }
		});
		this.fixOverflow(leaf);
		this.snap(
			`Done. All leaves remain at the **same depth** — B-trees grow upward from the root.`,
			this.kind === 'btree' ? 4 : 4
		);
		return this.take(steps, `insert(${k})`);
	}

	parentOf(n: MNode): MNode | null {
		for (const p of this.all()) if (p.kids.includes(n)) return p;
		return null;
	}

	fixOverflow(n: MNode) {
		while (n.keys.length > this.maxKeys) {
			const leaf = this.isLeaf(n);
			const bplusLeaf = this.kind === 'bplus' && leaf;
			this.snap(
				`**Overflow**: the node holds ${n.keys.length} keys > m − 1 = ${this.maxKeys}. It must split.`,
				2,
				{ nodeTones: { [n.id]: 'warn' } }
			);
			const parent = this.parentOf(n);
			let up: MKey;
			let right: MNode;
			const enterFrom: Record<string, { x: number; y: number }> = {};
			if (bplusLeaf) {
				const cut = Math.ceil(n.keys.length / 2);
				right = this.newNode(n.keys.slice(cut), []);
				n.keys = n.keys.slice(0, cut);
				right.next = n.next ?? null;
				n.next = right;
				// copy-up: a new key entity appears from the right leaf's first key
				this.layout();
				up = this.key(right.keys[0].v);
				enterFrom[up.id] = { x: n._x! + width(n) / 2 + 30, y: n._y! };
			} else {
				const mid = Math.ceil(this.m / 2) - 1;
				up = n.keys[mid];
				right = this.newNode(n.keys.slice(mid + 1), leaf ? [] : n.kids.slice(mid + 1));
				n.keys = n.keys.slice(0, mid);
				if (!leaf) n.kids = n.kids.slice(0, mid + 1);
			}
			if (!parent) {
				this.root = this.newNode([up], [n, right]);
				this.snap(
					bplusLeaf
						? `Split the leaf; **copy** ${up.v} (first key of the right leaf) up into a **new root**. ${up.v} still exists in the leaf level.`
						: `Split around the median **${up.v}**; it **moves up** into a **new root**. The tree’s height grows by one.`,
					3,
					{
						keyTones: { [up.id]: 'new' },
						nodeTones: { [right.id]: 'active', [n.id]: 'active' },
						enterFrom
					}
				);
				if (bplusLeaf)
					this.snap(
						`Leaves stay chained: \`${n.keys.map((k) => k.v).join(',')}\` → \`${right.keys.map((k) => k.v).join(',')}\`.`,
						3,
						{ edgeTones: { [`l:${n.id}`]: 'active' } }
					);
				return;
			}
			const idx = parent.kids.indexOf(n);
			parent.keys.splice(idx, 0, up);
			parent.kids.splice(idx + 1, 0, right);
			this.snap(
				bplusLeaf
					? `Split the leaf into [${n.keys.map((k) => k.v).join(', ')}] and [${right.keys.map((k) => k.v).join(', ')}]; **copy** ${up.v} up into the parent as a separator.`
					: `Split around the median **${up.v}**: left [${n.keys.map((k) => k.v).join(', ')}], right [${right.keys.map((k) => k.v).join(', ')}]; ${up.v} **moves up** into the parent.`,
				3,
				{
					keyTones: { [up.id]: 'new' },
					nodeTones: { [right.id]: 'active', [n.id]: 'active' },
					enterFrom,
					edgeTones: bplusLeaf ? { [`l:${n.id}`]: 'active' } : {}
				}
			);
			n = parent;
		}
	}

	/* ----- B+ tree deletion ----- */

	deleteBP(k: number): Animation {
		const steps = BP_DELETE;
		const title = `delete(${k})`;
		if (!this.root) {
			this.snap('Empty tree.', 0);
			return this.take(steps, title);
		}
		let leaf: MNode = this.root;
		const tones: Record<string, Tone> = {};
		while (!this.isLeaf(leaf)) {
			const i = this.childIndex(leaf, k);
			const c = leaf.kids[i]!;
			this.snap(
				`Delete ${k}: ${k} is ${this.describeRange(leaf, i)} → descend to child c${i}.`,
				0,
				{ nodeTones: { ...tones, [leaf.id]: 'compare' }, edgeTones: { [c.id]: 'active' } }
			);
			tones[leaf.id] = 'path';
			leaf = c;
		}
		const key = leaf.keys.find((x) => x.v === k);
		if (!key) {
			this.snap(`Leaf reached and ${k} is not in it → nothing to delete.`, 0, {
				nodeTones: { ...tones, [leaf.id]: 'remove' }
			});
			return this.take(steps, title);
		}
		const stale = this.all().some((n) => !this.isLeaf(n) && n.keys.some((x) => x.v === k));
		this.snap(`Found **${k}** in the leaf.`, 1, {
			nodeTones: { ...tones, [leaf.id]: 'active' },
			keyTones: { [key.id]: 'remove' }
		});
		leaf.keys.splice(leaf.keys.indexOf(key), 1);
		const under = leaf !== this.root && leaf.keys.length < this.minKeys;
		this.snap(
			`Removed ${k}; the leaf holds ${leaf.keys.length} key(s), minimum ${this.minKeys}.${stale ? ` A separator **${k}** remains above — still a valid router, so it may stay.` : ''}`,
			1,
			{ nodeTones: { [leaf.id]: under ? 'warn' : 'active' } }
		);
		if (leaf === this.root) {
			if (!leaf.keys.length) this.root = null;
			this.snap(
				this.root ? 'The root is a leaf: no minimum applies. Done.' : 'The tree is now empty.',
				1
			);
			return this.take(steps, title);
		}
		if (under) {
			const p = this.parentOf(leaf)!;
			const ci = p.kids.indexOf(leaf);
			const L = ci > 0 ? p.kids[ci - 1]! : null;
			const R = ci < p.kids.length - 1 ? p.kids[ci + 1]! : null;
			this.snap(
				`**Underflow** in the leaf. Look at the adjacent leaves under the same parent.`,
				2,
				{
					nodeTones: {
						[leaf.id]: 'warn',
						...(L ? { [L.id]: 'compare' } : {}),
						...(R ? { [R.id]: 'compare' } : {})
					}
				}
			);
			const enterFrom: Record<string, { x: number; y: number }> = {};
			this.layout();
			if (L && L.keys.length > this.minKeys) {
				const moved = L.keys.pop()!;
				leaf.keys.unshift(moved);
				const sep = this.key(moved.v);
				enterFrom[sep.id] = { x: L._x! + width(L) / 2, y: L._y! };
				const old = p.keys[ci - 1];
				p.keys[ci - 1] = sep;
				this.snap(
					`**Borrow from the left leaf**: ${moved.v} moves over, and the separator ${old.v} is replaced by a **copy of ${moved.v}** — the new first key of this leaf.`,
					2,
					{ keyTones: { [moved.id]: 'active', [sep.id]: 'new' }, enterFrom }
				);
			} else if (R && R.keys.length > this.minKeys) {
				const moved = R.keys.shift()!;
				leaf.keys.push(moved);
				const sep = this.key(R.keys[0].v);
				enterFrom[sep.id] = { x: R._x! - width(R) / 2 + KW, y: R._y! };
				const old = p.keys[ci];
				p.keys[ci] = sep;
				this.snap(
					`**Borrow from the right leaf**: ${moved.v} moves over, and the separator ${old.v} becomes a **copy of ${sep.v}** — the right leaf’s new first key.`,
					2,
					{ keyTones: { [moved.id]: 'active', [sep.id]: 'new' }, enterFrom }
				);
			} else {
				let sepKey: MKey;
				if (L) {
					sepKey = p.keys.splice(ci - 1, 1)[0];
					p.kids.splice(ci, 1);
					L.keys.push(...leaf.keys);
					L.next = leaf.next ?? null;
					this.snap(
						`Neighbours have no spare keys → **merge** into the left leaf, link it to the following leaf, and delete separator **${sepKey.v}** from the parent (it is discarded, not pulled down).`,
						3,
						{ nodeTones: { [L.id]: 'active' }, edgeTones: { [`l:${L.id}`]: 'active' } }
					);
				} else {
					const r = R!;
					sepKey = p.keys.splice(ci, 1)[0];
					p.kids.splice(ci + 1, 1);
					leaf.keys.push(...r.keys);
					leaf.next = r.next ?? null;
					this.snap(
						`Neighbours have no spare keys → **merge** the right leaf into this one, repair the leaf chain, and delete separator **${sepKey.v}** from the parent.`,
						3,
						{ nodeTones: { [leaf.id]: 'active' }, edgeTones: { [`l:${leaf.id}`]: 'active' } }
					);
				}
				const before = this.rec.frames.length;
				this.fixUnderflow(p);
				for (const f of this.rec.frames.slice(before)) f.line = 4;
				if (this.root && this.root.keys.length === 0) {
					this.root = this.root.kids[0] ?? null;
					this.snap(
						'The root lost its last separator → its only child becomes the new root; height decreases by one.',
						4
					);
				}
			}
		}
		this.snap(
			`Deletion complete — all keys are still in the leaves, in order along the leaf chain.`,
			4
		);
		return this.take(steps, title);
	}

	/* ----- B-tree deletion ----- */

	delete(k: number): Animation {
		if (this.kind === 'bplus') return this.deleteBP(k);
		const steps = BT_DELETE;
		if (!this.root) {
			this.snap('Empty tree.', 0);
			return this.take(steps, `delete(${k})`);
		}
		// locate
		let cur: MNode = this.root;
		const tones: Record<string, Tone> = {};
		for (;;) {
			const hit = cur.keys.find((x) => x.v === k);
			if (hit) break;
			const i = this.childIndex(cur, k);
			const child = this.isLeaf(cur) ? null : cur.kids[i];
			if (!child) {
				this.snap(`${k} is not in the tree.`, 0, { nodeTones: { ...tones, [cur.id]: 'remove' } });
				return this.take(steps, `delete(${k})`);
			}
			this.snap(`Search for ${k}: it is ${this.describeRange(cur, i)} → descend.`, 0, {
				nodeTones: { ...tones, [cur.id]: 'compare' },
				edgeTones: { [child.id]: 'active' }
			});
			tones[cur.id] = 'path';
			cur = child;
		}
		const x = cur;
		const keyObj = x.keys.find((q) => q.v === k)!;
		let leaf: MNode;
		if (!this.isLeaf(x)) {
			const ki = x.keys.indexOf(keyObj);
			this.snap(
				`${k} is in an **internal** node. Replace it with its in-order **predecessor** — the largest key in the left subtree c${ki}.`,
				0,
				{ keyTones: { [keyObj.id]: 'remove' } }
			);
			let p = x.kids[ki]!;
			while (!this.isLeaf(p)) {
				this.snap(`Go to the rightmost child…`, 0, {
					keyTones: { [keyObj.id]: 'remove' },
					nodeTones: { [p.id]: 'compare' }
				});
				p = p.kids[p.kids.length - 1]!;
			}
			const pred = p.keys[p.keys.length - 1];
			this.snap(`Predecessor = **${pred.v}** (last key of a leaf).`, 0, {
				keyTones: { [keyObj.id]: 'remove', [pred.id]: 'found' },
				nodeTones: { [p.id]: 'compare' }
			});
			p.keys.pop();
			x.keys[ki] = pred;
			this.snap(
				`Move ${pred.v} up to replace ${k}. Now the deletion has effectively happened at a **leaf**.`,
				0,
				{
					keyTones: { [pred.id]: 'found' },
					nodeTones: { [p.id]: p.keys.length < this.minKeys && p !== this.root ? 'warn' : 'active' }
				}
			);
			leaf = p;
		} else {
			this.snap(`${k} is in a **leaf** — remove it directly.`, 1, {
				keyTones: { [keyObj.id]: 'remove' }
			});
			x.keys.splice(x.keys.indexOf(keyObj), 1);
			this.snap(
				`Removed ${k}. The leaf now holds ${x.keys.length} key(s); minimum allowed is ⌈m/2⌉ − 1 = ${this.minKeys}.`,
				1,
				{
					nodeTones: { [x.id]: x.keys.length < this.minKeys && x !== this.root ? 'warn' : 'active' }
				}
			);
			leaf = x;
		}
		this.fixUnderflow(leaf);
		if (this.root && this.root.keys.length === 0) {
			const only = this.root.kids[0] ?? null;
			this.root = only;
			this.snap(
				only
					? 'The root became **empty** → its only child becomes the new root; height decreases by one.'
					: 'The tree is now empty.',
				5
			);
		}
		this.snap(
			`Deletion complete — every node has between ${this.minKeys} and ${this.maxKeys} keys and all leaves share one level.`,
			5
		);
		return this.take(steps, `delete(${k})`);
	}

	fixUnderflow(n: MNode) {
		while (n !== this.root && n.keys.length < this.minKeys) {
			const p = this.parentOf(n)!;
			const ci = p.kids.indexOf(n);
			const L = ci > 0 ? p.kids[ci - 1]! : null;
			const R = ci < p.kids.length - 1 ? p.kids[ci + 1]! : null;
			this.snap(
				`**Underflow**: node has ${n.keys.length} < ${this.minKeys} keys. Check the siblings.`,
				2,
				{
					nodeTones: {
						[n.id]: 'warn',
						...(L ? { [L.id]: 'compare' } : {}),
						...(R ? { [R.id]: 'compare' } : {})
					}
				}
			);
			if (L && L.keys.length > this.minKeys) {
				const sep = p.keys[ci - 1];
				const lend = L.keys.pop()!;
				n.keys.unshift(sep);
				p.keys[ci - 1] = lend;
				if (!this.isLeaf(L)) n.kids.unshift(L.kids.pop()!);
				this.snap(
					`**Borrow from left sibling**: separator ${sep.v} moves **down** into the node, and ${lend.v} (left sibling’s largest) moves **up** to replace it.`,
					3,
					{ keyTones: { [sep.id]: 'active', [lend.id]: 'active' } }
				);
				return;
			}
			if (R && R.keys.length > this.minKeys) {
				const sep = p.keys[ci];
				const lend = R.keys.shift()!;
				n.keys.push(sep);
				p.keys[ci] = lend;
				if (!this.isLeaf(R)) n.kids.push(R.kids.shift()!);
				this.snap(
					`**Borrow from right sibling**: separator ${sep.v} moves **down**, ${lend.v} (right sibling’s smallest) moves **up**.`,
					3,
					{ keyTones: { [sep.id]: 'active', [lend.id]: 'active' } }
				);
				return;
			}
			if (L) {
				const sep = p.keys.splice(ci - 1, 1)[0];
				p.kids.splice(ci, 1);
				L.keys.push(sep, ...n.keys);
				L.kids.push(...n.kids);
				this.snap(
					`Siblings have no spare keys → **merge** with the left sibling: [left] + separator ${sep.v} + [node] become one node.`,
					4,
					{ keyTones: { [sep.id]: 'active' }, nodeTones: { [L.id]: 'active' } }
				);
			} else if (R) {
				const sep = p.keys.splice(ci, 1)[0];
				p.kids.splice(ci + 1, 1);
				n.keys.push(sep, ...R.keys);
				n.kids.push(...R.kids);
				this.snap(
					`Siblings have no spare keys → **merge** with the right sibling: [node] + separator ${sep.v} + [right] become one node.`,
					4,
					{ keyTones: { [sep.id]: 'active' }, nodeTones: { [n.id]: 'active' } }
				);
			}
			n = p;
		}
	}

	/* ----- B+ range query ----- */

	range(a: number, b: number): Animation {
		const steps = [
			'Search for the **first leaf** that may contain `a` (a normal root→leaf descent)',
			'Scan keys in the leaf; report those in `[a, b]`',
			'Follow the `next` leaf pointer — **no** return to the root',
			'Stop at the first key `> b`'
		];
		if (!this.root) {
			this.snap('Empty tree.', 0);
			return this.take(steps, `range(${a}, ${b})`);
		}
		let cur = this.root;
		const tones: Record<string, Tone> = {};
		while (!this.isLeaf(cur)) {
			const i = this.childIndex(cur, a);
			const c = cur.kids[i]!;
			this.snap(
				`Descend for the lower bound ${a}: ${a} is ${this.describeRange(cur, i)} → child c${i}.`,
				0,
				{ nodeTones: { ...tones, [cur.id]: 'compare' }, edgeTones: { [c.id]: 'active' } }
			);
			tones[cur.id] = 'path';
			cur = c;
		}
		const got: number[] = [];
		const keyT: Record<string, Tone> = {};
		const lt: Record<string, Tone> = {};
		let leaf: MNode | null = cur;
		const nt: Record<string, Tone> = {};
		while (leaf) {
			nt[leaf.id] = 'active';
			for (const k of leaf.keys) {
				if (k.v > b) {
					keyT[k.id] = 'remove';
					this.snap(
						`${k.v} > ${b} → stop. Result: **[${got.join(', ')}]**. Cost: O(log n) to find the start + O(k) for k results.`,
						3,
						{ nodeTones: { ...tones, ...nt }, keyTones: keyT, edgeTones: lt }
					);
					return this.take(steps, `range(${a}, ${b})`);
				}
				if (k.v >= a) {
					got.push(k.v);
					keyT[k.id] = 'found';
				} else keyT[k.id] = 'muted';
			}
			this.snap(`Scan leaf: collected ${got.length ? got.join(', ') : 'nothing yet'}.`, 1, {
				nodeTones: { ...tones, ...nt },
				keyTones: keyT,
				edgeTones: lt
			});
			if (leaf.next) {
				lt[`l:${leaf.id}`] = 'active';
				this.snap(
					`Follow \`next\` to the neighbouring leaf (sequential access, like a linked list).`,
					2,
					{ nodeTones: { ...tones, ...nt }, keyTones: keyT, edgeTones: lt }
				);
			}
			nt[leaf.id] = 'visited';
			leaf = leaf.next ?? null;
		}
		this.snap(`End of the leaf chain. Result: **[${got.join(', ')}]**.`, 3, {
			keyTones: keyT,
			edgeTones: lt
		});
		return this.take(steps, `range(${a}, ${b})`);
	}

	current(caption = 'Current tree.') {
		return this.frame(caption);
	}

	insertAll(keys: number[], title?: string): Animation {
		const frames: Frame[] = [];
		let steps: string[] | undefined;
		for (const k of keys) {
			const a = this.insert(k);
			steps = a.steps;
			frames.push(...a.frames);
		}
		return { frames, steps, title };
	}
}
