import { useEffect, useState } from 'react'
import Modal from './Modal'
import { useData } from '../context/DataContext'
import { formatCurrency } from '../utils/helpers'

export default function SubscriptionForm({ onSave, onClose }) {
  const { getCustomers, getPlans, busy } = useData()
  const customers = getCustomers().filter((customer) => customer.status === 'active')
  const plans = getPlans().filter((plan) => plan.active)

  const [form, setForm] = useState({
    customerId: customers[0] ? String(customers[0].id) : '',
    planId: plans[0] ? String(plans[0].id) : '',
    startDate: new Date().toISOString().slice(0, 10),
    amount: plans[0]?.price || 0,
    autoRenew: true,
  })

  useEffect(() => {
    const selectionIsValid = customers.some((customer) => String(customer.id) === String(form.customerId))
    if (!selectionIsValid) {
      const nextId = customers[0] ? String(customers[0].id) : ''
      if (String(form.customerId) !== nextId) setForm((current) => ({ ...current, customerId: nextId }))
    }
  }, [customers, form.customerId])

  useEffect(() => {
    const selectedPlan = plans.find((plan) => String(plan.id) === String(form.planId))
    if (!selectedPlan) {
      const firstPlan = plans[0]
      const nextId = firstPlan ? String(firstPlan.id) : ''
      const nextAmount = firstPlan?.price || 0
      if (String(form.planId) !== nextId || Number(form.amount) !== Number(nextAmount)) {
        setForm((current) => ({ ...current, planId: nextId, amount: nextAmount }))
      }
    }
  }, [plans, form.planId, form.amount])

  const hasPrerequisites = customers.length > 0 && plans.length > 0
  const selectionsAreValid = customers.some((customer) => String(customer.id) === String(form.customerId)) &&
    plans.some((plan) => String(plan.id) === String(form.planId))
  const canSubmit = hasPrerequisites && selectionsAreValid && !busy

  const handlePlanChange = (planId) => {
    const selectedPlan = plans.find((plan) => String(plan.id) === String(planId))
    setForm((current) => ({ ...current, planId: String(planId), amount: selectedPlan?.price || 0 }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!canSubmit) return
    const saved = await onSave(form)
    if (saved === false) return
    onClose()
  }

  return (
    <Modal
      title="Create Subscription"
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!canSubmit}>
            {busy ? 'Creating…' : 'Create Subscription'}
          </button>
        </>
      }
    >
      {!hasPrerequisites && (
        <div className="subscription-prerequisite" role="alert">
          <strong>Set up your workspace first</strong>
          <span>Create at least one active Customer and one active Plan before adding a subscription.</span>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer *</label>
          <select
            value={form.customerId}
            disabled={!customers.length}
            onChange={(event) => setForm((current) => ({ ...current, customerId: String(event.target.value) }))}
          >
            {!customers.length && <option value="">No active customers available</option>}
            {customers.map((customer) => (
              <option key={customer.id} value={String(customer.id)}>{customer.name} ({customer.email})</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Plan *</label>
          <select value={form.planId} disabled={!plans.length} onChange={(event) => handlePlanChange(event.target.value)}>
            {!plans.length && <option value="">No active plans available</option>}
            {plans.map((plan) => (
              <option key={plan.id} value={String(plan.id)}>{plan.name} — {formatCurrency(plan.price)}/{plan.interval}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Start Date *</label>
            <input type="date" value={form.startDate} onChange={(event) => setForm((current) => ({ ...current, startDate: event.target.value }))} />
          </div>
          <div className="form-group">
            <label>Amount (₹)</label>
            <input type="number" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: Number(event.target.value) }))} />
          </div>
        </div>
        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={form.autoRenew} onChange={(event) => setForm((current) => ({ ...current, autoRenew: event.target.checked }))} style={{ width: 'auto' }} />
            Auto-renew on expiry
          </label>
        </div>
      </form>
    </Modal>
  )
}
