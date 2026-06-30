<script lang="ts">
	import ClientList from '$lib/components/clients/ClientList.svelte';
	import NewClientForm from '$lib/components/clients/NewClientForm.svelte';
	import SaveIndicator from '$lib/components/clients/SaveIndicator.svelte';
	import { invoice } from '$lib/state/invoice.svelte';
</script>

<aside aria-label="Client management">
	<div class="sidebar-stack">
		<NewClientForm />

		<div class="card">
			<div class="card-head">
				<h2 class="card-title">All Clients</h2>
				<SaveIndicator />
			</div>
			<ClientList clients={invoice.clients} activeClientId={invoice.activeClientId} />
		</div>
	</div>
</aside>

<style>
	.sidebar-stack {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
</style>
