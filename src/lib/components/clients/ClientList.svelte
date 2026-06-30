<script lang="ts">
	import type { Client } from '$lib/types';
	import { invoice } from '$lib/state/invoice.svelte';
	import { clientTotal, formatCurrency, initials } from '$lib/utils/format';

	interface Props {
		clients: Client[];
		activeClientId: string | null;
	}

	let { clients, activeClientId }: Props = $props();

	function selectClient(id: string) {
		invoice.selectClient(id);
	}

	function removeClient(event: MouseEvent, id: string) {
		event.stopPropagation();
		invoice.removeClient(id);
	}
</script>

<div class="client-scroll" role="list" aria-label="All clients">
	{#if clients.length === 0}
		<div class="empty-list">No clients yet</div>
	{:else}
		{#each clients as client (client.id)}
			<div class="client-entry" class:active={client.id === activeClientId} role="listitem">
				<button type="button" class="client-select" onclick={() => selectClient(client.id)}>
					<div class="c-av" aria-hidden="true">{initials(client.name)}</div>
					<div class="c-info">
						<div class="c-name">{client.name}</div>
						<div class="c-meta">
							{client.items.length} item{client.items.length !== 1 ? 's' : ''}
						</div>
					</div>
					<div class="c-amount">{formatCurrency(clientTotal(client))}</div>
				</button>
				<button
					type="button"
					class="c-rm"
					aria-label="Remove {client.name}"
					onclick={(event) => removeClient(event, client.id)}
				>
					×
				</button>
			</div>
		{/each}
	{/if}
</div>

<style>
	.client-scroll {
		max-height: 360px;
		overflow-y: auto;
	}

	.client-entry {
		display: flex;
		align-items: center;
		border-bottom: 1px solid var(--border);
		transition: background 0.1s;
		gap: 0;
	}

	.client-entry:last-child {
		border-bottom: none;
	}

	.client-select {
		display: flex;
		align-items: center;
		flex: 1;
		min-width: 0;
		padding: 11px 0 11px 1.4rem;
		cursor: pointer;
		border: none;
		background: transparent;
		text-align: left;
		font: inherit;
		color: inherit;
		gap: 12px;
	}

	.client-select:hover,
	.client-select:focus-visible {
		outline: none;
	}

	.client-entry:hover,
	.client-entry:focus-within {
		background: var(--bg);
	}

	.client-entry.active {
		background: var(--accent-light);
	}

	.c-av {
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background: var(--accent-light);
		color: var(--accent);
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 0.78rem;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.client-entry.active .c-av {
		background: var(--accent);
		color: #fff;
	}

	.c-info {
		flex: 1;
		min-width: 0;
	}

	.c-name {
		font-size: 0.875rem;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.c-meta {
		font-size: 0.72rem;
		color: var(--text3);
		margin-top: 1px;
	}

	.c-amount {
		font-family: 'Syne', sans-serif;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text2);
		flex-shrink: 0;
	}

	.client-entry.active .c-amount {
		color: var(--accent);
	}

	.c-rm {
		background: none;
		border: none;
		color: var(--text3);
		cursor: pointer;
		font-size: 0.75rem;
		padding: 11px 1.4rem 11px 5px;
		border-radius: 4px;
		transition: all 0.1s;
		flex-shrink: 0;
	}

	.c-rm:hover {
		background: var(--red-bg);
		color: var(--red);
	}
</style>
