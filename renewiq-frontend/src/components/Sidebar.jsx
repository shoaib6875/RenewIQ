import { useData } from '../context/DataContext'
import Icon from './Icon'

const NAV = [
  { section: 'OVERVIEW', items: [{ id: 'dashboard', icon: 'dashboard', label: 'Dashboard' }, { id: 'customers', icon: 'users', label: 'Customers' }, { id: 'subscriptions', icon: 'repeat', label: 'Subscriptions' }, { id: 'plans', icon: 'plans', label: 'Plans' }] },
  { section: 'BILLING', items: [{ id: 'invoices', icon: 'invoice', label: 'Invoices' }, { id: 'renewals', icon: 'clock', label: 'Renewals' }] },
  { section: 'INTELLIGENCE', items: [{ id: 'analytics', icon: 'chart', label: 'Analytics' }, { id: 'ai', icon: 'sparkles', label: 'AI Insights' }] },
]

export default function Sidebar({ page, onNavigate, open, onClose }) {
  const { currentBiz, logout } = useData()
  return <>
    <div className={`sidebar-overlay ${open ? 'show' : ''}`} onClick={onClose} />
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo"><div className="logo-icon">R</div><span>RenewIQ</span></div>
        <div className="business-badge"><div className="biz-workspace-label"><span className="workspace-dot"/> ACTIVE WORKSPACE</div><div className="biz-name">{currentBiz?.name || 'FitPro Gym'}</div><div className="biz-plan">Production workspace</div></div>
      </div>
      <nav className="sidebar-nav">{NAV.map((group)=><div className="nav-section" key={group.section}><div className="nav-section-title">{group.section}</div>{group.items.map((item)=><button key={item.id} className={`nav-item ${page===item.id?'active':''}`} onClick={()=>onNavigate(item.id)}><span className="icon"><Icon name={item.icon} size={18}/></span><span>{item.label}</span>{page===item.id&&<i className="nav-active-marker"/>}</button>)}</div>)}</nav>
      <div className="sidebar-footer"><div className="user-info"><div className="user-avatar">{(currentBiz?.ownerName||'A').charAt(0).toUpperCase()}</div><div className="user-details"><div className="name">{currentBiz?.ownerName || 'Workspace Admin'}</div><div className="email">{currentBiz?.email || ''}</div></div><span className="profile-presence"/></div><button className="btn btn-ghost btn-sm btn-full logout-action" onClick={logout}><Icon name="logout" size={16}/> Sign out</button></div>
    </aside>
  </>
}
