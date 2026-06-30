<script lang="ts">
	import type { Client } from '$lib/types';
	import { invoice } from '$lib/state/invoice.svelte';
	import { clientTotal, formatCurrency, initials } from '$lib/utils/format';
	import { exportClientPdf } from '$lib/utils/export-pdf';

	interface Props {
		client: Client;
	}

	let { client }: Props = $props();

	const total = $derived(clientTotal(client));
	const canExport = $derived(client.items.length > 0);

	function handleExport() {
		if (!invoice.currentUser || !canExport) return;
		exportClientPdf(client, invoice.currentUser.displayName);
	}
</script>

<section class="hero anim" aria-labelledby="client-name">
	<div class="hero-left">
		<div class="hero-av" aria-hidden="true">{initials(client.name)}</div>
		<div>
			<h2 id="client-name" class="hero-name">{client.name}</h2>
			<p class="hero-sub">
				{client.items.length} item{client.items.length !== 1 ? 's' : ''} · Invoice
			</p>
		</div>
	</div>
	<div class="hero-right">
		<div class="h-stat">
			<div class="h-stat-val">{client.items.length}</div>
			<div class="h-stat-lbl">Line items</div>
		</div>
		<div class="h-stat">
			<div class="h-stat-val accent">{formatCurrency(total)}</div>
			<div class="h-stat-lbl">Amount due</div>
		</div>
		<button
			type="button"
			class="btn btn-primary export-btn"
			disabled={!canExport}
			title={canExport ? 'Download invoice as PDF' : 'Add line items to export'}
			onclick={handleExport}
		>
			Export PDF
		</button>
	</div>
</section>

<style>
	.hero {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
	}

	.hero-left {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.hero-av {
		width: 52px;
		height: 52px;
		border-radius: 50%;
		background: var(--accent-light);
		color: var(--accent);
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 1rem;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.hero-name {
		font-family: 'Syne', sans-serif;
		font-size: 1.4rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.hero-sub {
		font-size: 0.78rem;
		color: var(--text3);
		margin-top: 2px;
	}

	.hero-right {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 1.25rem;
		width: 100%;
	}

	.export-btn {
		width: 100%;
	}

	.export-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.h-stat {
		text-align: left;
	}

	.h-stat-val {
		font-family: 'Syne', sans-serif;
		font-size: 1.3rem;
		font-weight: 700;
	}

	.h-stat-val.accent {
		color: var(--accent);
	}

	.h-stat-lbl {
		font-size: 0.72rem;
		color: var(--text3);
		margin-top: 2px;
	}

	@media (min-width: 640px) {
		.hero {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			padding: 1.75rem 2rem;
		}

		.hero-right {
			width: auto;
			flex-wrap: nowrap;
			gap: 2rem;
		}

		.export-btn {
			width: auto;
		}

		.h-stat {
			text-align: right;
		}
	}
</style>
