/**
 * An authored multiple-choice question. Text fields use the inline
 * formatter in `#lib/format.ts` (**bold**, `code`, ^sup^ …).
 */
export interface Q {
	/** the question */
	q: string;
	/** optional code / diagram shown under the question (monospace, preformatted) */
	code?: string;
	/** the correct answer */
	a: string;
	/** distractors (wrong answers) */
	w: string[];
	/** explanation shown after answering */
	e?: string;
}

export type Bank = Record<string, Q[]>;

export interface Question extends Q {
	/** stable id derived from topic + question text */
	id: string;
	topic: string;
}
