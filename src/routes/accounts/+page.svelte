<script>
	import { accounts, customers } from '$lib/store'
	import { createAccount as createAccountAPI, fetchAccounts } from '$lib/api'
	import { onMount } from 'svelte'
	import { get } from 'svelte/store'

	let isModalOpen = false;

	let formData = {
		email: '',
		password: '',
		plan: 'Premium (4K)',
		maxProfiles: 4,
		extraSlots: 0,
		cost: 22.99
	};

	function getCapacity(account) {
		const maxUsers = account.maxProfiles + account.extraSlots;
		return {
			maxUsers,
			pct: Math.round((account.users / maxUsers) * 100)
		};
	}

	function getRevenue(accountIdParam) {
		// Mock calculation - needs access to accounts store
		const accountsList = get(accounts);
		const account = accountsList.find(a => a.id === accountIdParam);
		return account?.users ? account.users * 12 : 0;
	}

	function getProfit(account) {
		const revenue = getRevenue(account.id);
		const cost = account.cost + account.extraSlots * 7.99;
		return revenue - cost;
	}

	function openModal() {
		isModalOpen = true;
	}

	function closeModal() {
		isModalOpen = false;
	}

	function handleSubmit(e) {
		e.preventDefault();
		const newAccount = {
			email: formData.email,
			password_hash: formData.password, // API will hash this
			subscription_type: formData.plan,
			max_profiles: formData.maxProfiles,
			extra_member_slots: formData.extraSlots,
			monthly_cost: formData.cost,
			status: 'active'
		};
		createAccountAPI(newAccount).then(() => {
			// Refresh accounts list after successful creation
			fetchAccounts().then(data => {
				accounts.set(data)
			})
		});
		closeModal();
		formData = {
			email: '',
			password: '',
			plan: 'Premium (4K)',
			maxProfiles: 4,
			extraSlots: 0,
			cost: 22.99
		};
	}
</script>

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
	<div style="color:var(--text2);font-size:13px">{$accounts.length} Netflix accounts · 23 total users</div>
	<button class="btn btn-primary" onclick={openModal}>+ Add Account</button>
</div>

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px">
	{#each $accounts as account}
		<div class="account-card">
			<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px">
				<div>
					<div style="font-family:var(--font-head);font-size:13px;font-weight:600;color:var(--text)"
						>{account.email}</div>
					<div style="font-size:11px;color:var(--text3);margin-top:2px">{account.plan}</div>
				</div>
				<span
					style="font-size:11px;font-weight:600;padding:3px 8px;border-radius:4px;background:{getProfit(account) > 0 ? 'var(--green-bg)' : 'var(--danger-bg)'};color:{getProfit(account) > 0 ? 'var(--green)' : 'var(--danger)'}"
					>${getProfit(account).toFixed(0)}/mo</span>
			</div>
			<div style="font-size:12px;color:var(--text3);margin-bottom:4px"
				>Capacity: {account.users}/{getCapacity(account).maxUsers} users ({getCapacity(account).pct}%)</div>
			<div class="progress-bar"
				><div
					class="progress-fill {getCapacity(account).pct >= 100 ? 'full' : getCapacity(account).pct >= 75 ? 'warn' : 'ok'}"
					style="width:{getCapacity(account).pct}%"
				></div></div>
			<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text3);margin-bottom:12px">
				<span>{account.maxProfiles} profiles + {account.extraSlots} extra</span>
				<span>Cost: ${(account.cost + account.extraSlots * 7.99).toFixed(2)}</span>
			</div>
			<div style="border-top:1px solid var(--border);padding-top:12px">
				<div style="display:flex;gap:8px">
					<button class="btn btn-ghost btn-sm" style="flex:1">Edit</button>
					<button class="btn btn-ghost btn-sm" style="flex:1">Change PW</button>
				</div>
			</div>
		</div>
	{/each}
</div>

<div class="modal-overlay {isModalOpen ? 'open' : ''}">
	<div class="modal">
		<div class="modal-title">Add Netflix Account</div>
		<form onsubmit={handleSubmit}>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Email</label>
					<input type="email" placeholder="netflix@email.com" bind:value={formData.email} required />
				</div>
				<div class="form-group">
					<label class="form-label">Password</label>
					<input type="password" placeholder="Account password" bind:value={formData.password} required />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Plan</label>
					<select bind:value={formData.plan}>
						<option>Basic</option>
						<option>Standard</option>
						<option>Premium (4K)</option>
					</select>
				</div>
				<div class="form-group">
					<label class="form-label">Max Profiles</label>
					<input type="number" bind:value={formData.maxProfiles} />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label">Extra Member Slots</label>
					<input type="number" bind:value={formData.extraSlots} />
				</div>
				<div class="form-group">
					<label class="form-label">Monthly Cost ($)</label>
					<input type="number" step="0.01" bind:value={formData.cost} />
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-ghost" onclick={closeModal}>Cancel</button>
				<button type="submit" class="btn btn-primary">Create Account</button>
			</div>
		</form>
	</div>
</div>

<style>
	.account-card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 18px;
		cursor: pointer;
		transition: all 0.15s;
	}

	.account-card:hover {
		border-color: var(--border2);
		background: var(--surface2);
	}

	.progress-bar {
		height: 5px;
		background: var(--surface3);
		border-radius: 3px;
		overflow: hidden;
		margin: 8px 0 4px;
	}

	.progress-fill {
		height: 100%;
		border-radius: 3px;
		transition: width 0.3s;
	}

	.progress-fill.ok {
		background: var(--green);
	}

	.progress-fill.warn {
		background: var(--amber);
	}

	.progress-fill.full {
		background: var(--danger);
	}
</style>
