import { useState } from 'react'
import { useData } from '../context/DataContext'
import { formatCurrency } from '../utils/helpers'
import PlanForm from '../components/PlanForm'
import Icon from '../components/Icon'

export default function Plans({ openForm, onCloseForm }) {
  const { getPlans, getSubscriptions, savePlan, deletePlan, refreshing, busy } = useData()
  const [editPlan, setEditPlan] = useState(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const plans = getPlans()
  const visiblePlans = plans.filter((plan) => plan.name.toLowerCase().includes(search.toLowerCase()) && (status === 'all' || (status === 'active' ? plan.active : !plan.active)))
  const showForm = openForm || editPlan

  return (
    <>
      <div className="page-header">
        <div><h2>Subscription plans</h2><div className="page-subtitle">Manage pricing and membership tiers</div></div>
        <div className="filters"><input aria-label="Search plans" placeholder="Search plans..." value={search} onChange={(event) => setSearch(event.target.value)} /><button className="btn btn-primary" onClick={() => setEditPlan({})} disabled={busy}><Icon name="plus" size={16} /> Create Plan</button></div>
      </div>

      <div className="filter-toolbar"><div className="status-tabs">{['all', 'active', 'inactive'].map((value) => <button key={value} className={status === value ? 'selected' : ''} onClick={() => setStatus(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div><span className="metric-pill">{visiblePlans.length} plans</span></div>

      <div className="plans-grid">
        {refreshing && plans.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}><h3>Loading plans…</h3></div>
        ) : visiblePlans.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <div className="empty-icon"><Icon name="plans" size={28}/></div>
            <h3>No plans yet</h3>
            <p>Create plans that customers can subscribe to</p>
            <br />
            <button className="btn btn-primary" onClick={() => setEditPlan({})}>
              <Icon name="plus" size={16}/> Create Plan
            </button>
          </div>
        ) : (
          visiblePlans.map((p) => (
            <div className="plan-card" key={p.id}>
              <div className="plan-card-heading"><div><div className="plan-name">{p.name}</div><span className="badge badge-info interval-badge">{p.interval}</span></div><span className="plan-tier-mark"><Icon name="plans" size={17}/></span></div>
              <div className="plan-price">
                {formatCurrency(p.price)}
                <span>/{p.interval}</span>
              </div>
              <div className="plan-desc">{p.description || ''}</div>
              <ul className="plan-features">
                {(p.features || []).map((f) => (
                  <li key={f}><Icon name="check" size={15}/>{f}</li>
                ))}
              </ul>
              <div style={{ marginBottom: 12 }}>
                {p.active ? (
                  <span className="badge badge-success">Active</span>
                ) : (
                  <span className="badge badge-muted">Inactive</span>
                )}
              </div>
              <div className="plan-subscriber-count">{getSubscriptions().filter((sub) => sub.planId === p.id && sub.status === 'active').length} active subscribers</div>
              <div className="plan-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => setEditPlan(p)} disabled={busy} title="Edit plan">
                  <Icon name="edit" size={15}/> Edit
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ color: 'var(--danger)' }}
                  onClick={() => {
                    if (confirm('Delete this plan?')) deletePlan(p.id)
                  }}
                  disabled={busy}
                >
                  <Icon name="trash" size={15}/> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <PlanForm
          plan={editPlan?.id ? editPlan : null}
          onSave={savePlan}
          onClose={() => {
            setEditPlan(null)
            onCloseForm?.()
          }}
        />
      )}
    </>
  )
}
