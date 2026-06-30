<script lang="ts">
	import { onMount } from 'svelte';
	import AuthOverlay from '$lib/components/auth/AuthOverlay.svelte';
	import ClientSidebar from '$lib/components/clients/ClientSidebar.svelte';
	import AppNav from '$lib/components/layout/AppNav.svelte';
	import InvoiceMain from '$lib/components/invoice/InvoiceMain.svelte';
	import { invoice } from '$lib/state/invoice.svelte';

	onMount(() => {
		invoice.init();
	});
</script>

<svelte:head>
	<title>Invoiced</title>
</svelte:head>

{#if !invoice.isReady}
	<div class="loading-screen" aria-live="polite">Loading…</div>
{:else if !invoice.currentUser}
	<AuthOverlay />
{:else}
	<div class="app-shell">
		<AppNav />
		<div class="wrapper">
			<ClientSidebar />
			<main class="main">
				<InvoiceMain />
			</main>
		</div>
	</div>
{/if}

<style>
	.loading-screen {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text3);
		font-size: 0.875rem;
	}

	.wrapper {
		max-width: 1180px;
		margin: 0 auto;
		padding: 1.25rem 1rem 3rem;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		align-items: start;
	}

	.main {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		min-width: 0;
	}

	@media (min-width: 900px) {
		.wrapper {
			grid-template-columns: 300px 1fr;
			padding: 2rem 2rem 4rem;
			gap: 1.5rem;
		}
	}
</style>
