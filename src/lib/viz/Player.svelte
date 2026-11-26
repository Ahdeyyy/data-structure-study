<script lang="ts">
	import Stage from './Stage.svelte';
	import type { Animation } from './types';
	import { unionBounds, fitView } from './geometry';
	import { fmt } from '#lib/format.ts';

	export interface Tab {
		label: string;
		anim: Animation;
	}

	interface Props {
		/** a single animation or a set of tabbed animations */
		anim?: Animation;
		tabs?: Tab[];
		minW?: number;
		minH?: number;
		/** listen to global keyboard shortcuts */
		keys?: boolean;
		/** start playing whenever the animation changes (playground) */
		autoplay?: boolean;
		showSteps?: boolean;
		onfinish?: () => void;
		/** current algorithm line (bindable, for an external steps panel) */
		line?: number;
		/** algorithm outline of the current animation (bindable) */
		outline?: string[];
	}

	let {
		anim,
		tabs,
		minW = 420,
		minH = 220,
		keys = true,
		autoplay = false,
		showSteps = true,
		onfinish,
		line = $bindable(),
		outline = $bindable()
	}: Props = $props();

	let cw = $state(0);
	let ch = $state(0);

	let tab = $state(0);
	let idx = $state(0);
	let playing = $state(false);
	let speed = $state(1);

	const list = $derived<Tab[]>(tabs ?? (anim ? [{ label: anim.title ?? '', anim }] : []));
	const current = $derived(list[Math.min(tab, list.length - 1)]?.anim);
	const frames = $derived(current?.frames ?? []);
	const frame = $derived(frames[Math.min(idx, frames.length - 1)]);
	const bounds = $derived(unionBounds(frames));
	const view = $derived(fitView(bounds, cw, ch, minW, minH));
	const atEnd = $derived(idx >= frames.length - 1);
	const steps = $derived(current?.steps ?? []);

	$effect(() => {
		line = frame?.line;
		outline = steps;
	});

	const SPEEDS = [0.5, 1, 1.5, 2];
	const moveMs = $derived(Math.round(680 / speed));

	// a new animation object resets playback
	let lastAnim: Animation | undefined;
	$effect.pre(() => {
		const a = current;
		if (a !== lastAnim) {
			lastAnim = a;
			idx = 0;
			playing = autoplay && (a?.frames.length ?? 0) > 1;
		}
	});

	// playback clock: one timer per step
	$effect(() => {
		if (!playing) return;
		const cap = frame?.caption ?? '';
		const dwell = (900 + Math.min(1600, cap.length * 16)) / speed;
		const id = setTimeout(() => {
			if (idx < frames.length - 1) idx += 1;
			if (idx >= frames.length - 1) {
				playing = false;
				onfinish?.();
			}
		}, dwell);
		return () => clearTimeout(id);
	});

	function toggle() {
		if (frames.length < 2) return;
		if (atEnd) idx = 0;
		playing = !playing;
	}
	function next() {
		playing = false;
		if (idx < frames.length - 1) idx += 1;
	}
	function prev() {
		playing = false;
		if (idx > 0) idx -= 1;
	}
	function reset() {
		playing = false;
		idx = 0;
	}
	function seek(i: number) {
		playing = false;
		idx = i;
	}
	function pickTab(i: number) {
		tab = i;
	}

	function onkeydown(e: KeyboardEvent) {
		if (!keys) return;
		const t = e.target as HTMLElement | null;
		if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
		if (e.key === ' ') {
			e.preventDefault();
			toggle();
		} else if (e.key === '.' || (e.shiftKey && e.key === 'ArrowRight')) {
			e.preventDefault();
			next();
		} else if (e.key === ',' || (e.shiftKey && e.key === 'ArrowLeft')) {
			e.preventDefault();
			prev();
		} else if (e.key === 'r' || e.key === 'R') {
			reset();
		}
	}
</script>

<svelte:window {onkeydown} />

<div class="player">
	{#if list.length > 1}
		<div class="tabs" role="tablist">
			{#each list as t, i (t.label)}
				<button
					role="tab"
					aria-selected={i === tab}
					class={{ on: i === tab }}
					onclick={() => pickTab(i)}
				>
					{t.label}
				</button>
			{/each}
		</div>
	{/if}

	<div class={['body', { withSteps: showSteps && steps.length > 0 }]}>
		<div class="stage-wrap" bind:clientWidth={cw} bind:clientHeight={ch}>
			{#if frame && cw > 10 && ch > 10}
				<Stage {frame} {view} duration={moveMs} />
			{/if}
		</div>
		{#if showSteps && steps.length > 0}
			<ol class="steps" aria-label="Algorithm">
				{#each steps as s, i (i)}
					<li class={{ on: frame?.line === i }}>{@html fmt(s)}</li>
				{/each}
			</ol>
		{/if}
	</div>

	<div class="caption" aria-live="polite">
		<span class="count">{idx + 1}<span>/{frames.length}</span></span>
		<p>{@html fmt(frame?.caption ?? '')}</p>
	</div>

	<div class="controls">
		<button class="icon" onclick={reset} title="Reset (R)" aria-label="Reset" disabled={idx === 0}>
			<svg viewBox="0 0 24 24"><path d="M6 5v14M19 6l-9 6 9 6z" /></svg>
		</button>
		<button
			class="icon"
			onclick={prev}
			title="Previous step (,)"
			aria-label="Previous step"
			disabled={idx === 0}
		>
			<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
		</button>
		<button
			class="play"
			onclick={toggle}
			title="Play / pause (Space)"
			aria-label={playing ? 'Pause' : 'Play'}
			disabled={frames.length < 2}
		>
			{#if playing}
				<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg>
			{:else if atEnd && frames.length > 1}
				<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" /></svg>
			{:else}
				<svg viewBox="0 0 24 24" class="fill"><path d="M8 5.5v13l10.5-6.5z" /></svg>
			{/if}
		</button>
		<button
			class="icon"
			onclick={next}
			title="Next step (.)"
			aria-label="Next step"
			disabled={atEnd}
		>
			<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
		</button>

		<div class="scrub" role="group" aria-label="Steps">
			{#each frames as _, i (i)}
				<button
					class={['tick', { done: i <= idx, cur: i === idx }]}
					onclick={() => seek(i)}
					aria-label={`Step ${i + 1}`}
				></button>
			{/each}
		</div>

		<div class="speed" role="group" aria-label="Speed">
			{#each SPEEDS as s (s)}
				<button class={{ on: speed === s }} onclick={() => (speed = s)}>{s}×</button>
			{/each}
		</div>
	</div>
</div>

<style>
	.player {
		display: flex;
		flex-direction: column;
		gap: 10px;
		height: 100%;
		min-height: 0;
	}
	.tabs {
		display: flex;
		gap: 4px;
		padding: 3px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 10px;
		align-self: flex-start;
		flex-wrap: wrap;
	}
	.tabs button {
		font: inherit;
		font-size: 13px;
		font-weight: 600;
		color: var(--ink-2);
		background: transparent;
		border: 0;
		padding: 6px 12px;
		border-radius: 7px;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}
	.tabs button.on {
		background: var(--surface-3);
		color: var(--ink-1);
		box-shadow: 0 1px 0 var(--line) inset;
	}
	@media (hover: hover) and (pointer: fine) {
		.tabs button:not(.on):hover {
			color: var(--ink-1);
		}
	}

	.body {
		flex: 1;
		min-height: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: 12px;
	}
	.body.withSteps {
		grid-template-columns: minmax(0, 1fr) minmax(220px, 300px);
	}
	.stage-wrap {
		min-height: 0;
		min-width: 0;
		border-radius: 14px;
		background:
			radial-gradient(circle at 1px 1px, var(--grid-dot) 1px, transparent 0) 0 0 / 22px 22px,
			var(--stage-bg);
		border: 1px solid var(--line);
		padding: 10px;
		overflow: hidden;
	}
	.steps {
		margin: 0;
		padding: 10px 12px 10px 34px;
		list-style: decimal;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 14px;
		overflow: auto;
		font-size: 13px;
		line-height: 1.45;
		color: var(--ink-2);
	}
	.steps li {
		padding: 6px 8px;
		margin: 2px 0;
		border-radius: 7px;
		transition:
			background-color 200ms ease,
			color 200ms ease;
	}
	.steps li::marker {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 11px;
	}
	.steps li.on {
		background: var(--tone-active-bg);
		color: var(--ink-1);
	}

	.caption {
		display: flex;
		gap: 12px;
		align-items: flex-start;
		min-height: 52px;
		padding: 10px 14px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 12px;
	}
	.caption .count {
		font-family: var(--font-mono);
		font-size: 13px;
		font-weight: 700;
		color: var(--tone-active);
		padding-top: 2px;
		min-width: 40px;
	}
	.caption .count span {
		color: var(--ink-3);
		font-weight: 500;
	}
	.caption p {
		margin: 0;
		font-size: 15px;
		line-height: 1.5;
		color: var(--ink-1);
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.controls button {
		font: inherit;
		cursor: pointer;
	}
	.icon,
	.play {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 9px;
		border: 1px solid var(--line);
		background: var(--surface-2);
		color: var(--ink-1);
		transition:
			transform 140ms var(--ease-out),
			background-color 160ms ease;
	}
	.play {
		width: 44px;
		height: 38px;
		background: var(--accent);
		border-color: transparent;
		color: var(--accent-ink);
	}
	.icon:active:not(:disabled),
	.play:active:not(:disabled) {
		transform: scale(0.95);
	}
	.icon:disabled,
	.play:disabled {
		opacity: 0.35;
		cursor: default;
	}
	@media (hover: hover) and (pointer: fine) {
		.icon:hover:not(:disabled) {
			background: var(--surface-3);
		}
	}
	svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	svg.fill {
		fill: currentColor;
		stroke: none;
	}

	.scrub {
		flex: 1;
		display: flex;
		gap: 3px;
		align-items: center;
		padding: 0 8px;
		min-width: 0;
	}
	.tick {
		flex: 1;
		height: 6px;
		min-width: 3px;
		border: 0;
		padding: 0;
		border-radius: 3px;
		background: var(--surface-3);
		transition: background-color 200ms ease;
	}
	.tick.done {
		background: var(--accent-soft);
	}
	.tick.cur {
		background: var(--accent);
	}

	.speed {
		display: flex;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 9px;
		padding: 2px;
	}
	.speed button {
		border: 0;
		background: transparent;
		color: var(--ink-3);
		font-size: 12px;
		font-weight: 600;
		font-family: var(--font-mono);
		padding: 5px 7px;
		border-radius: 6px;
	}
	.speed button.on {
		background: var(--surface-3);
		color: var(--ink-1);
	}

	@media (max-width: 860px) {
		.body.withSteps {
			grid-template-columns: 1fr;
			grid-template-rows: minmax(220px, 1fr) auto;
		}
		.steps {
			max-height: 140px;
		}
		.speed {
			display: none;
		}
	}
</style>
