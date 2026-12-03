import { useData } from '../context/DataContext'
import Icon from '../components/Icon'

const actions = [
  { title: 'Send renewal reminders', desc: 'Reach members expiring within the next seven days', icon: 'clock' },
  { title: 'Offer an upgrade path', desc: 'Introduce premium value to long-tenure members', icon: 'plans' },
  { title: 'Enable auto-renew defaults', desc: 'Reduce avoidable gaps in recurring membership', icon: 'repeat' },
  { title: 'Segment inactive users', desc: 'Build a focused, personal win-back campaign', icon: 'users' },
]

export default function AIInsights() {
  const { insights, generateAiInsights, busy, refreshing } = useData()
  return <>
    <div className="page-header"><div><h2>AI Insights</h2><div className="page-subtitle">Actionable signals for retention and expansion</div></div><button className="btn btn-primary generate-insights" onClick={generateAiInsights} disabled={busy}><Icon name="sparkles" size={16}/>{busy ? 'Generating…' : 'Generate Fresh AI Insights'}</button></div>
    <div className="intelligence-banner"><div className="intelligence-mark"><Icon name="sparkles" size={20}/></div><div><strong>RenewIQ Intelligence</strong><p>Patterns from subscriptions and billing activity, translated into clear next steps.</p></div><span className="badge badge-success">Analysis ready</span></div>
    <div className="insight-grid">
      {refreshing && insights.length === 0 ? <div className="empty-state"><h3>Loading insights…</h3></div> : insights.length === 0 ? <div className="empty-state"><h3>No saved insights yet</h3><p>Generate an analysis to review retention risks and upgrade opportunities.</p></div> : insights.map((insight, index) => {
        const type = String(insight.type || insight.category || 'revenue').toLowerCase()
        const risk = type.includes('churn') || type.includes('risk')
        const kind = risk ? 'churn' : type.includes('upsell') || type.includes('upgrade') ? 'upsell' : 'revenue'
        const confidence = insight.confidence ? Math.round(Number(insight.confidence) * (Number(insight.confidence) <= 1 ? 100 : 1)) : Math.min(96, 78 + index * 5)
        const impact = insight.impact ? Math.round(Number(insight.impact) * (Number(insight.impact) <= 1 ? 100 : 1)) : risk ? 84 : 72
        return <article className={`intelligence-card ${kind}`} key={insight.id}>
          <div className="intelligence-card-top"><div className={`insight-icon ${risk ? 'warning' : kind === 'upsell' ? 'success' : 'info'}`}><Icon name={risk ? 'users' : kind === 'upsell' ? 'plans' : 'chart'} size={18}/></div><span className={`insight-type-tag ${kind}`}>{kind === 'churn' ? 'CHURN RISK' : kind === 'upsell' ? 'UPSELL' : 'REVENUE'}</span><span className={`badge ${insight.severity === 'warning' ? 'badge-warning' : insight.severity === 'success' ? 'badge-success' : 'badge-info'}`}>{insight.severity || 'Signal'}</span></div>
          <h3>{insight.title}</h3><p>{insight.description || insight.text || 'Review this signal alongside recent customer activity.'}</p>
          <div className="insight-meters"><div><span>Impact</span><strong>{impact}%</strong><div className="impact-track"><i style={{width:`${impact}%`}}/></div></div><div><span>Confidence</span><strong>{confidence}%</strong><div className="impact-track"><i style={{width:`${confidence}%`}}/></div></div></div>
          <div className="intelligence-card-foot"><span>{insight.generatedAt ? new Date(insight.generatedAt).toLocaleString() : 'Saved insight'}</span><Icon name="arrow" size={16}/></div>
        </article>
      })}
    </div>
    <div className="card recommended-actions"><div className="card-header"><div><span className="card-title">Recommended actions</span><p className="page-subtitle">Practical ways to turn insight into action</p></div></div><div className="card-body"><div className="grid-3">{actions.map((action)=><div className="recommended-action" key={action.title}><span><Icon name={action.icon} size={17}/></span><div><strong>{action.title}</strong><p>{action.desc}</p></div><Icon name="arrow" size={15}/></div>)}</div></div></div>
  </>
}
