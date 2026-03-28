<script>
	export let label = '';
	export let value = '$0';
	export let change = '';
	export let color = 'text';

	const colorMap = {
		green: 'var(--green)',
		danger: 'var(--danger)',
		amber: 'var(--amber)',
		text: 'var(--text)'
	};
</script>

<div class="metric-card">
	<div class="metric-label">{label}</div>
	<div class="metric-value" style="color: {colorMap[color]}">{value}</div>
	<div class="metric-change">{change}</div>
</div>

<style>
	.metric-card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 18px 20px;
	}

	.metric-label {
		font-size: 11px;
		color: var(--text3);
		text-transform: uppercase;
		letter-spacing: 0.5px;
		margin-bottom: 8px;
	}

	.metric-value {
		font-family: var(--font-head);
		font-size: 26px;
		font-weight: 700;
	}

	.metric-change {
		font-size: 11px;
		margin-top: 4px;
		color: var(--text3);
	}
</style>
