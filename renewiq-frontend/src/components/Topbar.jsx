import { useTheme } from '../context/ThemeContext'
import { useData } from '../context/DataContext'
import Icon from './Icon'

const TITLES = { dashboard: 'Dashboard', customers: 'Customers', subscriptions: 'Subscriptions', plans: 'Plans', invoices: 'Invoices', renewals: 'Upcoming Renewals', analytics: 'Analytics', ai: 'AI Insights' }

export default function Topbar({ page, onMenuClick, onSearch, onNavigate }) {
  const { isDark, toggleTheme } = useTheme()
  const { currentBiz } = useData()
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-btn" onClick={onMenuClick} aria-label="Open navigation"><Icon name="menu" /></button>
        <div><h1 className="page-title">{TITLES[page] || page}</h1><div className="topbar-breadcrumb">Workspace <span>/</span> {TITLES[page] || page}</div></div>
      </div>
      <div className="topbar-right">
        <div className="workspace-pill"><span className="workspace-dot" /><span>{currentBiz?.name || 'Workspace'}</span><small>Production</small></div>
        <div className="topbar-shortcuts">
          <button type="button" onClick={() => onNavigate?.('customers')} title="Open customers"><Icon name="plus" size={15} /> Customer</button>
          <button type="button" onClick={() => onNavigate?.('invoices')} title="Open invoices"><Icon name="invoice" size={15} /> Invoices</button>
        </div>
        <div className="search-box"><span className="search-icon"><Icon name="search" size={16} /></span><input type="text" placeholder="Search customers..." onChange={(e) => onSearch?.(e.target.value)} /></div>
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme"><Icon name={isDark ? 'sun' : 'moon'} size={17} /></button>
      </div>
    </header>
  )
}
