import type { Animation, Frame } from '#lib/viz/types.ts';

export interface Tab {
	label: string;
	anim: Animation;
}

export type Block =
	| { type: 'text'; text: string }
	| { type: 'bullets'; items: string[]; title?: string }
	| { type: 'defs'; items: [string, string][]; title?: string }
	| { type: 'table'; head: string[]; rows: string[][]; title?: string; note?: string }
	| { type: 'callout'; tone?: 'info' | 'warn' | 'tip' | 'key'; title?: string; text: string }
	| { type: 'snippet'; code: string; lang?: string; title?: string }
	| {
			type: 'complexity';
			rows: { op: string; best?: string; avg?: string; worst: string; note?: string }[];
			space?: string;
			title?: string;
	  }
	| { type: 'cards'; items: { title: string; text: string; tag?: string }[]; cols?: number }
	| { type: 'facts'; items: string[] }
	| { type: 'formula'; items: [string, string][]; title?: string }
	| { type: 'badges'; items: [string, string][] };

export interface PlayOp {
	id: string;
	label: string;
	/** needs a numeric argument */
	arg?: boolean;
	run: (v: number) => Animation;
	primary?: boolean;
}

export interface Playground {
	frame: () => Frame;
	ops: PlayOp[];
	minW?: number;
	minH?: number;
	random?: () => number;
	note?: string;
	/** max value accepted */
	max?: number;
}

export interface PlaygroundVariant {
	label: string;
	make: () => Playground;
}

export interface Slide {
	title: string;
	kicker?: string;
	lead?: string;
	blocks?: Block[];
	/** animated, step-through visual */
	viz?: () => Animation | Tab[];
	/** static diagram (single frame) */
	figure?: () => Frame;
	minW?: number;
	minH?: number;
	steps?: boolean;
	play?: PlaygroundVariant[];
	/** width of the text column for split layouts */
	textWidth?: 'narrow' | 'wide';
}

export interface Topic {
	id: string;
	title: string;
	short: string;
	section: string;
	blurb: string;
	glyph: string;
	slides: Slide[];
}
