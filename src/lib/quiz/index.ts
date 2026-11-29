import type { Bank, Question, QuizTopic } from './types.ts';
import { linear } from './bank/linear.ts';
import { trees } from './bank/trees.ts';
import { balanced } from './bank/balanced.ts';
import { heaps } from './bank/heaps.ts';
import { multiway } from './bank/multiway.ts';
import { pastPapers } from './bank/pastpapers.ts';
import { caTests } from './bank/catests.ts';

export type { Question, QuizTopic } from './types.ts';

const banks: Bank[] = [linear, trees, balanced, heaps, multiway, pastPapers, caTests];

/** exam material from past papers that has no slides of its own */
export const EXTRA_SECTION = 'Other exam topics';
export const extraTopics: QuizTopic[] = [
	{ id: 'arrays', title: 'Arrays & pointers', section: EXTRA_SECTION },
	{ id: 'strings', title: 'Strings', section: EXTRA_SECTION },
	{ id: 'number-systems', title: 'Number systems', section: EXTRA_SECTION },
	{ id: 'floating-point', title: 'IEEE 754 floating point', section: EXTRA_SECTION },
	{ id: 'encoding', title: 'Character encoding', section: EXTRA_SECTION }
];

/** FNV-1a: short, stable id so per-question history survives reordering the bank */
function hash(s: string): string {
	let h = 0x811c9dc5;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return (h >>> 0).toString(36);
}

export const questions: Question[] = banks.flatMap((bank) =>
	Object.entries(bank).flatMap(([topic, qs]) =>
		qs.map((q) => ({ ...q, topic, id: `${topic}:${hash(q.q + '\u0000' + (q.code ?? ''))}` }))
	)
);

export function countByTopic(): Record<string, number> {
	const out: Record<string, number> = {};
	for (const q of questions) out[q.topic] = (out[q.topic] ?? 0) + 1;
	return out;
}

/** Fisher–Yates, returns a new array */
export function shuffle<T>(xs: readonly T[], rand: () => number = Math.random): T[] {
	const a = xs.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/* ---------- per-question history (this browser only) ---------- */

export interface Stat {
	seen: number;
	wrong: number;
	/** was the most recent attempt wrong? */
	lastWrong: boolean;
	last: number;
}
export type History = Record<string, Stat>;

const KEY = 'dsa-quiz-history';

export function loadHistory(): History {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return {};
		const v: unknown = JSON.parse(raw);
		return v && typeof v === 'object' ? (v as History) : {};
	} catch {
		return {};
	}
}

export function saveHistory(h: History) {
	try {
		localStorage.setItem(KEY, JSON.stringify(h));
	} catch {
		/* storage unavailable */
	}
}

export function clearHistory() {
	try {
		localStorage.removeItem(KEY);
	} catch {
		/* storage unavailable */
	}
}

export function record(h: History, id: string, correct: boolean): History {
	const s = h[id] ?? { seen: 0, wrong: 0, lastWrong: false, last: 0 };
	return {
		...h,
		[id]: {
			seen: s.seen + 1,
			wrong: s.wrong + (correct ? 0 : 1),
			lastWrong: !correct,
			last: Date.now()
		}
	};
}

/* ---------- sessions ---------- */

export type Mode = 'fresh' | 'random' | 'mistakes';

export interface Item {
	question: Question;
	/** options in display order */
	options: string[];
	/** index of the correct option in `options` */
	correct: number;
}

/** questions eligible for a session in the given mode */
export function pool(
	topicIds: readonly string[],
	mode: Mode,
	history: History,
	pastOnly = false
): Question[] {
	const set = new Set(topicIds);
	const qs = questions.filter((q) => set.has(q.topic) && (!pastOnly || q.src));
	return mode === 'mistakes' ? qs.filter((q) => history[q.id]?.lastWrong) : qs;
}

/**
 * Pick `count` questions and shuffle their options.
 * - fresh: least-seen questions first (ties broken randomly), so repeated
 *   sessions work through the whole bank before repeating
 * - random: uniform random subset
 * - mistakes: only questions whose last attempt was wrong
 * With `pastOnly`, only past-paper questions are eligible.
 */
export function buildSession(
	topicIds: readonly string[],
	count: number,
	mode: Mode,
	history: History,
	rand: () => number = Math.random,
	pastOnly = false
): Item[] {
	let qs = shuffle(pool(topicIds, mode, history, pastOnly), rand);
	if (mode === 'fresh') {
		// stable sort keeps the random order within each "times seen" bucket
		qs = qs
			.map((q, i) => ({ q, i, seen: history[q.id]?.seen ?? 0 }))
			.sort((a, b) => a.seen - b.seen || a.i - b.i)
			.map((x) => x.q);
	}
	// shuffle again so the chosen subset is not ordered by "times seen"
	return shuffle(qs.slice(0, count), rand).map((question) => toItem(question, rand));
}

export function toItem(question: Question, rand: () => number = Math.random): Item {
	const options = shuffle([question.a, ...question.w], rand);
	return { question, options, correct: options.indexOf(question.a) };
}
