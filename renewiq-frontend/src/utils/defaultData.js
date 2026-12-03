export const defaultData = {
  businesses: [
    {
      id: 'biz_fitpro',
      name: 'FitPro Gym',
      email: 'admin@fitpro.gym',
      password: 'demo123',
      ownerName: 'Admin',
      createdAt: '2025-01-15',
    },
  ],
  currentBusinessId: null,
  plans: {
    biz_fitpro: [
      {
        id: 'plan_1',
        name: 'Monthly Basic',
        price: 999,
        interval: 'monthly',
        description: 'Access to gym floor & locker',
        features: ['Gym floor access', 'Locker', 'Basic support'],
        active: true,
      },
      {
        id: 'plan_2',
        name: 'Monthly Premium',
        price: 1999,
        interval: 'monthly',
        description: 'Full access + classes + PT discount',
        features: ['All gym access', 'Group classes', '10% PT discount', 'Priority support'],
        active: true,
      },
      {
        id: 'plan_3',
        name: 'Yearly Gold',
        price: 18999,
        interval: 'yearly',
        description: 'Best value annual membership',
        features: ['All Premium benefits', '2 free PT sessions', 'Guest passes', 'Free merchandise'],
        active: true,
      },
      {
        id: 'plan_4',
        name: 'Quarterly Flex',
        price: 5499,
        interval: 'quarterly',
        description: 'Flexible 3-month plan',
        features: ['Gym + classes', 'Freeze option', 'Email support'],
        active: true,
      },
    ],
  },
  customers: {
    biz_fitpro: [
      {
        id: 'cust_1',
        name: 'Vinit Kumar',
        email: 'vinitkumar@gmail.com',
        phone: '+91 98765 43210',
        status: 'active',
        joinDate: '2025-03-12',
        notes: 'Prefers morning slots',
      },
      {
        id: 'cust_2',
        name: 'Shoaib Akhtar',
        email: 'shoaibakhtar14022002@gmail.com',
        phone: '+91 91234 56789',
        status: 'active',
        joinDate: '2025-05-20',
        notes: '',
      },
      {
        id: 'cust_3',
        name: 'Aqbal Ahmad',
        email: 'aqbalahmad09@email.com',
        phone: '+91 99887 76655',
        status: 'active',
        joinDate: '2025-01-08',
        notes: 'Corporate membership',
      },
      {
        id: 'cust_4',
        name: 'Md Sarfraz',
        email: 'sarfraz11@email.com',
        phone: '+91 97654 32109',
        status: 'inactive',
        joinDate: '2024-11-15',
        notes: 'Moved to another city',
      },
      {
        id: 'cust_5',
        name: 'Piyush Raj',
        email: 'piyush@email.com',
        phone: '+91 96543 21098',
        status: 'active',
        joinDate: '2025-06-01',
        notes: '',
      },
      {
        id: 'cust_6',
        name: 'Mahwish',
        email: 'mahwish@gmail.com',
        phone: '+91 95432 10987',
        status: 'active',
        joinDate: '2025-02-28',
        notes: 'Yoga enthusiast',
      },
      {
        id: 'cust_7',
        name: 'Milind Suman',
        email: 'milind@gmail.com',
        phone: '+91 94321 09876',
        status: 'churned',
        joinDate: '2024-09-10',
        notes: 'Cancelled due to price',
      },
      {
        id: 'cust_8',
        name: 'Pratibha',
        email: 'pratibha@email.com',
        phone: '+91 93210 98765',
        status: 'active',
        joinDate: '2025-07-15',
        notes: '',
      },
    ],
  },
  subscriptions: {
    biz_fitpro: [
      {
        id: 'sub_1',
        customerId: 'cust_1',
        planId: 'plan_2',
        status: 'active',
        startDate: '2025-03-12',
        endDate: '2026-03-12',
        nextRenewal: '2026-03-12',
        amount: 1999,
        autoRenew: true,
      },
      {
        id: 'sub_2',
        customerId: 'cust_2',
        planId: 'plan_1',
        status: 'active',
        startDate: '2025-05-20',
        endDate: '2025-09-20',
        nextRenewal: '2025-09-20',
        amount: 999,
        autoRenew: true,
      },
      {
        id: 'sub_3',
        customerId: 'cust_3',
        planId: 'plan_3',
        status: 'active',
        startDate: '2025-01-08',
        endDate: '2026-01-08',
        nextRenewal: '2026-01-08',
        amount: 18999,
        autoRenew: true,
      },
      {
        id: 'sub_4',
        customerId: 'cust_4',
        planId: 'plan_1',
        status: 'cancelled',
        startDate: '2024-11-15',
        endDate: '2025-02-15',
        nextRenewal: null,
        amount: 999,
        autoRenew: false,
      },
      {
        id: 'sub_5',
        customerId: 'cust_5',
        planId: 'plan_2',
        status: 'active',
        startDate: '2025-06-01',
        endDate: '2025-09-01',
        nextRenewal: '2025-09-01',
        amount: 1999,
        autoRenew: true,
      },
      {
        id: 'sub_6',
        customerId: 'cust_6',
        planId: 'plan_4',
        status: 'active',
        startDate: '2025-02-28',
        endDate: '2025-08-28',
        nextRenewal: '2025-08-28',
        amount: 5499,
        autoRenew: false,
      },
      {
        id: 'sub_7',
        customerId: 'cust_7',
        planId: 'plan_2',
        status: 'cancelled',
        startDate: '2024-09-10',
        endDate: '2024-12-10',
        nextRenewal: null,
        amount: 1999,
        autoRenew: false,
      },
      {
        id: 'sub_8',
        customerId: 'cust_8',
        planId: 'plan_1',
        status: 'active',
        startDate: '2025-07-15',
        endDate: '2025-08-15',
        nextRenewal: '2025-08-15',
        amount: 999,
        autoRenew: true,
      },
      {
        id: 'sub_9',
        customerId: 'cust_1',
        planId: 'plan_1',
        status: 'expired',
        startDate: '2024-03-12',
        endDate: '2025-03-12',
        nextRenewal: null,
        amount: 999,
        autoRenew: false,
      },
    ],
  },
  invoices: {
    biz_fitpro: [
      {
        id: 'inv_1',
        customerId: 'cust_1',
        subscriptionId: 'sub_1',
        amount: 1999,
        status: 'paid',
        dueDate: '2025-03-12',
        paidDate: '2025-03-11',
        invoiceNumber: 'INV-2025-001',
      },
      {
        id: 'inv_2',
        customerId: 'cust_2',
        subscriptionId: 'sub_2',
        amount: 999,
        status: 'paid',
        dueDate: '2025-05-20',
        paidDate: '2025-05-20',
        invoiceNumber: 'INV-2025-002',
      },
      {
        id: 'inv_3',
        customerId: 'cust_3',
        subscriptionId: 'sub_3',
        amount: 18999,
        status: 'paid',
        dueDate: '2025-01-08',
        paidDate: '2025-01-07',
        invoiceNumber: 'INV-2025-003',
      },
      {
        id: 'inv_4',
        customerId: 'cust_5',
        subscriptionId: 'sub_5',
        amount: 1999,
        status: 'paid',
        dueDate: '2025-06-01',
        paidDate: '2025-06-01',
        invoiceNumber: 'INV-2025-004',
      },
      {
        id: 'inv_5',
        customerId: 'cust_6',
        subscriptionId: 'sub_6',
        amount: 5499,
        status: 'paid',
        dueDate: '2025-02-28',
        paidDate: '2025-02-28',
        invoiceNumber: 'INV-2025-005',
      },
      {
        id: 'inv_6',
        customerId: 'cust_8',
        subscriptionId: 'sub_8',
        amount: 999,
        status: 'pending',
        dueDate: '2025-08-15',
        paidDate: null,
        invoiceNumber: 'INV-2025-006',
      },
      {
        id: 'inv_7',
        customerId: 'cust_2',
        subscriptionId: 'sub_2',
        amount: 999,
        status: 'overdue',
        dueDate: '2025-08-20',
        paidDate: null,
        invoiceNumber: 'INV-2025-007',
      },
      {
        id: 'inv_8',
        customerId: 'cust_5',
        subscriptionId: 'sub_5',
        amount: 1999,
        status: 'pending',
        dueDate: '2025-09-01',
        paidDate: null,
        invoiceNumber: 'INV-2025-008',
      },
    ],
  },
}

const DEMO_STORAGE_KEY = 'renewiq_pages_demo_data'
const clone = (value) => JSON.parse(JSON.stringify(value))
const isoDate = (offsetDays = 0) => {
  const date = new Date()
  date.setUTCHours(12, 0, 0, 0)
  date.setUTCDate(date.getUTCDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

export function createDemoState() {
  const business = clone(defaultData.businesses[0])
  const customers = clone(defaultData.customers[business.id])
  const plans = clone(defaultData.plans[business.id])
  const subscriptions = clone(defaultData.subscriptions[business.id])
  const invoices = clone(defaultData.invoices[business.id])

  const numericId = (value) => Number(String(value).replace(/\D/g, '')) || 0
  plans.forEach((plan) => { plan.id = numericId(plan.id) })
  customers.forEach((customer) => { customer.id = numericId(customer.id) })
  subscriptions.forEach((subscription) => {
    subscription.id = numericId(subscription.id)
    subscription.customerId = numericId(subscription.customerId)
    subscription.planId = numericId(subscription.planId)
  })
  invoices.forEach((invoice) => {
    invoice.id = numericId(invoice.id)
    invoice.customerId = numericId(invoice.customerId)
    invoice.subscriptionId = numericId(invoice.subscriptionId)
  })

  subscriptions.forEach((subscription, index) => {
    if (subscription.status !== 'active') return
    const daysUntil = [42, 10, 96, 2, 80, 24, 58][index] ?? 38
    subscription.nextRenewal = isoDate(daysUntil)
    subscription.endDate = subscription.nextRenewal
    subscription.startDate = isoDate(daysUntil - (plans.find((plan) => String(plan.id) === String(subscription.planId))?.interval === 'yearly' ? 365 : 30))
  })
  invoices.forEach((invoice, index) => {
    const offsets = invoice.status === 'paid' ? [-150 + index * 17, -150 + index * 17] : [invoice.status === 'overdue' ? -9 : 6, null]
    invoice.dueDate = isoDate(offsets[0])
    invoice.paidDate = offsets[1] === null ? null : isoDate(offsets[1])
    invoice.invoiceNumber = `INV-${new Date().getFullYear()}-${String(index + 1).padStart(3, '0')}`
  })

  const payments = invoices.filter((invoice) => invoice.status === 'paid').map((invoice, index) => ({
    id: `payment_seed_${index + 1}`, invoiceId: invoice.id, amount: invoice.amount, status: 'succeeded',
    paymentMethod: 'demo', transactionId: `demo-txn-${index + 1}`, paidAt: invoice.paidDate,
  }))
  return {
    business,
    user: { id: 'user_fitpro', tenantId: business.id, businessName: business.name, fullName: business.ownerName, email: business.email, role: 'ADMIN' },
    customers, plans, subscriptions, invoices, payments, activities: [], reminders: [],
    insights: [
      { id: 'insight_seed_1', type: 'churn_risk', title: 'Follow up on renewals without auto-renew', description: 'A member has an upcoming renewal without automatic billing. Reach out before their access expires.', severity: 'warning', generatedAt: new Date().toISOString() },
      { id: 'insight_seed_2', type: 'upsell', title: 'Premium classes are a natural next step', description: 'Active members on entry plans may respond well to a short trial of premium classes or coaching.', severity: 'info', generatedAt: new Date().toISOString() },
    ],
    nextId: Date.now(),
  }
}

function getDemoState() {
  try {
    const saved = localStorage.getItem(DEMO_STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch { /* Seed a fresh local demo if storage is unavailable or invalid. */ }
  const state = createDemoState()
  saveDemoState(state)
  return state
}

function saveDemoState(state) {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state))
}

function daysFromToday(dateString) {
  if (!dateString) return null
  return Math.ceil((new Date(`${dateString}T12:00:00`) - new Date(`${isoDate()}T12:00:00`)) / 86400000)
}

function demoActivity(state, action, entityType, entityId) {
  state.activities.unshift({ id: `activity_${state.nextId++}`, userId: state.user.id, action, entityType, entityId, createdAt: new Date().toISOString(), details: {} })
}

function makeDashboard(state) {
  const paid = state.invoices.filter((invoice) => invoice.status === 'paid')
  const active = state.subscriptions.filter((subscription) => subscription.status === 'active')
  const renewals = active.map((subscription) => ({ ...subscription, daysUntil: daysFromToday(subscription.nextRenewal), customerName: state.customers.find((customer) => String(customer.id) === String(subscription.customerId))?.name, planName: state.plans.find((plan) => String(plan.id) === String(subscription.planId))?.name, reminderStatus: state.reminders.some((reminder) => String(reminder.subscriptionId) === String(subscription.id)) ? 'pending' : 'not_scheduled' }))
    .filter((subscription) => subscription.daysUntil !== null && subscription.daysUntil >= -30 && subscription.daysUntil <= 30)
    .sort((a, b) => a.daysUntil - b.daysUntil)
  const monthlyRecurringRevenue = active.reduce((total, subscription) => {
    const interval = state.plans.find((plan) => String(plan.id) === String(subscription.planId))?.interval
    return total + Number(subscription.amount) / (interval === 'yearly' ? 12 : interval === 'quarterly' ? 3 : 1)
  }, 0)
  return {
    totalRevenue: paid.reduce((total, invoice) => total + Number(invoice.amount), 0), mrr: monthlyRecurringRevenue,
    activeSubscriptionCount: state.subscriptions.filter((subscription) => subscription.status === 'active').length,
    cancelledSubscriptionCount: state.subscriptions.filter((subscription) => subscription.status === 'cancelled').length,
    expiredSubscriptionCount: state.subscriptions.filter((subscription) => subscription.status === 'expired').length,
    pendingInvoiceTotal: state.invoices.filter((invoice) => invoice.status === 'pending').reduce((total, invoice) => total + Number(invoice.amount), 0),
    overdueInvoiceTotal: state.invoices.filter((invoice) => invoice.status === 'overdue').reduce((total, invoice) => total + Number(invoice.amount), 0),
    upcomingRenewals: renewals.slice(0, 5), recentActivities: state.activities.slice(0, 10),
  }
}

function makeAnalytics(state) {
  const dashboard = makeDashboard(state)
  const paid = state.invoices.filter((invoice) => invoice.status === 'paid')
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const revenue = paid.filter((invoice) => String(invoice.paidDate || '').startsWith(key)).reduce((sum, invoice) => sum + Number(invoice.amount), 0)
    return { month: date.toLocaleString('en', { month: 'short' }), year: date.getFullYear(), revenue }
  })
  const activeSubs = state.subscriptions.filter((subscription) => subscription.status === 'active')
  const planDistribution = {}
  activeSubs.forEach((subscription) => { const name = state.plans.find((plan) => String(plan.id) === String(subscription.planId))?.name || 'Plan'; planDistribution[name] = (planDistribution[name] || 0) + 1 })
  const customerStatusBreakdown = {}
  state.customers.forEach((customer) => { customerStatusBreakdown[customer.status] = (customerStatusBreakdown[customer.status] || 0) + 1 })
  const billed = state.invoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0)
  const collected = paid.reduce((sum, invoice) => sum + Number(invoice.amount), 0)
  const revenueByPlan = state.plans.map((plan) => {
    const related = state.subscriptions.filter((subscription) => String(subscription.planId) === String(plan.id))
    return { id: plan.id, planId: plan.id, name: plan.name, subscriptions: related.length, totalBilled: state.invoices.filter((invoice) => invoice.status === 'paid' && related.some((subscription) => String(subscription.id) === String(invoice.subscriptionId))).reduce((sum, invoice) => sum + Number(invoice.amount), 0) }
  })
  const churned = state.customers.filter((customer) => ['inactive', 'churned'].includes(customer.status)).length
  return { totalRevenue: dashboard.totalRevenue, activeSubscriptions: activeSubs.length, avgRevenuePerSubscription: activeSubs.length ? dashboard.mrr / activeSubs.length : 0, pendingCollection: dashboard.pendingInvoiceTotal + dashboard.overdueInvoiceTotal, churnRate: state.customers.length ? churned * 100 / state.customers.length : 0, monthlyRevenueTrend: months, planDistribution, customerStatusBreakdown, revenueByPlan, paymentCollection: { totalInvoiced: billed, collected, pending: dashboard.pendingInvoiceTotal, overdue: dashboard.overdueInvoiceTotal, collectionRate: billed ? collected * 100 / billed : 0, successfulPayments: state.payments.length } }
}

function pdfResponse(invoice, state) {
  const merchant = state.business.name.replace(/[()\\]/g, '')
  const content = `BT /F1 20 Tf 48 790 Td (${merchant}) Tj /F1 14 Tf 0 -32 Td (Invoice ${invoice.invoiceNumber}) Tj /F1 11 Tf 0 -28 Td (Amount: INR ${invoice.amount}) Tj 0 -20 Td (Status: ${invoice.status}) Tj 0 -20 Td (Generated via RenewIQ) Tj ET`
  const objects = [`<< /Type /Catalog /Pages 2 0 R >>`, `<< /Type /Pages /Kids [3 0 R] /Count 1 >>`, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`, `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`]
  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  objects.forEach((object, index) => { offsets.push(pdf.length); pdf += `${index + 1} 0 obj\n${object}\nendobj\n` })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  offsets.slice(1).forEach((offset) => { pdf += `${String(offset).padStart(10, '0')} 00000 n \n` })
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`
  return new Response(new Blob([pdf], { type: 'application/pdf' }), { status: 200, headers: { 'Content-Type': 'application/pdf' } })
}

export function demoApiRequest(path, options = {}) {
  const state = getDemoState()
  const method = (options.method || 'GET').toUpperCase()
  const route = path.replace(/^\/api/, '').replace(/\/$/, '') || '/'
  const body = options.body ? JSON.parse(options.body) : {}
  const respond = (data, status = 200) => {
    saveDemoState(state)
    return new Response(data === null ? null : JSON.stringify(data), { status, headers: data === null ? {} : { 'Content-Type': 'application/json' } })
  }
  const notFound = () => respond({ message: 'Demo endpoint not found.' }, 404)
  const badRequest = (message) => respond({ message }, 400)
  const profile = () => state.user

  if (route === '/auth/login' && method === 'POST') {
    if (body.email?.toLowerCase() !== state.business.email.toLowerCase() || body.password !== state.business.password) return respond({ message: 'Invalid email or password' }, 401)
    return respond({ token: 'renewiq-demo-session', user: profile() })
  }
  if (route === '/auth/register' && method === 'POST') {
    if (!body.businessName || !body.email || !body.password) return badRequest('Business name, email, and password are required.')
    state.business = { id: `biz_${state.nextId++}`, name: body.businessName, email: body.email, ownerName: body.name || 'Admin', password: body.password }
    state.user = { id: `user_${state.nextId++}`, tenantId: state.business.id, businessName: state.business.name, fullName: state.business.ownerName, email: state.business.email, role: 'ADMIN' }
    state.customers = []; state.plans = []; state.subscriptions = []; state.invoices = []; state.payments = []; state.activities = []; state.reminders = []; state.insights = []
    return respond({ token: 'renewiq-demo-session', user: profile() }, 201)
  }
  if (route === '/auth/me' && method === 'GET') return respond(profile())
  if (route === '/dashboard' && method === 'GET') return respond(makeDashboard(state))
  if (route === '/analytics' && method === 'GET') return respond(makeAnalytics(state))
  if (route === '/customers' && method === 'GET') return respond(state.customers)
  if (route === '/plans' && method === 'GET') return respond(state.plans)
  if (route === '/subscriptions' && method === 'GET') return respond(state.subscriptions)
  if (route === '/invoices' && method === 'GET') return respond(state.invoices)
  if (route === '/payments' && method === 'GET') return respond(state.payments)
  if (route === '/renewals' && method === 'GET') return respond(makeDashboard(state).upcomingRenewals.filter((subscription) => subscription.daysUntil >= 7 && subscription.daysUntil <= 30))
  if (route === '/activities' && method === 'GET') return respond(state.activities.slice(0, 100))
  if (route === '/ai-insights' && method === 'GET') return respond(state.insights)
  const pdfMatch = route.match(/^\/invoices\/([^/]+)\/pdf$/)
  if (pdfMatch && method === 'GET') { const invoice = state.invoices.find((item) => String(item.id) === pdfMatch[1]); return invoice ? pdfResponse(invoice, state) : respond({ message: 'Invoice not found' }, 404) }
  const markPaidMatch = route.match(/^\/invoices\/([^/]+)\/mark-paid$/)
  if (markPaidMatch && method === 'PATCH') {
    const invoice = state.invoices.find((item) => String(item.id) === markPaidMatch[1]); if (!invoice) return respond({ message: 'Invoice not found' }, 404)
    if (invoice.status !== 'paid') { invoice.status = 'paid'; invoice.paidDate = isoDate(); state.payments.push({ id: `payment_${state.nextId++}`, invoiceId: invoice.id, amount: invoice.amount, status: 'succeeded', paymentMethod: 'demo', transactionId: `demo-txn-${state.nextId}`, paidAt: new Date().toISOString() }); demoActivity(state, 'PAYMENT', 'invoice', invoice.id) }
    return respond(invoice)
  }
  const collectionMatch = route.match(/^\/(customers|plans|subscriptions)\/([^/]+)$/)
  if (collectionMatch && (method === 'PUT' || method === 'DELETE')) {
    const [, resource, id] = collectionMatch; const list = state[resource]; const index = list.findIndex((item) => String(item.id) === id); if (index < 0) return respond({ message: `${resource.slice(0, -1)} not found` }, 404)
    if (method === 'DELETE') { list.splice(index, 1); demoActivity(state, 'DELETE', resource.slice(0, -1), id); return respond(null, 204) }
    list[index] = { ...list[index], ...body, id: list[index].id }; demoActivity(state, 'UPDATE', resource.slice(0, -1), id); return respond(list[index])
  }
  if (route === '/customers' && method === 'POST') { const customer = { id: `cust_${state.nextId++}`, status: 'active', joinDate: isoDate(), ...body }; state.customers.push(customer); demoActivity(state, 'CREATE', 'customer', customer.id); return respond(customer, 201) }
  if (route === '/plans' && method === 'POST') { const plan = { id: `plan_${state.nextId++}`, active: true, features: [], ...body }; state.plans.push(plan); demoActivity(state, 'CREATE', 'plan', plan.id); return respond(plan, 201) }
  const cancelMatch = route.match(/^\/subscriptions\/([^/]+)\/cancel$/)
  if (cancelMatch && method === 'PATCH') { const subscription = state.subscriptions.find((item) => String(item.id) === cancelMatch[1]); if (!subscription) return respond({ message: 'Subscription not found' }, 404); subscription.status = 'cancelled'; subscription.autoRenew = false; demoActivity(state, 'CANCEL', 'subscription', subscription.id); return respond(subscription) }
  if (route === '/subscriptions' && method === 'POST') {
    const customer = state.customers.find((item) => String(item.id) === String(body.customerId)); const plan = state.plans.find((item) => String(item.id) === String(body.planId)); if (!customer || !plan) return badRequest('Choose a valid customer and plan.')
    const startDate = body.startDate || isoDate(); const start = new Date(`${startDate}T12:00:00Z`); const months = plan.interval === 'yearly' ? 12 : plan.interval === 'quarterly' ? 3 : 1; start.setUTCMonth(start.getUTCMonth() + months); const endDate = start.toISOString().slice(0, 10)
    const subscription = { id: `sub_${state.nextId++}`, customerId: customer.id, planId: plan.id, status: 'active', startDate, endDate, nextRenewal: endDate, amount: Number(body.amount ?? plan.price), autoRenew: body.autoRenew !== false }; state.subscriptions.push(subscription)
    const invoice = { id: `inv_${state.nextId++}`, customerId: customer.id, subscriptionId: subscription.id, invoiceNumber: `INV-${new Date().getFullYear()}-${String(state.invoices.length + 1).padStart(3, '0')}`, amount: subscription.amount, status: 'pending', dueDate: startDate, paidDate: null }; state.invoices.push(invoice); demoActivity(state, 'CREATE', 'subscription', subscription.id); return respond(subscription, 201)
  }
  if (route === '/ai-insights/generate' && method === 'POST') { state.insights = [{ id: `insight_${state.nextId++}`, type: 'churn_risk', title: 'Review upcoming renewals', description: `${state.subscriptions.filter((item) => item.status === 'active').length} active subscriptions are in the workspace. Follow up with members before each renewal date.`, severity: 'warning', generatedAt: new Date().toISOString() }, { id: `insight_${state.nextId++}`, type: 'upsell', title: 'Create a premium upgrade campaign', description: 'Invite active members on entry plans to trial a premium class or coaching session.', severity: 'info', generatedAt: new Date().toISOString() }]; demoActivity(state, 'GENERATE', 'ai_insight', null); return respond(state.insights) }
  if (route === '/jobs/run-renewals' && method === 'POST') {
    let remindersQueued = 0; let invoicesMarkedOverdue = 0; let subscriptionsRenewed = 0
    state.subscriptions.filter((item) => item.status === 'active' && item.nextRenewal && daysFromToday(item.nextRenewal) >= 0 && daysFromToday(item.nextRenewal) <= 3).forEach((subscription) => { if (!state.reminders.some((reminder) => String(reminder.subscriptionId) === String(subscription.id) && reminder.cycle === subscription.nextRenewal)) { state.reminders.push({ subscriptionId: subscription.id, cycle: subscription.nextRenewal }); remindersQueued++ } })
    state.invoices.filter((invoice) => invoice.status === 'pending' && daysFromToday(invoice.dueDate) < 0).forEach((invoice) => { invoice.status = 'overdue'; invoicesMarkedOverdue++ })
    state.subscriptions.filter((item) => item.status === 'active' && item.autoRenew && item.nextRenewal && daysFromToday(item.nextRenewal) <= 0).forEach((subscription) => { const cycle = subscription.nextRenewal; const plan = state.plans.find((item) => String(item.id) === String(subscription.planId)); const customer = state.customers.find((item) => String(item.id) === String(subscription.customerId)); const nextDate = new Date(`${cycle}T12:00:00Z`); nextDate.setUTCMonth(nextDate.getUTCMonth() + (plan?.interval === 'yearly' ? 12 : plan?.interval === 'quarterly' ? 3 : 1)); const next = nextDate.toISOString().slice(0, 10); const invoice = { id: `inv_${state.nextId++}`, customerId: customer?.id, subscriptionId: subscription.id, invoiceNumber: `INV-${new Date().getFullYear()}-${String(state.invoices.length + 1).padStart(3, '0')}`, amount: subscription.amount, status: 'pending', dueDate: cycle, paidDate: null }; state.invoices.push(invoice); subscription.startDate = cycle; subscription.endDate = next; subscription.nextRenewal = next; subscriptionsRenewed++ })
    demoActivity(state, 'RUN', 'renewal_cycle', null); return respond({ remindersQueued, invoicesMarkedOverdue, subscriptionsRenewed, processedAt: new Date().toISOString() })
  }
  return notFound()
}
