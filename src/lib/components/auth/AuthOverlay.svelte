<script lang="ts">
	import { invoice } from '$lib/state/invoice.svelte';

	let username = $state('');
	let password = $state('');
	let displayName = $state('');

	function toggleMode() {
		invoice.toggleAuthMode();
		password = '';
	}

	async function submit() {
		await invoice.handleAuth(username, password, displayName);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') submit();
	}
</script>

<div class="auth-overlay" role="dialog" aria-labelledby="auth-title" aria-modal="true">
	<div class="auth-box">
		<div class="auth-top">
			<div class="auth-logo">
				<div class="auth-logo-dot" aria-hidden="true"></div>
				Invoiced
			</div>
			<h1 id="auth-title" class="auth-title">
				{invoice.isSignup ? 'Create account' : 'Welcome back'}
			</h1>
			<p class="auth-sub">
				{invoice.isSignup ? 'Start managing your clients' : 'Sign in to access your invoices'}
			</p>
		</div>

		<form class="auth-body" onsubmit={(event) => (event.preventDefault(), submit())}>
			{#if invoice.authError}
				<div class="auth-error show" role="alert">{invoice.authError}</div>
			{/if}

			{#if invoice.isSignup}
				<div class="field">
					<label for="auth-name">Your name</label>
					<input
						id="auth-name"
						type="text"
						bind:value={displayName}
						placeholder="e.g. John Smith"
						autocomplete="name"
						onkeydown={handleKeydown}
					/>
				</div>
			{/if}

			<div class="field">
				<label for="auth-user">Username</label>
				<input
					id="auth-user"
					type="text"
					bind:value={username}
					placeholder="e.g. john"
					autocomplete="username"
					onkeydown={handleKeydown}
				/>
			</div>

			<div class="field">
				<label for="auth-pass">Password</label>
				<input
					id="auth-pass"
					type="password"
					bind:value={password}
					placeholder="min. 6 characters"
					autocomplete={invoice.isSignup ? 'new-password' : 'current-password'}
					onkeydown={handleKeydown}
				/>
			</div>

			<button type="submit" class="btn btn-primary btn-full" disabled={invoice.isAuthLoading}>
				{invoice.isAuthLoading ? '...' : invoice.isSignup ? 'Create Account' : 'Sign In'}
			</button>

			<div class="auth-divider" aria-hidden="true">
				<hr />
				<span>or</span>
				<hr />
			</div>

			<p class="auth-switch">
				{#if invoice.isSignup}
					Already have an account?
					<button type="button" onclick={toggleMode}>Sign in</button>
				{:else}
					Don't have an account?
					<button type="button" onclick={toggleMode}>Create one</button>
				{/if}
			</p>
		</form>
	</div>
</div>

<style>
	.auth-overlay {
		position: fixed;
		inset: 0;
		z-index: 999;
		background: var(--bg);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
	}

	.auth-box {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 20px;
		box-shadow: var(--shadow-md);
		width: 100%;
		max-width: 420px;
		overflow: hidden;
		animation: slide-up 0.3s ease forwards;
	}

	.auth-top {
		padding: 2.5rem 2.5rem 1.5rem;
		border-bottom: 1px solid var(--border);
	}

	.auth-logo {
		font-family: 'Syne', sans-serif;
		font-weight: 700;
		font-size: 1.3rem;
		color: var(--text);
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 1.75rem;
	}

	.auth-logo-dot {
		width: 9px;
		height: 9px;
		background: var(--accent);
		border-radius: 50%;
	}

	.auth-title {
		font-family: 'Syne', sans-serif;
		font-size: 1.3rem;
		font-weight: 700;
		margin-bottom: 4px;
	}

	.auth-sub {
		font-size: 0.83rem;
		color: var(--text3);
	}

	.auth-body {
		padding: 1.75rem 2.5rem 2.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.auth-error {
		background: var(--red-bg);
		border: 1px solid rgba(220, 38, 38, 0.2);
		border-radius: var(--radius);
		padding: 10px 14px;
		font-size: 0.8rem;
		color: var(--red);
		display: none;
	}

	.auth-error.show {
		display: block;
	}

	.auth-divider {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.auth-divider hr {
		flex: 1;
		border: none;
		border-top: 1px solid var(--border);
	}

	.auth-divider span {
		font-size: 0.72rem;
		color: var(--text3);
	}

	.auth-switch {
		text-align: center;
		font-size: 0.8rem;
		color: var(--text3);
	}

	.auth-switch button {
		background: none;
		border: none;
		color: var(--accent);
		font-size: 0.8rem;
		cursor: pointer;
		font-weight: 500;
		padding: 0;
	}

	.auth-switch button:hover {
		text-decoration: underline;
	}
</style>
