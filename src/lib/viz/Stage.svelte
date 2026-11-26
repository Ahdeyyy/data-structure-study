<script lang="ts">
	import { untrack } from 'svelte';
	import type { Frame, VEdge, VNode, VPointer, VText } from './types';
	import {
		edgeEnd,
		edgePath,
		edgeStart,
		fieldCenters,
		fieldEdges,
		pointerPos,
		sizeOf,
		type Live,
		type Pt
	} from './geometry';
	import { easeInOut, easeOut, lerp } from './ease';

	interface Props {
		frame: Frame;
		view: [number, number, number, number];
		/** movement duration in ms */
		duration?: number;
		label?: string;
	}

	let { frame, view, duration = 650, label = 'Data structure diagram' }: Props = $props();

	type Geo = { x: number; y: number; w: number; h: number; o: number; s: number };
	interface NA {
		node: VNode;
		a: Geo;
		b: Geo;
		cur: Geo;
		leaving: boolean;
		entering: boolean;
	}
	interface EA {
		edge: VEdge;
		prev: VEdge | null;
		o0: number;
		o1: number;
		d0: number;
		d1: number;
		o: number;
		d: number;
		leaving: boolean;
	}
	interface PA {
		ptr: VPointer;
		a: { x: number; y: number; o: number };
		b: { x: number; y: number; o: number };
		cur: { x: number; y: number; o: number };
		leaving: boolean;
	}
	interface TA {
		text: VText;
		a: { x: number; y: number; o: number };
		b: { x: number; y: number; o: number };
		cur: { x: number; y: number; o: number };
		leaving: boolean;
	}

	const nodes = new Map<string, NA>();
	const edges = new Map<string, EA>();
	const ptrs = new Map<string, PA>();
	const texts = new Map<string, TA>();
	let vA = [0, 0, 1, 1];
	let vB = [0, 0, 1, 1];
	let vCur = [0, 0, 1, 1];

	let t0 = 0;
	let raf = 0;
	let initialised = false;

	interface RNode {
		id: string;
		n: VNode;
		g: Geo;
	}
	interface REdge {
		id: string;
		e: VEdge;
		d: string;
		o: number;
		head: string | null;
	}
	interface RPtr {
		id: string;
		p: VPointer;
		x: number;
		y: number;
		o: number;
	}
	interface RText {
		id: string;
		t: VText;
		x: number;
		y: number;
		o: number;
	}

	let rNodes = $state.raw<RNode[]>([]);
	let rEdges = $state.raw<REdge[]>([]);
	let rPtrs = $state.raw<RPtr[]>([]);
	let rTexts = $state.raw<RText[]>([]);
	let rView = $state.raw<number[]>([0, 0, 1, 1]);

	function reducedMotion() {
		return (
			typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function geoOf(n: VNode, o = 1, s = 1): Geo {
		const { w, h } = sizeOf(n);
		return { x: n.x, y: n.y, w, h, o, s };
	}

	function retarget(fr: Frame, v: number[], snap: boolean) {
		const seen = new Set<string>();
		for (const n of fr.nodes) {
			seen.add(n.id);
			const ex = nodes.get(n.id);
			const target = geoOf(n);
			if (ex) {
				ex.a = { ...ex.cur };
				ex.b = target;
				ex.node = n;
				ex.leaving = false;
				ex.entering = false;
			} else {
				const start = n.enter
					? { ...target, x: n.enter.x, y: n.enter.y, o: 0, s: 0.92 }
					: { ...target, o: 0, s: 0.9 };
				nodes.set(n.id, {
					node: n,
					a: start,
					b: target,
					cur: { ...start },
					leaving: false,
					entering: true
				});
			}
		}
		for (const [id, na] of nodes) {
			if (seen.has(id)) continue;
			na.a = { ...na.cur };
			const ex = na.node.exit;
			na.b = { ...na.cur, o: 0, s: 0.9, ...(ex ? { x: ex.x, y: ex.y } : {}) };
			na.leaving = true;
		}

		const eSeen = new Set<string>();
		for (const e of fr.edges ?? []) {
			eSeen.add(e.id);
			const ex = edges.get(e.id);
			if (ex) {
				const moved =
					ex.edge.from !== e.from ||
					ex.edge.to !== e.to ||
					ex.edge.fromField !== e.fromField ||
					ex.edge.fromDx !== e.fromDx;
				ex.prev = moved && !ex.leaving ? ex.edge : null;
				ex.edge = e;
				ex.o0 = ex.o;
				ex.o1 = 1;
				ex.d0 = ex.d;
				ex.d1 = 1;
				ex.leaving = false;
			} else {
				const draw = !e.dashed;
				edges.set(e.id, {
					edge: e,
					prev: null,
					o0: draw ? 1 : 0,
					o1: 1,
					d0: draw ? 0 : 1,
					d1: 1,
					o: draw ? 1 : 0,
					d: draw ? 0 : 1,
					leaving: false
				});
			}
		}
		for (const [id, ea] of edges) {
			if (eSeen.has(id)) continue;
			ea.prev = null;
			ea.o0 = ea.o;
			ea.o1 = 0;
			ea.d0 = ea.d;
			ea.d1 = ea.d;
			ea.leaving = true;
		}

		const targetGeo = (id: string) => {
			const na = nodes.get(id);
			return na ? na.b : null;
		};
		const pSeen = new Set<string>();
		for (const p of fr.pointers ?? []) {
			pSeen.add(p.id);
			const g = targetGeo(p.target);
			if (!g) continue;
			const pos = pointerPos(p, g);
			const ex = ptrs.get(p.id);
			if (ex) {
				ex.a = { ...ex.cur };
				ex.b = { ...pos, o: 1 };
				ex.ptr = p;
				ex.leaving = false;
			} else {
				const na = nodes.get(p.target);
				const startPos = na && na.entering ? pointerPos(p, na.a) : pos;
				ptrs.set(p.id, {
					ptr: p,
					a: { ...startPos, o: 0 },
					b: { ...pos, o: 1 },
					cur: { ...startPos, o: 0 },
					leaving: false
				});
			}
		}
		for (const [id, pa] of ptrs) {
			if (pSeen.has(id)) continue;
			pa.a = { ...pa.cur };
			pa.b = { ...pa.cur, o: 0 };
			pa.leaving = true;
		}

		const tSeen = new Set<string>();
		for (const t of fr.texts ?? []) {
			tSeen.add(t.id);
			const ex = texts.get(t.id);
			if (ex) {
				ex.a = { ...ex.cur };
				ex.b = { x: t.x, y: t.y, o: 1 };
				ex.text = t;
				ex.leaving = false;
			} else {
				texts.set(t.id, {
					text: t,
					a: { x: t.x, y: t.y + 6, o: 0 },
					b: { x: t.x, y: t.y, o: 1 },
					cur: { x: t.x, y: t.y + 6, o: 0 },
					leaving: false
				});
			}
		}
		for (const [id, ta] of texts) {
			if (tSeen.has(id)) continue;
			ta.a = { ...ta.cur };
			ta.b = { ...ta.cur, o: 0 };
			ta.leaving = true;
		}

		vA = [...vCur];
		vB = [...v];

		if (snap) {
			step(1, 1);
			finish();
			return;
		}
		t0 = performance.now();
		if (!raf) raf = requestAnimationFrame(tick);
	}

	function finish() {
		for (const [id, na] of nodes) if (na.leaving) nodes.delete(id);
		for (const [id, ea] of edges) if (ea.leaving) edges.delete(id);
		for (const [id, pa] of ptrs) if (pa.leaving) ptrs.delete(id);
		for (const [id, ta] of texts) if (ta.leaving) texts.delete(id);
		for (const ea of edges.values()) ea.prev = null;
		for (const na of nodes.values()) na.entering = false;
		render(1);
	}

	function tick(now: number) {
		const reduce = reducedMotion();
		const total = reduce ? 200 : duration;
		const p = Math.min(1, (now - t0) / Math.max(1, total));
		const move = reduce ? 1 : easeInOut(p);
		const fade = easeOut(p);
		step(move, fade);
		if (p < 1) {
			raf = requestAnimationFrame(tick);
		} else {
			raf = 0;
			finish();
		}
	}

	function step(m: number, f: number) {
		for (const na of nodes.values()) {
			const { a, b } = na;
			na.cur = {
				x: lerp(a.x, b.x, m),
				y: lerp(a.y, b.y, m),
				w: lerp(a.w, b.w, m),
				h: lerp(a.h, b.h, m),
				o: lerp(a.o, b.o, f),
				s: lerp(a.s, b.s, f)
			};
		}
		for (const ea of edges.values()) {
			ea.o = lerp(ea.o0, ea.o1, f);
			// new edges draw in after the nodes have mostly arrived
			const dm = Math.min(1, Math.max(0, (m - 0.25) / 0.75));
			ea.d = lerp(ea.d0, ea.d1, ea.d0 < ea.d1 ? easeOut(dm) : m);
		}
		for (const pa of ptrs.values()) {
			pa.cur = {
				x: lerp(pa.a.x, pa.b.x, m),
				y: lerp(pa.a.y, pa.b.y, m),
				o: lerp(pa.a.o, pa.b.o, f)
			};
		}
		for (const ta of texts.values()) {
			ta.cur = {
				x: lerp(ta.a.x, ta.b.x, m),
				y: lerp(ta.a.y, ta.b.y, m),
				o: lerp(ta.a.o, ta.b.o, f)
			};
		}
		vCur = vA.map((v, i) => lerp(v, vB[i], m));
		render(m);
	}

	function live(id: string): Live | null {
		const na = nodes.get(id);
		if (!na) return null;
		return {
			x: na.cur.x,
			y: na.cur.y,
			w: na.cur.w * na.cur.s,
			h: na.cur.h * na.cur.s,
			node: na.node
		};
	}

	function endpoints(e: VEdge): [Pt, Pt] | null {
		const a = live(e.from);
		const b = live(e.to);
		if (!a || !b) return null;
		const s = edgeStart(e, a, b);
		const t = edgeEnd(e, s, b);
		return [s, t];
	}

	function arrowHead(tip: Pt, from: Pt): string {
		const dx = tip.x - from.x;
		const dy = tip.y - from.y;
		const len = Math.hypot(dx, dy) || 1;
		const ux = dx / len;
		const uy = dy / len;
		const L = 9;
		const W = 4.5;
		const bx = tip.x - ux * L;
		const by = tip.y - uy * L;
		return `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${(bx - uy * W).toFixed(1)},${(by + ux * W).toFixed(1)} ${(bx + uy * W).toFixed(1)},${(by - ux * W).toFixed(1)}`;
	}

	function render(m: number) {
		rNodes = [...nodes.entries()]
			.map(([id, na]) => ({ id, n: na.node, g: na.cur }))
			.sort((a, b) => (a.n.z ?? 0) - (b.n.z ?? 0));

		const out: REdge[] = [];
		for (const [id, ea] of edges) {
			const e = ea.edge;
			const now = endpoints(e);
			if (!now) continue;
			let [s, t] = now;
			if (ea.prev && m < 1) {
				const old = endpoints(ea.prev);
				if (old) {
					s = { x: lerp(old[0].x, s.x, m), y: lerp(old[0].y, s.y, m) };
					t = { x: lerp(old[1].x, t.x, m), y: lerp(old[1].y, t.y, m) };
				}
			}
			const curved = e.route === 'under' || e.route === 'over' || e.route === 'arc' || !!e.bend;
			let d: string;
			let head: string | null = null;
			if (curved) {
				d = edgePath(e, s, t);
				if (e.arrow) {
					// tangent at end from the last control point
					const nums = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
					const cx = nums[nums.length - 4];
					const cy = nums[nums.length - 3];
					head = arrowHead(t, { x: cx, y: cy });
				}
			} else {
				const len = Math.hypot(t.x - s.x, t.y - s.y);
				const k = ea.d;
				let tip = { x: lerp(s.x, t.x, k), y: lerp(s.y, t.y, k) };
				if (e.arrow && len > 0) {
					// pull the line back so it doesn't poke through the arrowhead
					const ux = (t.x - s.x) / len;
					const uy = (t.y - s.y) / len;
					head = k > 0.05 ? arrowHead(tip, s) : null;
					tip = { x: tip.x - ux * 6 * Math.min(1, k * 4), y: tip.y - uy * 6 * Math.min(1, k * 4) };
				}
				d = edgePath(e, s, tip);
			}
			out.push({ id, e, d, o: ea.o, head });
		}
		rEdges = out;

		const pr: RPtr[] = [];
		for (const [id, pa] of ptrs) pr.push({ id, p: pa.ptr, x: pa.cur.x, y: pa.cur.y, o: pa.cur.o });
		rPtrs = pr;

		const tx: RText[] = [];
		for (const [id, ta] of texts)
			tx.push({ id, t: ta.text, x: ta.cur.x, y: ta.cur.y, o: ta.cur.o });
		rTexts = tx;

		rView = vCur;
	}

	$effect(() => {
		const fr = frame;
		const v = view;
		void duration;
		untrack(() => {
			if (!initialised) {
				vCur = [...v];
				initialised = true;
				retarget(fr, v, true);
			} else {
				retarget(fr, v, false);
			}
		});
	});

	$effect(() => () => {
		if (raf) cancelAnimationFrame(raf);
	});

	/** containers (array cells, node shells) sit behind edges; real nodes sit in front */
	const isBg = (r: RNode) => (r.n.z ?? 0) <= 0 && (r.n.shape === 'cell' || r.n.shape === 'box');

	const isNull = (v?: string) => v === 'null' || v === 'NULL';

	function ptrArrow(p: VPointer): { x1: number; y1: number; x2: number; y2: number } {
		const off = (p.offset ?? 0) + 30;
		switch (p.side ?? 'above') {
			case 'below':
				return { x1: 0, y1: -11, x2: 0, y2: -off + 5 };
			case 'left':
				return { x1: 26, y1: 0, x2: off + 10, y2: 0 };
			case 'right':
				return { x1: -26, y1: 0, x2: -off - 10, y2: 0 };
			default:
				return { x1: 0, y1: 11, x2: 0, y2: off - 5 };
		}
	}
	function ptrHead(a: { x1: number; y1: number; x2: number; y2: number }) {
		return arrowHead({ x: a.x2, y: a.y2 }, { x: a.x1, y: a.y1 });
	}
</script>

{#snippet nodeView(rn: RNode)}
	{@const n = rn.n}
	{@const g = rn.g}
	{@const shape = n.shape ?? 'circle'}
	{#if shape !== 'anchor'}
		<g
			class={['node', `s-${shape}`, `t-${n.tone ?? 'default'}`, { dim: n.dim }]}
			transform={`translate(${g.x.toFixed(2)} ${g.y.toFixed(2)}) scale(${g.s.toFixed(3)})`}
			opacity={g.o}
		>
			{#if shape === 'circle'}
				<circle r={g.w / 2} />
				{#if n.label !== undefined}<text class="lbl" dy="0.35em">{n.label}</text>{/if}
			{:else if shape === 'record'}
				{@const cs = fieldCenters(n, g.w)}
				<rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="9" />
				{#each n.fields ?? [] as f, i (i)}
					{#if i > 0}
						{@const xd = fieldEdges(n, g.w)[i]}
						<line class="div" x1={xd} x2={xd} y1={-g.h / 2} y2={g.h / 2} />
					{/if}
					{#if f.pointer}
						{#if isNull(f.value)}
							<text class="null" x={cs[i]} dy="0.35em">∅</text>
						{:else}
							<circle class="dot" cx={cs[i]} r="3.6" />
						{/if}
					{:else}
						<text class={['lbl', f.tone && `ft-${f.tone}`]} x={cs[i]} dy="0.35em">
							{f.value ?? ''}
						</text>
					{/if}
					{#if f.label}
						<text class="flabel" x={cs[i]} y={g.h / 2 + 13}>{f.label}</text>
					{/if}
				{/each}
			{:else if shape === 'cell'}
				<rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="6" />
				{#if n.label !== undefined}<text class="lbl" dy="0.35em">{n.label}</text>{/if}
			{:else if shape === 'chip'}
				<rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="9" />
				{#if n.label !== undefined}<text class="lbl" dy="0.35em">{n.label}</text>{/if}
			{:else if shape === 'key'}
				<rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="5" />
				{#if n.label !== undefined}<text class="lbl" dy="0.35em">{n.label}</text>{/if}
			{:else if shape === 'tri'}
				<path d={`M0,${-g.h / 2} L${g.w / 2},${g.h / 2} L${-g.w / 2},${g.h / 2} Z`} />
				{#if n.label !== undefined}<text class="lbl small" y={g.h / 6} dy="0.35em">
						{n.label}
					</text>{/if}
			{:else}
				<rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="10" />
				{#if n.label !== undefined}<text class="lbl" dy="0.35em">{n.label}</text>{/if}
			{/if}
			{#if n.sub}
				{@const pos = n.subPos ?? 'below'}
				<text
					class={['sub', `st-${n.subTone ?? 'default'}`]}
					x={pos === 'right' ? g.w / 2 + 8 : pos === 'left' ? -g.w / 2 - 8 : 0}
					y={pos === 'below' ? g.h / 2 + 16 : pos === 'above' ? -g.h / 2 - 9 : 0}
					dy={pos === 'right' || pos === 'left' ? '0.35em' : 0}
					text-anchor={pos === 'right' ? 'start' : pos === 'left' ? 'end' : 'middle'}
				>
					{n.sub}
				</text>
			{/if}
		</g>
	{/if}
{/snippet}

<svg
	class="stage"
	viewBox={rView.map((v) => v.toFixed(2)).join(' ')}
	preserveAspectRatio="xMidYMid meet"
	role="img"
	aria-label={label}
>
	<g class="nodes bg">
		{#each rNodes.filter(isBg) as rn (rn.id)}
			{@render nodeView(rn)}
		{/each}
	</g>

	<g class="edges">
		{#each rEdges as re (re.id)}
			<g class={['edge', `t-${re.e.tone ?? 'default'}`]} opacity={re.o}>
				<path d={re.d} class={{ dashed: re.e.dashed }} />
				{#if re.head}<polygon points={re.head} />{/if}
				{#if re.e.label}
					{@const m = re.d.match(/-?\d+(\.\d+)?/g)!.map(Number)}
					<text
						class="edge-label"
						x={(m[0] + m[m.length - 2]) / 2}
						y={(m[1] + m[m.length - 1]) / 2 - 6}
					>
						{re.e.label}
					</text>
				{/if}
			</g>
		{/each}
	</g>

	<g class="nodes">
		{#each rNodes.filter((r) => !isBg(r)) as rn (rn.id)}
			{@render nodeView(rn)}
		{/each}
	</g>

	<g class="pointers">
		{#each rPtrs as rp (rp.id)}
			{@const a = ptrArrow(rp.p)}
			<g
				class={['ptr', `t-${rp.p.tone ?? 'active'}`]}
				transform={`translate(${rp.x.toFixed(2)} ${rp.y.toFixed(2)})`}
				opacity={rp.o}
			>
				<line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} />
				<polygon points={ptrHead(a)} />
				<rect
					x={-(rp.p.label.length * 4.2 + 10)}
					y="-11"
					width={rp.p.label.length * 8.4 + 20}
					height="22"
					rx="11"
				/>
				<text dy="0.35em">{rp.p.label}</text>
			</g>
		{/each}
	</g>

	<g class="texts">
		{#each rTexts as rt (rt.id)}
			<text
				class={['free', `tt-${rt.t.tone ?? 'default'}`, { mono: rt.t.mono }]}
				x={rt.x}
				y={rt.y}
				opacity={rt.o}
				text-anchor={rt.t.anchor ?? 'middle'}
				font-size={rt.t.size ?? 14}
				font-weight={rt.t.weight ?? 500}
			>
				{rt.t.text}
			</text>
		{/each}
	</g>
</svg>

<style>
	.stage {
		width: 100%;
		height: 100%;
		display: block;
		overflow: visible;
		font-family: var(--font-mono);
		user-select: none;
	}

	/* ---- tone palette ---- */
	.t-default {
		--fill: var(--node-fill);
		--stroke: var(--node-stroke);
		--ink: var(--ink-1);
	}
	.t-active {
		--fill: var(--tone-active-bg);
		--stroke: var(--tone-active);
		--ink: var(--ink-1);
	}
	.t-compare {
		--fill: var(--tone-compare-bg);
		--stroke: var(--tone-compare);
		--ink: var(--ink-1);
	}
	.t-found {
		--fill: var(--tone-found-bg);
		--stroke: var(--tone-found);
		--ink: var(--ink-1);
	}
	.t-new {
		--fill: var(--tone-new-bg);
		--stroke: var(--tone-new);
		--ink: var(--ink-1);
	}
	.t-remove {
		--fill: var(--tone-remove-bg);
		--stroke: var(--tone-remove);
		--ink: var(--ink-1);
	}
	.t-visited {
		--fill: var(--tone-visited-bg);
		--stroke: var(--tone-visited);
		--ink: var(--ink-1);
	}
	.t-warn {
		--fill: var(--tone-warn-bg);
		--stroke: var(--tone-warn);
		--ink: var(--ink-1);
	}
	.t-path {
		--fill: var(--node-fill);
		--stroke: var(--tone-active);
		--ink: var(--ink-1);
	}
	.t-muted {
		--fill: var(--node-fill);
		--stroke: var(--line-soft);
		--ink: var(--ink-3);
	}
	.t-ghost {
		--fill: transparent;
		--stroke: var(--line-soft);
		--ink: var(--ink-3);
	}
	.t-red {
		--fill: var(--rb-red);
		--stroke: var(--rb-red-stroke);
		--ink: #fff;
	}
	.t-black {
		--fill: var(--rb-black);
		--stroke: var(--rb-black-stroke);
		--ink: #fff;
	}

	.node circle:not(.dot),
	.node rect,
	.node path {
		fill: var(--fill);
		stroke: var(--stroke);
		stroke-width: 2;
		transition:
			fill 260ms ease,
			stroke 260ms ease;
	}
	.node.s-cell rect {
		stroke-width: 1.5;
	}
	.node.s-cell.t-default rect {
		fill: var(--cell-fill);
		stroke: var(--line-soft);
	}
	.node.s-box rect {
		stroke-width: 1.5;
	}
	.node.s-box.t-default rect {
		fill: var(--box-fill);
		stroke: var(--node-stroke);
	}
	.node.s-tri path {
		stroke-dasharray: 4 3;
	}
	.node.dim {
		opacity: 0.4;
	}
	.node .lbl {
		fill: var(--ink);
		font-size: 15px;
		font-weight: 600;
		text-anchor: middle;
		transition: fill 260ms ease;
	}
	.node .lbl.small {
		font-size: 12px;
	}
	.node.s-key .lbl {
		font-size: 14px;
	}
	.node .dot {
		fill: var(--stroke);
	}
	.node .null {
		fill: var(--ink-3);
		font-size: 15px;
		text-anchor: middle;
	}
	.node .div {
		stroke: var(--stroke);
		stroke-width: 1.5;
		opacity: 0.7;
	}
	.node .flabel {
		fill: var(--ink-3);
		font-size: 10px;
		text-anchor: middle;
		letter-spacing: 0.04em;
		font-family: var(--font-sans);
	}
	.node .sub {
		fill: var(--ink-2);
		font-size: 11.5px;
		font-weight: 600;
	}
	.sub.st-warn {
		fill: var(--tone-warn);
	}
	.sub.st-found {
		fill: var(--tone-found);
	}
	.sub.st-active {
		fill: var(--tone-active);
	}
	.sub.st-muted {
		fill: var(--ink-3);
	}
	.ft-active {
		fill: var(--tone-active) !important;
	}
	.ft-new {
		fill: var(--tone-new) !important;
	}

	.edge path {
		fill: none;
		stroke: var(--stroke);
		stroke-width: 2;
		stroke-linecap: round;
		transition: stroke 260ms ease;
	}
	.edge polygon {
		fill: var(--stroke);
		transition: fill 260ms ease;
	}
	.edge.t-default {
		--stroke: var(--edge);
	}
	.edge.t-muted {
		--stroke: var(--line-soft);
	}
	.edge path.dashed {
		stroke-dasharray: 5 5;
	}
	.edge .edge-label {
		fill: var(--ink-2);
		font-size: 11px;
		text-anchor: middle;
	}

	.ptr line {
		stroke: var(--stroke);
		stroke-width: 1.75;
	}
	.ptr polygon {
		fill: var(--stroke);
	}
	.ptr rect {
		fill: var(--fill);
		stroke: var(--stroke);
		stroke-width: 1.5;
	}
	.ptr text {
		fill: var(--stroke);
		font-size: 12px;
		font-weight: 700;
		text-anchor: middle;
		letter-spacing: 0.02em;
	}

	.free {
		fill: var(--ink-2);
		font-family: var(--font-sans);
	}
	.free.mono {
		font-family: var(--font-mono);
	}
	.tt-active {
		fill: var(--tone-active);
	}
	.tt-found {
		fill: var(--tone-found);
	}
	.tt-warn {
		fill: var(--tone-warn);
	}
	.tt-remove {
		fill: var(--tone-remove);
	}
	.tt-new {
		fill: var(--tone-new);
	}
	.tt-muted {
		fill: var(--ink-3);
	}
	.tt-compare {
		fill: var(--tone-compare);
	}
</style>
