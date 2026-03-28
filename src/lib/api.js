import { supabase } from '../supabase'

/// Accounts API
export async function fetchAccounts() {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .order('id')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching accounts:', error)
    return []
  }
}

export async function createAccount(account) {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .insert([account])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error creating account:', error)
    return null
  }
}

export async function updateAccount(id, updates) {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error updating account:', error)
    return null
  }
}

export async function deleteAccount(id) {
  try {
    const { error } = await supabase
      .from('accounts')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  } catch (error) {
    console.error('Error deleting account:', error)
    return false
  }
}

/// Customers API
export async function fetchCustomers() {
  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('id')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching customers:', error)
    return []
  }
}

export async function createCustomer(customer) {
  try {
    const { data, error } = await supabase
      .from('customers')
      .insert([customer])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error creating customer:', error)
    return null
  }
}

export async function updateCustomer(id, updates) {
  try {
    const { data, error } = await supabase
      .from('customers')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error updating customer:', error)
    return null
  }
}

export async function deleteCustomer(id) {
  try {
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id)

    if (error) throw error
    return true
  } catch (error) {
    console.error('Error deleting customer:', error)
    return false
  }
}

/// Payments API
export async function fetchPayments() {
  try {
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching payments:', error)
    return []
  }
}

export async function createPayment(payment) {
  try {
    const { data, error } = await supabase
      .from('payments')
      .insert([payment])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error creating payment:', error)
    return null
  }
}

export async function updatePayment(id, updates) {
  try {
    const { data, error } = await supabase
      .from('payments')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error updating payment:', error)
    return null
  }
}

/// Activity Logs API
export async function fetchLogs() {
  try {
    const { data, error } = await supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching logs:', error)
    return []
  }
}

export async function createLog(log) {
  try {
    const { data, error } = await supabase
      .from('activity_logs')
      .insert([log])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error creating log:', error)
    return null
  }
}

/// Notifications API
export async function fetchNotifications() {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching notifications:', error)
    return []
  }
}

export async function createNotification(notification) {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .insert([notification])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error creating notification:', error)
    return null
  }
}

export async function updateNotification(id, updates) {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Error updating notification:', error)
    return null
  }
}

/// Dashboard metrics
export async function getDashboardMetrics() {
  try {
    const [accounts, customers, payments] = await Promise.all([
      fetchAccounts(),
      fetchCustomers(),
      fetchPayments()
    ])

    const totalRevenue = customers.reduce((sum, c) => sum + c.monthly_billing, 0)
    const activeCustomers = customers.filter(c => c.status === 'active').length
    const overduePayments = payments.filter(p => p.status === 'overdue').length

    return {
      totalRevenue,
      activeCustomers,
      totalAccounts: accounts.length,
      overduePayments
    }
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return {
      totalRevenue: 0,
      activeCustomers: 0,
      totalAccounts: 0,
      overduePayments: 0
    }
  }
}
