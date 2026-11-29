<script lang="ts">
	import { topics, sections } from '#lib/content/index.ts';
	import { fmt } from '#lib/format.ts';
	import {
		buildSession,
		clearHistory,
		countByTopic,
		extraTopics,
		EXTRA_SECTION,
		loadHistory,
		pool,
		questions,
		record,
		saveHistory,
		shuffle,
		toItem,
		type History,
		type Item,
		type Mode
	} from './index.ts';

	let { onopen }: { onopen?: (topicId: string) => void } = $props();

	const counts = countByTopic();
	const allTopics = [...topics, ...extraTopics];
	const topicById = new Map(allTopics.map((t) => [t.id, t]));
	/** only course topics have slides to open */
	const slideIds = new Set(topics.map((t) => t.id));
	const quizTopics = allTopics.filter((t) => counts[t.id]);
	const pastTotal = questions.filter((q) => q.src).length;
	const groups = [...sections, EXTRA_SECTION]
		.map((name) => ({ name, items: quizTopics.filter((t) => t.section === name) }))
		.filter((g) => g.items.length);

	const SIZES = [10, 20, 30, 50];
	const MODES: { id: Mode; label: string; hint: string }[] = [
		{ id: 'fresh', label: 'Unseen first', hint: 'Least-practised questions first' },
		{ id: 'random', label: 'Random', hint: 'Any question, uniformly' },
		{ id: 'mistakes', label: 'Mistakes', hint: 'Only questions you last got wrong' }
	];
	const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

	/* ---------- preferences ---------- */
	const PREFS = 'dsa-quiz-prefs';
	type Prefs = { topics: string[]; size: number; mode: Mode; pastOnly?: boolean };
	function loadPrefs(): Prefs | null {
		try {
			const raw = localStorage.getItem(PREFS);
			return raw ? (JSON.parse(raw) as Prefs) : null;
		} catch {
			return null;
		}
	}
	const saved = loadPrefs();

	let selected = $state<string[]>(
		saved?.topics?.filter((id) => counts[id]) ?? quizTopics.map((t) => t.id)
	);
	let size = $state(saved?.size && SIZES.includes(saved.size) ? saved.size : 20);
	let mode = $state<Mode>(saved?.mode ?? 'fresh');
	let pastOnly = $state(saved?.pastOnly ?? false);

	$effect(() => {
		try {
			localStorage.setItem(PREFS, JSON.stringify({ topics: selected, size, mode, pastOnly }));
		} catch {
			/* storage unavailable */
		}
	});

	let history = $state<History>(loadHistory());

	const available = $derived(pool(selected, mode, history, pastOnly).length);
	const seenCount = $derived(questions.filter((q) => history[q.id]).length);
	const mistakeCount = $derived(questions.filter((q) => history[q.id]?.lastWrong).length);

	function toggle(id: string) {
		selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
	}
	function setGroup(ids: string[], on: boolean) {
		const rest = selected.filter((x) => !ids.includes(x));
		selected = on ? [...rest, ...ids] : rest;
	}

	/* ---------- session ---------- */
	type Answer = { item: Item; picked: number };
	let phase = $state<'setup' | 'run' | 'done'>('setup');
	let items = $state<Item[]>([]);
	let idx = $state(0);
	let picked = $state<number | null>(null);
	let answers = $state<Answer[]>([]);

	const item = $derived(items[idx]);
	const score = $derived(answers.filter((a) => a.picked === a.item.correct).length);
	const missed = $derived(answers.filter((a) => a.picked !== a.item.correct));

	function start(list: Item[]) {
		if (!list.length) return;
		items = list;
		idx = 0;
		picked = null;
		answers = [];
		phase = 'run';
	}
	function startNew() {
		start(buildSession(selected, size, mode, history, Math.random, pastOnly));
	}
	function retryMissed() {
		start(shuffle(missed.map((a) => toItem(a.item.question))));
	}

	function choose(i: number) {
		if (picked !== null || !item) return;
		picked = i;
		const ok = i === item.correct;
		answers.push({ item, picked: i });
		history = record(history, item.question.id, ok);
		saveHistory(history);
	}
	function next() {
		if (picked === null) return;
		if (idx < items.length - 1) {
			idx += 1;
			picked = null;
		} else {
			phase = 'done';
		}
	}
	function finishEarly() {
		if (answers.length) phase = 'done';
		else phase = 'setup';
	}
	function resetHistory() {
		if (!confirm('Forget which questions you have seen and missed on this device?')) return;
		clearHistory();
		history = {};
	}

	const byTopic = $derived.by(() => {
		const m: Record<string, { right: number; total: number }> = {};
		for (const a of answers) {
			const s = (m[a.item.question.topic] ??= { right: 0, total: 0 });
			s.total += 1;
			if (a.picked === a.item.correct) s.right += 1;
		}
		return Object.entries(m)
			.map(([id, s]) => ({ id, title: topicById.get(id)?.title ?? id, ...s }))
			.sort((a, b) => a.right / a.total - b.right / b.total);
	});

	function onkeydown(e: KeyboardEvent) {
		if (phase !== 'run' || e.metaKey || e.ctrlKey || e.altKey) return;
		const el = e.target as HTMLElement | null;
		if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
		const n = item?.options.length ?? 0;
		const digit = parseInt(e.key, 10);
		const letter = LETTERS.indexOf(e.key.toUpperCase());
		if (picked === null) {
			if (digit >= 1 && digit <= n) choose(digit - 1);
			else if (letter >= 0 && letter < n && e.key.length === 1) choose(letter);
		} else if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ') {
			// a focused button already activates itself on Enter / Space
			if (el?.tagName === 'BUTTON' && e.key !== 'ArrowRight') return;
			e.preventDefault();
			next();
		}
	}

	let nextBtn = $state<HTMLButtonElement>();
	$effect(() => {
		if (picked !== null) nextBtn?.focus({ preventScroll: true });
	});
</script>

<svelte:window {onkeydown} />

<div class="quiz">
	{#if phase === 'setup'}
		<header class="intro">
			<span class="kicker">Practice</span>
			<h1>Multiple-choice quiz</h1>
			<p>
				{questions.length} questions across {quizTopics.length} topics, including {pastTotal} from past
				CSC224 exams and tests. Each session draws a fresh random subset and shuffles the answer options
				every time.
			</p>
		</header>

		<section class="panel">
			<div class="panelhead">
				<h2>Topics</h2>
				<div class="links">
					<button
						class="link"
						onclick={() =>
							setGroup(
								quizTopics.map((t) => t.id),
								true
							)}
					>
						All
					</button>
					<button class="link" onclick={() => (selected = [])}>None</button>
				</div>
			</div>
			{#each groups as g (g.name)}
				{@const ids = g.items.map((t) => t.id)}
				{@const allOn = ids.every((id) => selected.includes(id))}
				<div class="group">
					<button class="gname" onclick={() => setGroup(ids, !allOn)} aria-pressed={allOn}>
						{g.name}
					</button>
					<div class="chips">
						{#each g.items as t (t.id)}
							<label class={['chip', { on: selected.includes(t.id) }]}>
								<input
									type="checkbox"
									checked={selected.includes(t.id)}
									onchange={() => toggle(t.id)}
								/>
								<span>{t.title}</span>
								<span class="n">{counts[t.id]}</span>
							</label>
						{/each}
					</div>
				</div>
			{/each}
		</section>

		<div class="row2">
			<section class="panel">
				<h2>Questions per session</h2>
				<div class="seg" role="radiogroup" aria-label="Questions per session">
					{#each SIZES as s (s)}
						<button
							role="radio"
							aria-checked={size === s}
							class={{ on: size === s }}
							onclick={() => (size = s)}
						>
							{s}
						</button>
					{/each}
				</div>
			</section>
			<section class="panel">
				<h2>Order</h2>
				<div class="seg" role="radiogroup" aria-label="Question order">
					{#each MODES as m (m.id)}
						<button
							role="radio"
							aria-checked={mode === m.id}
							class={{ on: mode === m.id }}
							title={m.hint}
							onclick={() => (mode = m.id)}
						>
							{m.label}{#if m.id === 'mistakes'}<span class="badge">{mistakeCount}</span>{/if}
						</button>
					{/each}
				</div>
				<p class="hint">{MODES.find((m) => m.id === mode)?.hint}.</p>
			</section>
			<section class="panel">
				<h2>Source</h2>
				<div class="seg" role="radiogroup" aria-label="Question source">
					<button
						role="radio"
						aria-checked={!pastOnly}
						class={{ on: !pastOnly }}
						onclick={() => (pastOnly = false)}
					>
						All questions
					</button>
					<button
						role="radio"
						aria-checked={pastOnly}
						class={{ on: pastOnly }}
						onclick={() => (pastOnly = true)}
					>
						Past papers<span class="badge">{pastTotal}</span>
					</button>
				</div>
				<p class="hint">
					{pastOnly
						? 'Only questions from past CSC224 exams and CA tests'
						: 'Course questions and past-paper questions'}.
				</p>
			</section>
		</div>

		<div class="startbar">
			<button class="primary" disabled={!available} onclick={startNew}>
				Start {Math.min(size, available)} questions
			</button>
			<span class="hint">
				{#if !selected.length}
					Pick at least one topic.
				{:else if !available}
					No questions match — {mode === 'mistakes'
						? 'no recent mistakes in these topics'
						: 'try another topic'}.
				{:else}
					{available} available · seen {seenCount} of {questions.length} so far
				{/if}
			</span>
			{#if seenCount}
				<button class="link reset" onclick={resetHistory}>Reset progress</button>
			{/if}
		</div>
	{:else if phase === 'run' && item}
		{@const topic = topicById.get(item.question.topic)}
		<div class="runhead">
			<span class="pos">Question <b>{idx + 1}</b> / {items.length}</span>
			<span class="tag">{topic?.title}</span>
			{#if item.question.src}<span class="tag src" title="Past CSC224 exam">
					{item.question.src}
				</span>{/if}
			<span class="sc">{score} correct</span>
			<button class="link" onclick={finishEarly}>End session</button>
		</div>
		<div
			class="bar"
			role="progressbar"
			aria-valuemin={0}
			aria-valuemax={items.length}
			aria-valuenow={answers.length}
		>
			<span style:width="{(answers.length / items.length) * 100}%"></span>
		</div>

		{#key idx}
			<article class="card">
				<h2 class="q">{@html fmt(item.question.q)}</h2>
				{#if item.question.code}<pre class="code">{item.question.code}</pre>{/if}

				<div class="opts">
					{#each item.options as opt, i (i)}
						{@const st =
							picked === null ? '' : i === item.correct ? 'right' : i === picked ? 'wrong' : 'dim'}
						<button class={['opt', st]} disabled={picked !== null} onclick={() => choose(i)}>
							<span class="key">{LETTERS[i]}</span>
							<span class="txt">{@html fmt(opt)}</span>
							{#if st === 'right'}<span class="mark" aria-label="correct">✓</span>{/if}
							{#if st === 'wrong'}<span class="mark" aria-label="your answer">✕</span>{/if}
						</button>
					{/each}
				</div>

				{#if picked !== null}
					<div class={['feedback', picked === item.correct ? 'ok' : 'bad']}>
						<b>{picked === item.correct ? 'Correct.' : 'Not quite.'}</b>
						{#if item.question.e}<span>{@html fmt(item.question.e)}</span>{/if}
						{#if picked !== item.correct && !item.question.e}
							<span>The answer is <em>{@html fmt(item.question.a)}</em>.</span>
						{/if}
					</div>
					<div class="nextrow">
						{#if topic && onopen && slideIds.has(topic.id)}
							<button class="link" onclick={() => onopen(topic.id)}>Review “{topic.title}”</button>
						{/if}
						<button class="primary" bind:this={nextBtn} onclick={next}>
							{idx < items.length - 1 ? 'Next question' : 'See results'} <kbd>Enter</kbd>
						</button>
					</div>
				{:else}
					<p class="hint keys">
						Press <kbd>1</kbd>–<kbd>{item.options.length}</kbd> or <kbd>A</kbd>–<kbd>
							{LETTERS[item.options.length - 1]}
						</kbd> to answer.
					</p>
				{/if}
			</article>
		{/key}
	{:else if phase === 'done'}
		{@const pct = Math.round((score / answers.length) * 100)}
		<header class="intro">
			<span class="kicker">Session complete</span>
			<h1>{score} / {answers.length} <small>({pct}%)</small></h1>
			<p>
				{pct === 100
					? 'Flawless. Try another set or a harder mix of topics.'
					: pct >= 80
						? 'Strong result — review the misses below.'
						: pct >= 50
							? 'Getting there. The topics at the top of the breakdown need the most work.'
							: 'Worth revisiting the slides for the weaker topics before the next session.'}
			</p>
			<div class="cta">
				{#if missed.length}
					<button class="primary" onclick={retryMissed}>Retry {missed.length} missed</button>
				{/if}
				<button
					class={missed.length ? 'ghost' : 'primary'}
					onclick={startNew}
					disabled={!available}
				>
					New session
				</button>
				<button class="ghost" onclick={() => (phase = 'setup')}>Change settings</button>
			</div>
		</header>

		<section class="panel">
			<h2>By topic</h2>
			<ul class="breakdown">
				{#each byTopic as t (t.id)}
					<li>
						<span class="bt">{t.title}</span>
						<span class="meter">
							<span
								class={{ low: t.right / t.total < 0.5 }}
								style:width="{(t.right / t.total) * 100}%"
							></span>
						</span>
						<span class="bn">{t.right}/{t.total}</span>
					</li>
				{/each}
			</ul>
		</section>

		{#if missed.length}
			<section class="panel">
				<h2>Review your misses</h2>
				<ol class="misses">
					{#each missed as m (m.item.question.id)}
						<li>
							<div class="mq">{@html fmt(m.item.question.q)}</div>
							{#if m.item.question.code}<pre class="code">{m.item.question.code}</pre>{/if}
							<div class="ma wrong">✕ {@html fmt(m.item.options[m.picked])}</div>
							<div class="ma right">✓ {@html fmt(m.item.question.a)}</div>
							{#if m.item.question.e}<div class="me">{@html fmt(m.item.question.e)}</div>{/if}
							{#if m.item.question.src}<div class="me">Past paper: {m.item.question.src}</div>{/if}
							{#if onopen && slideIds.has(m.item.question.topic)}
								<button class="link" onclick={() => onopen(m.item.question.topic)}>
									Open {topicById.get(m.item.question.topic)?.title} slides →
								</button>
							{/if}
						</li>
					{/each}
				</ol>
			</section>
		{/if}
	{/if}
</div>

<style>
	.quiz {
		max-width: 820px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.kicker {
		display: block;
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 4px;
	}
	.intro h1 {
		margin: 0 0 10px;
		font-size: clamp(26px, 3.4vw, 38px);
		font-weight: 800;
		letter-spacing: -0.025em;
		line-height: 1.1;
	}
	.intro h1 small {
		font-size: 0.55em;
		color: var(--ink-3);
		font-weight: 650;
	}
	.intro p {
		margin: 0;
		font-size: 15.5px;
		line-height: 1.6;
		color: var(--ink-2);
		max-width: 640px;
	}
	.panel {
		background: var(--surface-1);
		border: 1px solid var(--line);
		border-radius: 14px;
		padding: 16px 18px;
	}
	.panel h2 {
		margin: 0 0 12px;
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--ink-3);
	}
	.panelhead {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	.links {
		display: flex;
		gap: 12px;
	}
	.link {
		all: unset;
		cursor: pointer;
		font-size: 13px;
		font-weight: 600;
		color: var(--accent);
	}
	.link:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
		border-radius: 4px;
	}
	@media (hover: hover) and (pointer: fine) {
		.link:hover {
			text-decoration: underline;
		}
	}
	.group + .group {
		margin-top: 12px;
	}
	.gname {
		all: unset;
		cursor: pointer;
		display: block;
		font-size: 12.5px;
		font-weight: 650;
		color: var(--ink-2);
		margin-bottom: 6px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 6px 10px;
		border-radius: 999px;
		border: 1px solid var(--line-strong);
		background: var(--surface-2);
		font-size: 13px;
		font-weight: 550;
		color: var(--ink-2);
		cursor: pointer;
		user-select: none;
		transition:
			background-color 140ms ease,
			border-color 140ms ease,
			color 140ms ease;
	}
	.chip input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.chip:has(input:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.chip.on {
		background: var(--tone-active-bg);
		border-color: var(--tone-active-line);
		color: var(--ink-1);
	}
	.chip .n {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--ink-3);
	}
	.chip.on .n {
		color: var(--accent);
	}
	.row2 {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 18px;
	}
	.seg {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		padding: 3px;
		border-radius: 11px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		width: fit-content;
		max-width: 100%;
	}
	.seg button {
		font: inherit;
		font-size: 13.5px;
		font-weight: 600;
		border: 0;
		border-radius: 8px;
		padding: 7px 13px;
		background: transparent;
		color: var(--ink-2);
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.seg button.on {
		background: var(--accent);
		color: var(--accent-ink);
	}
	.badge {
		font-family: var(--font-mono);
		font-size: 11px;
		padding: 0 5px;
		border-radius: 5px;
		background: rgb(127 127 127 / 0.2);
	}
	.hint {
		font-size: 13px;
		color: var(--ink-3);
		margin: 8px 0 0;
	}
	.startbar {
		display: flex;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
	}
	.startbar .hint {
		margin: 0;
	}
	.reset {
		margin-left: auto;
		color: var(--ink-3);
	}
	.primary,
	.ghost {
		font: inherit;
		font-weight: 700;
		font-size: 14.5px;
		border-radius: 11px;
		padding: 11px 16px;
		cursor: pointer;
		display: inline-flex;
		gap: 10px;
		align-items: center;
		transition: transform 140ms var(--ease-out);
	}
	.primary {
		background: var(--accent);
		color: var(--accent-ink);
		border: 0;
	}
	.ghost {
		background: var(--surface-2);
		color: var(--ink-1);
		border: 1px solid var(--line-strong);
	}
	.primary:active:not(:disabled),
	.ghost:active:not(:disabled) {
		transform: scale(0.97);
	}
	.primary:disabled,
	.ghost:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.primary kbd {
		background: rgb(0 0 0 / 0.15);
		border-color: transparent;
		color: inherit;
	}
	kbd {
		font-family: var(--font-mono);
		font-size: 11.5px;
		font-weight: 600;
		padding: 2px 6px;
		border-radius: 5px;
		border: 1px solid var(--line-strong);
		background: var(--surface-2);
		color: var(--ink-1);
	}
	.cta {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
		margin-top: 18px;
	}

	/* run */
	.runhead {
		display: flex;
		align-items: center;
		gap: 12px;
		flex-wrap: wrap;
		font-size: 13.5px;
		color: var(--ink-2);
	}
	.runhead .pos b {
		color: var(--ink-1);
	}
	.tag {
		font-size: 12px;
		font-weight: 650;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--tone-active-bg);
		color: var(--accent);
	}
	.tag.src {
		background: transparent;
		border: 1px solid currentColor;
		font-variant-numeric: tabular-nums;
	}
	.sc {
		margin-left: auto;
		font-family: var(--font-mono);
		font-size: 12.5px;
	}
	.bar {
		height: 4px;
		border-radius: 2px;
		background: var(--surface-3);
		overflow: hidden;
		margin-top: -8px;
	}
	.bar span {
		display: block;
		height: 100%;
		background: var(--accent);
		transition: width 300ms var(--ease-out);
	}
	.card {
		background: var(--surface-1);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: clamp(16px, 3vw, 26px);
		animation: enter 260ms var(--ease-out);
	}
	@keyframes enter {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.card {
			animation: none;
		}
	}
	.q {
		margin: 0 0 14px;
		font-size: clamp(17px, 1.9vw, 20px);
		font-weight: 650;
		line-height: 1.45;
		letter-spacing: -0.01em;
	}
	.code {
		margin: 0 0 16px;
		padding: 12px 14px;
		background: var(--code-bg);
		border: 1px solid var(--line);
		border-radius: 10px;
		font-family: var(--font-mono);
		font-size: 13.5px;
		line-height: 1.45;
		overflow-x: auto;
		color: var(--ink-1);
	}
	.opts {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.opt {
		font: inherit;
		text-align: left;
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		padding: 12px 14px;
		border-radius: 12px;
		border: 1px solid var(--line-strong);
		background: var(--surface-2);
		color: var(--ink-1);
		font-size: 15px;
		line-height: 1.45;
		cursor: pointer;
		transition:
			background-color 140ms ease,
			border-color 140ms ease,
			opacity 160ms ease,
			transform 140ms var(--ease-out);
	}
	.opt:disabled {
		cursor: default;
	}
	.opt:active:not(:disabled) {
		transform: scale(0.99);
	}
	@media (hover: hover) and (pointer: fine) {
		.opt:not(:disabled):hover {
			border-color: var(--accent);
			background: var(--tone-active-bg);
		}
	}
	.opt .key {
		flex: none;
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 7px;
		background: var(--surface-3);
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 700;
		color: var(--ink-2);
	}
	.opt .txt {
		flex: 1;
		min-width: 0;
	}
	.opt .mark {
		flex: none;
		font-weight: 800;
	}
	.opt.right {
		border-color: var(--tone-found-line);
		background: var(--tone-found-bg);
	}
	.opt.right .key,
	.opt.right .mark {
		background: var(--tone-found);
		color: var(--accent-ink);
	}
	.opt.right .mark {
		background: none;
		color: var(--tone-found);
	}
	.opt.wrong {
		border-color: var(--tone-remove);
		background: var(--tone-remove-bg);
	}
	.opt.wrong .key {
		background: var(--tone-remove);
		color: var(--accent-ink);
	}
	.opt.wrong .mark {
		color: var(--tone-remove);
	}
	.opt.dim {
		opacity: 0.55;
	}
	.feedback {
		margin-top: 14px;
		padding: 12px 14px;
		border-radius: 12px;
		font-size: 14.5px;
		line-height: 1.55;
		display: flex;
		flex-direction: column;
		gap: 4px;
		border-left: 3px solid;
	}
	.feedback.ok {
		background: var(--tone-found-bg);
		border-color: var(--tone-found);
	}
	.feedback.bad {
		background: var(--tone-remove-bg);
		border-color: var(--tone-remove);
	}
	.feedback b {
		color: var(--ink-1);
	}
	.feedback span {
		color: var(--ink-2);
	}
	.nextrow {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
		margin-top: 16px;
	}
	.keys {
		margin-top: 14px;
	}

	/* done */
	.breakdown {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.breakdown li {
		display: grid;
		grid-template-columns: minmax(110px, 180px) 1fr auto;
		align-items: center;
		gap: 12px;
		font-size: 13.5px;
	}
	.bt {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.meter {
		height: 8px;
		border-radius: 4px;
		background: var(--surface-3);
		overflow: hidden;
	}
	.meter span {
		display: block;
		height: 100%;
		background: var(--tone-found);
	}
	.meter span.low {
		background: var(--tone-warn);
	}
	.bn {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--ink-2);
	}
	.misses {
		margin: 0;
		padding-left: 20px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.misses li {
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 14px;
		line-height: 1.5;
	}
	.misses .code {
		margin: 2px 0;
	}
	.mq {
		font-weight: 650;
	}
	.ma.wrong {
		color: var(--tone-remove);
	}
	.ma.right {
		color: var(--tone-found);
	}
	.me {
		color: var(--ink-2);
	}
	.misses .link {
		font-size: 12.5px;
		width: fit-content;
	}
</style>
