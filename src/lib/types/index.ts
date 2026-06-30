export interface LineItem {
	id: string;
	name: string;
	price: number;
	qty: number;
}

export interface Client {
	id: string;
	name: string;
	items: LineItem[];
}

export interface SessionUser {
	username: string;
	displayName: string;
}

export interface StoredUser {
	hash: string;
	displayName: string;
}

export interface UserData {
	clients: Client[];
	active: string | null;
}
