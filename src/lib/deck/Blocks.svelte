<script lang="ts">
	import type { Block } from '#lib/content/types.ts';
	import { fmt } from '#lib/format.ts';

	let { blocks }: { blocks: Block[] } = $props();

	function bigO(s?: string): string {
		if (!s) return '';
		const t = s.replace(/\s/g, '').toLowerCase();
		if (t.includes('n²') || t.includes('n^2') || t.includes('2^n')) return 'o-bad';
		if (t.includes('nlog')) return 'o-nlogn';
		if (t.includes('o(1)') || t === '—') return 'o-const';
		if (t.includes('log')) return 'o-log';
		if (t.includes('o(n') || t.includes('o(h') || t.includes('o(m') || t.includes('o(k'))
			return 'o-lin';
		return '';
	}
</script>

{#each blocks as b, bi (bi)}
	{#if b.type === 'text'}
		<p class="text">{@html fmt(b.text)}</p>
	{:else if b.type === 'bullets'}
		<div class="group">
			{#if b.title}<h4>{b.title}</h4>{/if}
			<ul class="bullets">
				{#each b.items as it, i (i)}<li>{@html fmt(it)}</li>{/each}
			</ul>
		</div>
	{:else if b.type === 'defs'}
		<div class="group">
			{#if b.title}<h4>{b.title}</h4>{/if}
			<dl class="defs">
				{#each b.items as [term, def], i (i)}
					<dt>{@html fmt(term)}</dt>
					<dd>{@html fmt(def)}</dd>
				{/each}
			</dl>
		</div>
	{:else if b.type === 'formula'}
		<div class="group">
			{#if b.title}<h4>{b.title}</h4>{/if}
			<div class="formula">
				{#each b.items as [k, v], i (i)}
					<span class="fk">{@html fmt(k)}</span><code class="fv">{@html fmt(v)}</code>
				{/each}
			</div>
		</div>
	{:else if b.type === 'table'}
		<div class="group">
			{#if b.title}<h4>{b.title}</h4>{/if}
			<div class="tablewrap">
				<table>
					<thead>
						<tr>
							{#each b.head as h, i (i)}<th>{@html fmt(h)}</th>{/each}
						</tr>
					</thead>
					<tbody>
						{#each b.rows as r, ri (ri)}
							<tr>
								{#each r as c, ci (ci)}
									<td class={bigO(c)}>{@html fmt(c)}</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			{#if b.note}<p class="note">{@html fmt(b.note)}</p>{/if}
		</div>
	{:else if b.type === 'complexity'}
		{@const hasBest = b.rows.some((r) => r.best)}
		{@const hasAvg = b.rows.some((r) => r.avg)}
		<div class="group">
			{#if b.title}<h4>{b.title}</h4>{/if}
			<div class="tablewrap">
				<table class="cx">
					<thead>
						<tr>
							<th>Operation</th>
							{#if hasBest}<th>Best</th>{/if}
							{#if hasAvg}<th>Average</th>{/if}
							<th>Worst</th>
						</tr>
					</thead>
					<tbody>
						{#each b.rows as r, ri (ri)}
							<tr>
								<td class="op">
									{@html fmt(r.op)}{#if r.note}<span class="opnote">{@html fmt(r.note)}</span>{/if}
								</td>
								{#if hasBest}<td class={['o', bigO(r.best)]}>{r.best ?? '—'}</td>{/if}
								{#if hasAvg}<td class={['o', bigO(r.avg)]}>{r.avg ?? '—'}</td>{/if}
								<td class={['o', bigO(r.worst)]}>{r.worst}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			{#if b.space}
				<div class="space"><span>Space</span>{@html fmt(b.space)}</div>
			{/if}
		</div>
	{:else if b.type === 'callout'}
		<aside class={['callout', `c-${b.tone ?? 'info'}`]}>
			{#if b.title}<strong>{b.title}</strong>{/if}
			<p>{@html fmt(b.text)}</p>
		</aside>
	{:else if b.type === 'snippet'}
		<figure class="snippet">
			{#if b.title}<figcaption>{b.title}</figcaption>{/if}
			<pre><code>{b.code}</code></pre>
		</figure>
	{:else if b.type === 'cards'}
		<div class="cards" style:--cols={b.cols ?? 2}>
			{#each b.items as c, i (i)}
				<article class="card">
					{#if c.tag}<span class="tag">{c.tag}</span>{/if}
					<h5>{@html fmt(c.title)}</h5>
					<p>{@html fmt(c.text)}</p>
				</article>
			{/each}
		</div>
	{:else if b.type === 'facts'}
		<ol class="facts">
			{#each b.items as f, i (i)}<li>{@html fmt(f)}</li>{/each}
		</ol>
	{:else if b.type === 'badges'}
		<div class="badges">
			{#each b.items as [k, v], i (i)}
				<span class="badge"><span>{k}</span><b class={bigO(v)}>{v}</b></span>
			{/each}
		</div>
	{/if}
{/each}

<style>
	.text {
		margin: 0;
		font-size: 15.5px;
		line-height: 1.6;
		color: var(--ink-2);
	}
	.text :global(strong),
	.bullets :global(strong),
	.defs :global(strong) {
		color: var(--ink-1);
	}
	.group {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
	}
	h4 {
		margin: 0;
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ink-3);
		font-weight: 700;
	}
	.bullets {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 7px;
	}
	.bullets li {
		position: relative;
		padding-left: 18px;
		font-size: 14.5px;
		line-height: 1.55;
		color: var(--ink-2);
	}
	.bullets li::before {
		content: '';
		position: absolute;
		left: 2px;
		top: 0.62em;
		width: 6px;
		height: 6px;
		border-radius: 2px;
		background: var(--accent);
		opacity: 0.8;
	}
	.defs {
		margin: 0;
		display: grid;
		grid-template-columns: fit-content(42%) 1fr;
		gap: 7px 14px;
		font-size: 14px;
		line-height: 1.5;
	}
	.defs dt {
		font-weight: 700;
		color: var(--ink-1);
	}
	.defs dd {
		margin: 0;
		color: var(--ink-2);
	}
	.formula {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 6px 14px;
		align-items: baseline;
		font-size: 14px;
	}
	.fk {
		color: var(--ink-2);
	}
	.fv {
		color: var(--ink-1);
		background: var(--surface-2);
		border: 1px solid var(--line);
		padding: 3px 8px;
		border-radius: 6px;
		justify-self: start;
	}
	.tablewrap {
		overflow-x: auto;
		border: 1px solid var(--line);
		border-radius: 12px;
		background: var(--surface-2);
	}
	table {
		border-collapse: collapse;
		width: 100%;
		font-size: 13.5px;
	}
	th,
	td {
		text-align: left;
		padding: 8px 12px;
		border-bottom: 1px solid var(--line);
		vertical-align: top;
		line-height: 1.45;
	}
	tr:last-child td {
		border-bottom: 0;
	}
	th {
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--ink-3);
		font-weight: 700;
		background: var(--surface-3);
	}
	td {
		color: var(--ink-2);
	}
	td:first-child {
		color: var(--ink-1);
		font-weight: 600;
	}
	td.o,
	.cx td.o {
		font-family: var(--font-mono);
		font-weight: 700;
		white-space: nowrap;
	}
	.op .opnote {
		display: block;
		font-weight: 400;
		font-size: 12px;
		color: var(--ink-3);
		margin-top: 2px;
	}
	.o-const {
		color: var(--o-const) !important;
	}
	.o-log {
		color: var(--o-log) !important;
	}
	.o-lin {
		color: var(--o-lin) !important;
	}
	.o-nlogn {
		color: var(--o-nlogn) !important;
	}
	.o-bad {
		color: var(--o-bad) !important;
	}
	.space {
		display: flex;
		gap: 10px;
		align-items: baseline;
		font-size: 14px;
		color: var(--ink-2);
	}
	.space span {
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ink-3);
		font-weight: 700;
	}
	.note {
		margin: 0;
		font-size: 12.5px;
		color: var(--ink-3);
	}
	.callout {
		border-radius: 12px;
		padding: 11px 14px;
		border: 1px solid var(--c-line);
		background: var(--c-bg);
		font-size: 14px;
		line-height: 1.55;
		color: var(--ink-1);
	}
	.callout strong {
		display: block;
		font-size: 12px;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--c-ink);
		margin-bottom: 3px;
	}
	.callout p {
		margin: 0;
		color: var(--ink-2);
	}
	.c-info {
		--c-line: var(--tone-active-line);
		--c-bg: var(--tone-active-bg);
		--c-ink: var(--tone-active);
	}
	.c-warn {
		--c-line: var(--tone-warn-line);
		--c-bg: var(--tone-warn-bg);
		--c-ink: var(--tone-warn);
	}
	.c-tip {
		--c-line: var(--tone-found-line);
		--c-bg: var(--tone-found-bg);
		--c-ink: var(--tone-found);
	}
	.c-key {
		--c-line: var(--tone-new-line);
		--c-bg: var(--tone-new-bg);
		--c-ink: var(--tone-new);
	}
	.snippet {
		margin: 0;
		border: 1px solid var(--line);
		border-radius: 12px;
		overflow: hidden;
		background: var(--code-bg);
	}
	.snippet figcaption {
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--ink-3);
		padding: 7px 12px;
		border-bottom: 1px solid var(--line);
		font-weight: 700;
	}
	.snippet pre {
		margin: 0;
		padding: 10px 14px;
		overflow-x: auto;
		font-size: 13px;
		line-height: 1.55;
		color: var(--ink-1);
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
		gap: 10px;
	}
	.card {
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 12px 14px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.card h5 {
		margin: 0;
		font-size: 14.5px;
		color: var(--ink-1);
	}
	.card p {
		margin: 0;
		font-size: 13.5px;
		line-height: 1.5;
		color: var(--ink-2);
	}
	.tag {
		align-self: flex-start;
		font-size: 10.5px;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--accent);
		background: var(--tone-active-bg);
		padding: 2px 7px;
		border-radius: 5px;
	}
	.facts {
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: f;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
	}
	.facts li {
		counter-increment: f;
		position: relative;
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 12px 14px 12px 46px;
		font-size: 14px;
		line-height: 1.5;
		color: var(--ink-2);
	}
	.facts li::before {
		content: counter(f, decimal-leading-zero);
		position: absolute;
		left: 14px;
		top: 12px;
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 700;
		color: var(--accent);
	}
	.badges {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 5px 10px;
		border-radius: 8px;
		background: var(--surface-2);
		border: 1px solid var(--line);
		font-size: 12px;
		color: var(--ink-3);
		font-weight: 600;
	}
	.badge b {
		font-family: var(--font-mono);
		font-size: 13px;
		color: var(--ink-1);
	}
	:global(code) {
		font-family: var(--font-mono);
		font-size: 0.9em;
	}
	p :global(code),
	li :global(code),
	dd :global(code),
	td :global(code) {
		background: var(--surface-3);
		border: 1px solid var(--line);
		padding: 0 5px;
		border-radius: 5px;
		color: var(--ink-1);
	}
	:global(mark) {
		background: var(--tone-compare-bg);
		color: var(--ink-1);
		padding: 0 3px;
		border-radius: 3px;
	}
	@media (max-width: 860px) {
		.cards,
		.facts {
			grid-template-columns: 1fr;
		}
		.defs {
			grid-template-columns: 1fr;
			gap: 2px;
		}
		.defs dd {
			margin-bottom: 8px;
		}
	}
</style>
