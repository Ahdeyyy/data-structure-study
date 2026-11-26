import type { Animation, Tone } from './core';
import { BSTViz, rotateLeft, rotateRight } from './bst';
import { bf, bstFrom, height, type TNode } from './tree';

export const AVL_INSERT_STEPS = [
	'Insert the key as in a BST (new node is a leaf, `bf = 0`)',
	'Walk back up the insertion path, updating `height` and `bf = h(L) − h(R)`',
	'If `|bf| ≤ 1` at every ancestor → tree is balanced, stop',
	'First node with `|bf| = 2` is the **pivot** `z`; classify the case by the path to the new key',
	'**LL** → right rotation at `z`  ·  **RR** → left rotation at `z`',
	'**LR** → left-rotate `z.left`, then right-rotate `z`  ·  **RL** → right-rotate `z.right`, then left-rotate `z`'
];

export const AVL_DELETE_STEPS = [
	'Delete the key as in a BST (leaf / one child / two children)',
	'Walk up from the parent of the removed position, updating `bf`',
	'If `|bf| = 2` → rotate (choose case by the **taller** child’s balance factor)',
	'Unlike insertion, deletion may need rotations at **several** ancestors (up to O(log n))'
];

const fmtBf = (n: TNode) => {
	const b = bf(n);
	return b > 0 ? `+${b}` : b < 0 ? `−${-b}` : '0';
};
const bfTone = (n: TNode): Tone | undefined => (Math.abs(bf(n)) > 1 ? 'warn' : 'muted');

export class AVLViz extends BSTViz {
	constructor(root: TNode | null) {
		super(root, { subs: fmtBf, subTone: bfTone });
	}

	rebalanceFrom(start: TNode | null, mode: 'insert' | 'delete', newKey?: number) {
		let cur = start;
		const lineWalk = 1;
		const visited: Record<string, Tone> = {};
		while (cur) {
			const b = bf(cur);
			if (Math.abs(b) <= 1) {
				this.snap({
					caption: `At **${cur.key}**: h(L) = ${height(cur.left)}, h(R) = ${height(cur.right)} → bf = ${fmtBf(cur)}. Balanced (|bf| ≤ 1); continue upward.`,
					line: lineWalk,
					tones: { ...visited, [cur.id]: 'active' }
				});
				visited[cur.id] = 'visited';
				cur = cur.parent;
				continue;
			}
			const z = cur;
			const heavyLeft = b > 0;
			const child = (heavyLeft ? z.left : z.right)!;
			let kase: 'LL' | 'RR' | 'LR' | 'RL';
			if (mode === 'insert' && newKey !== undefined) {
				if (heavyLeft) kase = newKey < child.key ? 'LL' : 'LR';
				else kase = newKey > child.key ? 'RR' : 'RL';
			} else {
				const cb = bf(child);
				if (heavyLeft) kase = cb >= 0 ? 'LL' : 'LR';
				else kase = cb <= 0 ? 'RR' : 'RL';
			}
			const caseLine = mode === 'insert' ? 3 : 2;
			this.snap({
				caption: `**Imbalance at ${z.key}**: bf = ${fmtBf(z)} (${heavyLeft ? 'left' : 'right'}-heavy). ${z.key} is the pivot \`z\`.`,
				line: caseLine,
				tones: { ...visited, [z.id]: 'warn', [child.id]: 'compare' }
			});
			const desc = {
				LL: `**LL case**: the excess height is in the **left subtree of the left child** (${child.key}). Fix with a single **right rotation** at ${z.key}.`,
				RR: `**RR case**: the excess height is in the **right subtree of the right child** (${child.key}). Fix with a single **left rotation** at ${z.key}.`,
				LR: `**LR case**: the excess height is in the **right subtree of the left child** (${child.key}). Needs a **double rotation**: left at ${child.key}, then right at ${z.key}.`,
				RL: `**RL case**: the excess height is in the **left subtree of the right child** (${child.key}). Needs a **double rotation**: right at ${child.key}, then left at ${z.key}.`
			}[kase];
			this.snap({
				caption: desc,
				line: caseLine,
				tones: { [z.id]: 'warn', [child.id]: 'compare' }
			});
			const rotLine = mode === 'insert' ? (kase === 'LL' || kase === 'RR' ? 4 : 5) : 2;
			let newTop: TNode;
			if (kase === 'LL') {
				newTop = rotateRight(this.h, z);
				this.snap({
					caption: `Right rotation at ${z.key}: **${newTop.key}** moves up, ${z.key} becomes its right child, and ${newTop.key}’s former right subtree becomes ${z.key}’s left subtree. O(1) pointer changes.`,
					line: rotLine,
					tones: { [newTop.id]: 'found', [z.id]: 'active' }
				});
			} else if (kase === 'RR') {
				newTop = rotateLeft(this.h, z);
				this.snap({
					caption: `Left rotation at ${z.key}: **${newTop.key}** moves up, ${z.key} becomes its left child, and ${newTop.key}’s former left subtree becomes ${z.key}’s right subtree.`,
					line: rotLine,
					tones: { [newTop.id]: 'found', [z.id]: 'active' }
				});
			} else if (kase === 'LR') {
				const g = child.right!;
				rotateLeft(this.h, child);
				this.snap({
					caption: `Step 1 — left rotation at ${child.key}: ${g.key} moves up. The tree is now in **LL** shape.`,
					line: rotLine,
					tones: { [z.id]: 'warn', [g.id]: 'compare', [child.id]: 'active' }
				});
				newTop = rotateRight(this.h, z);
				this.snap({
					caption: `Step 2 — right rotation at ${z.key}: **${g.key}** becomes the subtree root with ${child.key} and ${z.key} as children.`,
					line: rotLine,
					tones: { [g.id]: 'found', [child.id]: 'active', [z.id]: 'active' }
				});
			} else {
				const g = child.left!;
				rotateRight(this.h, child);
				this.snap({
					caption: `Step 1 — right rotation at ${child.key}: ${g.key} moves up. The tree is now in **RR** shape.`,
					line: rotLine,
					tones: { [z.id]: 'warn', [g.id]: 'compare', [child.id]: 'active' }
				});
				newTop = rotateLeft(this.h, z);
				this.snap({
					caption: `Step 2 — left rotation at ${z.key}: **${g.key}** becomes the subtree root with ${z.key} and ${child.key} as children.`,
					line: rotLine,
					tones: { [g.id]: 'found', [child.id]: 'active', [z.id]: 'active' }
				});
			}
			if (mode === 'insert') {
				this.snap({
					caption: `Subtree height is restored to its pre-insertion value, so **no ancestor can be unbalanced** — insertion needs at most one (single or double) rotation.`,
					line: 2,
					tones: { [newTop.id]: 'found' }
				});
				return;
			}
			visited[newTop.id] = 'visited';
			cur = newTop.parent;
		}
		this.snap({
			caption: `Reached the root — every node satisfies |bf| ≤ 1. The tree is **AVL-balanced**.`,
			line: mode === 'insert' ? 2 : 3
		});
	}

	insert(key: number): Animation {
		const n = this.insertNode(key);
		for (const f of this.rec.frames) f.line = 0;
		if (n) {
			this.snap({
				caption: `Inserted **${key}** as a leaf. Now retrace the path to the root and recompute balance factors.`,
				line: 1,
				tones: { [n.id]: 'new' }
			});
			this.rebalanceFrom(n.parent, 'insert', key);
		}
		return this.take(AVL_INSERT_STEPS, `insert(${key})`);
	}

	delete(key: number): Animation {
		const r = this.deleteNode(key);
		for (const f of this.rec.frames) f.line = 0;
		if (r.removed) {
			this.snap({
				caption: `BST deletion done. Now walk up from the affected position checking balance factors.`,
				line: 1
			});
			this.rebalanceFrom(r.from, 'delete');
		}
		return this.take(AVL_DELETE_STEPS, `delete(${key})`);
	}

	/** a sequence of inserts into one animation */
	insertAll(keys: number[]): Animation {
		const frames = [];
		for (const k of keys) frames.push(...this.insert(k).frames);
		return { frames, steps: AVL_INSERT_STEPS, title: `insert ${keys.join(', ')}` };
	}
}

export function avlFrom(keys: number[]): AVLViz {
	// build balanced without recording
	const v = new AVLViz(null);
	for (const k of keys) v.insert(k);
	v.rec.frames = [];
	return v;
}

export function avlCase(initial: number[], key: number, title: string): Animation {
	const v = new AVLViz(bstFrom(initial));
	const intro = v.frame(`Initial AVL tree (all |bf| ≤ 1). Insert **${key}**.`);
	const a = v.insert(key);
	a.frames.unshift({ ...intro, line: 0 });
	a.title = title;
	return a;
}
