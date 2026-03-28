<script>
	import MetricCard from '$lib/components/MetricCard.svelte';
	import { onMount } from 'svelte';
	import { accounts, customers, metrics } from '$lib/store';
	import Chart from 'chart.js/auto';

	let revenueChart;
	let paymentPieChart;

	onMount(() => {
		// Revenue vs Cost chart
		const ctx1 = document.getElementById('revenueChart');
		if (ctx1) {
			revenueChart = new Chart(ctx1, {
				type: 'bar',
				data: {
					labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
					datasets: [
						{
							label: 'Revenue',
							data: [980, 1020, 1100, 1150, 1205, 1284],
							backgroundColor: '#22c55e88',
							borderColor: '#22c55e',
							borderWidth: 1
						},
						{
							label: 'Cost',
							data: [640, 660, 660, 663, 663, 663],
							backgroundColor: '#ef444488',
							borderColor: '#ef4444',
							borderWidth: 1
						}
					]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: {
						legend: { labels: { color: '#aaa', font: { size: 11 } } }
					},
					scales: {
						x: { ticks: { color: '#666' }, grid: { color: '#1a1a1a' } },
						y: { ticks: { color: '#666', callback: v => '$' + v }, grid: { color: '#1a1a1a' } }
					}
				}
			});
		}

		// Payment Pie chart
		const ctx2 = document.getElementById('paymentPieChart');
		if (ctx2) {
			paymentPieChart = new Chart(ctx2, {
				type: 'doughnut',
				data: {
					labels: ['Paid', 'Pending', 'Overdue'],
					datasets: [
						{
							data: [22, 4, 5],
							backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'],
							borderWidth: 0
						}
					]
				},
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: { legend: { display: false } },
					cutout: '72%'
				}
			});
		}
	});

	function getCapacityClass(capacity) {
		if (capacity >= 100) return 'full';
		if (capacity >= 75) return 'warn';
		return 'ok';
	}
</script>

<div class="metrics-grid">
	<MetricCard label="Monthly Revenue" value="$1,284" change="▲ 12% vs last month" color="green" />
	<MetricCard label="Total Profit" value="$621" change="▲ 8% margin 48.4%" color="text" />
	<MetricCard label="Active Customers" value="31" change="4 accounts · 3 pending" />
	<MetricCard label="Overdue Payments" value="5" change="▼ $147 outstanding" color="danger" />
</div>

<div class="alert-banner warn">
	<span>⚠️</span>
	<span
		>Account <strong>netflix4@stream.co</strong> is at 100% capacity — consider creating a new account
		or adding extra member slots.</span
	>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px">
	<div class="card">
		<div class="card-header">
			<span class="card-title">Revenue vs Cost (6 months)</span>
		</div>
		<div class="chart-container" style="height:220px">
			<canvas id="revenueChart"></canvas>
		</div>
	</div>
	<div class="card">
		<div class="card-header">
			<span class="card-title">Payment Status This Month</span>
		</div>
		<div style="display:flex;align-items:center;gap:20px;padding:10px 0">
			<div class="chart-container" style="height:200px;width:200px;flex-shrink:0">
				<canvas id="paymentPieChart"></canvas>
			</div>
			<div style="flex:1">
				<div style="margin-bottom:12px">
					<div style="display:flex;justify-content:space-between;margin-bottom:4px"
						><span style="font-size:12px;color:var(--green)">Paid</span><span
							style="font-size:12px;font-weight:600">22</span
						></div>
					<div class="progress-bar"><div class="progress-fill ok" style="width:71%"></div></div>
				</div>
				<div style="margin-bottom:12px">
					<div style="display:flex;justify-content:space-between;margin-bottom:4px"
						><span style="font-size:12px;color:var(--amber)">Pending</span><span
							style="font-size:12px;font-weight:600">4</span
						></div>
					<div class="progress-bar"><div class="progress-fill warn" style="width:13%"></div></div>
				</div>
				<div>
					<div style="display:flex;justify-content:space-between;margin-bottom:4px"
						><span style="font-size:12px;color:var(--danger)">Overdue</span><span
							style="font-size:12px;font-weight:600">5</span
						></div>
					<div class="progress-bar"><div class="progress-fill full" style="width:16%"></div></div>
				</div>
				<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
					<div style="font-size:11px;color:var(--text3)">Collection rate</div>
					<div style="font-family:var(--font-head);font-size:20px;font-weight:700;color:var(--green)"
						>71%</div>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="card">
	<div class="card-header">
		<span class="card-title">Account Overview</span>
		<a href="/accounts" class="btn btn-ghost btn-sm">View All</a>
	</div>
	<div class="table-wrap">
		<table>
			<thead>
				<tr>
					<th>Account</th>
					<th>Plan</th>
					<th>Users</th>
					<th>Capacity</th>
					<th>Monthly Revenue</th>
					<th>Cost</th>
					<th>Profit</th>
					<th>Status</th>
				</tr>
			</thead>
			<tbody>
				{#each $accounts as account}
					<tr>
						<td>
							<div style="font-weight:500">{account.email}</div>
							<div style="font-size:11px;color:var(--text3)">{account.plan}</div>
						</td>
						<td>{account.plan}</td>
						<td>
							{account.users}/{account.maxUsers}
							<div class="progress-bar" style="width:80px"
								><div class="progress-fill {getCapacityClass(account.capacity)}" style="width:{account.capacity}%"
								></div></div>
						</td>
						<td><span style="font-size:12px;color:#3b82f6">{account.capacity}%</span></td>
						<td style="font-weight:600">${account.revenue.toFixed(2)}</td>
						<td style="color:var(--text2)">${account.cost.toFixed(2)}</td>
						<td style="color:{account.profit > 0 ? 'var(--green)' : 'var(--danger)'}"
							>${account.profit.toFixed(2)}</td>
						<td
							>{#if account.capacity >= 100}
								<span class="badge badge-red">Full</span>
							{:else if account.capacity >= 75}
								<span class="badge badge-amber">Near Full</span>
							{:else}
								<span class="badge badge-green">OK</span>
							{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>

<style>
	.chart-container {
		position: relative;
		width: 100%;
	}
</style>
