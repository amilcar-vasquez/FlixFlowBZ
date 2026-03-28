<script>
	export let currentPage = 'dashboard';

	const titles = {
		dashboard: 'Dashboard',
		accounts: 'Netflix Accounts',
		customers: 'Customers',
		payments: 'Payments',
		profitability: 'Profitability',
		notifications: 'Notifications',
		optimization: 'Profit Optimization',
		logs: 'Activity Logs',
		whatsapp: 'WhatsApp Engine'
	};

	let searchQuery = '';
</script>

<div class="topbar">
	<div class="page-title">{titles[currentPage] || 'Dashboard'}</div>
	<div class="topbar-actions">
		<div class="search-box">
			<span style="font-size:14px">🔍</span>
			<input type="text" placeholder="Search..." bind:value={searchQuery} />
		</div>
		<button class="btn-icon" title="Notifications">🔔</button>
		<button class="btn btn-primary btn-sm">+ New</button>
	</div>
</div>

<style>
	.topbar {
		background: var(--surface);
		border-bottom: 1px solid var(--border);
		padding: 0 28px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		position: sticky;
		top: 0;
		z-index: 50;
	}

	.page-title {
		font-family: var(--font-head);
		font-size: 17px;
		font-weight: 600;
	}

	.topbar-actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 8px;
		background: var(--surface2);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 7px 12px;
	}

	.search-box input {
		background: none;
		border: none;
		outline: none;
		color: var(--text);
		font-size: 13px;
		width: 180px;
		font-family: var(--font-body);
	}

	.search-box input::placeholder {
		color: var(--text3);
	}
</style>
