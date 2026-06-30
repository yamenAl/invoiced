<script lang="ts">
	import '$lib/styles/global.css';

	let { children } = $props();
</script>

<svelte:head>
	<meta name="description" content="Manage clients and invoices with Invoiced" />
</svelte:head>

{@render children()}
