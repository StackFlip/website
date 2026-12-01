<script lang="ts">
	import StackFlipMark from '$lib/components/StackFlipMark.svelte';
	import ThemeSwitcher from '$lib/components/ThemeSwitcher.svelte';

	const voyagerHighlights = [
		'Windows 7 SP1+',
		'Under 5 MB standalone',
		'Ghostty config',
		'MIT'
	];
</script>

<svelte:head>
	<title>StackFlip — software, flipped</title>
	<meta
		name="description"
		content="StackFlip takes good software and makes it run somewhere new. Home of Voyager7."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="StackFlip" />
	<meta property="og:title" content="StackFlip — software, flipped" />
	<meta
		property="og:description"
		content="We take good software and make it run somewhere new. Home of Voyager7."
	/>
	<meta property="og:url" content="https://stackflip.dev" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="StackFlip — software, flipped" />
	<meta
		name="twitter:description"
		content="We take good software and make it run somewhere new. Home of Voyager7."
	/>
</svelte:head>

<div class="isolate flex min-h-dvh flex-col">
	<header class="pt-8 sm:pt-10">
		<div class="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6">
			<div class="text-base/6">
				<a
					href="/"
					aria-label="Homepage"
					class="sf-logo-trigger sf-press inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-rose dark:focus-visible:outline-brand-blush"
				>
					<StackFlipMark
						animateBar
						class="size-8 shrink-0 rounded-lg ring-1 ring-zinc-950/6 dark:ring-0 dark:inset-ring dark:inset-ring-brand-blush/15"
					/>
					<span class="font-display font-medium tracking-tight text-zinc-950 dark:text-zinc-100">
						StackFlip
					</span>
				</a>
			</div>

			<ThemeSwitcher />
		</div>
	</header>

	<main class="flex-1">
		<section class="pt-14 pb-12 sm:pt-18 sm:pb-14">
			<div class="mx-auto flex max-w-3xl flex-col gap-6 px-6">
				<div class="sf-reveal flex flex-col gap-5 [animation-delay:0ms]">
					<h1
						class="max-w-[24ch] font-display text-4xl font-medium tracking-tight text-balance text-zinc-950 sm:text-5xl md:text-6xl dark:text-zinc-100"
					>
						software,
						<span
							class="rounded-xl bg-brand-pastel px-2 pb-0.5 text-zinc-950 sm:px-2.5 dark:bg-brand-deep/30 dark:text-zinc-100"
							>flipped</span
						>
					</h1>

					<p class="max-w-[48ch] text-lg text-pretty text-zinc-600 dark:text-zinc-400">
						We take good software and make it run somewhere new.
					</p>
				</div>

				<ul
					role="list"
					class="sf-reveal flex flex-wrap items-center gap-2.5 text-base/6 [animation-delay:45ms] sm:text-sm/5"
				>
					<li>
						<a
							href="https://github.com/StackFlip"
							target="_blank"
							rel="noopener noreferrer"
							class="sf-press inline-flex items-center gap-1.5 rounded-full bg-brand-pastel/70 py-1.5 pr-3 pl-2.5 font-medium text-brand-night hover:bg-brand-pastel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose dark:bg-brand-night dark:text-zinc-200 dark:inset-ring dark:inset-ring-brand-blush/14 dark:hover:bg-[#26111D] dark:focus-visible:outline-brand-blush"
						>
							<svg
								viewBox="0 0 16 16"
								aria-hidden="true"
								class="size-4 shrink-0 fill-brand-rose dark:fill-brand-blush"
							>
								<path
									d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
								/>
							</svg>
							<span>GitHub</span>
						</a>
					</li>
					<li>
						<a
							href="https://github.com/MrPancakes39"
							target="_blank"
							rel="noopener noreferrer"
							class="sf-press sf-arrow-trigger inline-flex items-center gap-1.5 rounded-full bg-zinc-950/4 py-1.5 pr-2.5 pl-3 font-medium text-zinc-700 hover:bg-zinc-950/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose dark:bg-brand-night dark:text-zinc-300 dark:inset-ring dark:inset-ring-brand-blush/12 dark:hover:bg-[#26111D] dark:focus-visible:outline-brand-blush"
						>
							<span>@MrPancakes39</span>
							<svg
								viewBox="0 0 16 16"
								aria-hidden="true"
								class="sf-arrow-icon size-4 shrink-0 fill-zinc-500 dark:fill-zinc-400"
							>
								<path
									fill-rule="evenodd"
									d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
									clip-rule="evenodd"
								/>
							</svg>
						</a>
					</li>
				</ul>
			</div>
		</section>

		<section class="border-t border-zinc-950/8 py-10 sm:py-12 dark:border-brand-blush/10">
			<div class="mx-auto flex max-w-3xl flex-col gap-6 px-6">
				<div class="sf-reveal [animation-delay:85ms]">
					<h2
						class="max-w-[40ch] font-display text-2xl font-medium tracking-tight text-balance text-zinc-950 dark:text-zinc-100"
					>
						Software
					</h2>
				</div>

				<div class="flex flex-col gap-4">
					<article
						class="sf-reveal relative overflow-hidden rounded-(--radius) bg-white p-(--padding) shadow-xs ring-1 ring-zinc-950/8 [--padding:--spacing(6)] [--radius:var(--radius-2xl)] [animation-delay:120ms] sm:[--padding:--spacing(8)] dark:bg-brand-night dark:shadow-none dark:ring-0 dark:inset-ring dark:inset-ring-brand-blush/14"
					>
						<svg
							viewBox="0 0 240 160"
							aria-hidden="true"
							class="pointer-events-none absolute -right-5 -bottom-4 h-36 w-52 select-none opacity-40 max-sm:hidden dark:opacity-20"
						>
							<rect
								x="46"
								y="108"
								width="164"
								height="24"
								rx="12"
								class="fill-brand-pastel dark:fill-brand-deep"
							/>
							<rect
								x="64"
								y="76"
								width="146"
								height="24"
								rx="12"
								class="fill-brand-soft/60 dark:fill-brand-pink/55"
							/>
							<g transform="rotate(-18 140 42)">
								<rect
									x="78"
									y="30"
									width="132"
									height="24"
									rx="12"
									class="fill-brand-mid/40 dark:fill-brand-blush/45"
								/>
							</g>
						</svg>

						<div class="relative flex flex-col gap-6">
							<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
								<div class="flex flex-wrap items-center gap-3">
									<h3
										class="font-display text-2xl font-medium tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-100"
									>
										Voyager7
									</h3>
									<div
										class="inline-flex items-center gap-1.5 rounded-full bg-brand-pastel py-0.5 pr-2.5 pl-2 font-mono text-sm/5 font-medium text-brand-rose tabular-nums dark:bg-brand-deep/25 dark:text-brand-blush"
									>
										<span
											class="size-1.5 shrink-0 rounded-full bg-brand-rose dark:bg-brand-pink"
											aria-hidden="true"
										></span>
										<span>v1.0</span>
									</div>
								</div>

								<p class="font-mono text-base/7 text-zinc-500 sm:text-sm/6 dark:text-zinc-400">
									voyager7.stackflip.dev
								</p>
							</div>

							<p class="max-w-[54ch] text-base/7 text-pretty text-zinc-600 dark:text-zinc-400">
								A modern terminal emulator for 64-bit Windows 7 and later, built in Rust on
								libghostty-vt and Direct3D 11.
							</p>

							<ul
								role="list"
								class="grid grid-cols-1 divide-y divide-zinc-950/8 text-base/6 text-zinc-600 sm:flex sm:flex-wrap sm:items-center sm:gap-y-2 sm:divide-y-0 sm:text-sm/5 dark:divide-brand-blush/10 dark:text-zinc-400"
							>
								{#each voyagerHighlights as item, index (item)}
									<li
										class={[
											'py-2 first:pt-0 last:pb-0 sm:py-0',
											index > 0 &&
												'sm:border-l sm:border-zinc-950/10 sm:pl-3 dark:sm:border-brand-blush/15',
											index < voyagerHighlights.length - 1 && 'sm:pr-3'
										]}
									>
										{item}
									</li>
								{/each}
							</ul>

							<div class="flex flex-wrap items-center gap-3 pt-1 text-base/6 sm:text-sm/5">
								<a
									href="https://voyager7.stackflip.dev"
									target="_blank"
									rel="noopener noreferrer"
									class="sf-press sf-arrow-trigger inline-flex items-center gap-1.5 rounded-lg bg-brand-rose py-2.5 pr-2.5 pl-3.5 font-medium text-white ring-1 ring-brand-rose hover:bg-[#C21968] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose sm:py-2 sm:pr-2 sm:pl-3 dark:bg-brand-pink dark:text-brand-night dark:ring-brand-pink dark:hover:bg-brand-blush dark:focus-visible:outline-brand-blush"
								>
									<span>Visit Voyager7</span>
									<svg
										viewBox="0 0 16 16"
										aria-hidden="true"
										class="sf-arrow-icon size-4 shrink-0 fill-white dark:fill-brand-night"
									>
										<path
											fill-rule="evenodd"
											d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
											clip-rule="evenodd"
										/>
									</svg>
								</a>

								<a
									href="https://github.com/StackFlip/Voyager7"
									target="_blank"
									rel="noopener noreferrer"
									class="sf-press inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 font-medium text-zinc-700 ring-1 ring-zinc-950/10 hover:bg-zinc-950/4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose sm:py-2 dark:text-zinc-300 dark:ring-brand-blush/15 dark:hover:bg-brand-blush/8 dark:focus-visible:outline-brand-blush"
								>
									<span>Source on GitHub</span>
								</a>
							</div>
						</div>
					</article>

					<div
						class="sf-reveal flex flex-col gap-1.5 rounded-2xl border border-dashed border-zinc-950/12 bg-zinc-950/2 px-6 py-5 [animation-delay:160ms] sm:px-8 sm:py-6 dark:border-brand-blush/14 dark:bg-brand-night/45"
					>
						<h3
							class="font-display text-lg font-medium tracking-tight text-zinc-700 dark:text-zinc-300"
						>
							More coming soon
						</h3>
						<p class="max-w-[54ch] text-base/7 text-pretty text-zinc-500 sm:text-sm/6 dark:text-zinc-400">
							Repositories open up as each project becomes usable.
						</p>
					</div>
				</div>
			</div>
		</section>
	</main>

	<footer class="border-t border-zinc-950/8 py-10 dark:border-brand-blush/10">
		<div
			class="mx-auto flex max-w-3xl flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="flex items-center gap-2.5 text-base/6 text-zinc-600 sm:text-sm/5 dark:text-zinc-400">
				<StackFlipMark class="size-5 shrink-0 rounded" />
				<p>StackFlip. MIT Licensed.</p>
			</div>

			<ul
				role="list"
				class="flex flex-wrap items-center gap-x-6 gap-y-2 text-base/6 font-normal text-zinc-600 sm:text-sm/5 dark:text-zinc-400"
			>
				<li>
					<a
						href="https://github.com/StackFlip"
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-rose dark:hover:text-zinc-100 dark:focus-visible:outline-brand-blush"
					>
						GitHub
					</a>
				</li>
				<li>
					<a
						href="https://github.com/StackFlip/website/blob/main/LICENSE"
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-rose dark:hover:text-zinc-100 dark:focus-visible:outline-brand-blush"
					>
						License
					</a>
				</li>
			</ul>
		</div>
	</footer>
</div>
