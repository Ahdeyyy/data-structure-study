import type { Animation, Frame, Tone, VEdge, VNode, VText } from './core';

interface G {
	id: string;
	children: G[];
}

const g = (id: string, ...children: G[]): G => ({ id, children });

const SAMPLE = g(
	'A',
	g('B', g('E'), g('F', g('K'), g('L'))),
	g('C', g('G')),
	g('D', g('H'), g('I'), g('J'))
);

function layout(root: G, gap = 66, dy = 86) {
	const pos = new Map<string, { x: number; y: number; d: number }>();
	let leaf = 0;
	const walk = (n: G, d: number): number => {
		let x: number;
		if (!n.children.length) x = leaf++ * gap;
		else {
			const xs = n.children.map((c) => walk(c, d + 1));
			x = (xs[0] + xs[xs.length - 1]) / 2;
		}
		pos.set(n.id, { x, y: d * dy, d });
		return x;
	};
	walk(root, 0);
	return pos;
}

function all(n: G, out: G[] = []) {
	out.push(n);
	n.children.forEach((c) => all(c, out));
	return out;
}

interface Opt {
	tones?: Record<string, Tone>;
	edgeTones?: Record<string, Tone>;
	subs?: Record<string, string>;
	levels?: boolean;
	line?: number;
}

export function gFrame(root: G, caption: string, o: Opt = {}): Frame {
	const pos = layout(root);
	const nodes: VNode[] = [];
	const edges: VEdge[] = [];
	for (const n of all(root)) {
		const p = pos.get(n.id)!;
		nodes.push({
			id: n.id,
			x: p.x,
			y: p.y,
			label: n.id,
			tone: o.tones?.[n.id],
			sub: o.subs?.[n.id],
			subPos: 'right',
			subTone: 'active'
		});
		for (const c of n.children)
			edges.push({ id: `e:${c.id}`, from: n.id, to: c.id, tone: o.edgeTones?.[c.id] });
	}
	const texts: VText[] = [];
	if (o.levels) {
		const maxD = Math.max(...[...pos.values()].map((p) => p.d));
		for (let d = 0; d <= maxD; d++)
			texts.push({
				id: `lv${d}`,
				x: -70,
				y: d * 86 + 5,
				text: `level ${d}`,
				anchor: 'end',
				size: 12,
				tone: 'muted',
				mono: true
			});
	}
	return { nodes, edges, texts, caption, line: o.line };
}

const ids = (...s: string[]) => Object.fromEntries(s.map((x) => [x, true]));

export function terminology(): Animation {
	const T = SAMPLE;
	const f: Frame[] = [];
	const tone = (t: Tone, ...s: string[]) =>
		Object.fromEntries(s.map((x) => [x, t])) as Record<string, Tone>;
	f.push(
		gFrame(
			T,
			'A **tree** with 12 nodes. It is a connected, acyclic graph: exactly one path joins any two nodes.',
			{ levels: true }
		)
	);
	f.push(
		gFrame(
			T,
			'**Root** — the unique node with no parent (A). Every other node has exactly one parent.',
			{ tones: tone('found', 'A'), levels: true, line: 0 }
		)
	);
	f.push(
		gFrame(
			T,
			'**Edge** — a parent→child link. A tree with n nodes has exactly **n − 1 = 11 edges**.',
			{
				edgeTones: tone('active', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'),
				levels: true,
				line: 1
			}
		)
	);
	f.push(
		gFrame(T, '**Parent / child** — B is the parent of E and F; E and F are children of B.', {
			tones: { ...tone('active', 'B'), ...tone('compare', 'E', 'F') },
			edgeTones: tone('active', 'E', 'F'),
			levels: true,
			line: 2
		})
	);
	f.push(
		gFrame(T, '**Siblings** — nodes with the same parent: H, I and J.', {
			tones: tone('compare', 'H', 'I', 'J'),
			levels: true,
			line: 3
		})
	);
	f.push(
		gFrame(T, '**Leaf** (external node) — a node with **degree 0**: E, K, L, G, H, I, J.', {
			tones: tone('found', 'E', 'K', 'L', 'G', 'H', 'I', 'J'),
			levels: true,
			line: 4
		})
	);
	f.push(
		gFrame(T, '**Internal node** — a node with at least one child: A, B, F, C, D.', {
			tones: tone('active', 'A', 'B', 'F', 'C', 'D'),
			levels: true,
			line: 5
		})
	);
	f.push(
		gFrame(
			T,
			'**Ancestors** of K: F, B, A (on the path to the root). **Descendants** of B: E, F, K, L.',
			{
				tones: { ...tone('compare', 'F', 'B', 'A'), K: 'active', ...tone('visited', 'E', 'L') },
				edgeTones: tone('compare', 'K', 'F', 'B'),
				levels: true,
				line: 6
			}
		)
	);
	f.push(
		gFrame(
			T,
			'**Subtree** — a node together with all its descendants. The subtree rooted at D = {D, H, I, J}.',
			{
				tones: tone('new', 'D', 'H', 'I', 'J'),
				edgeTones: tone('new', 'H', 'I', 'J'),
				levels: true,
				line: 7
			}
		)
	);
	f.push(
		gFrame(
			T,
			'**Degree** of a node = number of children: deg(D) = 3, deg(F) = 2, deg(C) = 1. Degree of the **tree** = max degree = 3.',
			{
				tones: tone('active', 'D', 'F', 'C'),
				subs: { D: 'deg 3', F: 'deg 2', C: 'deg 1', A: 'deg 3', B: 'deg 2' },
				levels: true,
				line: 8
			}
		)
	);
	f.push(
		gFrame(
			T,
			'**Depth** of a node = number of edges from the root. depth(K) = 3. **Level** = depth (root at level 0).',
			{
				tones: { ...tone('path', 'A', 'B', 'F'), K: 'active' },
				edgeTones: tone('active', 'B', 'F', 'K'),
				subs: { A: 'd 0', B: 'd 1', F: 'd 2', K: 'd 3' },
				levels: true,
				line: 9
			}
		)
	);
	f.push(
		gFrame(
			T,
			'**Height** of a node = edges on the longest downward path to a leaf. height(B) = 2, height(D) = 1; **height of tree** = height(root) = 3.',
			{
				tones: tone('active', 'B', 'D', 'A'),
				subs: { B: 'h 2', D: 'h 1', A: 'h 3', F: 'h 1', E: 'h 0' },
				levels: true,
				line: 10
			}
		)
	);
	f.push(
		gFrame(
			T,
			'**Path** — a sequence of nodes joined by edges; its **length** = number of edges. Path A→B→F→L has length 3.',
			{
				tones: tone('compare', 'A', 'B', 'F', 'L'),
				edgeTones: tone('compare', 'B', 'F', 'L'),
				levels: true,
				line: 11
			}
		)
	);
	void ids;
	return {
		frames: f,
		steps: [
			'Root',
			'Edge',
			'Parent / child',
			'Siblings',
			'Leaf (external)',
			'Internal node',
			'Ancestor / descendant',
			'Subtree',
			'Degree',
			'Depth / level',
			'Height',
			'Path & length'
		],
		title: 'Terminology'
	};
}

/** left-child right-sibling transformation */
export function lcrs(): Animation {
	const T = g('A', g('B', g('E'), g('F')), g('C'), g('D', g('G'), g('H')));
	const frames: Frame[] = [];
	frames.push(
		gFrame(
			T,
			'A general (n-ary) tree: nodes have a variable number of children, so a fixed number of child fields would waste space.',
			{ line: 0 }
		)
	);
	const first = { B: 'active', E: 'active', G: 'active' } as Record<string, Tone>;
	frames.push(
		gFrame(T, 'Keep only the link to the **first (leftmost) child** of each node…', {
			edgeTones: first,
			tones: { B: 'active', E: 'active', G: 'active' },
			line: 1
		})
	);
	// LCRS positions: binary tree where left = first child, right = next sibling
	const P: Record<string, [number, number]> = {
		A: [0, 0],
		B: [-70, 86],
		C: [0, 172],
		D: [70, 258],
		E: [-140, 172],
		F: [-70, 258],
		G: [0, 344],
		H: [70, 430]
	};
	const nodes: VNode[] = Object.entries(P).map(([id, [x, y]]) => ({
		id,
		x: x * 1.4,
		y,
		label: id
	}));
	const E = (a: string, b: string, t: Tone, label: string): VEdge => ({
		id: `e:${b}`,
		from: a,
		to: b,
		tone: t,
		arrow: true,
		label
	});
	const edges: VEdge[] = [
		E('A', 'B', 'active', 'child'),
		E('B', 'E', 'active', 'child'),
		E('D', 'G', 'active', 'child'),
		E('B', 'C', 'compare', 'sibling'),
		E('C', 'D', 'compare', 'sibling'),
		E('E', 'F', 'compare', 'sibling'),
		E('G', 'H', 'compare', 'sibling')
	];
	frames.push({
		nodes,
		edges,
		caption:
			'…and link each node to its **next sibling**. Every node now needs exactly **two** references: `firstChild` (left) and `nextSibling` (right) — the tree is now a **binary tree**.',
		line: 2
	});
	return {
		frames,
		steps: ['Start from an n-ary tree', '`left` ← first child', '`right` ← next sibling'],
		title: 'LCRS'
	};
}
