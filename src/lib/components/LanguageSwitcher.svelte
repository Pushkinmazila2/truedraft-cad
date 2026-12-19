<script lang="ts">
	import { getLocale, setLocale, SUPPORTED_LOCALES, t } from '#lib/i18n/index.svelte.js';

	let { compact = false }: { compact?: boolean } = $props();
	let activeLocale = $derived(getLocale());
</script>

<div
	class="td-lang-switch"
	class:compact
	role="group"
	aria-label={t('common.language')}
>
	{#each SUPPORTED_LOCALES as opt}
		<button
			type="button"
			class="td-lang-btn"
			class:active={activeLocale === opt.code}
			title={opt.nativeLabel}
			aria-pressed={activeLocale === opt.code}
			onclick={() => setLocale(opt.code)}
		>
			{opt.shortLabel}
		</button>
	{/each}
</div>

<style>
	.td-lang-switch {
		display: inline-flex;
		align-items: center;
		background: #f1f4f8;
		border: 1px solid var(--td-line, #d7dde5);
		border-radius: 6px;
		padding: 2px;
		gap: 2px;
		flex-shrink: 0;
	}

	.td-lang-btn {
		border: none;
		background: transparent;
		color: var(--td-ink-secondary, #4b5563);
		font-family: var(--font-mono, monospace);
		font-size: 11px;
		font-weight: 600;
		line-height: 1;
		padding: 5px 7px;
		border-radius: 4px;
		cursor: pointer;
		transition: background 0.12s ease, color 0.12s ease;
	}

	.td-lang-switch.compact .td-lang-btn {
		font-size: 10.5px;
		padding: 4px 6px;
	}

	.td-lang-btn:hover {
		color: var(--td-ink, #111418);
	}

	.td-lang-btn.active {
		background: #ffffff;
		color: var(--td-ink, #111418);
		box-shadow: 0 1px 2px rgba(17, 20, 24, 0.08);
	}
</style>
