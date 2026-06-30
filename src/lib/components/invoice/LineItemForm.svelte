<script lang="ts">
	import { invoice } from '$lib/state/invoice.svelte';

	let description = $state('');
	let unitPrice = $state('');
	let quantity = $state('1');

	function submit() {
		invoice.addLineItem(description, parseFloat(unitPrice), parseFloat(quantity));
		description = '';
		unitPrice = '';
		quantity = '1';
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') submit();
	}
</script>

<div class="card anim">
	<div class="card-head">
		<h2 class="card-title">Add Line Item</h2>
	</div>
	<div class="card-body">
		<form class="add-grid" onsubmit={(event) => (event.preventDefault(), submit())}>
			<div class="field">
				<label for="item-desc">Description</label>
				<input
					id="item-desc"
					type="text"
					bind:value={description}
					placeholder="e.g. Website design"
					onkeydown={handleKeydown}
				/>
			</div>
			<div class="field">
				<label for="item-price">Unit price (€)</label>
				<input
					id="item-price"
					type="number"
					bind:value={unitPrice}
					placeholder="0.00"
					min="0"
					step="0.01"
					onkeydown={handleKeydown}
				/>
			</div>
			<div class="field">
				<label for="item-qty">Qty</label>
				<input
					id="item-qty"
					type="number"
					bind:value={quantity}
					min="0.01"
					step="any"
					onkeydown={handleKeydown}
				/>
			</div>
			<button type="submit" class="btn btn-primary add-btn">Add</button>
		</form>
	</div>
</div>

<style>
	.add-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 10px;
		align-items: end;
	}

	.add-btn {
		width: 100%;
	}

	@media (min-width: 640px) {
		.add-grid {
			grid-template-columns: 1fr 130px 80px auto;
		}

		.add-btn {
			width: auto;
		}
	}
</style>
