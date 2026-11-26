import { Rec, type Animation, type Tone } from './core';
import {
	bstFrom,
	DY,
	layoutInorder,
	mk,
	probe,
	setLeft,
	setRight,
	treeFrame,
	type TNode,
	type TreeOpts
} from './tree';

export interface Holder {
	root: TNode | null;
}

export function replaceChild(h: Holder, parent: TNode | null, old: TNode, neu: TNode | null) {
	if (!parent) {
		h.root = neu;
		if (neu) neu.parent = null;
	} else if (parent.left === old) setLeft(parent, neu);
	else setRight(parent, neu);
	if (!neu) return;
	if (!parent) neu.parent = null;
}

export function rotateLeft(h: Holder, x: TNode): TNode {
	const y = x.right!;
	const p = x.parent;
	setRight(x, y.left);
	if (!y.left) x.right = null;
	replaceChild(h, p, x, y);
	setLeft(y, x);
	return y;
}

export function rotateRight(h: Holder, y: TNode): TNode {
	const x = y.left!;
	const p = y.parent;
	setLeft(y, x.right);
	if (!x.right) y.left = null;
	replaceChild(h, p, y, x);
	setRight(x, y);
	return x;
}

export const SEARCH_STEPS = [
	'Set `cur ← root`',
	'If `cur = NULL` → key **not found**',
	'If `key = cur.key` → **found**',
	'If `key < cur.key` → `cur ← cur.left`, else `cur ← cur.right`; repeat'
];

export const INSERT_STEPS = [
	'If `root = NULL` → new node becomes the **root**',
	'Compare `key` with `cur.key` starting at the root',
	'`key < cur.key` → descend left; `key > cur.key` → descend right',
	'At a NULL child pointer, **attach** the new node as a leaf'
];

export const DELETE_STEPS = [
	'Search for the node `z` holding the key',
	'**Case 1** — `z` is a leaf: set parent’s pointer to NULL',
	'**Case 2** — `z` has one child: splice the child into `z`’s position',
	'**Case 3** — `z` has two children: find in-order successor `s = min(z.right)`',
	'Replace `z` by `s` (copy key / relink), then delete `s` from its old position (case 1 or 2)'
];

type Snap = Omit<TreeOpts, 'caption'> & { caption: string };

export class BSTViz {
	h: Holder;
	rec = new Rec();
	base: Partial<TreeOpts>;
	newColor?: 'red' | 'black';
	constructor(root: TNode | null, base: Partial<TreeOpts> = {}) {
		this.h = { root };
		this.base = base;
	}
	pos() {
		return layoutInorder(this.h.root, this.base.dx, this.base.dy);
	}
	snap(o: Snap) {
		this.rec.push(treeFrame(this.h.root, { ...this.base, ...o }));
	}
	take(steps?: string[], title?: string): Animation {
		const a = this.rec.anim(steps, title);
		this.rec = new Rec();
		return a;
	}

	search(key: number): Animation {
		const path: Record<string, Tone> = {};
		let cur = this.h.root;
		const pid = 'probe';
		this.snap({
			caption: `Search for **${key}**. Start with \`cur ← root\`.`,
			line: 0,
			extra: [probe(pid, key, cur ? this.pos().get(cur.id) : undefined)]
		});
		while (cur) {
			const at = this.pos().get(cur.id);
			if (key === cur.key) {
				this.snap({
					caption: `\`${key} = ${cur.key}\` → key **found**. Comparisons made: ${Object.keys(path).length + 1} (≤ height + 1).`,
					line: 2,
					tones: { ...path, [cur.id]: 'found' },
					extra: [probe(pid, key, at, 'found')]
				});
				return this.take(SEARCH_STEPS, `search(${key})`);
			}
			const goLeft = key < cur.key;
			this.snap({
				caption: `Compare: \`${key} ${goLeft ? '<' : '>'} ${cur.key}\` → the key can only be in the **${goLeft ? 'left' : 'right'} subtree**; the other subtree is pruned.`,
				line: 3,
				tones: { ...path, [cur.id]: 'compare' },
				extra: [probe(pid, key, at)]
			});
			path[cur.id] = 'path';
			cur = goLeft ? cur.left : cur.right;
		}
		const last = Object.keys(path).pop();
		this.snap({
			caption: `\`cur = NULL\` → **${key} is not in the tree** (unsuccessful search).`,
			line: 1,
			tones: { ...path },
			extra: [probe(pid, key, last ? this.pos().get(last) : undefined, 'remove')]
		});
		return this.take(SEARCH_STEPS, `search(${key})`);
	}

	/** inserts and returns the new node (records frames) */
	insertNode(key: number, steps = INSERT_STEPS): TNode | null {
		const n = mk(key, this.newColor);
		if (!this.h.root) {
			this.snap({
				caption: `Tree is empty (\`root = NULL\`). Allocate a node for **${key}**.`,
				line: 0,
				extra: [probe(n.id, key, { x: -46, y: -20 })]
			});
			this.h.root = n;
			this.snap({ caption: `**${key}** becomes the root.`, line: 0, tones: { [n.id]: 'new' } });
			return n;
		}
		const path: Record<string, Tone> = {};
		let cur: TNode = this.h.root;
		this.snap({
			caption: `Insert **${key}**: begin the search for its position at the root.`,
			line: 1,
			extra: [probe(n.id, key, this.pos().get(cur.id))]
		});
		for (;;) {
			const at = this.pos().get(cur.id);
			if (key === cur.key) {
				this.snap({
					caption: `\`${key} = ${cur.key}\` → duplicate key. A BST with unique keys rejects it (or stores a count).`,
					line: 2,
					tones: { ...path, [cur.id]: 'warn' },
					extra: [probe(n.id, key, at, 'remove')]
				});
				this.snap({ caption: `Insertion aborted — tree unchanged.`, line: 2 });
				return null;
			}
			const goLeft = key < cur.key;
			const next = goLeft ? cur.left : cur.right;
			this.snap({
				caption: `\`${key} ${goLeft ? '<' : '>'} ${cur.key}\` → go **${goLeft ? 'left' : 'right'}**${next ? '' : ` — \`cur.${goLeft ? 'left' : 'right'} = NULL\``}.`,
				line: 2,
				tones: { ...path, [cur.id]: 'compare' },
				extra: [probe(n.id, key, at)]
			});
			path[cur.id] = 'path';
			if (!next) {
				if (goLeft) setLeft(cur, n);
				else setRight(cur, n);
				this.snap({
					caption: `Attach **${key}** as the **${goLeft ? 'left' : 'right'} child** of ${cur.key}. New nodes are always inserted as leaves.`,
					line: 3,
					tones: { ...path, [n.id]: 'new' },
					edgeTones: { [n.id]: 'new' }
				});
				return n;
			}
			cur = next;
		}
		void steps;
	}

	insert(key: number): Animation {
		const n = this.insertNode(key);
		if (n)
			this.snap({
				caption: `Done. In-order traversal is still sorted — the **BST property** holds.`,
				line: 3,
				tones: { [n.id]: 'found' }
			});
		return this.take(INSERT_STEPS, `insert(${key})`);
	}

	/** locate key with frames; returns node or null */
	locate(key: number, line = 0): TNode | null {
		const path: Record<string, Tone> = {};
		let cur = this.h.root;
		while (cur) {
			if (cur.key === key) return cur;
			const goLeft = key < cur.key;
			this.snap({
				caption: `Search for ${key}: \`${key} ${goLeft ? '<' : '>'} ${cur.key}\` → go ${goLeft ? 'left' : 'right'}.`,
				line,
				tones: { ...path, [cur.id]: 'compare' }
			});
			path[cur.id] = 'path';
			cur = goLeft ? cur.left : cur.right;
		}
		this.snap({
			caption: `Reached NULL — **${key}** is not in the tree; nothing to delete.`,
			line,
			tones: path
		});
		return null;
	}

	/** structural delete with frames; returns the parent of the physically removed position (for rebalancing) */
	deleteNode(key: number): { removed: boolean; from: TNode | null } {
		const z = this.locate(key);
		if (!z) return { removed: false, from: null };
		const h = this.h;
		if (!z.left && !z.right) {
			this.snap({
				caption: `Found **${key}**: it is a **leaf** (degree 0) → Case 1.`,
				line: 1,
				tones: { [z.id]: 'remove' },
				edgeTones: { [z.id]: 'remove' }
			});
			const p = z.parent;
			replaceChild(h, p, z, null);
			this.snap({
				caption: `Set the parent’s child pointer to NULL and free the node.`,
				line: 1,
				tones: p ? { [p.id]: 'active' } : {}
			});
			return { removed: true, from: p };
		}
		if (!z.left || !z.right) {
			const c = (z.left ?? z.right)!;
			this.snap({
				caption: `Found **${key}**: it has **one child** (${c.key}) → Case 2.`,
				line: 2,
				tones: { [z.id]: 'remove', [c.id]: 'active' },
				edgeTones: { [z.id]: 'remove' }
			});
			const p = z.parent;
			replaceChild(h, p, z, c);
			this.snap({
				caption: `Splice: ${p ? `${p.key}’s pointer` : '`root`'} now references ${c.key}; the whole subtree moves up one level.`,
				line: 2,
				tones: { [c.id]: 'active' },
				edgeTones: { [c.id]: 'active' }
			});
			return { removed: true, from: p };
		}
		this.snap({
			caption: `Found **${key}**: it has **two children** → Case 3. We need a replacement that keeps the ordering.`,
			line: 3,
			tones: { [z.id]: 'remove' }
		});
		// find successor
		let s = z.right;
		const path: Record<string, Tone> = { [z.id]: 'remove' };
		this.snap({
			caption: `In-order successor = **minimum of the right subtree**: step right once…`,
			line: 3,
			tones: { ...path, [s.id]: 'compare' }
		});
		while (s.left) {
			path[s.id] = 'path';
			s = s.left;
			this.snap({
				caption: `…then follow left pointers until \`left = NULL\`.`,
				line: 3,
				tones: { ...path, [s.id]: 'compare' }
			});
		}
		this.snap({
			caption: `Successor is **${s.key}** — the smallest key greater than ${key}. It has no left child.`,
			line: 3,
			tones: { [z.id]: 'remove', [s.id]: 'found' }
		});
		// detach s from its position (s has at most a right child)
		const sp = s.parent!;
		let fixFrom: TNode;
		if (sp !== z) {
			replaceChild(h, sp, s, s.right);
			setRight(s, z.right);
			fixFrom = sp;
		} else {
			fixFrom = s;
		}
		setLeft(s, z.left);
		replaceChild(h, z.parent, z, s);
		this.snap({
			caption: `${s.key} takes ${key}’s position${sp !== z ? `; its right subtree (if any) is re-attached to ${sp.key}` : ''}. ${key} is freed.`,
			line: 4,
			tones: { [s.id]: 'found' }
		});
		return { removed: true, from: fixFrom };
	}

	delete(key: number): Animation {
		const r = this.deleteNode(key);
		if (r.removed)
			this.snap({ caption: `Deletion complete — the BST property is preserved.`, line: 4 });
		return this.take(DELETE_STEPS, `delete(${key})`);
	}

	minmax(): Animation {
		const r = this.h.root;
		if (!r) {
			this.snap({ caption: 'Empty tree.', line: 0 });
			return this.take();
		}
		const path: Record<string, Tone> = {};
		let c = r;
		this.snap({
			caption: `**Minimum**: start at the root and follow \`left\` pointers.`,
			line: 0,
			tones: { [c.id]: 'compare' }
		});
		while (c.left) {
			path[c.id] = 'path';
			c = c.left;
			this.snap({
				caption: `Move left to ${c.key}.`,
				line: 0,
				tones: { ...path, [c.id]: 'compare' }
			});
		}
		const min = c;
		this.snap({
			caption: `\`left = NULL\` → **min = ${min.key}** (leftmost node). Cost O(h).`,
			line: 0,
			tones: { ...path, [min.id]: 'found' }
		});
		const p2: Record<string, Tone> = { [min.id]: 'found' };
		c = r;
		this.snap({
			caption: `**Maximum**: start at the root and follow \`right\` pointers.`,
			line: 1,
			tones: { ...p2, [c.id]: 'compare' }
		});
		while (c.right) {
			p2[c.id] = 'path';
			c = c.right;
			this.snap({
				caption: `Move right to ${c.key}.`,
				line: 1,
				tones: { ...p2, [c.id]: 'compare' }
			});
		}
		this.snap({
			caption: `\`right = NULL\` → **max = ${c.key}** (rightmost node).`,
			line: 1,
			tones: { [min.id]: 'found', [c.id]: 'found' }
		});
		return this.take(
			[
				'Min: follow `left` from the root until NULL',
				'Max: follow `right` from the root until NULL'
			],
			'min / max'
		);
	}

	frame(caption = 'Current tree.') {
		return treeFrame(this.h.root, { ...this.base, caption });
	}
}

export function bstViz(keys: number[], base: Partial<TreeOpts> = {}) {
	return new BSTViz(bstFrom(keys), base);
}

/** sorted insertions degenerate into a chain */
export function degenerate(keys: number[]): Animation {
	const v = new BSTViz(null);
	for (const k of keys) {
		v.insertNode(k);
	}
	// collapse: keep only the attach frames for brevity
	const frames = v.rec.frames.filter((f) => /Attach|becomes the root/.test(f.caption));
	frames.push({
		...frames[frames.length - 1],
		caption: `Inserting keys in **sorted order** produces a **degenerate (skewed) tree**: height = n − 1, so search/insert/delete degrade to **O(n)** — it is effectively a linked list.`
	});
	return { title: 'Degenerate BST', frames, steps: INSERT_STEPS };
}

export { DY };
