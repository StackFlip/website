<script lang="ts">
	interface Props {
		class?: string;
		animateBar?: boolean;
	}

	let { class: className = 'size-8', animateBar = false }: Props = $props();
</script>

<svg viewBox="0 0 512 512" aria-hidden="true" class={className}>
	<rect width="512" height="512" class="fill-brand-pastel dark:fill-brand-night" />
	<rect x="96" y="342" width="320" height="66" rx="33" class="fill-brand-soft dark:fill-brand-deep" />
	<rect x="110" y="262" width="292" height="66" rx="33" class="fill-brand-mid dark:fill-brand-pink" />
	<g transform="rotate(-24 262 150)">
		<rect
			x="126"
			y="117"
			width="272"
			height="66"
			rx="33"
			class={[
				'fill-brand-rose dark:fill-brand-blush',
				animateBar && 'sf-logo-bar'
			]}
		/>
	</g>
</svg>
