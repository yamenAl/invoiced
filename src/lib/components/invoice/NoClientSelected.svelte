<script lang="ts">
	interface Props {
		hasClients: boolean;
	}

	let { hasClients }: Props = $props();
</script>

<section class="no-sel anim" aria-labelledby="no-sel-title">
	<div class="no-sel-icon" aria-hidden="true">→</div>
	<h2 id="no-sel-title" class="no-sel-title">
		{hasClients ? 'Choose a client' : 'Add your first client'}
	</h2>
	<p class="no-sel-sub">
		{hasClients ? 'Click a client to view their invoice' : 'Enter a name in the sidebar'}
	</p>
</section>

<style>
	.no-sel {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 4rem 2rem;
		text-align: center;
		gap: 0.75rem;
	}

	.no-sel-icon {
		width: 52px;
		height: 52px;
		background: var(--accent-light);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--accent);
		font-size: 1.3rem;
		margin-bottom: 0.5rem;
	}

	.no-sel-title {
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 1.1rem;
	}

	.no-sel-sub {
		font-size: 0.85rem;
		color: var(--text3);
	}

	@media (min-width: 768px) {
		.no-sel {
			padding: 5rem 2rem;
		}
	}
</style>
