import { useState } from 'react'
import { useData } from '../context/DataContext'
import { formatCurrency, formatDate, avatarColor } from '../utils/helpers'
import Icon from '../components/Icon'

export default function Renewals() {
  const { renewals, getCustomer, getPlan, runRenewalCycle, busy, refreshing } = useData()
  const [cycleResult, setCycleResult] = useState(null)
  const [running, setRunning] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const subs = renewals.map((s) => ({ ...s, days: s.daysUntil }))
  const visibleSubs = subs.filter((subscription) => (filter === 'all' || (filter === 'critical' ? subscription.days <= 7 : subscription.days > 7)) && (!search || (subscription.customerName || getCustomer(subscription.customerId)?.name || '').toLowerCase().includes(search.toLowerCase()) || (subscription.planName || getPlan(subscription.planId)?.name || '').toLowerCase().includes(search.toLowerCase())))

  const handleRunCycle = async () => {
    setRunning(true)
    const result = await runRenewalCycle()
    if (result && result !== false) setCycleResult(result)
    setRunning(false)
  }

  return (
    <>
      <div className="page-header">
        <div><h2>Upcoming renewals</h2><div className="page-subtitle">Keep upcoming billing cycles and customer follow-ups on track</div></div>
        <button className="btn btn-primary" onClick={handleRunCycle} disabled={running || busy}>
          <Icon name="repeat" size={16}/>
          {running ? 'Running cycle…' : 'Run Renewal & Reminder Cycle'}
        </button>
      </div>

      <div className="filter-toolbar renewal-toolbar"><div className="filters"><input placeholder="Search customer or plan..." value={search} onChange={(event) => setSearch(event.target.value)} /></div><div className="status-tabs">{['all', 'critical', 'upcoming'].map((value) => <button key={value} className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div><span className="metric-pill">{visibleSubs.length} renewals</span></div>

      {cycleResult && <div className="job-result" role="status">
        Cycle complete: {cycleResult.remindersQueued} reminders queued, {cycleResult.invoicesMarkedOverdue} invoices marked overdue, and {cycleResult.subscriptionsRenewed} subscriptions renewed.
      </div>}

      <div className="card">
        <div className="card-body no-pad">
          {refreshing && visibleSubs.length === 0 ? (
            <div className="empty-state"><h3>Loading renewals…</h3></div>
          ) : visibleSubs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Icon name="clock" size={28}/></div>
              <h3>No active renewals</h3>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Plan</th>
                    <th>Renewal Date</th>
                    <th>Days Left</th>
                    <th>Amount</th>
                    <th>Auto Renew</th>
                    <th>Urgency</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleSubs.map((s) => {
                    const c = getCustomer(s.customerId) || { name: s.customerName }
                    const p = getPlan(s.planId) || { name: s.planName }
                    let urgency = 'badge-info'
                    let urgencyText = 'On track'
                    if (s.days < 0) {
                      urgency = 'badge-danger'
                      urgencyText = 'Overdue'
                    } else if (s.days <= 7) {
                      urgency = 'badge-danger'
                      urgencyText = 'Critical'
                    } else if (s.days <= 14) {
                      urgency = 'badge-warning'
                      urgencyText = 'Soon'
                    } else if (s.days <= 30) {
                      urgency = 'badge-info'
                      urgencyText = 'Upcoming'
                    }

                    const progress =
                      s.days < 0 ? 100 : Math.min(100, Math.max(0, 100 - (s.days / 30) * 100))
                    const progressClass =
                      s.days <= 7 ? 'danger' : s.days <= 14 ? 'warning' : ''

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
                        <td>{formatDate(s.nextRenewal)}</td>
                        <td>
                          {s.days < 0 ? s.days + 'd overdue' : s.days + ' days'}
                          <div className="progress-bar">
                            <div
                              className={`progress-fill ${progressClass}`}
                              style={{ width: progress + '%' }}
                            />
                          </div>
                        </td>
                        <td className="invoice-amount">{formatCurrency(s.amount)}</td>
                        <td>
                          {s.autoRenew ? (
                            <span className="badge badge-success">Yes</span>
                          ) : (
                            <span className="badge badge-muted">No</span>
                          )}
                        </td>
                        <td>
                          <span className={`badge ${urgency}`}>{urgencyText}</span>
                          <div style={{ marginTop: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                            Reminder: {s.reminderStatus || 'not scheduled'}
                          </div>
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
    </>
  )
}
