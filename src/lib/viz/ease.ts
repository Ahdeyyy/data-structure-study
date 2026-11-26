/** CSS-equivalent cubic-bezier timing function (Newton–Raphson + bisection fallback). */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
	const cx = 3 * x1;
	const bx = 3 * (x2 - x1) - cx;
	const ax = 1 - cx - bx;
	const cy = 3 * y1;
	const by = 3 * (y2 - y1) - cy;
	const ay = 1 - cy - by;
	const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
	const sy = (t: number) => ((ay * t + by) * t + cy) * t;
	const dsx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

	function solve(x: number) {
		let t = x;
		for (let i = 0; i < 8; i++) {
			const e = sx(t) - x;
			if (Math.abs(e) < 1e-6) return t;
			const d = dsx(t);
			if (Math.abs(d) < 1e-6) break;
			t -= e / d;
		}
		let lo = 0,
			hi = 1;
		t = x;
		while (lo < hi) {
			const v = sx(t);
			if (Math.abs(v - x) < 1e-6) return t;
			if (x > v) lo = t;
			else hi = t;
			t = (lo + hi) / 2;
			if (hi - lo < 1e-6) break;
		}
		return t;
	}
	return (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : sy(solve(x)));
}

/** strong ease-in-out — on-screen movement */
export const easeInOut = cubicBezier(0.77, 0, 0.175, 1);
/** strong ease-out — entering / exiting */
export const easeOut = cubicBezier(0.23, 1, 0.32, 1);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
