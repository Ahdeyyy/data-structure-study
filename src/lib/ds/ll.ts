import {
	nid,
	Rec,
	type Animation,
	type Frame,
	type Tone,
	type VEdge,
	type VNode,
	type VPointer,
	type VText
} from './core';

export type Kind = 'singly' | 'doubly' | 'circular';

interface LNode {
	id: string;
	val: string;
	next: string | null;
	prev: string | null;
}

export interface LLOpts {
	kind?: Kind;
	headLabel?: string;
	tailLabel?: string;
	showTail?: boolean;
	/** show field captions (data / next) under nodes */
	captions?: boolean;
}

interface SnapOpts {
	caption: string;
	line?: number;
	tones?: Record<string, Tone | undefined>;
	fieldTones?: Record<string, Tone | undefined>; // edge tones keyed by edge id
	ptrs?: VPointer[];
	float?: Record<string, { x: number; y: number }>;
	texts?: VText[];
	hide?: Set<string>;
}

export class LLViz {
	nodes = new Map<string, LNode>();
	head: string | null = null;
	tail: string | null = null;
	kind: Kind;
	o: LLOpts;
	rec = new Rec();
	gap: number;

	constructor(vals: (number | string)[], o: LLOpts = {}) {
		this.o = o;
		this.kind = o.kind ?? 'singly';
		this.gap = this.kind === 'doubly' ? 156 : 124;
		let prev: LNode | null = null;
		for (const v of vals) {
			const n: LNode = { id: nid('l'), val: String(v), next: null, prev: prev?.id ?? null };
			this.nodes.set(n.id, n);
			if (prev) prev.next = n.id;
			else this.head = n.id;
			prev = n;
		}
		this.tail = prev?.id ?? null;
		if (this.kind === 'circular' && prev && this.head) prev.next = this.head;
	}

	order(): LNode[] {
		const out: LNode[] = [];
		const seen = new Set<string>();
		let c = this.head;
		while (c && !seen.has(c)) {
			seen.add(c);
			const n = this.nodes.get(c)!;
			out.push(n);
			c = n.next;
		}
		return out;
	}

	alloc(val: number | string): LNode {
		const n: LNode = { id: nid('l'), val: String(val), next: null, prev: null };
		this.nodes.set(n.id, n);
		return n;
	}

	xAt(i: number) {
		return i * this.gap;
	}

	fields(n: LNode, tones: Record<string, Tone | undefined>) {
		const cap = this.o.captions;
		const nextF = { pointer: true, value: n.next ? '' : 'null', label: cap ? 'next' : undefined };
		const dataF = { value: n.val, label: cap ? 'data' : undefined, tone: tones[`${n.id}:data`] };
		if (this.kind === 'doubly') {
			return [
				{ pointer: true, value: n.prev ? '' : 'null', label: cap ? 'prev' : undefined },
				dataF,
				nextF
			];
		}
		return [dataF, nextF];
	}

	frame(o: SnapOpts): Frame {
		const ord = this.order();
		const pos = new Map<string, { x: number; y: number }>();
		ord.forEach((n, i) => pos.set(n.id, { x: this.xAt(i), y: 0 }));
		for (const [id, p] of Object.entries(o.float ?? {})) pos.set(id, p);
		const tones = o.tones ?? {};
		const nodes: VNode[] = [];
		const edges: VEdge[] = [];
		for (const n of this.nodes.values()) {
			if (o.hide?.has(n.id)) continue;
			const p = pos.get(n.id);
			if (!p) continue;
			nodes.push({
				id: n.id,
				shape: 'record',
				x: p.x,
				y: p.y,
				fields: this.fields(n, tones),
				tone: tones[n.id]
			});
		}
		const visible = new Set(nodes.map((n) => n.id));
		const nextIdx = this.kind === 'doubly' ? 2 : 1;
		const lastId = ord[ord.length - 1]?.id;
		for (const n of this.nodes.values()) {
			if (!visible.has(n.id)) continue;
			if (n.next && visible.has(n.next)) {
				const back =
					this.kind === 'circular' && n.id === lastId && n.next === this.head && ord.length > 1;
				const self = n.next === n.id;
				edges.push({
					id: `nx:${n.id}`,
					from: n.id,
					to: n.next,
					arrow: true,
					fromField: nextIdx,
					toSide: back || self ? undefined : 'left',
					route: back || self ? 'under' : undefined,
					bend: back ? 74 : self ? 60 : undefined,
					lane: this.kind === 'doubly' ? -7 : 0,
					tone: o.fieldTones?.[`nx:${n.id}`]
				});
			}
			if (this.kind === 'doubly' && n.prev && visible.has(n.prev)) {
				edges.push({
					id: `pv:${n.id}`,
					from: n.id,
					to: n.prev,
					arrow: true,
					fromField: 0,
					toSide: 'right',
					lane: 7,
					tone: o.fieldTones?.[`pv:${n.id}`]
				});
			}
		}
		const ptrs: VPointer[] = [];
		if (this.head && visible.has(this.head))
			ptrs.push({
				id: 'head',
				target: this.head,
				label: this.o.headLabel ?? 'head',
				side: 'above',
				tone: 'active'
			});
		if (this.o.showTail && this.tail && visible.has(this.tail)) {
			const same = this.tail === this.head;
			ptrs.push({
				id: 'tail',
				target: this.tail,
				label: this.o.tailLabel ?? 'tail',
				side: 'above',
				tone: 'visited',
				offset: same ? 26 : 0
			});
		}
		ptrs.push(...(o.ptrs ?? []));
		const texts = [...(o.texts ?? [])];
		if (!this.head)
			texts.push({
				id: 'empty',
				x: 0,
				y: 0,
				text: `${this.o.headLabel ?? 'head'} = NULL  (empty list)`,
				mono: true,
				tone: 'muted'
			});
		return { nodes, edges, pointers: ptrs, texts, caption: o.caption, line: o.line };
	}

	snap(o: SnapOpts) {
		this.rec.push(this.frame(o));
	}

	take(steps?: string[], title?: string): Animation {
		const a = this.rec.anim(steps, title);
		this.rec = new Rec();
		return a;
	}

	cur(id: string, label = 'cur', tone: Tone = 'compare'): VPointer {
		return { id: `p:${label}`, target: id, label, side: 'below', tone };
	}

	/** walk from head to index k (0-based), returns node */
	walkTo(k: number, line: number, label = 'cur', verb = 'Traverse'): LNode | null {
		const ord = this.order();
		const visited: Record<string, Tone> = {};
		for (let i = 0; i <= k && i < ord.length; i++) {
			const n = ord[i];
			this.snap({
				caption:
					i === 0
						? `${verb}: start at \`${label} ← ${this.o.headLabel ?? 'head'}\`.`
						: `\`${label} ← ${label}.next\` (hop ${i}).`,
				line,
				tones: { ...visited, [n.id]: 'compare' },
				ptrs: [this.cur(n.id, label)]
			});
			visited[n.id] = 'visited';
		}
		return ord[Math.min(k, ord.length - 1)] ?? null;
	}

	/* ---------------- operations ---------------- */

	traverse(): Animation {
		const ord = this.order();
		const visited: Record<string, Tone> = {};
		const out: string[] = [];
		const steps = ['`cur ← head`', 'While `cur ≠ NULL`: visit `cur.data`', '`cur ← cur.next`'];
		if (this.kind === 'circular')
			steps[1] = 'do { visit `cur.data`; `cur ← cur.next` } while `cur ≠ head`';
		this.snap({
			caption: 'Traversal starts from the only entry point — the `head` reference.',
			line: 0,
			ptrs: ord[0] ? [this.cur(ord[0].id)] : []
		});
		ord.forEach((n, i) => {
			out.push(n.val);
			this.snap({
				caption: `Visit **${n.val}**. Output so far: ${out.join(' → ')}`,
				line: 1,
				tones: { ...visited, [n.id]: 'active' },
				ptrs: [this.cur(n.id)]
			});
			visited[n.id] = 'visited';
			if (i < ord.length - 1)
				this.snap({
					caption: `Follow the pointer: \`cur ← cur.next\`.`,
					line: 2,
					tones: { ...visited },
					ptrs: [this.cur(ord[i + 1].id)],
					fieldTones: { [`nx:${n.id}`]: 'active' }
				});
		});
		if (this.kind === 'circular') {
			this.snap({
				caption: `\`cur.next = head\` → we are back at the start; stop. (No NULL exists in a circular list — the **termination condition** is \`cur = head\`.)`,
				line: 1,
				tones: visited,
				ptrs: ord[0] ? [this.cur(ord[0].id)] : [],
				fieldTones: ord.length ? { [`nx:${ord[ord.length - 1].id}`]: 'active' } : {}
			});
		} else {
			this.snap({
				caption: `\`cur.next = NULL\` → end of list. Visited n = ${ord.length} nodes: **Θ(n)**.`,
				line: 1,
				tones: visited
			});
		}
		return this.take(steps, 'traverse');
	}

	search(v: number | string): Animation {
		const ord = this.order();
		const visited: Record<string, Tone> = {};
		const steps = [
			'`cur ← head`',
			'If `cur = NULL` → not found',
			'If `cur.data = key` → found',
			'`cur ← cur.next`; repeat'
		];
		for (let i = 0; i < ord.length; i++) {
			const n = ord[i];
			if (n.val === String(v)) {
				this.snap({
					caption: `\`${n.val} = ${v}\` → **found** at position ${i} after ${i + 1} comparison(s).`,
					line: 2,
					tones: { ...visited, [n.id]: 'found' },
					ptrs: [this.cur(n.id)]
				});
				return this.take(steps, `search(${v})`);
			}
			this.snap({
				caption: `\`${n.val} ≠ ${v}\` → move to the next node. Linked lists allow **sequential access only**.`,
				line: i === 0 ? 0 : 3,
				tones: { ...visited, [n.id]: 'compare' },
				ptrs: [this.cur(n.id)]
			});
			visited[n.id] = 'visited';
		}
		this.snap({
			caption: `\`cur = NULL\` → **${v} not found** after n = ${ord.length} comparisons (worst case O(n)).`,
			line: 1,
			tones: visited
		});
		return this.take(steps, `search(${v})`);
	}

	insertHead(v: number | string): Animation {
		const steps = [
			'Allocate `new` and set `new.data`',
			'`new.next ← head`',
			this.kind === 'doubly' ? 'If `head ≠ NULL`: `head.prev ← new`' : '—',
			'`head ← new`'
		];
		const n = this.alloc(v);
		const fl = { [n.id]: { x: -this.gap * 0.5, y: 110 } };
		this.snap({
			caption: `Allocate a new node and store **${v}** in its data field. It is not reachable yet.`,
			line: 0,
			tones: { [n.id]: 'new' },
			float: fl
		});
		n.next = this.head;
		this.snap({
			caption: this.head
				? `\`new.next ← head\`: the new node now references the current first node.`
				: `\`new.next ← head\` = NULL (list was empty).`,
			line: 1,
			tones: { [n.id]: 'new' },
			float: fl,
			fieldTones: { [`nx:${n.id}`]: 'new' }
		});
		if (this.kind === 'doubly' && this.head) {
			this.nodes.get(this.head)!.prev = n.id;
			this.snap({
				caption: `\`head.prev ← new\`: the old first node gets a back-reference.`,
				line: 2,
				tones: { [n.id]: 'new' },
				float: fl,
				fieldTones: { [`pv:${this.head}`]: 'new' }
			});
		}
		if (this.kind === 'circular') {
			const last = this.order().pop();
			this.head = n.id;
			if (last) {
				last.next = n.id;
				this.snap({
					caption: `Circular: the last node’s \`next\` must now point to the new head.`,
					line: 3,
					tones: { [n.id]: 'new' },
					fieldTones: { [`nx:${last.id}`]: 'new' }
				});
			} else {
				n.next = n.id;
				this.tail = n.id;
			}
		} else {
			if (!this.head) this.tail = n.id;
			this.head = n.id;
		}
		this.snap({
			caption: `\`head ← new\`. Only **O(1)** pointer assignments — no traversal, no shifting.`,
			line: 3,
			tones: { [n.id]: 'found' }
		});
		return this.take(steps, `insertAtHead(${v})`);
	}

	insertTail(v: number | string, useTail = false): Animation {
		const steps = useTail
			? [
					'Allocate `new`, `new.next ← NULL`',
					'`tail.next ← new`' + (this.kind === 'doubly' ? '; `new.prev ← tail`' : ''),
					'`tail ← new`'
				]
			: [
					'Allocate `new`, `new.next ← NULL`',
					'If `head = NULL`: `head ← new`; stop',
					'Traverse `cur` to the last node (`cur.next = NULL`)',
					'`cur.next ← new`'
				];
		const ord = this.order();
		const n = this.alloc(v);
		const fl = { [n.id]: { x: this.xAt(ord.length), y: 110 } };
		this.snap({
			caption: `Allocate a node for **${v}**; its \`next\` is NULL because it will be the last node.`,
			line: 0,
			tones: { [n.id]: 'new' },
			float: fl
		});
		if (!ord.length) {
			this.head = n.id;
			this.tail = n.id;
			if (this.kind === 'circular') n.next = n.id;
			this.snap({
				caption: `List was empty → \`head ← new\`.`,
				line: 1,
				tones: { [n.id]: 'found' }
			});
			return this.take(steps, `insertAtTail(${v})`);
		}
		let last: LNode;
		if (useTail) {
			last = this.nodes.get(this.tail!)!;
			this.snap({
				caption: `A **tail reference** gives direct access to the last node — no traversal.`,
				line: 1,
				tones: { [n.id]: 'new', [last.id]: 'compare' },
				float: fl
			});
		} else {
			const visited: Record<string, Tone> = {};
			for (let i = 0; i < ord.length; i++) {
				this.snap({
					caption:
						i === 0
							? 'Without a tail reference we must **traverse** from head to find the last node.'
							: `\`cur.next ≠ NULL\` → \`cur ← cur.next\`.`,
					line: 2,
					tones: { ...visited, [ord[i].id]: 'compare', [n.id]: 'new' },
					ptrs: [this.cur(ord[i].id)],
					float: fl
				});
				visited[ord[i].id] = 'visited';
			}
			last = ord[ord.length - 1];
		}
		last.next = n.id;
		if (this.kind === 'doubly') n.prev = last.id;
		if (this.kind === 'circular') n.next = this.head;
		this.snap({
			caption: `\`${useTail ? 'tail' : 'cur'}.next ← new\`${this.kind === 'doubly' ? ' and `new.prev ← last`' : ''}${this.kind === 'circular' ? ' and `new.next ← head` (close the ring)' : ''}.`,
			line: useTail ? 1 : 3,
			tones: { [n.id]: 'new' },
			ptrs: useTail ? [] : [this.cur(last.id)],
			float: fl,
			fieldTones: { [`nx:${last.id}`]: 'new', [`pv:${n.id}`]: 'new' }
		});
		this.tail = n.id;
		this.snap({
			caption: useTail
				? `\`tail ← new\`. Total cost **O(1)**.`
				: `Done — the traversal made this **O(n)**. Keeping a \`tail\` reference makes it O(1).`,
			line: useTail ? 2 : 3,
			tones: { [n.id]: 'found' }
		});
		return this.take(steps, `insertAtTail(${v})`);
	}

	insertAt(pos: number, v: number | string): Animation {
		const steps = [
			'If `pos = 0` → insert at head',
			'Traverse `prev` to node at index `pos − 1`',
			'Allocate `new`; `new.next ← prev.next`',
			'`prev.next ← new`'
		];
		if (this.kind === 'doubly') {
			steps[2] = 'Allocate `new`; `new.next ← prev.next`; `new.prev ← prev`';
			steps[3] = '`prev.next.prev ← new`; `prev.next ← new`';
		}
		const ord = this.order();
		if (pos <= 0 || !ord.length) return this.insertHead(v);
		if (pos >= ord.length) return this.insertTail(v);
		const prev = this.walkTo(pos - 1, 1, 'prev')!;
		const nextN = this.nodes.get(prev.next!)!;
		const n = this.alloc(v);
		const fl = { [n.id]: { x: this.xAt(pos - 0.5), y: 118 } };
		this.snap({
			caption: `Allocate a node for **${v}** to go between ${prev.val} and ${nextN.val}.`,
			line: 2,
			tones: { [prev.id]: 'compare', [n.id]: 'new' },
			ptrs: [this.cur(prev.id, 'prev')],
			float: fl
		});
		n.next = nextN.id;
		if (this.kind === 'doubly') n.prev = prev.id;
		this.snap({
			caption: `**First** \`new.next ← prev.next\` (→ ${nextN.val})${this.kind === 'doubly' ? ' and `new.prev ← prev`' : ''}. Doing this before re-pointing \`prev.next\` ensures the rest of the list is never lost.`,
			line: 2,
			tones: { [prev.id]: 'compare', [n.id]: 'new' },
			ptrs: [this.cur(prev.id, 'prev')],
			float: fl,
			fieldTones: { [`nx:${n.id}`]: 'new', [`pv:${n.id}`]: 'new' }
		});
		if (this.kind === 'doubly') nextN.prev = n.id;
		prev.next = n.id;
		this.snap({
			caption: `**Then** \`prev.next ← new\`${this.kind === 'doubly' ? ' and `next.prev ← new`' : ''}. The link ${prev.val} → ${nextN.val} is replaced by ${prev.val} → ${v} → ${nextN.val}.`,
			line: 3,
			tones: { [prev.id]: 'compare', [n.id]: 'new' },
			ptrs: [this.cur(prev.id, 'prev')],
			float: fl,
			fieldTones: { [`nx:${prev.id}`]: 'new', [`pv:${nextN.id}`]: 'new' }
		});
		this.snap({
			caption: `Inserted. The splice itself is **O(1)**; finding position ${pos} cost O(pos).`,
			line: 3,
			tones: { [n.id]: 'found' }
		});
		return this.take(steps, `insertAt(${pos}, ${v})`);
	}

	deleteVal(v: number | string): Animation {
		const steps =
			this.kind === 'doubly'
				? [
						'Search for node `cur` with `cur.data = key`',
						'`cur.prev.next ← cur.next` (or `head ← cur.next`)',
						'`cur.next.prev ← cur.prev` (if `cur.next ≠ NULL`)',
						'Deallocate `cur`'
					]
				: [
						'Traverse with `prev` and `cur` until `cur.data = key`',
						'If `cur` is the head: `head ← cur.next`',
						'Else `prev.next ← cur.next` (bypass `cur`)',
						'Deallocate `cur`'
					];
		const ord = this.order();
		const visited: Record<string, Tone> = {};
		let idx = -1;
		for (let i = 0; i < ord.length; i++) {
			const ptrs = [this.cur(ord[i].id)];
			if (i > 0 && this.kind !== 'doubly') ptrs.push(this.cur(ord[i - 1].id, 'prev', 'visited'));
			if (ord[i].val === String(v)) {
				idx = i;
				this.snap({
					caption: `Found **${v}** at index ${i}.`,
					line: 0,
					tones: { ...visited, [ord[i].id]: 'remove' },
					ptrs
				});
				break;
			}
			this.snap({
				caption: `\`${ord[i].val} ≠ ${v}\` → advance${this.kind !== 'doubly' ? ' (`prev` trails one node behind `cur`)' : ''}.`,
				line: 0,
				tones: { ...visited, [ord[i].id]: 'compare' },
				ptrs
			});
			visited[ord[i].id] = 'visited';
		}
		if (idx < 0) {
			this.snap({
				caption: `Reached NULL — **${v}** is not in the list.`,
				line: 0,
				tones: visited
			});
			return this.take(steps, `delete(${v})`);
		}
		const cur = ord[idx];
		const prev = idx > 0 ? ord[idx - 1] : null;
		const nxt = cur.next && cur.next !== this.head ? this.nodes.get(cur.next)! : null;
		const fl = { [cur.id]: { x: this.xAt(idx), y: 112 } };
		if (!prev) {
			if (this.kind === 'circular') {
				const last = ord[ord.length - 1];
				if (last === cur) {
					this.head = null;
					this.tail = null;
				} else {
					this.head = cur.next;
					last.next = cur.next;
				}
				this.snap({
					caption: `Deleting the head of a circular list: \`head ← head.next\` **and** the last node’s \`next\` must skip the old head.`,
					line: 1,
					tones: { [cur.id]: 'remove' },
					float: fl,
					fieldTones: { [`nx:${last.id}`]: 'active' }
				});
			} else {
				this.head = cur.next;
				if (this.kind === 'doubly' && nxt) nxt.prev = null;
				if (this.tail === cur.id) this.tail = null;
				this.snap({
					caption: `\`cur\` is the head → \`head ← cur.next\`${this.kind === 'doubly' && nxt ? ', `head.prev ← NULL`' : ''}. O(1).`,
					line: 1,
					tones: { [cur.id]: 'remove' },
					float: fl
				});
			}
		} else {
			prev.next = cur.next;
			this.snap({
				caption: `Bypass: \`${this.kind === 'doubly' ? 'cur.prev' : 'prev'}.next ← cur.next\` — ${prev.val} now links directly to ${nxt ? nxt.val : this.kind === 'circular' ? 'the head' : 'NULL'}.`,
				line: this.kind === 'doubly' ? 1 : 2,
				tones: { [cur.id]: 'remove', [prev.id]: 'active' },
				float: fl,
				fieldTones: { [`nx:${prev.id}`]: 'active' }
			});
			if (this.kind === 'doubly' && nxt) {
				nxt.prev = prev.id;
				this.snap({
					caption: `\`cur.next.prev ← cur.prev\` — the back-link of ${nxt.val} skips ${v} too.`,
					line: 2,
					tones: { [cur.id]: 'remove', [nxt.id]: 'active' },
					float: fl,
					fieldTones: { [`pv:${nxt.id}`]: 'active' }
				});
			}
			if (this.tail === cur.id) this.tail = prev.id;
		}
		this.nodes.delete(cur.id);
		this.snap({
			caption: `Deallocate the unlinked node (\`free\` / garbage collection). Unlinking is O(1); the search was O(n).`,
			line: 3
		});
		return this.take(steps, `delete(${v})`);
	}

	deleteHead(): Animation {
		const ord = this.order();
		if (!ord.length) {
			this.snap({ caption: '**Underflow**: the list is empty.', line: 0 });
			return this.take();
		}
		return this.deleteVal(ord[0].val);
	}
}
