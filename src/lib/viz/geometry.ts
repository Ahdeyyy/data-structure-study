import type { Frame, VEdge, VNode, VPointer } from './types';

export const R = 22;
export const PTR_W = 30;
export const VAL_W = 52;
export const REC_H = 44;

export interface Size {
	w: number;
	h: number;
}

export function fieldWidths(n: VNode): number[] {
	return (n.fields ?? []).map((f) => (f.pointer ? PTR_W : VAL_W));
}

export function sizeOf(n: VNode): Size {
	switch (n.shape ?? 'circle') {
		case 'circle':
		case 'anchor': {
			const r = n.r ?? R;
			return { w: r * 2, h: r * 2 };
		}
		case 'record': {
			const w = fieldWidths(n).reduce((a, b) => a + b, 0);
			return { w: n.w ?? w, h: n.h ?? REC_H };
		}
		case 'cell':
			return { w: n.w ?? 48, h: n.h ?? 48 };
		case 'chip':
			return { w: n.w ?? 40, h: n.h ?? 40 };
		case 'key':
			return { w: n.w ?? 34, h: n.h ?? 30 };
		case 'tri':
			return { w: n.w ?? 46, h: n.h ?? 40 };
		case 'box':
		default:
			return { w: n.w ?? 60, h: n.h ?? 40 };
	}
}

/** centre x (relative to node centre) of each record field */
export function fieldCenters(n: VNode, w: number): number[] {
	const ws = fieldWidths(n);
	const total = ws.reduce((a, b) => a + b, 0) || 1;
	const scale = w / total;
	const out: number[] = [];
	let acc = -w / 2;
	for (const fw of ws) {
		out.push(acc + (fw * scale) / 2);
		acc += fw * scale;
	}
	return out;
}

export interface Live {
	x: number;
	y: number;
	w: number;
	h: number;
	node: VNode;
}

export interface Pt {
	x: number;
	y: number;
}

function boundary(n: Live, dx: number, dy: number): Pt {
	const len = Math.hypot(dx, dy) || 1;
	const ux = dx / len;
	const uy = dy / len;
	const shape = n.node.shape ?? 'circle';
	if (shape === 'circle' || shape === 'anchor') {
		const r = n.w / 2;
		return { x: n.x + ux * r, y: n.y + uy * r };
	}
	const hw = n.w / 2;
	const hh = n.h / 2;
	const tx = Math.abs(ux) < 1e-6 ? Infinity : hw / Math.abs(ux);
	const ty = Math.abs(uy) < 1e-6 ? Infinity : hh / Math.abs(uy);
	const t = Math.min(tx, ty);
	return { x: n.x + ux * t, y: n.y + uy * t };
}

export function edgeStart(e: VEdge, a: Live, b: Live): Pt {
	const lane = e.lane ?? 0;
	if (e.fromField !== undefined && a.node.shape === 'record') {
		const f = a.node.fields?.[e.fromField];
		// a field that shows text (e.g. an address) would be crossed by the line: leave from the box edge
		if (f && !f.pointer && f.value) return boundary(a, b.x - a.x, b.y + lane - a.y);
		const cx = fieldCenters(a.node, a.w)[e.fromField] ?? 0;
		return { x: a.x + cx, y: a.y + lane };
	}
	if (e.fromDx !== undefined) return { x: a.x + e.fromDx, y: a.y + a.h / 2 };
	switch (e.fromSide) {
		case 'bottom':
			return { x: a.x, y: a.y + a.h / 2 };
		case 'right':
			return { x: a.x + a.w / 2, y: a.y + lane };
		case 'left':
			return { x: a.x - a.w / 2, y: a.y + lane };
		case 'top':
			return { x: a.x, y: a.y - a.h / 2 };
	}
	return boundary(a, b.x - a.x, b.y + lane - a.y);
}

export function edgeEnd(e: VEdge, s: Pt, b: Live): Pt {
	const lane = e.lane ?? 0;
	if (e.route === 'under') return { x: b.x, y: b.y + b.h / 2 };
	if (e.route === 'over') return { x: b.x, y: b.y - b.h / 2 };
	switch (e.toSide) {
		case 'left':
			return { x: b.x - b.w / 2, y: b.y + lane };
		case 'right':
			return { x: b.x + b.w / 2, y: b.y + lane };
		case 'top':
			return { x: b.x, y: b.y - b.h / 2 };
		case 'bottom':
			return { x: b.x, y: b.y + b.h / 2 };
	}
	return boundary(b, s.x - b.x, s.y - b.y);
}

export function edgePath(e: VEdge, s: Pt, t: Pt): string {
	const f = (v: number) => v.toFixed(1);
	if (e.route === 'under' || e.route === 'over') {
		const dir = e.route === 'under' ? 1 : -1;
		const depth = (e.bend ?? 64) * dir;
		return `M${f(s.x)},${f(s.y)} C${f(s.x + 24)},${f(s.y + depth)} ${f(t.x)},${f(t.y + depth)} ${f(t.x)},${f(t.y)}`;
	}
	if (e.route === 'arc' || e.bend) {
		const mx = (s.x + t.x) / 2;
		const my = (s.y + t.y) / 2;
		const dx = t.x - s.x;
		const dy = t.y - s.y;
		const len = Math.hypot(dx, dy) || 1;
		const b = e.bend ?? 30;
		const cx = mx - (dy / len) * b;
		const cy = my + (dx / len) * b;
		return `M${f(s.x)},${f(s.y)} Q${f(cx)},${f(cy)} ${f(t.x)},${f(t.y)}`;
	}
	return `M${f(s.x)},${f(s.y)} L${f(t.x)},${f(t.y)}`;
}

export const PTR_GAP = 30;

/** position of a pointer label relative to its target */
export function pointerPos(p: VPointer, n: { x: number; y: number; w: number; h: number }): Pt {
	const off = (p.offset ?? 0) + PTR_GAP;
	switch (p.side ?? 'above') {
		case 'below':
			return { x: n.x, y: n.y + n.h / 2 + off };
		case 'left':
			return { x: n.x - n.w / 2 - off - 14, y: n.y };
		case 'right':
			return { x: n.x + n.w / 2 + off + 14, y: n.y };
		default:
			return { x: n.x, y: n.y - n.h / 2 - off };
	}
}

export type Box = [number, number, number, number]; // minX, minY, maxX, maxY

export function frameBounds(fr: Frame): Box | null {
	let minX = Infinity,
		minY = Infinity,
		maxX = -Infinity,
		maxY = -Infinity;
	const add = (x0: number, y0: number, x1: number, y1: number) => {
		minX = Math.min(minX, x0);
		minY = Math.min(minY, y0);
		maxX = Math.max(maxX, x1);
		maxY = Math.max(maxY, y1);
	};
	const byId = new Map<string, VNode>();
	for (const n of fr.nodes) {
		byId.set(n.id, n);
		const { w, h } = sizeOf(n);
		add(n.x - w / 2, n.y - h / 2, n.x + w / 2, n.y + h / 2);
		if (n.sub) {
			const pos = n.subPos ?? 'below';
			if (pos === 'below') add(n.x - 20, n.y, n.x + 20, n.y + h / 2 + 22);
			else if (pos === 'above') add(n.x - 20, n.y - h / 2 - 22, n.x + 20, n.y);
			else if (pos === 'right') add(n.x, n.y, n.x + w / 2 + 40, n.y);
			else add(n.x - w / 2 - 40, n.y, n.x, n.y);
		}
	}
	for (const p of fr.pointers ?? []) {
		const n = byId.get(p.target);
		if (!n) continue;
		const s = sizeOf(n);
		const pos = pointerPos(p, { x: n.x, y: n.y, ...s });
		add(pos.x - 34, pos.y - 14, pos.x + 34, pos.y + 14);
	}
	for (const e of fr.edges ?? []) {
		if (e.route === 'under' || e.route === 'over') {
			const a = byId.get(e.from);
			const b = byId.get(e.to);
			if (a && b) {
				const depth = (e.bend ?? 64) * 0.78;
				const dir = e.route === 'under' ? 1 : -1;
				const ya = a.y + dir * (sizeOf(a).h / 2 + depth);
				add(Math.min(a.x, b.x), ya, Math.max(a.x, b.x), ya);
			}
		}
	}
	for (const t of fr.texts ?? []) {
		const w = t.text.length * (t.size ?? 14) * 0.6;
		const anchor = t.anchor ?? 'middle';
		const x0 = anchor === 'start' ? t.x : anchor === 'end' ? t.x - w : t.x - w / 2;
		add(x0, t.y - (t.size ?? 14), x0 + w, t.y + 6);
	}
	if (minX === Infinity) return null;
	return [minX, minY, maxX, maxY];
}

export function unionBounds(frames: Frame[]): Box {
	let acc: Box | null = null;
	for (const f of frames) {
		const b = frameBounds(f);
		if (!b) continue;
		acc = acc
			? [
					Math.min(acc[0], b[0]),
					Math.min(acc[1], b[1]),
					Math.max(acc[2], b[2]),
					Math.max(acc[3], b[3])
				]
			: b;
	}
	return acc ?? [0, 0, 400, 200];
}

/** viewBox with padding and a minimum size so small scenes don't blow up */
export function viewFor(
	b: Box,
	minW = 620,
	minH = 300,
	pad = 28
): [number, number, number, number] {
	let w = b[2] - b[0] + pad * 2;
	let h = b[3] - b[1] + pad * 2;
	const cx = (b[0] + b[2]) / 2;
	const cy = (b[1] + b[3]) / 2;
	w = Math.max(w, minW);
	h = Math.max(h, minH);
	return [cx - w / 2, cy - h / 2, w, h];
}

/** left edge x (relative to node centre) of each record field */
export function fieldEdges(n: VNode, w: number): number[] {
	const ws = fieldWidths(n);
	const total = ws.reduce((a, b) => a + b, 0) || 1;
	const scale = w / total;
	const out: number[] = [];
	let acc = -w / 2;
	for (const fw of ws) {
		out.push(acc);
		acc += fw * scale;
	}
	return out;
}

/**
 * Fit a content box into a container of the given pixel size: the view takes the container's
 * aspect ratio, never zooms past `maxScale` px/unit and never shows less than minW × minH units.
 */
export function fitView(
	b: Box,
	cw: number,
	ch: number,
	minW = 420,
	minH = 220,
	maxScale = 1.5,
	pad = 30
): [number, number, number, number] {
	if (cw < 10 || ch < 10) return viewFor(b, minW, minH, pad);
	const cx = (b[0] + b[2]) / 2;
	const cy = (b[1] + b[3]) / 2;
	let w = Math.max(b[2] - b[0] + pad * 2, minW);
	let h = Math.max(b[3] - b[1] + pad * 2, minH);
	const aspect = cw / ch;
	if (w / h < aspect) w = h * aspect;
	else h = w / aspect;
	if (cw / w > maxScale) {
		w = cw / maxScale;
		h = w / aspect;
	}
	return [cx - w / 2, cy - h / 2, w, h];
}
