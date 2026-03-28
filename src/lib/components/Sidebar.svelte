<script>
	export let currentPage = 'dashboard';
	export let navigate = (page) => {};

	const navItems = [
		{ section: 'Overview', items: [{ id: 'dashboard', label: 'Dashboard', icon: '⊞' }] },
		{
			section: 'Management',
			items: [
				{ id: 'accounts', label: 'Netflix Accounts', icon: '📦' },
				{ id: 'customers', label: 'Customers', icon: '👥' }
			]
		},
		{
			section: 'Finance',
			items: [
				{ id: 'payments', label: 'Payments', icon: '💳' },
				{ id: 'profitability', label: 'Profitability', icon: '📈' }
			]
		},
		{
			section: 'Tools',
			items: [
				{ id: 'notifications', label: 'Notifications', icon: '🔔' },
				{ id: 'optimization', label: 'Optimization', icon: '⚙️' },
				{ id: 'logs', label: 'Activity Logs', icon: '📋' },
				{ id: 'whatsapp', label: 'WhatsApp Engine', icon: '💬' }
			]
		}
	];
</script>

<aside class="sidebar">
	<div class="sidebar-logo">
		<div class="brand">FlixFlowBz</div>
		<div class="tagline">Netflix Account Manager</div>
	</div>
	<nav class="nav">
		{#each navItems as group}
			<div class="nav-section">{group.section}</div>
			{#each group.items as item}
				<button
					class="nav-item"
					class:active={currentPage === item.id}
					onclick={() => navigate(item.id)}
				>
					<span class="nav-icon">{item.icon}</span>
					{item.label}
				</button>
			{/each}
		{/each}
	</nav>
	<div class="sidebar-footer">
		<div class="admin-chip">
			<div class="admin-avatar">A</div>
			<div class="admin-info">
				<div class="name">Admin User</div>
				<div class="role">Super Admin</div>
			</div>
		</div>
	</div>
</aside>

<style>
	.sidebar {
		width: var(--sidebar);
		background: var(--surface);
		border-right: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		z-index: 100;
	}

	.sidebar-logo {
		padding: 20px 20px 16px;
		border-bottom: 1px solid var(--border);
	}

	.brand {
		font-family: var(--font-head);
		font-size: 18px;
		font-weight: 700;
		color: var(--red);
		letter-spacing: -0.5px;
	}

	.tagline {
		font-size: 11px;
		color: var(--text3);
		margin-top: 2px;
	}

	.nav {
		flex: 1;
		padding: 12px 0;
		overflow-y: auto;
	}

	.nav-section {
		padding: 8px 16px 4px;
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 1px;
		color: var(--text3);
		text-transform: uppercase;
	}

	.nav-item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 9px 16px;
		cursor: pointer;
		border-radius: 0;
		transition: all 0.15s;
		color: var(--text2);
		font-size: 13px;
		border-left: 2px solid transparent;
		margin: 1px 0;
		text-decoration: none;
		background: none;
		border: none;
		font-family: inherit;
		width: 100%;
		text-align: left;
	}

	.nav-item:hover {
		background: var(--surface2);
		color: var(--text);
	}

	.nav-item.active {
		background: rgba(229, 9, 20, 0.1);
		color: var(--red);
		border-left-color: var(--red);
		font-weight: 500;
	}

	.nav-icon {
		width: 16px;
		height: 16px;
		flex-shrink: 0;
		font-size: 14px;
	}

	.sidebar-footer {
		padding: 16px;
		border-top: 1px solid var(--border);
	}

	.admin-chip {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.admin-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--red);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		font-weight: 700;
		font-family: var(--font-head);
	}

	.admin-info .name {
		font-size: 13px;
		font-weight: 500;
	}

	.admin-info .role {
		font-size: 11px;
		color: var(--text3);
	}
</style>
