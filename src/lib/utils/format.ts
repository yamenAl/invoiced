import type { Client } from '$lib/types';

export function uid(): string {
	return Math.random().toString(36).slice(2, 9);
}

export function initials(name: string): string {
	return name
		.trim()
		.split(/\s+/)
		.map((word) => word[0])
		.join('')
		.toUpperCase()
		.slice(0, 2);
}

export function formatCurrency(amount: number): string {
	return `€${(+amount).toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	})}`;
}

export function clientTotal(client: Client): number {
	return client.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function grandTotal(clients: Client[]): number {
	return clients.reduce((sum, client) => sum + clientTotal(client), 0);
}

export function totalItems(clients: Client[]): number {
	return clients.reduce((sum, client) => sum + client.items.length, 0);
}
