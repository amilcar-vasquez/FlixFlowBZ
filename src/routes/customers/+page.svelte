<script>
	import { customers } from '$lib/store'
	import { createCustomer as createCustomerAPI } from '$lib/api'

	let filter = 'all'
	let isModalOpen = false

	let newCustomer = {
		name: '',
		phone: '',
		account_id: 1,
		profile_name: '',
		monthly_billing: 12,
		status: 'active'
	}

	function getFilteredCustomers() {
		if (filter === 'all') return $customers
		return $customers.filter(c => c.status === filter)
	}

	function getStatusBadge(status) {
		const badges = {
			active: { bg: 'var(--green-bg)', color: 'var(--green)', text: 'Active' },
			overdue: { bg: 'var(--danger-bg)', color: 'var(--danger)', text: 'Overdue' },
			pending: { bg: 'var(--amber-bg)', color: 'var(--amber)', text: 'Pending' },
			inactive: { bg: 'var(--blue-bg)', color: 'var(--blue)', text: 'Inactive' }
		}
		return badges[status] || badges.pending
	}

	function openModal() {
		isModalOpen = true
	}

	function closeModal() {
		isModalOpen = false
	}

	async function handleSubmit(e) {
		e.preventDefault()
		await createCustomerAPI(newCustomer)
		closeModal()
		newCustomer = {
			name: '',
			phone: '',
			account_id: 1,
			profile_name: '',
			monthly_billing: 12,
			status: 'active'
		}
	}
</script>

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
	<div style="display:flex;gap:8px">
		{#each ['all', 'active', 'overdue', 'pending', 'inactive'] as filterOption}
			<button
				class="btn btn-ghost btn-sm"
				class:active={filter === filterOption}
				onclick={() => (filter = filterOption)}
			>
				{filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
			</button>
		{/each}
	</div>
	<button class="btn btn-primary" onclick={openModal}>+ Add Customer</button>
</div>

<div class="card">
	<div class="table-wrap">
		<table>
			<thead>
				<tr>
					<th>Customer</th>
					<th>Phone</th>
					<th>Account ID</th>
					<th>Profile</th>
					<th>Billing</th>
					<th>Status</th>
					<th>Actions</th>
				</tr>
			</thead>
			<tbody>
				{#each getFilteredCustomers() as customer}
					{@const badge = getStatusBadge(customer.status)}
					<tr>
						<td><div style="font-weight:500">{customer.name}</div></td>
						<td><span style="font-size:12px;color:var(--text3)">{customer.phone_number}</span></td>
						<td><span style="font-size:12px">{customer.account_id}</span></td>
						<td
							><span
								style="font-size:12px;padding:2px 8px;background:var(--surface3);border-radius:4px"
								>{customer.profile_name}</span
							></td>
						<td style="font-weight:600">${customer.monthly_billing.toFixed(2)}</td>
						<td>
							<span
								class="badge"
								style="background:{badge.bg};color:{badge.color}"
								>{badge.text}</span
							>
						</td>
						<td>
							<div style="display:flex;gap:6px">
								<button class="btn btn-ghost btn-sm">WA</button>
							</div>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>

<div class="modal-overlay {isModalOpen ? 'open' : ''}">
	<div class="modal">
		<div class="modal-title">Add Customer</div>
		<form onsubmit={handleSubmit}>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Full Name</label>
					<input type="text" placeholder="John Doe" bind:value={newCustomer.name} required />
				</div>
				<div class="form-group">
					<label class="form-label">Phone Number</label>
					<input type="text" placeholder="+1 555 000 0000" bind:value={newCustomer.phone} required />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Account ID</label>
					<input type="number" bind:value={newCustomer.account_id} />
				</div>
				<div class="form-group">
					<label class="form-label">Profile Name</label>
					<input type="text" placeholder="Profile on Netflix" bind:value={newCustomer.profile_name} required />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Monthly Billing ($)</label>
					<input type="number" step="0.01" bind:value={newCustomer.monthly_billing} />
				</div>
				<div class="form-group">
					<label class="form-label">Status</label>
					<select bind:value={newCustomer.status}>
						<option>active</option>
						<option>pending</option>
						<option>inactive</option>
					</select>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-ghost" onclick={closeModal}>Cancel</button>
				<button type="submit" class="btn btn-primary">Add Customer</button>
			</div>
		</form>
	</div>
</div>
