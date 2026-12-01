<script lang="ts">
	import { onMount } from 'svelte';
	import {
		applyTheme,
		persistTheme,
		readStoredTheme,
		type ThemePreference
	} from '$lib/theme';

	const options: { value: ThemePreference; label: string }[] = [
		{ value: 'system', label: 'System theme' },
		{ value: 'light', label: 'Light theme' },
		{ value: 'dark', label: 'Dark theme' }
	];

	let preference = $state<ThemePreference>('system');
	let mounted = $state(false);

	const activeIndex = $derived(options.findIndex((option) => option.value === preference));

	function selectTheme(next: ThemePreference) {
		preference = next;
		persistTheme(next);
		applyTheme(next);
	}

	onMount(() => {
		preference = readStoredTheme();
		applyTheme(preference);
		mounted = true;

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleChange = () => {
			if (preference === 'system') {
				applyTheme('system');
			}
		};

		mediaQuery.addEventListener('change', handleChange);
		return () => mediaQuery.removeEventListener('change', handleChange);
	});
</script>

<div
	role="radiogroup"
	aria-label="Color theme"
	class="relative grid grid-cols-3 rounded-full bg-zinc-950/4 p-(--padding) ring-1 ring-zinc-950/8 [--padding:--spacing(0.75)] dark:bg-brand-night dark:ring-0 dark:inset-ring dark:inset-ring-brand-blush/14"
>
	<div
		aria-hidden="true"
		class={[
			'pointer-events-none absolute top-(--padding) bottom-(--padding) left-(--padding) w-[calc((100%-var(--padding)*2)/3)] translate-x-(--thumb-x) rounded-full bg-white shadow-xs ring-1 ring-zinc-950/6 dark:bg-brand-deep/35 dark:shadow-none dark:ring-0 dark:inset-ring dark:inset-ring-brand-blush/15',
			mounted && 'transition-transform duration-180 ease-out-expo motion-reduce:transition-none'
		]}
		style="--thumb-x: {activeIndex * 100}%"
	></div>

	{#each options as option (option.value)}
		{@const active = preference === option.value}
		<button
			type="button"
			role="radio"
			aria-checked={active}
			aria-label={option.label}
			title={option.label}
			onclick={() => selectTheme(option.value)}
			class="sf-press relative z-10 flex size-8 sm:size-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose dark:focus-visible:outline-brand-blush"
		>
			<span
				class="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden"
				aria-hidden="true"
			></span>
			{#if option.value === 'system'}
				<svg
					viewBox="0 0 16 16"
					aria-hidden="true"
					class={[
						'size-4 shrink-0',
						active
							? 'fill-zinc-950 dark:fill-brand-pastel'
							: 'fill-zinc-500 hover:fill-zinc-800 dark:fill-zinc-400 dark:hover:fill-zinc-200'
					]}
				>
					<path
						fill-rule="evenodd"
						d="M2 4.25A2.25 2.25 0 0 1 4.25 2h7.5A2.25 2.25 0 0 1 14 4.25v5.5A2.25 2.25 0 0 1 11.75 12h-1.312c.1.128.21.248.328.36a.75.75 0 0 1 .234.545v.345a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-.345a.75.75 0 0 1 .234-.545c.118-.111.228-.232.328-.36H4.25A2.25 2.25 0 0 1 2 9.75v-5.5Zm2.25-.75a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h7.5a.75.75 0 0 0 .75-.75v-4.5a.75.75 0 0 0-.75-.75h-7.5Z"
						clip-rule="evenodd"
					/>
				</svg>
			{:else if option.value === 'light'}
				<svg
					viewBox="0 0 16 16"
					aria-hidden="true"
					class={[
						'size-4 shrink-0',
						active
							? 'fill-brand-rose dark:fill-brand-pastel'
							: 'fill-zinc-500 hover:fill-zinc-800 dark:fill-zinc-400 dark:hover:fill-zinc-200'
					]}
				>
					<path
						d="M8 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 1ZM10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM12.95 4.11a.75.75 0 1 0-1.06-1.06l-1.062 1.06a.75.75 0 0 0 1.061 1.062l1.06-1.061ZM15 8a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 15 8ZM11.89 12.95a.75.75 0 0 0 1.06-1.06l-1.06-1.062a.75.75 0 0 0-1.062 1.061l1.061 1.06ZM8 12a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 12ZM5.172 11.89a.75.75 0 0 0-1.061-1.062L3.05 11.89a.75.75 0 1 0 1.06 1.06l1.06-1.06ZM4 8a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 4 8ZM4.11 5.172A.75.75 0 0 0 5.173 4.11L4.11 3.05a.75.75 0 1 0-1.06 1.06l1.06 1.06Z"
					/>
				</svg>
			{:else}
				<svg
					viewBox="0 0 16 16"
					aria-hidden="true"
					class={[
						'size-4 shrink-0',
						active
							? 'fill-zinc-950 dark:fill-brand-blush'
							: 'fill-zinc-500 hover:fill-zinc-800 dark:fill-zinc-400 dark:hover:fill-zinc-200'
					]}
				>
					<path
						d="M14.438 10.148c.19-.425-.321-.787-.748-.601A5.5 5.5 0 0 1 6.453 2.31c.186-.427-.176-.938-.6-.748a6.501 6.501 0 1 0 8.585 8.586Z"
					/>
				</svg>
			{/if}
		</button>
	{/each}
</div>
