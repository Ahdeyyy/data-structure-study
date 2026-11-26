import type { Animation, Frame, Tone, VEdge, VNode, VPointer, VText } from '#lib/viz/types.ts';

let uid = 0;
/** unique, stable id for a newly allocated entity */
export const nid = (prefix = 'n') => `${prefix}#${++uid}`;

export class Rec {
	frames: Frame[] = [];
	push(f: Frame) {
		this.frames.push(f);
		return this;
	}
	get last(): Frame | undefined {
		return this.frames[this.frames.length - 1];
	}
	anim(steps?: string[], title?: string): Animation {
		return { title, steps, frames: this.frames };
	}
}

export type { Animation, Frame, Tone, VEdge, VNode, VPointer, VText };

export function txt(id: string, x: number, y: number, text: string, o: Partial<VText> = {}): VText {
	return { id, x, y, text, ...o };
}

/** random distinct integers in [lo, hi] */
export function randInt(lo: number, hi: number) {
	return Math.floor(lo + Math.random() * (hi - lo + 1));
}
