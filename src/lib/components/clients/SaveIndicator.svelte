<script lang="ts">
	import { invoice } from '$lib/state/invoice.svelte';

	const isSaved = $derived(!invoice.isSaving);
</script>

<div class="save-ind" aria-live="polite">
	<div class="save-dot" class:ok={isSaved}></div>
	<span>{isSaved ? 'Saved' : 'Saving…'}</span>
</div>

<style>
	.save-ind {
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 0.72rem;
		color: var(--text3);
	}

	.save-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--text3);
		transition: background 0.3s;
	}

	.save-dot.ok {
		background: var(--green);
	}
</style>
