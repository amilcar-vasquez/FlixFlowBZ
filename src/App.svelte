<script>
	import '../src/app.css';
	import Sidebar from './lib/components/Sidebar.svelte';
	import Topbar from './lib/components/Topbar.svelte';
	import { loadAllData } from './lib/store';

	// Pages
	import Dashboard from './routes/+page.svelte';
	import Accounts from './routes/accounts/+page.svelte';
	import Customers from './routes/customers/+page.svelte';
	import Optimization from './routes/optimization/+page.svelte';

	let currentPage = 'dashboard';

	const pages = {
		dashboard: Dashboard,
		accounts: Accounts,
		customers: Customers,
		optimization: Optimization
	};

	$: PageComponent = pages[currentPage] || Dashboard;

	// Handle navigation
	function handleHashChange() {
		const hash = window.location.hash.slice(1) || 'dashboard';
		currentPage = hash;
	}

	function navigate(page) {
		currentPage = page;
		window.location.hash = page;
	}

	// Load data on mount
	let initialized = false;
	if (!initialized) {
		loadAllData();
		initialized = true;
	}

	// Listen for hash changes
	handleHashChange();
	window.addEventListener('hashchange', handleHashChange);
</script>

<div class="layout">
	<Sidebar {currentPage} {navigate} />
	<main class="main">
		<Topbar {currentPage} />
		<div class="content">
			<svelte:component this={PageComponent} />
		</div>
	</main>
</div>

<style>
	.layout {
		display: flex;
		min-height: 100vh;
		background: var(--bg);
	}

	.main {
		margin-left: var(--sidebar);
		flex: 1;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.content {
		padding: 24px 28px;
		flex: 1;
		overflow-y: auto;
	}
</style>
