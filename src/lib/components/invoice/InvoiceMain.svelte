<script lang="ts">
	import ClientHero from '$lib/components/invoice/ClientHero.svelte';
	import ClientRanking from '$lib/components/invoice/ClientRanking.svelte';
	import LineItemForm from '$lib/components/invoice/LineItemForm.svelte';
	import LineItemTable from '$lib/components/invoice/LineItemTable.svelte';
	import NoClientSelected from '$lib/components/invoice/NoClientSelected.svelte';
	import { invoice } from '$lib/state/invoice.svelte';

	const activeClient = $derived(
		invoice.clients.find((client) => client.id === invoice.activeClientId) ?? null
	);
</script>

{#if activeClient}
	<ClientHero client={activeClient} />
	<LineItemForm />
	<LineItemTable client={activeClient} />
{:else}
	<NoClientSelected hasClients={invoice.clients.length > 0} />
{/if}

<ClientRanking clients={invoice.clients} />
