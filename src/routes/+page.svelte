<script lang="ts">
	import { onMount } from 'svelte';
	import { topics, sections } from '#lib/content/index.ts';
	import SlideView from '#lib/deck/SlideView.svelte';
	import Quiz from '#lib/quiz/Quiz.svelte';
	import { fmt } from '#lib/format.ts';

	type Loc = { t: number; s: number } | null;

	function parse(hash: string): Loc {
		const m = hash.replace(/^#\/?/, '').split('/');
		if (!m[0]) return null;
		const t = topics.findIndex((x) => x.id === m[0]);
		if (t < 0) return null;
		const s = Math.max(
			0,
			Math.min(topics[t].slides.length - 1, (parseInt(m[1] ?? '1', 10) || 1) - 1)
		);
		return { t, s };
	}

	const isQuiz = (hash: string) => /^#\/?quiz\/?$/.test(hash);

	let loc = $state<Loc>(parse(location.hash));
	let quiz = $state(isQuiz(location.hash));
	let sidebar = $state(
		typeof matchMedia !== 'undefined' ? matchMedia('(min-width: 1100px)').matches : true
	);
	let help = $state(false);
	let theme = $state<'light' | 'dark' | null>(
		(document.documentElement.dataset.theme as 'light' | 'dark' | undefined) ?? null
	);

	// the router may settle the URL after the component is created
	onMount(() => {
		const t = setTimeout(sync, 0);
		return () => clearTimeout(t);
	});

	const topic = $derived(loc ? topics[loc.t] : null);
	const slide = $derived(topic && loc ? topic.slides[loc.s] : null);
	const totalSlides = topics.reduce((a, t) => a + t.slides.length, 0);
	const globalIndex = $derived.by(() => {
		if (!loc) return 0;
		let n = 0;
		for (let i = 0; i < loc.t; i++) n += topics[i].slides.length;
		return n + loc.s + 1;
	});

	function sync() {
		loc = parse(location.hash);
		quiz = isQuiz(location.hash);
	}

	function go(t: number, s: number) {
		const hash = `#/${topics[t].id}/${s + 1}`;
		if (location.hash !== hash) history.pushState(null, '', hash);
		loc = { t, s };
		quiz = false;
		if (!matchMedia('(min-width: 1100px)').matches) sidebar = false;
	}
	function home() {
		history.pushState(null, '', location.pathname);
		loc = null;
		quiz = false;
	}
	function openQuiz() {
		if (!isQuiz(location.hash)) history.pushState(null, '', '#/quiz');
		loc = null;
		quiz = true;
		if (!matchMedia('(min-width: 1100px)').matches) sidebar = false;
	}
	function openTopic(id: string) {
		const t = topics.findIndex((x) => x.id === id);
		if (t >= 0) go(t, 0);
	}

	const nextLoc = $derived.by<Loc>(() => {
		if (!loc) return { t: 0, s: 0 };
		if (loc.s < topics[loc.t].slides.length - 1) return { t: loc.t, s: loc.s + 1 };
		if (loc.t < topics.length - 1) return { t: loc.t + 1, s: 0 };
		return null;
	});
	const prevLoc = $derived.by<Loc>(() => {
		if (!loc) return null;
		if (loc.s > 0) return { t: loc.t, s: loc.s - 1 };
		if (loc.t > 0) return { t: loc.t - 1, s: topics[loc.t - 1].slides.length - 1 };
		return null;
	});

	function next() {
		if (nextLoc) go(nextLoc.t, nextLoc.s);
	}
	function prev() {
		if (prevLoc) go(prevLoc.t, prevLoc.s);
		else if (loc) home();
	}

	function toggleTheme() {
		const cur = theme ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
		theme = cur === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('dsa-theme', theme);
		} catch {
			/* storage unavailable */
		}
	}

	function onkeydown(e: KeyboardEvent) {
		const el = e.target as HTMLElement | null;
		if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
		if (e.metaKey || e.ctrlKey || e.altKey) return;
		if (help && e.key === 'Escape') {
			help = false;
			return;
		}
		if (quiz) {
			// the quiz handles its own answer / next keys
			if (e.key === '?') help = !help;
			else if (e.key === 'm' || e.key === 'M') sidebar = !sidebar;
			else if (e.key === 't' || e.key === 'T') toggleTheme();
			return;
		}
		if (e.shiftKey && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) return; // stepper
		if (e.key === 'ArrowRight' || e.key === 'PageDown') {
			e.preventDefault();
			next();
		} else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
			e.preventDefault();
			prev();
		} else if (e.key === '?') {
			help = !help;
		} else if (e.key === 'm' || e.key === 'M') {
			sidebar = !sidebar;
		} else if (e.key === 't' || e.key === 'T') {
			toggleTheme();
		} else if (e.key === 'Home' && loc) {
			go(loc.t, 0);
		} else if (e.key === 'Enter' && !loc) {
			go(0, 0);
		}
	}

	const sectionTopics = $derived(
		sections.map((s) => ({
			name: s,
			items: topics.map((t, i) => ({ t, i })).filter((x) => x.t.section === s)
		}))
	);
</script>

<svelte:window {onkeydown} onpopstate={sync} onhashchange={sync} />

<svelte:head>
	<title
		>{quiz
			? 'Practice quiz · DS Visual'
			: topic
				? `${topic.title} · DS Visual`
				: 'DS Visual — data structures, animated'}</title
	>
</svelte:head>

<div class={['app', { open: sidebar }]}>
	<aside class="side" aria-label="Topics">
		<button class="brand" onclick={home}>
			<span class="logo" aria-hidden="true">
				<svg viewBox="0 0 24 24">
					<circle cx="12" cy="5" r="2.6" /><circle cx="6" cy="17" r="2.6" /><circle
						cx="18"
						cy="17"
						r="2.6"
					/><path d="M10.6 7.2 7.3 14.7M13.4 7.2l3.3 7.5" />
				</svg>
			</span>
			<span>DS Visual</span>
		</button>
		<button class={['topic', 'practice', { on: quiz }]} onclick={openQuiz}>
			<span class="num" aria-hidden="true">
				<svg viewBox="0 0 24 24">
					<path d="M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
				</svg>
			</span>
			<span class="tt">Practice quiz</span>
		</button>
		<nav>
			{#each sectionTopics as sec (sec.name)}
				<div class="sec">
					<h3>{sec.name}</h3>
					{#each sec.items as { t, i } (t.id)}
						<button
							class={['topic', { on: loc?.t === i }]}
							onclick={() => go(i, 0)}
							aria-current={loc?.t === i ? 'page' : undefined}
						>
							<span class="num">{String(i + 1).padStart(2, '0')}</span>
							<span class="tt">{t.title}</span>
						</button>
						{#if loc?.t === i}
							<ol class="slides">
								{#each t.slides as s, si (si)}
									<li>
										<button class={{ on: loc.s === si }} onclick={() => go(i, si)}>
											{s.title}
										</button>
									</li>
								{/each}
							</ol>
						{/if}
					{/each}
				</div>
			{/each}
		</nav>
	</aside>

	<div class="main">
		<header class="top">
			<button
				class="iconbtn"
				onclick={() => (sidebar = !sidebar)}
				aria-label="Toggle sidebar (M)"
				title="Toggle sidebar (M)"
			>
				<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
			</button>
			<div class="crumbs">
				{#if quiz}
					<span class="cur">Practice quiz</span>
				{:else if topic}
					<span class="sect">{topic.section}</span>
					<span class="sep">/</span>
					<span class="cur">{topic.title}</span>
				{:else}
					<span class="cur">Course map</span>
				{/if}
			</div>
			<div class="right">
				{#if loc}<span class="counter">{globalIndex}<span> / {totalSlides}</span></span>{/if}
				<button
					class="iconbtn"
					onclick={toggleTheme}
					aria-label="Toggle theme (T)"
					title="Toggle theme (T)"
				>
					<svg viewBox="0 0 24 24">
						<circle cx="12" cy="12" r="4" /><path
							d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
						/>
					</svg>
				</button>
				<button
					class="iconbtn"
					onclick={() => (help = true)}
					aria-label="Keyboard shortcuts (?)"
					title="Keyboard shortcuts (?)"
				>
					<svg viewBox="0 0 24 24">
						<rect x="2.5" y="6" width="19" height="12" rx="2.5" /><path
							d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"
						/>
					</svg>
				</button>
			</div>
		</header>

		{#if quiz}
			<main class="landing">
				<Quiz onopen={openTopic} />
			</main>
		{:else if topic && slide && loc}
			<main class="deck">
				<div class="slidehead">
					<div>
						{#if slide.kicker}<span class="kicker">{slide.kicker}</span>{/if}
						<h1>{slide.title}</h1>
					</div>
					<span class="pos">{loc.s + 1} / {topic.slides.length}</span>
				</div>
				<div class="slidebody">
					{#key `${topic.id}/${loc.s}`}
						<SlideView {slide} />
					{/key}
				</div>
			</main>
			<footer class="foot">
				<button class="nav" onclick={prev} disabled={!prevLoc && !loc}>
					<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
					<span>{prevLoc ? topics[prevLoc.t].slides[prevLoc.s].title : 'Course map'}</span>
				</button>
				<div class="dots" role="group" aria-label="Slides in this topic">
					{#each topic.slides as s, si (si)}
						<button
							class={['dot', { on: si === loc.s, done: si < loc.s }]}
							onclick={() => go(loc!.t, si)}
							aria-label={s.title}
							title={s.title}
						></button>
					{/each}
				</div>
				<button class="nav next" onclick={next} disabled={!nextLoc}>
					<span>
						{#if nextLoc && nextLoc.t !== loc.t}<em>Next topic</em>
							{topics[nextLoc.t].title}{:else if nextLoc}{topics[nextLoc.t].slides[nextLoc.s]
								.title}{:else}End{/if}
					</span>
					<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
				</button>
			</footer>
		{:else}
			<main class="landing">
				<div class="hero">
					<span class="kicker">Data Structures · visual course</span>
					<h1>See how every operation <em>actually</em> works.</h1>
					<p>
						{topics.length} data structures, {totalSlides} slides. Each operation is an animated, step-through
						diagram with its algorithm, time &amp; space complexity, and a playground where you run your
						own keys.
					</p>
					<div class="cta">
						<button class="primary" onclick={() => go(0, 0)}>
							Start from Nodes <kbd>Enter</kbd>
						</button>
						<button class="secondary" onclick={openQuiz}>Practice quiz</button>
						<span class="hint">
							Use <kbd>←</kbd> <kbd>→</kbd> for slides, <kbd>Space</kbd> to play an animation,
							<kbd>?</kbd> for all shortcuts.
						</span>
					</div>
				</div>
				<div class="map">
					{#each sectionTopics as sec (sec.name)}
						<section>
							<h2>{sec.name}</h2>
							<div class="grid">
								{#each sec.items as { t, i } (t.id)}
									<button class="tcard" onclick={() => go(i, 0)}>
										<span class="glyph" aria-hidden="true">{t.glyph}</span>
										<span class="body">
											<span class="row">
												<b>{t.title}</b><span class="n">{String(i + 1).padStart(2, '0')}</span>
											</span>
											<span class="blurb">{@html fmt(t.blurb)}</span>
											<span class="meta">{t.slides.length} slides</span>
										</span>
									</button>
								{/each}
							</div>
						</section>
					{/each}
				</div>
			</main>
		{/if}
	</div>
</div>

{#if help}
	<div class="backdrop" onclick={() => (help = false)} role="presentation"></div>
	<div class="modal" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
		<h2>Keyboard shortcuts</h2>
		<dl>
			<dt><kbd>←</kbd> <kbd>→</kbd></dt>
			<dd>Previous / next slide</dd>
			<dt><kbd>Space</kbd></dt>
			<dd>Play / pause the animation</dd>
			<dt><kbd>,</kbd> <kbd>.</kbd> or <kbd>Shift</kbd>+<kbd>←</kbd><kbd>→</kbd></dt>
			<dd>Step the animation back / forward</dd>
			<dt><kbd>R</kbd></dt>
			<dd>Reset the animation to step 1</dd>
			<dt><kbd>Home</kbd></dt>
			<dd>First slide of the topic</dd>
			<dt><kbd>M</kbd></dt>
			<dd>Toggle the sidebar</dd>
			<dt><kbd>T</kbd></dt>
			<dd>Toggle light / dark theme</dd>
			<dt><kbd>Enter</kbd></dt>
			<dd>Run the primary operation (playground key field)</dd>
		</dl>
		<button class="primary" onclick={() => (help = false)}>Close</button>
	</div>
{/if}

<style>
	.app {
		display: grid;
		grid-template-columns: 0 minmax(0, 1fr);
		height: 100dvh;
		overflow: hidden;
	}
	.app.open {
		grid-template-columns: 272px minmax(0, 1fr);
	}
	.side {
		background: var(--surface-1);
		border-right: 1px solid var(--line);
		overflow: hidden auto;
		display: flex;
		flex-direction: column;
		min-width: 0;
		visibility: hidden;
	}
	.app.open .side {
		visibility: visible;
	}
	.brand {
		all: unset;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 18px 18px 14px;
		font-weight: 800;
		font-size: 16px;
		letter-spacing: -0.01em;
		color: var(--ink-1);
	}
	.logo {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 9px;
		background: var(--accent);
		color: var(--accent-ink);
	}
	.logo svg {
		width: 19px;
		height: 19px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}
	nav {
		padding: 4px 10px 24px;
	}
	.sec h3 {
		font-size: 10.5px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--ink-3);
		margin: 16px 8px 6px;
	}
	.topic {
		all: unset;
		box-sizing: border-box;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
		padding: 7px 8px;
		border-radius: 8px;
		font-size: 14px;
		font-weight: 550;
		color: var(--ink-2);
		transition:
			background-color 140ms ease,
			color 140ms ease;
	}
	.topic .num {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--ink-3);
		width: 18px;
	}
	.topic.on {
		background: var(--tone-active-bg);
		color: var(--ink-1);
	}
	.topic.on .num {
		color: var(--accent);
	}
	@media (hover: hover) and (pointer: fine) {
		.topic:not(.on):hover {
			background: var(--surface-2);
			color: var(--ink-1);
		}
		.slides button:not(.on):hover {
			color: var(--ink-1);
		}
	}
	.slides {
		list-style: none;
		margin: 2px 0 8px 17px;
		padding: 0 0 0 12px;
		border-left: 1px solid var(--line);
	}
	.slides button {
		all: unset;
		box-sizing: border-box;
		cursor: pointer;
		display: block;
		width: 100%;
		padding: 4px 8px;
		font-size: 12.5px;
		color: var(--ink-3);
		border-radius: 6px;
		line-height: 1.35;
	}
	.slides button.on {
		color: var(--accent);
		font-weight: 600;
	}

	.main {
		display: flex;
		flex-direction: column;
		min-width: 0;
		min-height: 0;
	}
	.top {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 18px;
		border-bottom: 1px solid var(--line);
		background: var(--surface-1);
	}
	.crumbs {
		display: flex;
		gap: 8px;
		align-items: baseline;
		font-size: 13.5px;
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.crumbs .sect {
		color: var(--ink-3);
	}
	.crumbs .sep {
		color: var(--line-strong);
	}
	.crumbs .cur {
		font-weight: 650;
	}
	.right {
		margin-left: auto;
		display: flex;
		gap: 6px;
		align-items: center;
	}
	.counter {
		font-family: var(--font-mono);
		font-size: 12.5px;
		font-weight: 700;
		margin-right: 6px;
	}
	.counter span {
		color: var(--ink-3);
		font-weight: 500;
	}
	.iconbtn {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 9px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--ink-2);
		cursor: pointer;
		transition:
			background-color 140ms ease,
			transform 140ms var(--ease-out);
	}
	.iconbtn:active {
		transform: scale(0.95);
	}
	@media (hover: hover) and (pointer: fine) {
		.iconbtn:hover {
			background: var(--surface-3);
			color: var(--ink-1);
		}
	}
	svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.deck {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		padding: 20px 28px 12px;
		gap: 16px;
	}
	.slidehead {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 16px;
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
	h1 {
		margin: 0;
		font-size: clamp(22px, 2.3vw, 30px);
		font-weight: 800;
		letter-spacing: -0.02em;
		line-height: 1.15;
	}
	.pos {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--ink-3);
	}
	.slidebody {
		flex: 1;
		min-height: 0;
	}
	@media (max-width: 980px) {
		.slidebody {
			overflow: auto;
		}
		.counter {
			display: none;
		}
	}

	.foot {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 10px 18px;
		border-top: 1px solid var(--line);
		background: var(--surface-1);
	}
	.nav {
		display: flex;
		align-items: center;
		gap: 8px;
		font: inherit;
		font-size: 13px;
		font-weight: 600;
		color: var(--ink-2);
		background: var(--surface-2);
		border: 1px solid var(--line);
		border-radius: 10px;
		padding: 7px 12px;
		cursor: pointer;
		max-width: 34%;
		transition:
			transform 140ms var(--ease-out),
			background-color 140ms ease;
	}
	.nav span {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.nav em {
		font-style: normal;
		color: var(--accent);
		font-size: 11px;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		margin-right: 4px;
	}
	.nav.next {
		margin-left: auto;
		color: var(--ink-1);
	}
	.nav:active:not(:disabled) {
		transform: scale(0.97);
	}
	.nav:disabled {
		opacity: 0.4;
		cursor: default;
	}
	@media (hover: hover) and (pointer: fine) {
		.nav:hover:not(:disabled) {
			background: var(--surface-3);
		}
	}
	.dots {
		display: flex;
		gap: 6px;
		margin: 0 auto;
		flex-wrap: wrap;
		justify-content: center;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 4px;
		border: 0;
		padding: 0;
		background: var(--surface-3);
		cursor: pointer;
		transition:
			background-color 160ms ease,
			width 200ms var(--ease-out);
	}
	.dot.done {
		background: var(--accent-soft);
	}
	.dot.on {
		background: var(--accent);
		width: 22px;
	}

	/* landing */
	.landing {
		flex: 1;
		overflow: auto;
		padding: 40px clamp(16px, 4vw, 56px) 64px;
	}
	.hero {
		max-width: 860px;
		margin-bottom: 40px;
	}
	.hero h1 {
		font-size: clamp(30px, 4.4vw, 52px);
		line-height: 1.05;
		letter-spacing: -0.035em;
		margin: 6px 0 14px;
	}
	.hero h1 em {
		font-style: normal;
		color: var(--accent);
	}
	.hero p {
		font-size: 17px;
		line-height: 1.6;
		color: var(--ink-2);
		margin: 0 0 22px;
		max-width: 680px;
	}
	.cta {
		display: flex;
		gap: 16px;
		align-items: center;
		flex-wrap: wrap;
	}
	.primary {
		font: inherit;
		font-weight: 700;
		font-size: 14.5px;
		background: var(--accent);
		color: var(--accent-ink);
		border: 0;
		border-radius: 11px;
		padding: 11px 16px;
		cursor: pointer;
		display: inline-flex;
		gap: 10px;
		align-items: center;
		transition: transform 140ms var(--ease-out);
	}
	.primary:active {
		transform: scale(0.97);
	}
	.primary kbd {
		background: rgb(0 0 0 / 0.15);
		border-color: transparent;
		color: inherit;
	}
	.secondary {
		font: inherit;
		font-weight: 700;
		font-size: 14.5px;
		background: var(--surface-2);
		color: var(--ink-1);
		border: 1px solid var(--line-strong);
		border-radius: 11px;
		padding: 10px 16px;
		cursor: pointer;
		transition: transform 140ms var(--ease-out);
	}
	.secondary:active {
		transform: scale(0.97);
	}
	.practice {
		margin: 2px 10px 0;
		width: calc(100% - 20px);
	}
	.practice .num {
		display: grid;
		place-items: center;
	}
	.practice .num svg {
		width: 16px;
		height: 16px;
	}
	.practice.on .num {
		color: var(--accent);
	}
	.hint {
		font-size: 13px;
		color: var(--ink-3);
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
	.map section {
		margin-bottom: 30px;
	}
	.map h2 {
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--ink-3);
		margin: 0 0 12px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
		gap: 12px;
	}
	.tcard {
		all: unset;
		box-sizing: border-box;
		cursor: pointer;
		display: flex;
		gap: 14px;
		padding: 16px;
		border-radius: 14px;
		background: var(--surface-1);
		border: 1px solid var(--line);
		transition:
			border-color 160ms ease,
			transform 160ms var(--ease-out);
	}
	.tcard:active {
		transform: scale(0.98);
	}
	@media (hover: hover) and (pointer: fine) {
		.tcard:hover {
			border-color: var(--accent-soft);
		}
	}
	.glyph {
		flex: none;
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border-radius: 11px;
		background: var(--tone-active-bg);
		color: var(--accent);
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 15px;
	}
	.tcard .body {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}
	.tcard .row {
		display: flex;
		justify-content: space-between;
		gap: 8px;
	}
	.tcard b {
		font-size: 15px;
	}
	.tcard .n {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--ink-3);
	}
	.blurb {
		font-size: 13px;
		line-height: 1.5;
		color: var(--ink-2);
	}
	.meta {
		font-size: 11.5px;
		color: var(--ink-3);
		margin-top: 2px;
	}

	/* modal */
	.backdrop {
		position: fixed;
		inset: 0;
		background: rgb(0 0 0 / 0.45);
		z-index: 10;
		transition: opacity 250ms var(--ease-out);
		@starting-style {
			opacity: 0;
		}
	}
	.modal {
		position: fixed;
		z-index: 11;
		left: 50%;
		top: 50%;
		translate: -50% -50%;
		width: min(480px, calc(100vw - 32px));
		background: var(--surface-1);
		border: 1px solid var(--line-strong);
		border-radius: 16px;
		padding: 22px;
		box-shadow: 0 24px 60px rgb(0 0 0 / 0.35);
		transform-origin: center;
		transition:
			opacity 250ms var(--ease-out),
			transform 250ms var(--ease-out);
		@starting-style {
			opacity: 0;
			transform: scale(0.96);
		}
	}
	.modal h2 {
		margin: 0 0 14px;
		font-size: 18px;
	}
	.modal dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 10px 16px;
		margin: 0 0 18px;
		font-size: 14px;
		align-items: center;
	}
	.modal dt {
		white-space: nowrap;
	}
	.modal dd {
		margin: 0;
		color: var(--ink-2);
	}
	@media (prefers-reduced-motion: reduce) {
		.modal {
			transition: opacity 200ms ease;
			@starting-style {
				transform: none;
			}
		}
	}

	@media (max-width: 1099px) {
		.app,
		.app.open {
			grid-template-columns: minmax(0, 1fr);
		}
		.side {
			position: fixed;
			z-index: 5;
			top: 0;
			bottom: 0;
			left: 0;
			width: 280px;
			box-shadow: 0 0 40px rgb(0 0 0 / 0.4);
			transform: translateX(-100%);
			transition:
				transform 300ms var(--ease-drawer, cubic-bezier(0.32, 0.72, 0, 1)),
				visibility 0s linear 300ms;
		}
		.app.open .side {
			transform: translateX(0);
			transition:
				transform 300ms cubic-bezier(0.32, 0.72, 0, 1),
				visibility 0s;
		}
		.deck {
			padding: 14px 16px 10px;
		}
		.nav span {
			display: none;
		}
	}
	@media (max-width: 1099px) and (prefers-reduced-motion: reduce) {
		.side,
		.app.open .side {
			transition: none;
		}
	}
</style>
