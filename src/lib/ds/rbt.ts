import type { Animation, Frame, Tone } from './core';
import { BSTViz, replaceChild, rotateLeft, rotateRight } from './bst';
import {
	bstFrom,
	findKey,
	inorder,
	layoutInorder,
	setLeft,
	setRight,
	treeFrame,
	type TNode
} from './tree';
import type { VNode } from './core';

export const RB_INSERT_STEPS = [
	'BST-insert the key; colour the new node **red** (keeps black-height unchanged)',
	'If parent is **black** → no violation, done',
	'Parent red ⇒ **red-red violation**. Look at the **uncle** `y`',
	'**Case 1** — uncle red: recolour parent & uncle black, grandparent red; move `z ← grandparent`',
	'**Case 2** — uncle black, `z` is an *inner* grandchild (triangle): rotate at parent → becomes Case 3',
	'**Case 3** — uncle black, `z` is an *outer* grandchild (line): rotate at grandparent, swap colours of parent & grandparent',
	'Finally colour the **root black**'
];

export const RB_DELETE_STEPS = [
	'BST-delete `z`. If it has two children, its successor `y` takes its place **and its colour**; the node physically removed is `y`',
	'If the removed colour was **red** → no black-height changed, done',
	'Otherwise the node `x` that moved into the hole carries an **extra black** (“double black”). `w` = sibling of `x`',
	'**Case 1** — `w` red: colour `w` black, parent red, rotate at the parent toward `x` → new `w` is black',
	'**Case 2** — `w` black, both children black: colour `w` red, move the double black **up** to the parent',
	'**Case 3** — `w` black, near child red, far child black: rotate at `w`, swap colours → Case 4',
	'**Case 4** — `w` black, far child red: rotate at the parent, `w` takes the parent’s colour, parent & far child black → **done**',
	'Colour `x` black (a red-and-black node absorbs the extra black); the root stays black'
];

const isRed = (n: TNode | null) => !!n && n.color === 'red';
const isBlack = (n: TNode | null) => !isRed(n);

export class RBViz extends BSTViz {
	constructor(root: TNode | null, nil = false) {
		super(root, { rb: true, nil });
		this.newColor = 'red';
	}

	insert(key: number): Animation {
		const z0 = this.insertNode(key);
		for (const f of this.rec.frames) f.line = 0;
		if (!z0) return this.take(RB_INSERT_STEPS, `insert(${key})`);
		z0.color = 'red';
		this.snap({
			caption: `New node **${key}** is coloured **red** — adding a red node never changes any black-height.`,
			line: 0,
			tones: { [z0.id]: 'new' }
		});
		let z = z0;
		while (z.parent && isRed(z.parent)) {
			const p = z.parent;
			const g = p.parent!;
			const pLeft = g.left === p;
			const y = pLeft ? g.right : g.left;
			this.snap({
				caption: `**Red-red violation**: ${z.key} and its parent ${p.key} are both red. Uncle = ${y ? `${y.key} (${y.color})` : 'NIL (black)'}.`,
				line: 2,
				tones: {
					[z.id]: 'warn',
					[p.id]: 'warn',
					...(y ? { [y.id]: 'compare' } : {}),
					[g.id]: 'active'
				}
			});
			if (isRed(y)) {
				p.color = 'black';
				y!.color = 'black';
				g.color = 'red';
				this.snap({
					caption: `**Case 1 (uncle red)** → recolour: ${p.key} & ${y!.key} black, ${g.key} red. Black-heights unchanged; the violation may move up to ${g.key}.`,
					line: 3,
					tones: { [g.id]: 'active' }
				});
				z = g;
				continue;
			}
			const inner = pLeft ? p.right === z : p.left === z;
			if (inner) {
				this.snap({
					caption: `**Case 2 (uncle black, triangle)**: ${z.key} is an inner grandchild. ${pLeft ? 'Left' : 'Right'}-rotate at ${p.key} to make it a line.`,
					line: 4,
					tones: { [z.id]: 'warn', [p.id]: 'warn' }
				});
				if (pLeft) rotateLeft(this.h, p);
				else rotateRight(this.h, p);
				this.snap({
					caption: `After rotation the red-red pair is ${z.key} → ${p.key} in a straight line. Continue with Case 3 (roles swapped: \`z ← ${p.key}\`).`,
					line: 4,
					tones: { [z.id]: 'warn', [p.id]: 'warn' }
				});
				z = p;
			}
			const p2 = z.parent!;
			const g2 = p2.parent!;
			this.snap({
				caption: `**Case 3 (uncle black, line)**: ${pLeft ? 'right' : 'left'}-rotate at grandparent ${g2.key}, then swap colours of ${p2.key} and ${g2.key}.`,
				line: 5,
				tones: { [z.id]: 'warn', [p2.id]: 'warn', [g2.id]: 'active' }
			});
			if (pLeft) rotateRight(this.h, g2);
			else rotateLeft(this.h, g2);
			p2.color = 'black';
			g2.color = 'red';
			this.snap({
				caption: `${p2.key} is now the black subtree root with two red children — violation resolved with ≤ 2 rotations total.`,
				line: 5,
				tones: { [p2.id]: 'found' }
			});
			break;
		}
		const r = this.h.root!;
		if (r.color === 'red') {
			r.color = 'black';
			this.snap({
				caption: `Root was red → recolour it **black** (Property 2). This raises every black-height by one, uniformly.`,
				line: 6,
				tones: { [r.id]: 'found' }
			});
		} else {
			this.snap({ caption: `All five red-black properties hold.`, line: 6 });
		}
		return this.take(RB_INSERT_STEPS, `insert(${key})`);
	}

	insertAll(keys: number[]): Animation {
		const frames = [];
		for (const k of keys) frames.push(...this.insert(k).frames);
		return { frames, steps: RB_INSERT_STEPS, title: `insert ${keys.join(', ')}` };
	}

	/** double-black marker: on x itself, or a NIL stub under its parent */
	dbMark(x: TNode | null, xp: TNode | null): { extra: VNode[]; tones: Record<string, Tone> } {
		if (x) return { extra: [], tones: { [x.id]: 'warn' } };
		if (!xp) return { extra: [], tones: {} };
		const p = layoutInorder(this.h.root).get(xp.id);
		if (!p) return { extra: [], tones: {} };
		const side = xp.left === null && (xp.right !== null || this.dbSide === -1) ? -1 : 1;
		return {
			extra: [
				{
					id: 'db',
					shape: 'box',
					x: p.x + side * 26,
					y: p.y + 52,
					w: 34,
					h: 20,
					tone: 'warn',
					label: 'NIL',
					sub: 'double black',
					subPos: 'below',
					subTone: 'warn',
					z: 3
				}
			],
			tones: {}
		};
	}
	dbSide = -1;

	delete(key: number): Animation {
		const steps = RB_DELETE_STEPS;
		const z = this.locate(key, 0);
		if (!z) return this.take(steps, `delete(${key})`);
		const h = this.h;
		let y = z;
		let yColor = y.color;
		let x: TNode | null;
		let xp: TNode | null;
		if (!z.left || !z.right) {
			x = z.left ?? z.right;
			xp = z.parent;
			this.dbSide = xp && xp.left === z ? -1 : 1;
			this.snap({
				caption: `Found **${key}** (${z.color}). It has ${x ? 'one child' : 'no children'}, so it is removed directly${x ? ` and ${x.key} moves up` : ''}.`,
				line: 0,
				tones: { [z.id]: 'remove' }
			});
			replaceChild(h, xp, z, x);
		} else {
			let s = z.right;
			while (s.left) s = s.left;
			y = s;
			yColor = y.color;
			this.snap({
				caption: `Found **${key}** with two children. Its in-order successor **${y.key}** (${y.color}) will take its place.`,
				line: 0,
				tones: { [z.id]: 'remove', [y.id]: 'compare' }
			});
			x = y.right;
			if (y.parent === z) {
				xp = y;
				this.dbSide = 1;
			} else {
				xp = y.parent;
				this.dbSide = -1;
				replaceChild(h, y.parent, y, y.right);
				setRight(y, z.right);
			}
			replaceChild(h, z.parent, z, y);
			setLeft(y, z.left);
			y.color = z.color;
			this.snap({
				caption: `${y.key} moves into ${key}’s position and takes its colour (${y.color}). The node effectively removed was ${y.key}’s old **${yColor}** slot.`,
				line: 0,
				tones: { [y.id]: 'active' }
			});
		}
		if (yColor === 'red') {
			this.snap({
				caption: `The removed colour was **red** → every black-height is unchanged. All properties still hold.`,
				line: 1
			});
			return this.take(steps, `delete(${key})`);
		}
		if (isRed(x)) {
			x!.color = 'black';
			this.snap({
				caption: `A black node was removed, but its replacement **${x!.key}** is **red** → simply colour it black. Black-heights are restored; done.`,
				line: 7,
				tones: { [x!.id]: 'found' }
			});
			return this.take(steps, `delete(${key})`);
		}
		const m0 = this.dbMark(x, xp);
		this.snap({
			caption: `A **black** node disappeared from this path: ${x ? `${x.key}` : 'the NIL leaf'} that took its place is now **double black** (P5 is violated).`,
			line: 2,
			tones: m0.tones,
			extra: m0.extra
		});
		while (x !== h.root && isBlack(x) && xp) {
			const left = x === xp.left || (x === null && xp.left === null && this.dbSide === -1);
			let w = (left ? xp.right : xp.left)!;
			const near = () => (left ? w.left : w.right);
			const far = () => (left ? w.right : w.left);
			const mk = () => this.dbMark(x, xp);
			let mm = mk();
			this.snap({
				caption: `Sibling \`w\` = **${w.key}** (${w.color}); its children: ${w.left ? `${w.left.key} (${w.left.color})` : 'NIL'}, ${w.right ? `${w.right.key} (${w.right.color})` : 'NIL'}.`,
				line: 2,
				tones: { ...mm.tones, [w.id]: 'compare', [xp.id]: 'active' },
				extra: mm.extra
			});
			if (isRed(w)) {
				w.color = 'black';
				xp.color = 'red';
				if (left) rotateLeft(h, xp);
				else rotateRight(h, xp);
				w = (left ? xp.right : xp.left)!;
				mm = mk();
				this.snap({
					caption: `**Case 1**: recolour, then ${left ? 'left' : 'right'}-rotate at ${xp.key}. The new sibling **${w.key}** is black → continue with Case 2, 3 or 4.`,
					line: 3,
					tones: { ...mm.tones, [w.id]: 'compare', [xp.id]: 'active' },
					extra: mm.extra
				});
			}
			if (isBlack(w.left) && isBlack(w.right)) {
				w.color = 'red';
				this.snap({
					caption: `**Case 2**: both of ${w.key}’s children are black → colour ${w.key} **red**. This removes one black from ${w.key}’s side too, so the extra black moves **up** to ${xp.key}.`,
					line: 4,
					tones: { [w.id]: 'compare', [xp.id]: 'warn' }
				});
				x = xp;
				xp = x.parent;
				if (isRed(x)) {
					this.snap({
						caption: `${x.key} is **red** → it simply absorbs the extra black.`,
						line: 7,
						tones: { [x.id]: 'warn' }
					});
				}
				continue;
			}
			if (isBlack(far())) {
				const n = near()!;
				n.color = 'black';
				w.color = 'red';
				if (left) rotateRight(h, w);
				else rotateLeft(h, w);
				w = (left ? xp.right : xp.left)!;
				mm = mk();
				this.snap({
					caption: `**Case 3**: the near child ${n.key} is red, the far child black → rotate at the sibling and swap colours. Now the far child of the new sibling **${w.key}** is red → Case 4.`,
					line: 5,
					tones: { ...mm.tones, [w.id]: 'compare' },
					extra: mm.extra
				});
			}
			const f = far()!;
			w.color = xp.color;
			xp.color = 'black';
			f.color = 'black';
			if (left) rotateLeft(h, xp);
			else rotateRight(h, xp);
			this.snap({
				caption: `**Case 4**: ${left ? 'left' : 'right'}-rotate at ${xp.key}; ${w.key} takes ${xp.key}’s old colour, ${xp.key} and ${f.key} become black. The extra black is absorbed — **done**.`,
				line: 6,
				tones: { [w.id]: 'found' }
			});
			x = h.root;
			break;
		}
		if (x && x.color === 'red') x.color = 'black';
		if (h.root) h.root.color = 'black';
		this.snap({
			caption: `Colour \`x\` black. All five red-black properties hold again (≤ 3 rotations used).`,
			line: 7
		});
		return this.take(steps, `delete(${key})`);
	}

	search(key: number): Animation {
		return super.search(key);
	}
}

export function rbFrom(keys: number[], nil = false): RBViz {
	const v = new RBViz(null, nil);
	for (const k of keys) v.insert(k);
	v.rec.frames = [];
	return v;
}

function blackHeight(n: TNode | null): number {
	if (!n) return 1;
	return blackHeight(n.left) + (n.color === 'black' ? 1 : 0);
}

/** frames that walk through the five properties on a given tree */
export function rbProperties(keys: number[]): Animation {
	const v = rbFrom(keys, true);
	const root = v.h.root!;
	const all = inorder(root);
	const frames: Frame[] = [];
	const f = (
		caption: string,
		tones: Record<string, Tone | undefined> = {},
		line?: number,
		sub = false
	) =>
		frames.push(
			treeFrame(root, {
				rb: true,
				nil: true,
				caption,
				tones,
				line,
				subs: sub ? (n) => `bh=${blackHeight(n)}` : undefined,
				subTone: () => 'muted'
			})
		);
	f('A red-black tree. Small black boxes are the **NIL leaves** (external nodes).');
	f('**P1** — every node is either **red** or **black** (1 extra bit per node).', {}, 0);
	f('**P2** — the **root is black**.', { [root.id]: 'found' }, 1);
	f('**P3** — every leaf (NIL) is **black**.', {}, 2);
	const reds = Object.fromEntries(
		all.filter((n) => n.color === 'red').map((n) => [n.id, 'active' as Tone])
	);
	f(
		'**P4** — a red node has **only black children** — no two consecutive reds on any path.',
		reds,
		3
	);
	// one root-to-leaf path
	const path: Record<string, Tone> = {};
	let c: TNode | null = root;
	while (c) {
		path[c.id] = 'compare';
		c = c.left ?? c.right;
	}
	f(
		'**P5** — every simple path from a node to its descendant NIL leaves has the **same number of black nodes** (black-height, `bh`).',
		path,
		4,
		true
	);
	f(
		'Consequence: longest path ≤ 2 × shortest path, so height **h ≤ 2·log₂(n + 1)** → all operations O(log n).',
		{},
		4,
		true
	);
	return {
		frames,
		steps: [
			'Every node is red or black',
			'The root is black',
			'Every NIL leaf is black',
			'Red node ⇒ both children black',
			'Equal black-height on every root→NIL path'
		],
		title: 'Properties'
	};
}

/** isolated demo for each insertion case */
export function rbCase(kind: 1 | 2 | 3): Animation {
	const v = new RBViz(null);
	if (kind === 1) {
		v.h.root = bstFrom([30, 20, 40]);
		const r = v.h.root!;
		r.color = 'black';
		r.left!.color = 'red';
		r.right!.color = 'red';
		const intro = v.frame('Grandparent 30 (black) with two **red** children. Insert **10**.');
		const a = v.insert(10);
		a.frames.unshift(intro);
		a.title = 'Case 1 · uncle red';
		return a;
	}
	v.h.root = bstFrom([30, 20]);
	const r = v.h.root!;
	r.color = 'black';
	r.left!.color = 'red';
	const key = kind === 2 ? 25 : 10;
	const intro = v.frame(
		`Grandparent 30 (black), parent 20 (red), uncle **NIL (black)**. Insert **${key}**.`
	);
	const a = v.insert(key);
	a.frames.unshift(intro);
	a.title = kind === 2 ? 'Case 2 · triangle' : 'Case 3 · line';
	return a;
}

export { findKey };
