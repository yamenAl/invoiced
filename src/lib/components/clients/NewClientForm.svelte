<script lang="ts">
	import { invoice } from '$lib/state/invoice.svelte';

	let clientName = $state('');

	function submit() {
		invoice.addClient(clientName);
		clientName = '';
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') submit();
	}
</script>

<div class="card">
	<div class="card-head">
		<h2 class="card-title">New Client</h2>
	</div>
	<div class="card-body">
		<div class="field">
			<label for="new-client-name">Client name</label>
			<input
				id="new-client-name"
				type="text"
				bind:value={clientName}
				placeholder="e.g. Acme Corp"
				onkeydown={handleKeydown}
			/>
		</div>
		<button type="button" class="btn btn-primary btn-full" onclick={submit}>+ Add Client</button>
	</div>
</div>
