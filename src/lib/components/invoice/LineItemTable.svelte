<script lang="ts">
	import type { Client } from '$lib/types';
	import { invoice } from '$lib/state/invoice.svelte';
	import { clientTotal, formatCurrency } from '$lib/utils/format';

	interface Props {
		client: Client;
	}

	let { client }: Props = $props();

	const total = $derived(clientTotal(client));

	function removeItem(itemId: string) {
		invoice.removeLineItem(client.id, itemId);
	}
</script>

<div class="card anim">
	<div class="card-head">
		<h2 class="card-title">Line Items</h2>
	</div>

	{#if client.items.length === 0}
		<div class="empty-items">No items yet — add your first line item above.</div>
	{:else}
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th scope="col">Description</th>
						<th scope="col" class="r">Unit price</th>
						<th scope="col" class="c">Qty</th>
						<th scope="col" class="r">Subtotal</th>
						<th scope="col"><span class="sr-only">Actions</span></th>
					</tr>
				</thead>
				<tbody>
					{#each client.items as item (item.id)}
						<tr>
							<td>{item.name}</td>
							<td class="r muted">{formatCurrency(item.price)}</td>
							<td class="c"><span class="qty-b">{item.qty}</span></td>
							<td class="r subtotal">{formatCurrency(item.price * item.qty)}</td>
							<td class="action">
								<button
									type="button"
									class="del-btn"
									aria-label="Remove {item.name}"
									onclick={() => removeItem(item.id)}
								>
									×
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
				<tfoot>
					<tr>
						<td colspan="3" class="tf-label">Total due</td>
						<td class="r tf-total">{formatCurrency(total)}</td>
						<td></td>
					</tr>
				</tfoot>
			</table>
		</div>
	{/if}
</div>

<style>
	.table-wrap {
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		min-width: 480px;
	}

	thead {
		background: var(--bg);
	}

	th {
		padding: 10px 16px;
		text-align: left;
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text3);
		border-bottom: 1px solid var(--border);
	}

	th.r,
	td.r {
		text-align: right;
	}

	th.c,
	td.c {
		text-align: center;
	}

	td {
		padding: 13px 16px;
		font-size: 0.875rem;
		border-bottom: 1px solid var(--border);
		vertical-align: middle;
	}

	td.muted {
		color: var(--text2);
	}

	td.subtotal {
		font-weight: 500;
	}

	td.action {
		text-align: right;
	}

	tbody tr:last-child td {
		border-bottom: none;
	}

	tbody tr:hover {
		background: var(--bg);
	}

	.qty-b {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: var(--surface2);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 2px 10px;
		font-size: 0.8rem;
		min-width: 36px;
		color: var(--text2);
	}

	.del-btn {
		background: none;
		border: none;
		color: var(--text3);
		cursor: pointer;
		padding: 4px;
		border-radius: 4px;
		font-size: 0.8rem;
		transition: all 0.1s;
	}

	.del-btn:hover {
		background: var(--red-bg);
		color: var(--red);
	}

	tfoot td {
		border-top: 2px solid var(--border);
		border-bottom: none !important;
		padding: 16px;
	}

	.tf-label {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text2);
	}

	.tf-total {
		font-family: 'Syne', sans-serif;
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--accent);
	}

	.empty-items {
		padding: 3rem;
		text-align: center;
		color: var(--text3);
		font-size: 0.875rem;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
</style>
