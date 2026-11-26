<script lang="ts">
	import Player from '#lib/viz/Player.svelte';
	import type { Animation } from '#lib/viz/types.ts';
	import type { Playground, PlaygroundVariant, PlayOp } from '#lib/content/types.ts';

	let { variants }: { variants: PlaygroundVariant[] } = $props();

	let vi = $state(0);
	let pg = $state.raw<Playground | null>(null);
	let anim = $state.raw<Animation | null>(null);
	let value = $state('');
	let error = $state('');
	let history = $state<string[]>([]);

	function load(i: number) {
		vi = i;
		const p = variants[i].make();
		pg = p;
		anim = { frames: [p.frame()] };
		history = [];
		error = '';
	}

	// svelte-ignore state_referenced_locally
	load(0);

	function run(op: PlayOp) {
		if (!pg) return;
		let v = NaN;
		if (op.arg) {
			const raw = value.trim();
			if (raw === '' && pg.random) v = pg.random();
			else v = Number(raw);
			if (!Number.isInteger(v)) {
				error = 'Enter an integer key.';
				return;
			}
			const max = pg.max ?? 999;
			if (v < 0 || v > max) {
				error = `Keys must be between 0 and ${max}.`;
				return;
			}
		}
		error = '';
		anim = op.run(v);
		history = [...history.slice(-7), op.arg ? `${op.label}(${v})` : op.label];
		if (op.arg && pg.random) value = '';
	}

	function onkey(e: KeyboardEvent) {
		if (e.key === 'Enter' && pg) {
			const p = pg.ops.find((o) => o.primary) ?? pg.ops[0];
			run(p);
		}
	}
</script>

<div class="pg">
	<div class="bar">
		{#if variants.length > 1}
			<div class="seg" role="tablist">
				{#each variants as v, i (v.label)}
					<button
						role="tab"
						aria-selected={vi === i}
						class={{ on: vi === i }}
						onclick={() => load(i)}
					>
						{v.label}
					</button>
				{/each}
			</div>
		{/if}
		{#if pg?.ops.some((o) => o.arg)}
			<label class="field">
				<span>key</span>
				<input
					type="text"
					inputmode="numeric"
					placeholder={pg.random ? 'random' : 'e.g. 42'}
					bind:value
					onkeydown={onkey}
					size="7"
				/>
			</label>
		{/if}
		<div class="ops">
			{#each pg?.ops ?? [] as op (op.id)}
				<button class={['op', { primary: op.primary }]} onclick={() => run(op)}>{op.label}</button>
			{/each}
			<button class="op ghost" onclick={() => load(vi)} title="Reset to the initial structure">
				Reset
			</button>
		</div>
		{#if error}<span class="err" role="alert">{error}</span>{/if}
	</div>
	{#if pg?.note}<p class="note">{pg.note}</p>{/if}
	<div class="player">
		{#if anim}
			<Player {anim} autoplay minW={pg?.minW ?? 420} minH={pg?.minH ?? 220} />
		{/if}
	</div>
	{#if history.length}
		<div class="hist">
			<span>history</span>
			{#each history as h, i (i)}<code>{h}</code>{/each}
		</div>
	{/if}
</div>

<style>
	.pg {
		display: flex;
		flex-direction: column;
		gap: 10px;
		height: 100%;
		min-height: 0;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
	}
	.seg {
		display: flex;
		gap: 3px;
		padding: 3px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 10px;
	}
	.seg button {
		font: inherit;
		font-size: 13px;
		font-weight: 600;
		border: 0;
		background: transparent;
		color: var(--ink-2);
		padding: 6px 12px;
		border-radius: 7px;
		cursor: pointer;
	}
	.seg button.on {
		background: var(--surface-3);
		color: var(--ink-1);
	}
	.field {
		display: flex;
		align-items: center;
		gap: 0;
		border: 1px solid var(--line-strong);
		border-radius: 9px;
		overflow: hidden;
		background: var(--surface-1);
	}
	.field span {
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-3);
		padding: 0 8px 0 10px;
	}
	.field input {
		font: inherit;
		font-family: var(--font-mono);
		font-size: 14px;
		border: 0;
		outline: 0;
		background: transparent;
		color: var(--ink-1);
		padding: 7px 10px 7px 0;
		width: 80px;
	}
	.field:focus-within {
		border-color: var(--accent);
	}
	.ops {
		display: flex;
		gap: 6px;
		flex-wrap: wrap;
	}
	.op {
		font: inherit;
		font-size: 13px;
		font-weight: 600;
		padding: 7px 12px;
		border-radius: 9px;
		border: 1px solid var(--line-strong);
		background: var(--surface-2);
		color: var(--ink-1);
		cursor: pointer;
		transition:
			transform 140ms var(--ease-out),
			background-color 160ms ease;
	}
	.op.primary {
		background: var(--accent);
		color: var(--accent-ink);
		border-color: transparent;
	}
	.op.ghost {
		background: transparent;
		color: var(--ink-3);
	}
	.op:active {
		transform: scale(0.97);
	}
	@media (hover: hover) and (pointer: fine) {
		.op:not(.primary):hover {
			background: var(--surface-3);
		}
	}
	.err {
		font-size: 13px;
		color: var(--tone-remove);
	}
	.note {
		margin: 0;
		font-size: 13px;
		color: var(--ink-3);
	}
	.player {
		flex: 1;
		min-height: 0;
	}
	.hist {
		display: flex;
		gap: 6px;
		align-items: center;
		flex-wrap: wrap;
		font-size: 12px;
		color: var(--ink-3);
	}
	.hist span {
		text-transform: uppercase;
		letter-spacing: 0.07em;
		font-weight: 700;
		font-size: 10.5px;
	}
	.hist code {
		background: var(--surface-2);
		border: 1px solid var(--line);
		padding: 1px 6px;
		border-radius: 5px;
		color: var(--ink-2);
	}
</style>
