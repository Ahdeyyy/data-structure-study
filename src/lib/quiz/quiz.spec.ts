import { describe, expect, it } from 'vitest';
import { topics } from '#lib/content/index.ts';
import { buildSession, extraTopics, questions, record, toItem } from './index.ts';

describe('question bank', () => {
	const topicIds = new Set(topics.map((t) => t.id));
	const quizTopicIds = new Set([...topicIds, ...extraTopics.map((t) => t.id)]);

	it('only references topics that exist in the course or the extra exam topics', () => {
		const unknown = questions.filter((q) => !quizTopicIds.has(q.topic)).map((q) => q.topic);
		expect(unknown).toEqual([]);
	});

	it('keeps extra exam topics distinct from course topics', () => {
		expect(extraTopics.filter((t) => topicIds.has(t.id))).toEqual([]);
	});

	it('covers every topic', () => {
		const covered = new Set(questions.map((q) => q.topic));
		expect([...topicIds].filter((id) => !covered.has(id))).toEqual([]);
	});

	it('has unique question ids', () => {
		const ids = questions.map((q) => q.id);
		const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
		expect(dupes).toEqual([]);
	});

	it('gives every question 3 distinct distractors that differ from the answer', () => {
		const bad = questions.filter((q) => {
			const all = [q.a, ...q.w].map((s) => s.trim());
			return q.w.length !== 3 || new Set(all).size !== all.length || all.some((s) => !s);
		});
		expect(bad.map((q) => q.q)).toEqual([]);
	});
});

describe('sessions', () => {
	const all = topics.map((t) => t.id);

	it('returns the requested number of distinct questions', () => {
		const s = buildSession(all, 20, 'random', {});
		expect(s).toHaveLength(20);
		expect(new Set(s.map((i) => i.question.id)).size).toBe(20);
	});

	it('keeps the correct answer at the reported index after shuffling', () => {
		for (const q of questions.slice(0, 50)) {
			const item = toItem(q);
			expect(item.options[item.correct]).toBe(q.a);
			expect(item.options).toHaveLength(4);
		}
	});

	it('serves unseen questions first in fresh mode', () => {
		const ids = questions.filter((q) => q.topic === 'stack').map((q) => q.id);
		let h = {};
		for (const id of ids.slice(0, ids.length - 3)) h = record(h, id, true);
		const s = buildSession(['stack'], 3, 'fresh', h);
		expect(s.map((i) => i.question.id).sort()).toEqual(ids.slice(-3).sort());
	});

	it('only serves past-paper questions when asked to', () => {
		const ids = [...all, ...extraTopics.map((t) => t.id)];
		const s = buildSession(ids, 500, 'random', {}, Math.random, true);
		expect(s.length).toBe(questions.filter((q) => q.src).length);
		expect(s.every((i) => i.question.src)).toBe(true);
	});

	it('only serves last-answered-wrong questions in mistakes mode', () => {
		const [a, b, c] = questions;
		let h = record({}, a.id, false);
		h = record(h, b.id, true);
		h = record(h, c.id, false);
		h = record(h, c.id, true);
		const s = buildSession(all, 10, 'mistakes', h);
		expect(s.map((i) => i.question.id)).toEqual([a.id]);
	});
});
