import {
	nid,
	type Frame,
	type Tone,
	type VEdge,
	type VNode,
	type VPointer,
	type VText
} from './core';

export interface TNode {
	id: string;
	key: number;
	label?: string;
	left: TNode | null;
	right: TNode | null;
	parent: TNode | null;
	color?: 'red' | 'black';
	h?: number;
}

export const DX = 54;
export const DY = 78;

export function mk(key: number, color?: 'red' | 'black', label?: string): TNode {
	return { id: nid('t'), key, label, left: null, right: null, parent: null, color };
}

export function setLeft(p: TNode, c: TNode | null) {
	p.left = c;
	if (c) c.parent = p;
}
export function setRight(p: TNode, c: TNode | null) {
	p.right = c;
	if (c) c.parent = p;
}

export function height(n: TNode | null): number {
	return n ? 1 + Math.max(height(n.left), height(n.right)) : -1;
}

export function size(n: TNode | null): number {
	return n ? 1 + size(n.left) + size(n.right) : 0;
}

export function bf(n: TNode | null): number {
	return n ? height(n.left) - height(n.right) : 0;
}

export function inorder(n: TNode | null, out: TNode[] = []): TNode[] {
	if (!n) return out;
	inorder(n.left, out);
	out.push(n);
	inorder(n.right, out);
	return out;
}

export function preorder(n: TNode | null, out: TNode[] = []): TNode[] {
	if (!n) return out;
	out.push(n);
	preorder(n.left, out);
	preorder(n.right, out);
	return out;
}

export function depthOf(n: TNode): number {
	let d = 0;
	let p = n.parent;
	while (p) {
		d++;
		p = p.parent;
	}
	return d;
}

export type Pos = Map<string, { x: number; y: number }>;

/** in-order layout: x = in-order rank, y = depth. Keys appear sorted left→right. */
export function layoutInorder(root: TNode | null, dx = DX, dy = DY): Pos {
	const pos: Pos = new Map();
	let i = 0;
	const walk = (n: TNode | null, d: number) => {
		if (!n) return;
		walk(n.left, d + 1);
		pos.set(n.id, { x: i++ * dx, y: d * dy });
		walk(n.right, d + 1);
	};
	walk(root, 0);
	// centre on the root
	const r = root ? pos.get(root.id) : null;
	if (r) {
		const ox = r.x;
		for (const p of pos.values()) p.x -= ox;
	}
	return pos;
}

/** slot layout: positions as in a perfect binary tree of the given height (heaps, complete trees). */
export function slotX(
	i: number,
	levels: number,
	leafGap = 60
): { x: number; y: number; d: number } {
	const d = Math.floor(Math.log2(i + 1));
	const p = i + 1 - 2 ** d;
	const width = 2 ** (levels - 1) * leafGap;
	const x = (p + 0.5) * (width / 2 ** d) - width / 2;
	return { x, y: d * DY, d };
}

/** slot layout for an arbitrary (possibly incomplete) binary tree: x by heap position */
export function layoutSlots(root: TNode | null, leafGap = 58, dy = DY): Pos {
	const pos: Pos = new Map();
	const levels = Math.max(1, height(root) + 1);
	const walk = (n: TNode | null, i: number) => {
		if (!n) return;
		const s = slotX(i, levels, leafGap);
		pos.set(n.id, { x: s.x, y: s.d * dy });
		walk(n.left, 2 * i + 1);
		walk(n.right, 2 * i + 2);
	};
	walk(root, 0);
	return pos;
}

export interface TreeOpts {
	caption: string;
	line?: number;
	tones?: Record<string, Tone | undefined>;
	edgeTones?: Record<string, Tone | undefined>; // keyed by child id
	subs?: (n: TNode) => string | undefined;
	subTone?: (n: TNode) => Tone | undefined;
	extra?: VNode[];
	extraEdges?: VEdge[];
	pointers?: VPointer[];
	texts?: VText[];
	layout?: 'inorder' | 'slots';
	pos?: Pos;
	/** colour nodes by their red/black bit */
	rb?: boolean;
	/** show null leaves (RB NIL) */
	nil?: boolean;
	dx?: number;
	dy?: number;
	hide?: Set<string>;
	enter?: Record<string, { x: number; y: number }>;
	labelOf?: (n: TNode) => string;
	emptyText?: string;
}

export function treeFrame(root: TNode | null, o: TreeOpts): Frame {
	const pos =
		o.pos ??
		(o.layout === 'slots' ? layoutSlots(root, o.dx, o.dy) : layoutInorder(root, o.dx, o.dy));
	const nodes: VNode[] = [];
	const edges: VEdge[] = [];
	const walk = (n: TNode | null) => {
		if (!n) return;
		if (o.hide?.has(n.id)) return;
		const p = pos.get(n.id)!;
		let tone: Tone | undefined = o.tones?.[n.id];
		if (o.rb && !tone) tone = n.color === 'red' ? 'red' : 'black';
		const rbRing = o.rb && o.tones?.[n.id];
		nodes.push({
			id: n.id,
			x: p.x,
			y: p.y,
			label: o.labelOf ? o.labelOf(n) : (n.label ?? String(n.key)),
			tone: rbRing ? o.tones![n.id] : tone,
			sub: o.subs?.(n),
			subTone: o.subTone?.(n),
			subPos: 'right',
			enter: o.enter?.[n.id],
			z: 1
		});
		if (o.rb && rbRing) {
			// keep the colour visible while highlighting: draw colour core + coloured ring
			nodes[nodes.length - 1].tone = n.color === 'red' ? 'red' : 'black';
			nodes.push({
				id: `${n.id}:ring`,
				x: p.x,
				y: p.y,
				r: 28,
				tone: o.tones![n.id],
				shape: 'circle',
				z: 0
			});
		}
		for (const c of [n.left, n.right]) {
			if (c && !o.hide?.has(c.id)) {
				edges.push({ id: `e:${c.id}`, from: n.id, to: c.id, tone: o.edgeTones?.[c.id] });
			}
		}
		if (o.nil) {
			for (const [c, side] of [
				[n.left, -1],
				[n.right, 1]
			] as const) {
				if (!c) {
					const id = `nil:${n.id}:${side}`;
					nodes.push({
						id,
						x: p.x + side * 16,
						y: p.y + 46,
						shape: 'box',
						w: 22,
						h: 14,
						label: '',
						tone: 'black',
						z: 0
					});
					edges.push({ id: `e:${id}`, from: n.id, to: id, tone: 'muted' });
				}
			}
		}
		walk(n.left);
		walk(n.right);
	};
	walk(root);
	if (o.extra) nodes.push(...o.extra);
	if (o.extraEdges) edges.push(...o.extraEdges);
	const texts = [...(o.texts ?? [])];
	if (!root && o.emptyText !== '') {
		texts.push({
			id: 'empty',
			x: 0,
			y: 0,
			text: o.emptyText ?? 'root = NULL  (empty tree)',
			tone: 'muted',
			mono: true
		});
	}
	return { nodes, edges, pointers: o.pointers, texts, caption: o.caption, line: o.line };
}

/** a floating "probe" node that rides next to the node currently being compared */
export function probe(
	id: string,
	key: number | string,
	at: { x: number; y: number } | undefined,
	tone: Tone = 'new'
): VNode {
	const p = at ?? { x: 0, y: -DY };
	return { id, x: p.x + 36, y: p.y - 56, label: String(key), tone, z: 3 };
}

/** build a BST without recording (initial states) */
export function bstFrom(keys: number[]): TNode | null {
	let root: TNode | null = null;
	for (const k of keys) {
		const n = mk(k);
		if (!root) {
			root = n;
			continue;
		}
		let c: TNode = root;
		for (;;) {
			if (k < c.key) {
				if (!c.left) {
					setLeft(c, n);
					break;
				}
				c = c.left;
			} else {
				if (!c.right) {
					setRight(c, n);
					break;
				}
				c = c.right;
			}
		}
	}
	return root;
}

/** build a tree from a level-order array (null = absent) */
export function fromLevel(vals: (number | null)[]): TNode | null {
	if (!vals.length || vals[0] === null) return null;
	const nodes = vals.map((v) => (v === null ? null : mk(v)));
	for (let i = 0; i < nodes.length; i++) {
		const n = nodes[i];
		if (!n) continue;
		const l = nodes[2 * i + 1];
		const r = nodes[2 * i + 2];
		if (l) setLeft(n, l);
		if (r) setRight(n, r);
	}
	return nodes[0];
}

export function findKey(root: TNode | null, k: number): TNode | null {
	let c = root;
	while (c && c.key !== k) c = k < c.key ? c.left : c.right;
	return c;
}
