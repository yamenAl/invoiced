<script lang="ts">
	import type { Client } from '$lib/types';
	import { invoice } from '$lib/state/invoice.svelte';
	import { clientTotal, formatCurrency, grandTotal } from '$lib/utils/format';

	interface Props {
		clients: Client[];
	}

	let { clients }: Props = $props();

	const ranked = $derived(
		[...clients]
			.map((client) => ({ ...client, total: clientTotal(client) }))
			.sort((a, b) => b.total - a.total)
	);

	const maxTotal = $derived(ranked[0]?.total ?? 1);

	function selectClient(id: string) {
		invoice.selectClient(id);
	}
</script>

{#if clients.length > 0}
	<section class="card anim" aria-labelledby="ranking-title">
		<div class="card-head">
			<h2 id="ranking-title" class="card-title">Client Ranking</h2>
		</div>

		{#each ranked as client, index (client.id)}
			<button
				type="button"
				class="rank-row"
				class:gold={index === 0}
				onclick={() => selectClient(client.id)}
			>
				<div class="rank-num" aria-hidden="true">{index === 0 ? '★' : index + 1}</div>
				<div class="rank-info">
					<div class="rank-name">{client.name}</div>
					<div class="rank-sub">
						{client.items.length} item{client.items.length !== 1 ? 's' : ''}
					</div>
				</div>
				<div class="bar-wrap" aria-hidden="true">
					<div
						class="bar-fill"
						style:width="{maxTotal > 0 ? ((client.total / maxTotal) * 100).toFixed(1) : 0}%"
					></div>
				</div>
				<div class="rank-amount">{formatCurrency(client.total)}</div>
			</button>
		{/each}

		<div class="sum-footer">
			<div class="sum-label">Grand total</div>
			<div class="sum-total">{formatCurrency(grandTotal(clients))}</div>
		</div>
	</section>
{/if}

<style>
	.rank-row {
		display: grid;
		grid-template-columns: 36px 1fr 100px 100px;
		align-items: center;
		gap: 1rem;
		padding: 13px 1.4rem;
		border: none;
		border-bottom: 1px solid var(--border);
		background: var(--surface);
		width: 100%;
		text-align: left;
		font: inherit;
		color: inherit;
		cursor: pointer;
		transition: background 0.1s;
	}

	.rank-row:last-of-type {
		border-bottom: none;
	}

	.rank-row:hover,
	.rank-row:focus-visible {
		background: var(--bg);
		outline: none;
	}

	.rank-row.gold {
		background: #fffbf0;
	}

	.rank-num {
		font-family: 'Syne', sans-serif;
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--text3);
		text-align: center;
	}

	.rank-row.gold .rank-num {
		color: #c78b00;
	}

	.rank-info {
		min-width: 0;
	}

	.rank-name {
		font-size: 0.875rem;
		font-weight: 500;
	}

	.rank-sub {
		font-size: 0.72rem;
		color: var(--text3);
		margin-top: 2px;
	}

	.bar-wrap {
		height: 4px;
		background: var(--border);
		border-radius: 99px;
		overflow: hidden;
	}

	.bar-fill {
		height: 100%;
		border-radius: 99px;
		background: var(--accent);
		transition: width 0.4s;
	}

	.rank-row.gold .bar-fill {
		background: #eab308;
	}

	.rank-amount {
		font-family: 'Syne', sans-serif;
		font-size: 0.85rem;
		font-weight: 600;
		text-align: right;
	}

	.sum-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 14px 1.4rem;
		background: var(--bg);
		border-top: 1px solid var(--border);
	}

	.sum-label {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text3);
	}

	.sum-total {
		font-family: 'Syne', sans-serif;
		font-size: 1.3rem;
		font-weight: 700;
	}

	@media (max-width: 639px) {
		.rank-row {
			grid-template-columns: 28px 1fr auto;
			grid-template-rows: auto auto;
		}

		.bar-wrap {
			grid-column: 2 / -1;
		}
	}
</style>
