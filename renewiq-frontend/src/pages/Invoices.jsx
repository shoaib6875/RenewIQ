import { useState } from 'react'
import { useData } from '../context/DataContext'
import { formatCurrency, formatDate } from '../utils/helpers'
import StatusBadge from '../components/StatusBadge'
import { api, saveBlob } from '../api/client'
import Icon from '../components/Icon'

export default function Invoices() {
  const { getInvoices, getCustomer, markInvoicePaid, showToast, refreshing, currentBiz } = useData()
  const [filter, setFilter] = useState('all')
  const [downloadingId, setDownloadingId] = useState(null)
  const [search, setSearch] = useState('')

  const invoices = getInvoices()
  const filtered = invoices.filter((invoice) => (filter === 'all' || invoice.status === filter) && (!search || invoice.invoiceNumber.toLowerCase().includes(search.toLowerCase()) || (getCustomer(invoice.customerId)?.name || '').toLowerCase().includes(search.toLowerCase())))

  const downloadPdf = async (invoice) => {
    setDownloadingId(invoice.id)
    try {
      const blob = await api.download(`/invoices/${invoice.id}/pdf`)
      saveBlob(blob, `${invoice.invoiceNumber || `invoice-${invoice.id}`}.pdf`)
    } catch (err) {
      showToast(err.message || 'Could not download invoice PDF', 'error')
    } finally { setDownloadingId(null) }
  }

  return (
    <>
      <div className="page-header">
        <div><h2>Invoices <span className="title-count">{invoices.length}</span></h2><div className="page-subtitle">Billing documents, collections, and payment status</div></div>
        <div className="filters"><input placeholder="Search invoice or customer..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
      </div>
      <div className="invoice-issuer-banner"><div className="issuer-monogram">{(currentBiz?.name || 'R').charAt(0).toUpperCase()}</div><div className="issuer-details"><span className="issuer-label">ISSUED BY</span><strong>{currentBiz?.name || 'Your business'}</strong><small>{currentBiz?.email || 'Billing and subscription management'}</small></div><span className="powered-tag">Powered by <strong>RenewIQ</strong></span></div>
      <div className="filter-toolbar"><div className="status-tabs">{['all', 'paid', 'pending', 'overdue'].map((value) => <button key={value} className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div><span className="metric-pill">{filtered.length} invoices</span></div>

      <div className="card invoice-page">
        <div className="card-body no-pad">
          {refreshing && filtered.length === 0 ? (
            <div className="empty-state"><h3>Loading invoices…</h3></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><Icon name="invoice" size={28}/></div>
              <h3>No invoices found</h3>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Invoice #</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Paid Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((inv) => {
                    const c = getCustomer(inv.customerId)
                    return (
                      <tr key={inv.id}>
                        <td>
                          <strong>{inv.invoiceNumber}</strong>
                        </td>
                        <td>{c?.name || '—'}</td>
                        <td className="invoice-amount">{formatCurrency(inv.amount)}</td>
                        <td>{formatDate(inv.dueDate)}</td>
                        <td>{formatDate(inv.paidDate)}</td>
                        <td>
                          <StatusBadge status={inv.status} />
                        </td>
                        <td>
                          <button className="btn btn-secondary btn-sm" onClick={() => downloadPdf(inv)} disabled={downloadingId === inv.id}>
                            {downloadingId === inv.id ? 'Preparing…' : <><Icon name="download" size={14}/> Download PDF</>}
                          </button>
                          {inv.status !== 'paid' && (
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => markInvoicePaid(inv.id)}
                            >
                              <Icon name="check" size={14}/> Mark Paid
                            </button>
                          )}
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
