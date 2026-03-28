<script>
	import { optimizeAccount } from '$lib/services/optimization.ts';
	import { onMount } from 'svelte';
	import Chart from 'chart.js/auto';

	let optChartInst;

	let selectedAccount = '0';
	let subCost = 22.99;
	let extraCost = 7.99;
	let pricePerCustomer = 12.0;

	const accounts = [
		{
			id: 0,
			email: 'netflix1@stream.co',
			maxProfiles: 4,
			extraSlots: 2,
			users: 5,
			currentProfit: 29.02
		},
		{
			id: 1,
			email: 'netflix2@stream.co',
			maxProfiles: 4,
			extraSlots: 2,
			users: 6,
			currentProfit: 41.02
		},
		{
			id: 2,
			email: 'netflix3@stream.co',
			maxProfiles: 2,
			extraSlots: 1,
			users: 3,
			currentProfit: 20.51
		},
		{
			id: 3,
			email: 'netflix4@stream.co',
			maxProfiles: 4,
			extraSlots: 2,
			users: 6,
			currentProfit: 41.02
		}
	];

	let optimizationData = null;

	function runOptimizer() {
		const account = accounts[parseInt(selectedAccount)];
		const result = optimizeAccount(
			subCost,
			extraCost,
			pricePerCustomer,
			account.maxProfiles,
			account.extraSlots,
			account.users
		);

		optimizationData = {
			...result,
			account
		};

		updateChart();
	}

	function updateChart() {
		if (!optimizationData) return;

		const grouped = {};
		optimizationData.results.forEach(r => {
			if (!grouped[r.extraSlots]) grouped[r.extraSlots] = [];
			grouped[r.extraSlots].push(r);
		});

		const colors = ['#22c55e', '#3b82f6', '#f59e0b'];
		const datasets = Object.entries(grouped).map(([extra, data], i) => ({
			label: extra === '0' ? 'No extra slots' : `+${extra} extra slot${extra > 1 ? 's' : ''}`,
			data: data.map(r => parseFloat(r.profit.toFixed(2))),
			borderColor: colors[i],
			backgroundColor: colors[i] + '33',
			fill: true,
			tension: 0.4,
			pointRadius: 4
		}));

		const labels = grouped[Object.keys(grouped)[0]].map(r => `${r.users} users`);

		if (optChartInst) optChartInst.destroy();

		const canvas = document.getElementById('optChart');
		if (canvas) {
			optChartInst = new Chart(canvas, {
				type: 'line',
				data: { labels, datasets },
				options: {
					responsive: true,
					maintainAspectRatio: false,
					plugins: {
						legend: { labels: { color: '#aaa', font: { size: 11 } } }
					},
					scales: {
						x: { ticks: { color: '#666', font: { size: 11 } }, grid: { color: '#222' } },
						y: {
							ticks: {
								color: '#666',
								font: { size: 11 },
								callback: v => '$' + v
							},
							grid: { color: '#222' }
						}
					}
				}
			});
		}
	}

	onMount(() => {
		runOptimizer();
	});
</script>

<div class="alert-banner success">
	<span>✓</span>
	<span>Optimization engine analyzed {accounts.length} accounts · recommendations available</span>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px">
	<div class="card">
		<div class="card-header"><span class="card-title">Profit Optimization Simulator</span></div>
		<div style="margin-bottom:16px">
			<label class="form-label">Account to Optimize</label>
			<select bind:value={selectedAccount} onchange={runOptimizer}>
				{#each accounts as account}
					<option value={account.id}>{account.email}</option>
				{/each}
			</select>
		</div>
		<div style="margin-bottom:16px">
			<label class="form-label">Subscription Cost: <span>${subCost.toFixed(2)}</span></label>
			<input
				type="range"
				min="15"
				max="30"
				step="0.01"
				bind:value={subCost}
				onchange={runOptimizer}
			/>
		</div>
		<div style="margin-bottom:16px">
			<label class="form-label">Extra Member Cost: <span>${extraCost.toFixed(2)}</span>/slot</label>
			<input
				type="range"
				min="5"
				max="15"
				step="0.01"
				bind:value={extraCost}
				onchange={runOptimizer}
			/>
		</div>
		<div style="margin-bottom:16px">
			<label class="form-label">Price per Customer: <span>${pricePerCustomer.toFixed(2)}</span></label>
			<input
				type="range"
				min="8"
				max="20"
				step="0.5"
				bind:value={pricePerCustomer}
				onchange={runOptimizer}
			/>
		</div>
		<div class="chart-container" style="height:200px">
			<canvas id="optChart"></canvas>
		</div>
	</div>

	<div class="card">
		<div class="card-header"><span class="card-title">Recommendations</span></div>
		{#if optimizationData}
			<div style="display:flex;flex-direction:column;gap:12px">
				<div style="background:var(--surface2);border:1px solid var(--green);border-radius:8px;padding:16px;background:rgba(34,197,94,0.05)">
					<div style="font-size:12px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px"
						>Optimal Configuration</div>
					<div style="font-family:var(--font-head);font-size:20px;font-weight:700;margin-bottom:6px;color:var(--green)"
						>${optimizationData.optimal.profit.toFixed(2)}/mo profit</div>
					<div style="font-size:12px;color:var(--text2);line-height:1.5"
						>{optimizationData.optimal.users} users with {optimizationData.optimal.extraSlots} extra slot{optimizationData.optimal.extraSlots !== 1 ? 's' : ''} · ${optimizationData.optimal.revenue.toFixed(2)} revenue · ${optimizationData.optimal.cost.toFixed(2)} cost · {(optimizationData.optimal.margin * 100).toFixed(1)}% margin</div>
				</div>

				<div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:16px">
					<div style="font-size:12px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px"
						>Current State</div>
					<div style="font-family:var(--font-head);font-size:20px;font-weight:700;margin-bottom:6px"
						>${optimizationData.currentProfit.toFixed(2)}/mo profit</div>
					<div style="font-size:12px;color:var(--text2);line-height:1.5">
						{optimizationData.account.users} users · {optimizationData.potentialGain > 0 ? `+$${optimizationData.potentialGain.toFixed(2)} potential gain` : 'Already near optimal'}
					</div>
				</div>

				<div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:16px">
					<div style="font-size:12px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px"
						>Recommendation</div>
					<div style="font-size:14px;font-weight:500">{optimizationData.recommendation}</div>
				</div>
			</div>
		{/if}
	</div>
</div>

<div class="card">
	<div class="card-header"><span class="card-title">All Account Optimization Analysis</span></div>
	<div class="table-wrap">
		<table>
			<thead>
				<tr>
					<th>Account</th>
					<th>Current Users</th>
					<th>Max Capacity</th>
					<th>Current Profit</th>
					<th>Optimal Users</th>
					<th>Max Profit</th>
					<th>Action</th>
				</tr>
			</thead>
			<tbody>
				{#each accounts as account}
					{@const analysis = optimizeAccount(
						subCost,
						extraCost,
						pricePerCustomer,
						account.maxProfiles,
						account.extraSlots,
						account.users
					)}
					<tr>
						<td style="font-weight:500">{account.email}</td>
						<td>{account.users}</td>
						<td>{account.maxProfiles + account.extraSlots}</td>
						<td style="color:{account.currentProfit > 0 ? 'var(--green)' : 'var(--danger)'}">
							${account.currentProfit.toFixed(2)}
						</td>
						<td style="font-weight:600">{analysis.optimal.users}</td>
						<td style="color:var(--green);font-weight:700">${analysis.optimal.profit.toFixed(2)}</td>
						<td>
							{#if account.users >= account.maxProfiles + account.extraSlots}
								<span class="badge badge-red">Needs new account</span>
							{:else if account.users < analysis.optimal.users}
								<span class="badge badge-amber">Add {analysis.optimal.users - account.users} more</span>
							{:else}
								<span class="badge badge-green">Optimal</span>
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
