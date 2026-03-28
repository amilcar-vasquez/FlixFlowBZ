import { writable } from 'svelte/store'
import { fetchAccounts, fetchCustomers, fetchPayments, fetchLogs, fetchNotifications, getDashboardMetrics } from './api'

// Create writable stores
export const accounts = writable([])
export const customers = writable([])
export const payments = writable([])
export const logs = writable([])
export const notifications = writable([])
export const metrics = writable({})
export const loading = writable(false)
export const error = writable(null)

// Load all data from database
export async function loadAllData() {
  loading.set(true)
  error.set(null)

  try {
    const [accountsData, customersData, paymentsData, logsData, notificationsData, metricsData] = await Promise.all([
      fetchAccounts(),
      fetchCustomers(),
      fetchPayments(),
      fetchLogs(),
      fetchNotifications(),
      getDashboardMetrics()
    ])

    accounts.set(accountsData)
    customers.set(customersData)
    payments.set(paymentsData)
    logs.set(logsData)
    notifications.set(notificationsData)
    metrics.set(metricsData)

    console.log('✓ Data loaded from Supabase')
    console.log(`  Accounts: ${accountsData.length}`)
    console.log(`  Customers: ${customersData.length}`)
    console.log(`  Payments: ${paymentsData.length}`)
  } catch (err) {
    console.error('Error loading data:', err)
    error.set(err.message)
  } finally {
    loading.set(false)
  }
}

// Refresh specific data
export async function refreshAccounts() {
  const data = await fetchAccounts()
  accounts.set(data)
}

export async function refreshCustomers() {
  const data = await fetchCustomers()
  customers.set(data)
}

export async function refreshPayments() {
  const data = await fetchPayments()
  payments.set(data)
}

export async function refreshMetrics() {
  const data = await getDashboardMetrics()
  metrics.set(data)
}
