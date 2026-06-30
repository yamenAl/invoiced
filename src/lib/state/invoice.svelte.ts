import { browser } from '$app/environment';
import type { Client, SessionUser } from '$lib/types';
import { getUsers, hashPassword, saveUsers, userDataKey } from '$lib/utils/auth';
import { uid } from '$lib/utils/format';

class InvoiceState {
	currentUser = $state<SessionUser | null>(null);
	clients = $state<Client[]>([]);
	activeClientId = $state<string | null>(null);
	isSignup = $state(false);
	authError = $state('');
	isAuthLoading = $state(false);
	isSaving = $state(false);
	isReady = $state(false);

	private saveTimer: ReturnType<typeof setTimeout> | null = null;

	init(): void {
		if (!browser) return;

		try {
			const session = sessionStorage.getItem('inv_sess');
			if (session) {
				const user = JSON.parse(session) as SessionUser;
				const users = getUsers();
				if (users[user.username]) {
					this.login(user.username, user.displayName);
					return;
				}
			}
		} catch {
			// ignore corrupt session
		}

		this.isReady = true;
	}

	toggleAuthMode(): void {
		this.isSignup = !this.isSignup;
		this.authError = '';
	}

	async handleAuth(username: string, password: string, displayName: string): Promise<void> {
		const normalizedUsername = username.trim().toLowerCase();

		if (!normalizedUsername || !password) {
			this.authError = 'Please fill in all fields.';
			return;
		}

		if (normalizedUsername.length < 3) {
			this.authError = 'Username must be at least 3 characters.';
			return;
		}

		this.isAuthLoading = true;
		this.authError = '';

		const hash = await hashPassword(password);
		const users = getUsers();

		if (this.isSignup) {
			if (!displayName.trim()) {
				this.authError = 'Please enter your name.';
				this.isAuthLoading = false;
				return;
			}

			if (users[normalizedUsername]) {
				this.authError = 'Username taken. Try another.';
				this.isAuthLoading = false;
				return;
			}

			if (password.length < 6) {
				this.authError = 'Password must be at least 6 characters.';
				this.isAuthLoading = false;
				return;
			}

			users[normalizedUsername] = { hash, displayName: displayName.trim() };
			saveUsers(users);
			this.login(normalizedUsername, displayName.trim());
		} else {
			if (!users[normalizedUsername]) {
				this.authError = 'No account found. Create one first.';
				this.isAuthLoading = false;
				return;
			}

			if (users[normalizedUsername].hash !== hash) {
				this.authError = 'Incorrect password. Try again.';
				this.isAuthLoading = false;
				return;
			}

			this.login(normalizedUsername, users[normalizedUsername].displayName);
		}

		this.isAuthLoading = false;
	}

	login(username: string, displayName: string): void {
		this.currentUser = { username, displayName };
		sessionStorage.setItem('inv_sess', JSON.stringify(this.currentUser));
		this.loadData();
		this.isReady = true;
	}

	logout(): void {
		sessionStorage.removeItem('inv_sess');
		this.currentUser = null;
		this.clients = [];
		this.activeClientId = null;
		this.authError = '';
		this.isAuthLoading = false;
	}

	loadData(): void {
		if (!this.currentUser) return;

		try {
			const raw = localStorage.getItem(userDataKey(this.currentUser.username));
			const data = raw ? JSON.parse(raw) : { clients: [], active: null };
			this.clients = data.clients ?? [];
			this.activeClientId = data.active ?? null;
		} catch {
			this.clients = [];
			this.activeClientId = null;
		}
	}

	scheduleSave(): void {
		if (!this.currentUser) return;

		this.isSaving = true;

		if (this.saveTimer) clearTimeout(this.saveTimer);

		this.saveTimer = setTimeout(() => {
			if (!this.currentUser) return;

			localStorage.setItem(
				userDataKey(this.currentUser.username),
				JSON.stringify({ clients: this.clients, active: this.activeClientId })
			);
			this.isSaving = false;
		}, 600);
	}

	addClient(name: string): void {
		const trimmed = name.trim();
		if (!trimmed) return;

		const client: Client = { id: uid(), name: trimmed, items: [] };
		this.clients = [...this.clients, client];
		this.activeClientId = client.id;
		this.scheduleSave();
	}

	removeClient(id: string): void {
		this.clients = this.clients.filter((client) => client.id !== id);
		if (this.activeClientId === id) {
			this.activeClientId = this.clients[0]?.id ?? null;
		}
		this.scheduleSave();
	}

	selectClient(id: string): void {
		this.activeClientId = id;
		this.scheduleSave();
	}

	addLineItem(name: string, price: number, qty: number): void {
		const client = this.clients.find((entry) => entry.id === this.activeClientId);
		if (!client) return;

		const trimmed = name.trim();
		if (!trimmed || Number.isNaN(price) || Number.isNaN(qty) || price < 0 || qty <= 0) return;

		client.items = [...client.items, { id: uid(), name: trimmed, price, qty }];
		this.clients = [...this.clients];
		this.scheduleSave();
	}

	removeLineItem(clientId: string, itemId: string): void {
		const client = this.clients.find((entry) => entry.id === clientId);
		if (!client) return;

		client.items = client.items.filter((item) => item.id !== itemId);
		this.clients = [...this.clients];
		this.scheduleSave();
	}
}

export const invoice = new InvoiceState();
