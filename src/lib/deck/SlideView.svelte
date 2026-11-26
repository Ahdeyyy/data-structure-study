<script lang="ts">
	import type { Slide, Tab } from '#lib/content/types.ts';
	import Blocks from './Blocks.svelte';
	import Player from '#lib/viz/Player.svelte';
	import Stage from '#lib/viz/Stage.svelte';
	import Playground from './Playground.svelte';
	import { frameBounds, fitView } from '#lib/viz/geometry.ts';
	import { fmt } from '#lib/format.ts';
	import type { Animation } from '#lib/viz/types.ts';

	let { slide }: { slide: Slide } = $props();

	const vizData = $derived.by(() => {
		const v = slide.viz?.();
		if (!v) return null;
		return Array.isArray(v) ? { tabs: v as Tab[] } : { anim: v as Animation };
	});
	const fig = $derived(slide.figure?.());
	let fw = $state(0);
	let fh = $state(0);
	const figView = $derived(
		fig
			? fitView(
					frameBounds(fig) ?? [0, 0, 400, 200],
					fw - 24,
					fh - 24,
					slide.minW ?? 420,
					slide.minH ?? 220
				)
			: null
	);
	let line = $state<number | undefined>();
	let outline = $state<string[] | undefined>();
	const hasText = $derived(!!slide.lead || !!slide.blocks?.length);
	const visual = $derived(!!vizData || !!fig);
</script>

<section
	class={[
		'slide',
		{
			split: visual && hasText,
			full: visual && !hasText,
			play: !!slide.play,
			text: !visual && !slide.play,
			wide: slide.textWidth === 'wide'
		}
	]}
>
	{#if slide.play}
		<div class="pghead">
			{#if slide.lead}<p class="lead">{@html fmt(slide.lead)}</p>{/if}
		</div>
		<div class="pgbody"><Playground variants={slide.play} /></div>
	{:else}
		{#if hasText}
			<div class="col-text">
				{#if slide.lead}<p class="lead">{@html fmt(slide.lead)}</p>{/if}
				{#if slide.blocks}<Blocks blocks={slide.blocks} />{/if}
				{#if vizData && slide.steps !== false && outline?.length}
					<div class="algo">
						<h4>Algorithm</h4>
						<ol>
							{#each outline as s, i (i)}
								<li class={{ on: line === i }}>{@html fmt(s)}</li>
							{/each}
						</ol>
					</div>
				{/if}
			</div>
		{/if}
		{#if visual}
			<div class="col-visual">
				{#if vizData}
					<Player
						anim={vizData.anim}
						tabs={vizData.tabs}
						minW={slide.minW}
						minH={slide.minH}
						showSteps={slide.steps !== false && !hasText}
						bind:line
						bind:outline
					/>
				{:else if fig && figView}
					<div class="figure" bind:clientWidth={fw} bind:clientHeight={fh}>
						{#if fw > 30 && fh > 30}<Stage frame={fig} view={figView} />{/if}
					</div>
					{#if fig.caption}<p class="figcap">{@html fmt(fig.caption)}</p>{/if}
				{/if}
			</div>
		{/if}
	{/if}
</section>

<style>
	.slide {
		height: 100%;
		min-height: 0;
		display: grid;
		gap: 22px;
	}
	.slide.split {
		grid-template-columns: minmax(280px, 0.72fr) minmax(0, 1.6fr);
	}
	.slide.split.wide {
		grid-template-columns: minmax(320px, 1fr) minmax(0, 1.25fr);
	}
	.slide.full,
	.slide.play {
		grid-template-columns: 1fr;
	}
	.slide.play {
		grid-template-rows: auto minmax(0, 1fr);
		gap: 12px;
	}
	.slide.text {
		grid-template-columns: 1fr;
		align-content: start;
		overflow: auto;
	}
	.slide.text .col-text {
		max-width: 1120px;
	}
	.col-text {
		display: flex;
		flex-direction: column;
		gap: 16px;
		overflow: auto;
		min-height: 0;
		padding-right: 4px;
	}
	.col-visual {
		min-height: 0;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.figure {
		flex: 1;
		min-height: 0;
		border-radius: 14px;
		background:
			radial-gradient(circle at 1px 1px, var(--grid-dot) 1px, transparent 0) 0 0 / 22px 22px,
			var(--stage-bg);
		border: 1px solid var(--line);
		padding: 12px;
	}
	.figcap {
		margin: 0;
		font-size: 13.5px;
		color: var(--ink-3);
		text-align: center;
	}
	.lead {
		margin: 0;
		font-size: 17px;
		line-height: 1.6;
		color: var(--ink-1);
		text-wrap: pretty;
	}
	.lead :global(strong) {
		color: var(--accent);
		font-weight: 700;
	}
	.algo h4 {
		margin: 0 0 8px;
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ink-3);
		font-weight: 700;
	}
	.algo ol {
		margin: 0;
		padding: 6px;
		list-style: none;
		counter-reset: a;
		background: var(--surface-1);
		border: 1px solid var(--line);
		border-radius: 12px;
	}
	.algo li {
		counter-increment: a;
		position: relative;
		padding: 7px 10px 7px 34px;
		border-radius: 8px;
		font-size: 13.5px;
		line-height: 1.45;
		color: var(--ink-2);
		transition:
			background-color 200ms ease,
			color 200ms ease;
	}
	.algo li::before {
		content: counter(a);
		position: absolute;
		left: 10px;
		top: 8px;
		width: 16px;
		height: 16px;
		border-radius: 5px;
		display: grid;
		place-items: center;
		font-family: var(--font-mono);
		font-size: 10.5px;
		font-weight: 700;
		color: var(--ink-3);
		background: var(--surface-3);
		transition:
			background-color 200ms ease,
			color 200ms ease;
	}
	.algo li.on {
		background: var(--tone-active-bg);
		color: var(--ink-1);
	}
	.algo li.on::before {
		background: var(--accent);
		color: var(--accent-ink);
	}
	.algo li :global(code) {
		background: var(--surface-3);
		border: 1px solid var(--line);
		padding: 0 4px;
		border-radius: 4px;
		font-size: 0.88em;
	}
	.pgbody {
		min-height: 0;
	}
	@media (max-width: 980px) {
		/* stack text above the visual; the slide body scrolls instead of squeezing */
		.slide,
		.slide.split,
		.slide.split.wide,
		.slide.play {
			display: flex;
			flex-direction: column;
			height: auto;
			gap: 16px;
		}
		.col-text {
			overflow: visible;
			padding-right: 0;
		}
		.col-visual {
			flex: none;
			height: min(600px, 82dvh);
		}
		.pgbody {
			height: min(640px, 86dvh);
		}
	}
</style>
