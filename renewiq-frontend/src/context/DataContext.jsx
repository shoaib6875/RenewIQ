import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, TOKEN_KEY } from '../api/client'

const DataContext = createContext(null)
const emptyData = { customers: [], plans: [], subscriptions: [], invoices: [], payments: [], renewals: [], activities: [], insights: [] }

function normalizeUser(user) {
  if (!user) return null
  return { ...user, name: user.businessName || user.name, ownerName: user.fullName || user.ownerName }
}

function normalizeSubscriptionId(id) {
  if (id === undefined || id === null || String(id).trim() === '') return null
  const numericId = Number(id)
  return Number.isNaN(numericId) ? String(id) : numericId
}

export function DataProvider({ children }) {
  const [user, setUser] = useState(null)
  const [data, setData] = useState(emptyData)
  const [dashboard, setDashboard] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [toasts, setToasts] = useState([])
  const [error, setError] = useState('')
  const [authLoading, setAuthLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [busy, setBusy] = useState(false)

  const showToast = useCallback((msg, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, msg, type }])
    setTimeout(() => setToasts((prev) => prev.filter((toast) => toast.id !== id)), 3500)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setData(emptyData)
    setDashboard(null)
    setAnalytics(null)
    showToast('Logged out', 'info')
  }, [showToast])

  const refreshData = useCallback(async () => {
    if (!localStorage.getItem(TOKEN_KEY)) return
    setRefreshing(true)
    setError('')
    try {
      const [dashboardResult, customers, plans, subscriptions, invoices, payments, renewals, analyticsResult, activities, insights] = await Promise.all([
        api.get('/dashboard'),
        api.get('/customers'),
        api.get('/plans'),
        api.get('/subscriptions'),
        api.get('/invoices'),
        api.get('/payments'),
        api.get('/renewals'),
        api.get('/analytics'),
        api.get('/activities'),
        api.get('/ai-insights'),
      ])
      setDashboard(dashboardResult)
      setAnalytics(analyticsResult)
      setData({ customers, plans, subscriptions, invoices, payments, renewals, activities, insights })
    } catch (err) {
      setError(err.message || 'Unable to load your RenewIQ data.')
      throw err
    } finally {
      setRefreshing(false)
    }
  }, [])

  const acceptSession = useCallback(async (authResponse) => {
    if (!authResponse?.token || !authResponse?.user) throw new Error('The server returned an invalid login response.')
    localStorage.setItem(TOKEN_KEY, authResponse.token)
    setUser(normalizeUser(authResponse.user))
    try {
      await refreshData()
    } catch (err) {
      // Keep the session so the user can retry loading data without logging in again.
      showToast(`Signed in, but data could not be loaded: ${err.message}`, 'error')
    }
  }, [refreshData, showToast])

  useEffect(() => {
    const onUnauthorized = () => {
      setUser(null)
      setData(emptyData)
      setDashboard(null)
      setAnalytics(null)
      setError('Your session expired. Please log in again.')
    }
    window.addEventListener('renewiq:unauthorized', onUnauthorized)
    const restore = async () => {
      if (!localStorage.getItem(TOKEN_KEY)) {
        setAuthLoading(false)
        return
      }
      try {
        setUser(normalizeUser(await api.get('/auth/me')))
        await refreshData()
      } catch (err) {
        if (localStorage.getItem(TOKEN_KEY)) setError(err.message || 'Unable to restore your session.')
      } finally {
        setAuthLoading(false)
      }
    }
    restore()
    return () => window.removeEventListener('renewiq:unauthorized', onUnauthorized)
  }, [refreshData])

  const login = useCallback(async (email, password) => {
    setBusy(true); setError('')
    try {
      await acceptSession(await api.post('/auth/login', { email, password }))
      showToast('Welcome to RenewIQ!', 'success')
      return true
    } catch (err) {
      setError(err.message)
      showToast(err.message, 'error')
      return false
    } finally { setBusy(false) }
  }, [acceptSession, showToast])

  const signup = useCallback(async ({ businessName, name, email, password }) => {
    setBusy(true); setError('')
    try {
      await acceptSession(await api.post('/auth/register', { businessName, name, email, password }))
      showToast('Account created successfully!', 'success')
      return true
    } catch (err) {
      setError(err.message)
      showToast(err.message, 'error')
      return false
    } finally { setBusy(false) }
  }, [acceptSession, showToast])

  const runMutation = useCallback(async (work, successMessage) => {
    setBusy(true); setError('')
    try {
      const result = await work()
      await refreshData()
      if (successMessage) showToast(successMessage, 'success')
      return result ?? true
    } catch (err) {
      setError(err.message || 'The request failed.')
      showToast(err.message || 'The request failed.', 'error')
      return false
    } finally { setBusy(false) }
  }, [refreshData, showToast])

  const saveCustomer = (form) => runMutation(() => form.id ? api.put(`/customers/${form.id}`, form) : api.post('/customers', form), form.id ? 'Customer updated' : 'Customer added')
  const deleteCustomer = (id) => runMutation(() => api.delete(`/customers/${id}`), 'Customer deleted')
  const savePlan = (form) => runMutation(() => form.id ? api.put(`/plans/${form.id}`, form) : api.post('/plans', form), form.id ? 'Plan updated' : 'Plan created')
  const deletePlan = (id) => runMutation(() => api.delete(`/plans/${id}`), 'Plan deleted')
  const saveSubscription = (form) => {
    const selectedCustomerId = form.customerId ?? form.customer_id
    const selectedPlanId = form.planId ?? form.plan_id
    const customer = data.customers.find((item) => String(item.id) === String(selectedCustomerId))
    const plan = data.plans.find((item) => String(item.id) === String(selectedPlanId))
    const customerId = normalizeSubscriptionId(customer?.id ?? selectedCustomerId)
    const planId = normalizeSubscriptionId(plan?.id ?? selectedPlanId)
    if (customerId === null || planId === null) {
      return runMutation(() => Promise.reject(new Error('Choose a valid customer and plan.')), null)
    }
    const subscriptionFields = { ...form }
    delete subscriptionFields.customer_id
    delete subscriptionFields.plan_id
    return runMutation(() => api.post('/subscriptions', {
      ...subscriptionFields,
      customerId,
      planId,
    }), 'Subscription created and invoice generated')
  }
  const cancelSubscription = (id) => runMutation(() => api.patch(`/subscriptions/${id}/cancel`), 'Subscription cancelled')
  const deleteSubscription = (id) => runMutation(() => api.delete(`/subscriptions/${id}`), 'Subscription deleted')
  const markInvoicePaid = (id) => runMutation(() => api.patch(`/invoices/${id}/mark-paid`), 'Invoice marked as paid')

  const runRenewalCycle = () => runMutation(() => api.post('/jobs/run-renewals'), null)
  const generateAiInsights = async () => {
    const result = await runMutation(() => api.post('/ai-insights/generate'), 'Fresh AI insights generated')
    return Array.isArray(result) ? result : false
  }

  const getCustomers = () => data.customers
  const getPlans = () => data.plans
  const getSubscriptions = () => data.subscriptions
  const getInvoices = () => data.invoices
  const getPayments = () => data.payments
  const getCustomer = (id) => data.customers.find((customer) => String(customer.id) === String(id))
  const getPlan = (id) => data.plans.find((plan) => String(plan.id) === String(id))

  const currentBiz = useMemo(() => user ? { ...user, id: user.tenantId, name: user.businessName } : null, [user])
  const store = useMemo(() => ({ currentBusinessId: user?.tenantId || null }), [user])
  const value = {
    store, currentBiz, user, isLoggedIn: !!user, authLoading, loading: authLoading || refreshing, refreshing, busy,
    error, clearError: () => setError(''), toasts, showToast, login, signup, logout, refreshData,
    dashboard, analytics, renewals: data.renewals, activities: data.activities, insights: data.insights,
    getPlans, getCustomers, getSubscriptions, getInvoices, getPayments, getCustomer, getPlan,
    saveCustomer, deleteCustomer, savePlan, deletePlan, saveSubscription, cancelSubscription,
    deleteSubscription, markInvoicePaid, runRenewalCycle, generateAiInsights,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
