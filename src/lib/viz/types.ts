/**
 * Scene description consumed by the animation Stage.
 * Every entity has a stable `id`; the Stage tweens entities that share an id
 * between consecutive frames, fades in new ids and fades out removed ids.
 */

export type Tone =
	| 'default'
	| 'active' // currently examined / cursor
	| 'compare' // being compared
	| 'found' // success / settled
	| 'new' // freshly allocated / inserted
	| 'remove' // being deleted
	| 'visited' // already processed
	| 'warn' // violation (imbalance, overflow)
	| 'muted' // de-emphasised
	| 'path' // on the search path
	| 'red' // red-black: red
	| 'black' // red-black: black
	| 'ghost'; // empty slot / placeholder

export type Shape =
	| 'circle' // tree / generic node
	| 'record' // multi-field node: [prev | data | next]
	| 'cell' // array slot (square)
	| 'chip' // element riding on top of a cell
	| 'box' // generic container rectangle (B-tree node shell, subtree triangle stand-in)
	| 'key' // single key inside a B-tree node
	| 'tri' // subtree placeholder (triangle)
	| 'anchor'; // invisible anchor used only for edges

export interface Field {
	label?: string; // small caption under/over the field ("data", "next")
	value?: string; // displayed value; "null" renders as ∅
	pointer?: boolean; // renders as a pointer slot (dot when non-null)
	tone?: Tone;
}

export interface VNode {
	id: string;
	x: number;
	y: number;
	shape?: Shape;
	label?: string;
	w?: number;
	h?: number;
	r?: number;
	tone?: Tone;
	fields?: Field[]; // for record
	sub?: string; // small annotation text
	subPos?: 'below' | 'above' | 'right' | 'left';
	subTone?: Tone;
	/** where a brand-new node enters from (defaults to its own position) */
	enter?: { x: number; y: number };
	/** where a removed node exits to (defaults to its current position) */
	exit?: { x: number; y: number };
	z?: number; // draw order
	dim?: boolean;
	pulse?: boolean; // emphasis ring
}

export interface VEdge {
	id: string;
	from: string;
	to: string;
	arrow?: boolean;
	tone?: Tone;
	dashed?: boolean;
	/** field index on a record node the edge leaves from */
	fromField?: number;
	/** explicit x offset from the source centre (B-tree child slots) */
	fromDx?: number;
	fromSide?: 'auto' | 'bottom' | 'right' | 'left' | 'top';
	toSide?: 'auto' | 'left' | 'right' | 'top' | 'bottom';
	/** vertical lane offset (doubly-linked lists use ±) */
	lane?: number;
	/** route the edge under the row (circular back-links) */
	route?: 'straight' | 'under' | 'over' | 'arc';
	bend?: number;
	label?: string;
}

export interface VPointer {
	id: string;
	target: string;
	label: string;
	side?: 'above' | 'below' | 'left' | 'right';
	tone?: Tone;
	/** extra distance, used to stack two pointers on one node */
	offset?: number;
}

export interface VText {
	id: string;
	x: number;
	y: number;
	text: string;
	size?: number;
	tone?: Tone;
	anchor?: 'start' | 'middle' | 'end';
	weight?: number;
	mono?: boolean;
}

export interface Frame {
	nodes: VNode[];
	edges?: VEdge[];
	pointers?: VPointer[];
	texts?: VText[];
	/** narration for this step; supports **bold** and `code` */
	caption: string;
	/** index into Animation.steps to highlight */
	line?: number;
}

export interface Animation {
	title?: string;
	/** algorithm outline shown next to the stage */
	steps?: string[];
	frames: Frame[];
}
