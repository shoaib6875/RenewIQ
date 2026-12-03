import { useState } from 'react'
import { useData } from '../context/DataContext'
import { formatCurrency, formatDate, avatarColor } from '../utils/helpers'
import StatusBadge from '../components/StatusBadge'
import SubscriptionForm from '../components/SubscriptionForm'
import Icon from '../components/Icon'

export default function Subscriptions({ openForm, onCloseForm }) {
  const {
    getSubscriptions,
    getCustomer,
    getPlan,
    saveSubscription,
    cancelSubscription,
    deleteSubscription,
    refreshing,
    busy,
  } = useData()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const subs = getSubscriptions()
  const filtered = subs.filter((s) => (filter === 'all' || s.status === filter) && (!search || (getCustomer(s.customerId)?.name || '').toLowerCase().includes(search.toLowerCase()) || (getPlan(s.planId)?.name || '').toLowerCase().includes(search.toLowerCase())))

  return (
    <>
      <div className="page-header">
        <div><h2>Subscriptions <span className="title-count">{subs.length}</span></h2><div className="page-subtitle">Track member access, renewals, and recurring value</div></div>
        <div className="filters"><input placeholder="Search customer or plan..." value={search} onChange={(event) => setSearch(event.target.value)} />
          <OpenSubButton openForm={openForm} onRequestOpen={() => onCloseForm?.(true)} />
        </div>
      </div>

      <div className="filter-toolbar"><div className="status-tabs">{['all', 'active', 'cancelled', 'expired'].map((value) => <button key={value} className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div><span className="metric-pill">{filtered.length} subscriptions</span></div>

      <div className="card">
        <div className="card-body no-pad">
          {refreshing && filtered.length === 0 ? (
            <div className="empty-state"><h3>Loading subscriptions…</h3></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Icon name="repeat" size={28}/></div>
              <h3>No subscriptions found</h3>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Start</th>
                    <th>Next Renewal</th>
                    <th>Amount</th>
                    <th>Auto Renew</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => {
                    const c = getCustomer(s.customerId)
                    const p = getPlan(s.planId)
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
                          <StatusBadge status={s.status} />
                        </td>
                        <td>{formatDate(s.startDate)}</td>
                        <td>{formatDate(s.nextRenewal)}</td>
                        <td className="invoice-amount">{formatCurrency(s.amount)}</td>
                        <td>
                          {s.autoRenew ? (
                            <span className="badge badge-success">Yes</span>
                          ) : (
                            <span className="badge badge-muted">No</span>
                          )}
                        </td>
                        <td>
                          {s.status === 'active' && (
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ color: 'var(--danger)' }}
                              onClick={() => {
                                if (confirm('Cancel this subscription?')) cancelSubscription(s.id)
                              }}
                              disabled={busy}
                            >
                              <Icon name="clock" size={14}/> Cancel
                            </button>
                          )}
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                              if (confirm('Permanently delete?')) deleteSubscription(s.id)
                            }}
                            disabled={busy}
                          >
                            <Icon name="trash" size={14}/> Delete
                          </button>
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

      {openForm && (
        <SubscriptionForm onSave={saveSubscription} onClose={() => onCloseForm?.(false)} />
      )}
    </>
  )
}

function OpenSubButton({ onRequestOpen }) {
  return (
    <button className="btn btn-primary" onClick={onRequestOpen}>
      <Icon name="plus" size={16}/> Create Subscription
    </button>
  )
}
