<script lang="ts">
	import { invoice } from '$lib/state/invoice.svelte';
	import { formatCurrency, grandTotal, initials, totalItems } from '$lib/utils/format';

	function logout() {
		invoice.logout();
	}
</script>

<nav aria-label="Main navigation">
	<div class="nav-logo">
		<div class="nav-dot" aria-hidden="true"></div>
		Invoiced
	</div>

	<div class="nav-right">
		<div class="nav-stats" aria-label="Overview statistics">
			<div class="nav-stat">
				<div class="nav-stat-val">{invoice.clients.length}</div>
				<div class="nav-stat-lbl">Clients</div>
			</div>
			<div class="nav-stat">
				<div class="nav-stat-val">{totalItems(invoice.clients)}</div>
				<div class="nav-stat-lbl">Items</div>
			</div>
			<div class="nav-stat">
				<div class="nav-stat-val">{formatCurrency(grandTotal(invoice.clients))}</div>
				<div class="nav-stat-lbl">Revenue</div>
			</div>
		</div>

		{#if invoice.currentUser}
			<div class="user-pill">
				<div class="user-av" aria-hidden="true">{initials(invoice.currentUser.displayName)}</div>
				<span class="user-name">{invoice.currentUser.displayName}</span>
				<button
					class="logout-btn"
					type="button"
					onclick={logout}
					title="Sign out"
					aria-label="Sign out"
				>
					×
				</button>
			</div>
		{/if}
	</div>
</nav>

<style>
	nav {
		background: var(--surface);
		border-bottom: 1px solid var(--border);
		padding: 0 1.25rem;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.nav-logo {
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 1.1rem;
		color: var(--text);
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.nav-dot {
		width: 8px;
		height: 8px;
		background: var(--accent);
		border-radius: 50%;
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.nav-stats {
		display: none;
		align-items: center;
		gap: 2rem;
	}

	.nav-stat {
		text-align: right;
	}

	.nav-stat-val {
		font-family: 'Syne', sans-serif;
		font-size: 0.9rem;
		font-weight: 600;
	}

	.nav-stat-lbl {
		font-size: 0.7rem;
		color: var(--text3);
		margin-top: 1px;
	}

	.user-pill {
		display: flex;
		align-items: center;
		gap: 8px;
		background: var(--surface2);
		border: 1px solid var(--border);
		border-radius: 999px;
		padding: 5px 14px 5px 5px;
		font-size: 0.8rem;
	}

	.user-av {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--accent-light);
		color: var(--accent);
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 0.7rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.user-name {
		font-weight: 500;
		color: var(--text);
		max-width: 120px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.logout-btn {
		background: none;
		border: none;
		color: var(--text3);
		font-size: 0.75rem;
		cursor: pointer;
		margin-left: 4px;
	}

	.logout-btn:hover {
		color: var(--red);
	}

	@media (min-width: 768px) {
		nav {
			padding: 0 2.5rem;
		}

		.nav-right {
			gap: 2rem;
		}

		.nav-stats {
			display: flex;
		}

		.user-name {
			max-width: none;
		}
	}
</style>
