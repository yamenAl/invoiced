import type { StoredUser } from '$lib/types';

export async function hashPassword(password: string): Promise<string> {
	const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
	return Array.from(new Uint8Array(buffer))
		.map((byte) => byte.toString(16).padStart(2, '0'))
		.join('');
}

export function getUsers(): Record<string, StoredUser> {
	try {
		return JSON.parse(localStorage.getItem('inv_users') || '{}');
	} catch {
		return {};
	}
}

export function saveUsers(users: Record<string, StoredUser>): void {
	localStorage.setItem('inv_users', JSON.stringify(users));
}

export function userDataKey(username: string): string {
	return `inv_data_${username.toLowerCase()}`;
}
