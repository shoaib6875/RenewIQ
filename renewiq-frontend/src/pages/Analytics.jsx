import { useData } from '../context/DataContext'
import { formatCurrency } from '../utils/helpers'
import Icon from '../components/Icon'

export default function Analytics() {
  const { analytics, refreshing } = useData()
  if (!analytics) return <div className="empty-state"><h3>{refreshing ? 'Loading analytics…' : 'Analytics are unavailable'}</h3></div>

  const planDist = analytics.planDistribution || {}
  const statusDist = analytics.customerStatusBreakdown || {}
  const trend = analytics.monthlyRevenueTrend || []
  const planTotal = Object.values(planDist).reduce((sum, count) => sum + Number(count), 0)
  const customerTotal = Object.values(statusDist).reduce((sum, value) => sum + Number(value), 0)
  const maxRevenue = Math.max(1, ...trend.map((item) => Number(item.revenue)))
  const points = trend.map((item, index) => ({ x: trend.length <= 1 ? 300 : 28 + index * (544 / (trend.length - 1)), y: 170 - Number(item.revenue) / maxRevenue * 140 }))
  const line = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ')

  return <>
    <div className="page-header"><div><h2>Analytics</h2><div className="page-subtitle">A clear view of recurring revenue, retention, and collection health</div></div><span className="metric-pill"><span className="sync-dot"/> Live workspace data</span></div>
    <div className="stats-grid">
      <div className="stat-card indigo"><div className="stat-top"><div className="stat-label">Total revenue</div><span className="stat-icon"><Icon name="chart" size={17}/></span></div><div className="stat-value">{formatCurrency(analytics.totalRevenue)}</div><span className="stat-change up">Paid invoices to date</span></div>
      <div className="stat-card green"><div className="stat-top"><div className="stat-label">Active subscriptions</div><span className="stat-icon"><Icon name="repeat" size={17}/></span></div><div className="stat-value">{analytics.activeSubscriptions}</div><span className="stat-change up">Currently active</span></div>
      <div className="stat-card amber"><div className="stat-top"><div className="stat-label">Avg. revenue / sub</div><span className="stat-icon"><Icon name="plans" size={17}/></span></div><div className="stat-value">{formatCurrency(analytics.avgRevenuePerSubscription)}</div><span className="stat-change">Across active subscriptions</span></div>
      <div className="stat-card red"><div className="stat-top"><div className="stat-label">Pending collection</div><span className="stat-icon"><Icon name="invoice" size={17}/></span></div><div className="stat-value">{formatCurrency(analytics.pendingCollection)}</div><span className="stat-change down">Open invoice balance</span></div>
    </div>
    <div className="grid-2">
      <div className="card"><div className="card-header"><span className="card-title">Monthly revenue trend</span><span className="badge badge-info">6 month view</span></div><div className="card-body"><div className="revenue-chart analytics-chart"><svg viewBox="0 0 600 205" role="img" aria-label="Monthly revenue trend" preserveAspectRatio="none"><defs><linearGradient id="analyticsFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity=".3"/><stop offset="100%" stopColor="var(--primary)" stopOpacity="0"/></linearGradient></defs>{[30,75,120,165].map((y)=><line key={y} x1="20" x2="580" y1={y} y2={y} className="chart-gridline"/>)}{points.length>0&&<><path d={`${line} L ${points.at(-1).x} 184 L ${points[0].x} 184 Z`} fill="url(#analyticsFill)"/><path d={line} className="revenue-line"/>{points.map((point,index)=><g key={index} className="chart-point"><circle cx={point.x} cy={point.y} r="10" className="chart-point-hit"/><circle cx={point.x} cy={point.y} r="4" className="chart-point-dot"/><title>{trend[index].month}: {formatCurrency(trend[index].revenue)}</title></g>)}</>}</svg><div className="revenue-months">{trend.map((item)=><span key={`${item.year}-${item.month}`}>{item.month}</span>)}</div></div></div></div>
      <div className="card"><div className="card-header"><span className="card-title">Plan distribution</span><span className="badge badge-muted">Active subscriptions</span></div><div className="card-body">{Object.entries(planDist).length===0?<p className="muted-copy">No active subscriptions</p>:Object.entries(planDist).map(([name,count])=>{const percent=planTotal?Math.round(Number(count)/planTotal*100):0;return <div className="breakdown-row" key={name}><div className="breakdown-label"><span>{name}</span><strong>{count} <small>({percent}%)</small></strong></div><div className="progress-bar"><div className="progress-fill" style={{width:`${percent}%`}}/></div></div>})}</div></div>
    </div>
    <div className="grid-2">
      <div className="card"><div className="card-header"><span className="card-title">Customer status</span><span className="badge badge-info">Churn {Number(analytics.churnRate||0).toFixed(1)}%</span></div><div className="card-body">{Object.entries(statusDist).length?Object.entries(statusDist).map(([status,count])=>{const percent=customerTotal?Math.round(Number(count)/customerTotal*100):0;return <div className="breakdown-row" key={status}><div className="breakdown-label"><span className="capitalize">{status}</span><strong>{count} <small>({percent}%)</small></strong></div><div className="progress-bar"><div className="progress-fill" style={{width:`${percent}%`}}/></div></div>}):<p className="muted-copy">No customers</p>}</div></div>
      <div className="card"><div className="card-header"><span className="card-title">Payment collection</span><Icon name="invoice" size={17}/></div><div className="card-body collection-breakdown"><div><span>Total invoiced</span><strong>{formatCurrency(analytics.paymentCollection?.totalInvoiced)}</strong></div><div><span>Collected</span><strong>{formatCurrency(analytics.paymentCollection?.collected)}</strong></div><div><span>Pending</span><strong>{formatCurrency(analytics.paymentCollection?.pending)}</strong></div><div><span>Overdue</span><strong>{formatCurrency(analytics.paymentCollection?.overdue)}</strong></div><div><span>Collection rate</span><strong>{Number(analytics.paymentCollection?.collectionRate||0).toFixed(1)}%</strong></div></div></div>
    </div>
    <div className="card"><div className="card-header"><span className="card-title">Revenue by plan</span><span className="badge badge-muted">Paid invoices</span></div><div className="card-body no-pad"><div className="table-wrap"><table><thead><tr><th>Plan</th><th>Subscriptions</th><th>Total billed</th></tr></thead><tbody>{(analytics.revenueByPlan||[]).map((plan)=><tr key={plan.id}><td>{plan.name}</td><td>{plan.subscriptions}</td><td className="invoice-amount">{formatCurrency(plan.totalBilled)}</td></tr>)}{!(analytics.revenueByPlan||[]).length&&<tr><td colSpan={3} className="empty-cell">No data</td></tr>}</tbody></table></div></div></div>
  </>
}
