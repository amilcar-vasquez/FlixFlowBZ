/**
 * Profit Optimization Algorithm for Netflix Accounts
 * Calculates optimal number of users and extra member slots for maximum profit
 */

export interface OptimizationResult {
	users: number;
	extraSlots: number;
	revenue: number;
	cost: number;
	profit: number;
	margin: number;
	capacity: number;
}

export interface OptimizationAnalysis {
	currentProfit: number;
	optimalProfit: number;
	potentialGain: number;
	recommendation: string;
	results: OptimizationResult[];
	optimal: OptimizationResult;
}

/**
 * Calculate profit for all possible configurations of a Netflix account
 *
 * @param subscriptionCost - Monthly cost of base subscription (e.g., $22.99)
 * @param extraMemberCost - Cost per extra member slot (e.g., $7.99)
 * @param pricePerCustomer - How much to charge each customer (e.g., $12.00)
 * @param maxProfiles - Max profiles allowed by plan (e.g., 4)
 * @param maxExtraSlots - Maximum extra member slots available (e.g., 2)
 * @returns Analysis with optimal configuration and all scenarios
 */
export function optimizeAccount(
	subscriptionCost: number,
	extraMemberCost: number,
	pricePerCustomer: number,
	maxProfiles: number = 4,
	maxExtraSlots: number = 2,
	currentUsers: number = 0
): OptimizationAnalysis {
	const results: OptimizationResult[] = [];

	// Generate all possible configurations
	for (let extraSlots = 0; extraSlots <= maxExtraSlots; extraSlots++) {
		const capacity = maxProfiles + extraSlots;
		const totalCost = subscriptionCost + extraSlots * extraMemberCost;

		// For each possible number of users up to capacity
		for (let users = 1; users <= capacity; users++) {
			const revenue = users * pricePerCustomer;
			const profit = revenue - totalCost;
			const margin = revenue > 0 ? profit / revenue : 0;

			results.push({
				users,
				extraSlots,
				revenue,
				cost: totalCost,
				profit,
				margin,
				capacity
			});
		}
	}

	// Find optimal configuration (maximum profit)
	const optimal = results.reduce((best, current) =>
		current.profit > best.profit ? current : best
	);

	// Calculate current profit
	const currentConfig = results.find(
		r => r.users === currentUsers && r.profit >= 0
	) || results[0];
	const currentProfit = currentConfig.profit;

	// Generate recommendation
	const recommendation = getRecommendation(currentUsers, optimal, maxProfiles, maxExtraSlots);

	return {
		currentProfit,
		optimalProfit: optimal.profit,
		potentialGain: optimal.profit - currentProfit,
		recommendation,
		results,
		optimal
	};
}

/**
 * Generate actionable recommendation based on current state vs optimal
 */
function getRecommendation(
	currentUsers: number,
	optimal: OptimizationResult,
	maxProfiles: number,
	maxExtraSlots: number
): string {
	const maxCapacity = maxProfiles + maxExtraSlots;

	if (currentUsers >= maxCapacity) {
		return '⚠️ Account is at maximum capacity. Create a new account to accommodate more customers.';
	}

	if (currentUsers < optimal.users) {
		const gap = optimal.users - currentUsers;
		return `▲ Add ${gap} more customer(s) to maximize profit. Target: ${optimal.users} users.`;
	}

	if (currentUsers > optimal.users) {
		const excess = currentUsers - optimal.users;
		return `▼ Consider reducing to ${optimal.users} users for better profit margin (currently ${excess} over optimal).`;
	}

	if (optimal.extraSlots > 0 && optimal.users === currentUsers) {
		return `✓ Add ${optimal.extraSlots} extra member slot(s) to increase capacity while maintaining profit.`;
	}

	return '✓ Account is optimally configured for maximum profit.';
}

/**
 * Batch optimize multiple accounts
 */
export function optimizeMultipleAccounts(
	accounts: Array<{
		id: number;
		subscriptionCost: number;
		extraMemberCost: number;
		pricePerCustomer: number;
		maxProfiles: number;
		maxExtraSlots: number;
		currentUsers: number;
	}>
) {
	return accounts.map(account => ({
		accountId: account.id,
		...optimizeAccount(
			account.subscriptionCost,
			account.extraMemberCost,
			account.pricePerCustomer,
			account.maxProfiles,
			account.maxExtraSlots,
			account.currentUsers
		)
	}));
}

/**
 * Calculate profitability metrics for an account
 */
export function calculateProfitMetrics(
	revenue: number,
	baseCost: number,
	extraSlotsCost: number
) {
	const totalCost = baseCost + extraSlotsCost;
	const profit = revenue - totalCost;
	const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
	const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;

	return {
		revenue,
		totalCost,
		profit,
		margin: parseFloat(margin.toFixed(2)),
		roi: parseFloat(roi.toFixed(2))
	};
}
