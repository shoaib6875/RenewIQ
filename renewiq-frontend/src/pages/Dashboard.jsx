import { useData } from '../context/DataContext'
import { formatCurrency, formatDate, daysUntil, avatarColor } from '../utils/helpers'
import StatusBadge from '../components/StatusBadge'
import Icon from '../components/Icon'

export default function Dashboard({ onNavigate, onAddCustomer, onAddSubscription, onAddPlan }) {
  const { getCustomers, getSubscriptions, getInvoices, getPlan, getCustomer, dashboard, analytics, activities } = useData()

  const customers = getCustomers()
  const subs = getSubscriptions()
  const invoices = getInvoices()

  const activeSubs = subs.filter((s) => s.status === 'active')

  const calculatedMrr =
    activeSubs
      .filter((s) => getPlan(s.planId)?.interval === 'monthly')
      .reduce((sum, s) => sum + s.amount, 0) +
    activeSubs
      .filter((s) => getPlan(s.planId)?.interval === 'yearly')
      .reduce((sum, s) => sum + Math.round(s.amount / 12), 0) +
    activeSubs
      .filter((s) => getPlan(s.planId)?.interval === 'quarterly')
      .reduce((sum, s) => sum + Math.round(s.amount / 3), 0)

  const mrr = Number(dashboard?.mrr ?? calculatedMrr)
  const totalRevenue = Number(dashboard?.totalRevenue ?? invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0))
  const churned = customers.filter((c) => c.status === 'churned' || c.status === 'inactive').length
  const churnRate = customers.length ? ((churned / customers.length) * 100).toFixed(1) : 0
  const pendingInvoices = invoices.filter((i) => i.status === 'pending' || i.status === 'overdue')

  const upcomingRenewals = dashboard?.upcomingRenewals?.length
    ? dashboard.upcomingRenewals.map((s) => ({ ...s, days: s.daysUntil }))
    : activeSubs
    .filter((s) => s.nextRenewal)
    .map((s) => ({ ...s, days: daysUntil(s.nextRenewal) }))
    .filter((s) => s.days !== null && s.days <= 30)
    .sort((a, b) => a.days - b.days)
    .slice(0, 5)

  const monthlyTrend = analytics?.monthlyRevenueTrend || []
  const months = monthlyTrend.length ? monthlyTrend.map((item) => item.month) : ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
  const revenues = monthlyTrend.length ? monthlyTrend.map((item) => Number(item.revenue)) : [12500, 18200, 15800, 22100, 19500, totalRevenue > 0 ? Math.min(totalRevenue, 28000) : 24000]
  const maxRev = Math.max(1, ...revenues)
  const chartPoints = revenues.map((revenue, index) => ({ x: revenues.length <= 1 ? 300 : 28 + index * (544 / (revenues.length - 1)), y: 170 - (Number(revenue) / maxRev) * 140, value: Number(revenue) }))
  const linePath = chartPoints.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ')
  const areaPath = `${linePath} L ${chartPoints.at(-1)?.x || 572} 184 L ${chartPoints[0]?.x || 28} 184 Z`
  const totalSubCount = subs.length || 1
  const activePercent = Math.round((activeSubs.length / totalSubCount) * 100)

  return (
    <>
      <div className="stats-grid">
        <div className="stat-card indigo">
          <div className="stat-top"><div className="stat-label">Monthly Recurring Revenue</div><span className="stat-icon"><Icon name="chart" size={17}/></span></div>
          <div className="stat-value">{formatCurrency(mrr)}</div>
          <div className="stat-change up"><Icon name="chart" size={13}/> Active subscriptions</div>
        </div>
        <div className="stat-card green">
          <div className="stat-top"><div className="stat-label">Total Revenue (Paid)</div><span className="stat-icon"><Icon name="invoice" size={17}/></span></div>
          <div className="stat-value">{formatCurrency(totalRevenue)}</div>
          <div className="stat-change up">
            {invoices.filter((i) => i.status === 'paid').length} invoices paid
          </div>
        </div>
        <div className="stat-card amber">
          <div className="stat-top"><div className="stat-label">Active Customers</div><span className="stat-icon"><Icon name="users" size={17}/></span></div>
          <div className="stat-value">{customers.filter((c) => c.status === 'active').length}</div>
          <div className="stat-change">{customers.length} total customers</div>
        </div>
        <div className="stat-card red">
          <div className="stat-top"><div className="stat-label">Churn Rate</div><span className="stat-icon"><Icon name="repeat" size={17}/></span></div>
          <div className="stat-value">{churnRate}%</div>
          <div className="stat-change down">{churned} churned / inactive</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Revenue Overview</span>
            <span className="badge badge-info">Last 6 months</span>
          </div>
          <div className="card-body">
            <div className="revenue-chart">
              <svg viewBox="0 0 600 205" role="img" aria-label="Revenue over the last six months" preserveAspectRatio="none">
                <defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity=".32"/><stop offset="100%" stopColor="var(--primary)" stopOpacity="0"/></linearGradient></defs>
                {[30, 75, 120, 165].map((y) => <line key={y} x1="20" x2="580" y1={y} y2={y} className="chart-gridline" />)}
                <path d={areaPath} fill="url(#revenueFill)" />
                <path d={linePath} className="revenue-line" />
                {chartPoints.map((point, index) => <g key={`${months[index]}-${index}`} className="chart-point"><circle cx={point.x} cy={point.y} r="10" className="chart-point-hit"/><circle cx={point.x} cy={point.y} r="4" className="chart-point-dot"/><title>{months[index]}: {formatCurrency(point.value)}</title></g>)}
              </svg>
              <div className="revenue-months">{months.map((month, index) => <span key={`${month}-${index}`}>{month}</span>)}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Upcoming Renewals (30 days)</span>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('renewals')}>
              View all
            </button>
          </div>
          <div className="card-body no-pad">
            {upcomingRenewals.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <div className="empty-icon"><Icon name="clock" size={28}/></div>
                <h3>No renewals in next 30 days</h3>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Plan</th>
                      <th>Days Left</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingRenewals.map((s) => {
                      const c = getCustomer(s.customerId)
                      const p = getPlan(s.planId)
                      const dayClass =
                        s.days <= 7 ? 'badge-danger' : s.days <= 14 ? 'badge-warning' : 'badge-info'
                      return (
                        <tr key={s.id}>
                          <td>
                            <div className="customer-cell">
                              <div
                                className="avatar-sm"
                                style={{ background: avatarColor(c?.name) }}
                              >
                                {(c?.name || '?').charAt(0)}
                              </div>
                              <div className="info">
                                <div className="name">{c?.name || 'Unknown'}</div>
                              </div>
                            </div>
                          </td>
                          <td>{p?.name || '—'}</td>
                          <td>
                            <span className={`badge ${dayClass}`}>{s.days}d</span>
                          </td>
                          <td className="invoice-amount">{formatCurrency(s.amount)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid-2 health-grid">
        <div className="card health-card">
          <div className="card-header"><span className="card-title">Subscription health</span><span className="badge badge-success">{activePercent}% active</span></div>
          <div className="card-body"><div className="health-meter"><div className="health-meter-fill" style={{ width: `${activePercent}%` }} /></div><div className="health-legend"><div><i className="health-active"/><span>Active</span><strong>{dashboard?.activeSubscriptionCount ?? activeSubs.length}</strong></div><div><i className="health-cancelled"/><span>Cancelled</span><strong>{dashboard?.cancelledSubscriptionCount ?? subs.filter((s) => s.status === 'cancelled').length}</strong></div><div><i className="health-expired"/><span>Expired</span><strong>{dashboard?.expiredSubscriptionCount ?? subs.filter((s) => s.status === 'expired').length}</strong></div></div></div>
        </div>
        <div className="card health-card">
          <div className="card-header"><span className="card-title">Collection breakdown</span><span className="badge badge-warning">{pendingInvoices.length} open</span></div>
          <div className="card-body collection-breakdown"><div><span>Paid revenue</span><strong>{formatCurrency(totalRevenue)}</strong></div><div><span>Pending</span><strong>{formatCurrency(dashboard?.pendingInvoiceTotal ?? pendingInvoices.filter((i) => i.status === 'pending').reduce((sum, i) => sum + Number(i.amount || 0), 0))}</strong></div><div><span>Overdue</span><strong>{formatCurrency(dashboard?.overdueInvoiceTotal ?? pendingInvoices.filter((i) => i.status === 'overdue').reduce((sum, i) => sum + Number(i.amount || 0), 0))}</strong></div></div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <span className="card-title">Recent Activity</span>
          <span className="badge badge-info">Live audit trail</span>
        </div>
        <div className="card-body">
          {activities.length === 0 ? (
            <div className="empty-state" style={{ padding: 24 }}><h3>No activity recorded yet</h3></div>
          ) : (
            <div className="activity-list">
              {activities.slice(0, 8).map((activity) => (
                <div className="activity-row" key={activity.id}>
                  <span className="activity-event"><i className={`event-dot ${String(activity.action).toLowerCase()}`} /><span><strong className="activity-action-pill">{activity.action}</strong> {activity.entityType}{activity.entityId ? ` #${activity.entityId}` : ''}</span></span>
                  <small>{activity.createdAt ? new Date(activity.createdAt).toLocaleString() : ''}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Pending & Overdue Invoices</span>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('invoices')}>
              View all
            </button>
          </div>
          <div className="card-body no-pad">
            {pendingInvoices.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <div className="empty-icon"><Icon name="check" size={28}/></div>
                <h3>All invoices settled</h3>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Invoice</th>
                      <th>Customer</th>
                      <th>Due</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingInvoices.slice(0, 5).map((inv) => {
                      const c = getCustomer(inv.customerId)
                      return (
                        <tr key={inv.id}>
                          <td>
                            <strong>{inv.invoiceNumber}</strong>
                          </td>
                          <td>{c?.name || '—'}</td>
                          <td>{formatDate(inv.dueDate)}</td>
                          <td className="invoice-amount">{formatCurrency(inv.amount)}</td>
                          <td>
                            <StatusBadge status={inv.status} />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Quick Actions</span>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn btn-primary" onClick={onAddCustomer}>
                <Icon name="plus" size={16}/> Add Customer
              </button>
              <button className="btn btn-secondary" onClick={onAddSubscription}>
                <Icon name="repeat" size={16}/> Create Subscription
              </button>
              <button className="btn btn-secondary" onClick={onAddPlan}>
                <Icon name="plans" size={16}/> Create Plan
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate('ai')}>
                <Icon name="sparkles" size={16}/> View AI Insights
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
