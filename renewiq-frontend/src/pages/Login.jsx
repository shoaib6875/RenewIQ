import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useTheme } from '../context/ThemeContext'

export default function Login() {
  const { login, signup, busy, error, clearError } = useData()
  const { isDark, toggleTheme } = useTheme()
  const [tab, setTab] = useState('login')
  const [loginForm, setLoginForm] = useState({ email: 'admin@fitpro.gym', password: 'demo123' })
  const [signupForm, setSignupForm] = useState({ businessName: '', name: '', email: '', password: '' })

  const handleLogin = (e) => {
    e.preventDefault()
    login(loginForm.email, loginForm.password)
  }

  const handleSignup = (e) => {
    e.preventDefault()
    signup(signupForm)
  }

  return (
    <div className="auth-screen">
      <button className="theme-toggle auth-theme-btn" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
        {isDark ? '☀' : '☾'}
      </button>
      <div className="auth-shell">
        <section className="auth-showcase">
          <div className="showcase-brand"><div className="logo-icon">R</div><span>RenewIQ</span></div>
          <div className="showcase-copy">
            <span className="eyebrow"><i /> Subscription operations, in focus</span>
            <h1>Keep every renewal <span>in motion.</span></h1>
            <p>One clear workspace for recurring revenue, customer relationships, and the moments that keep business moving.</p>
          </div>
          <div className="showcase-features">
            <div className="showcase-feature"><span className="feature-mark">01</span><div><strong>Multi-tenant isolation</strong><small>Your customer and billing data stays in its own workspace.</small></div></div>
            <div className="showcase-feature"><span className="feature-mark">02</span><div><strong>Automated renewals</strong><small>Keep upcoming renewals and billing cycles in view.</small></div></div>
            <div className="showcase-feature"><span className="feature-mark">03</span><div><strong>Gemini churn AI</strong><small>Turn billing signals into practical retention actions.</small></div></div>
          </div>
          <div className="showcase-foot"><span>Built for teams that run on recurring revenue</span><span className="showcase-status"><i /> Systems operational</span></div>
        </section>

        <section className="auth-panel">
          <div className="auth-card">
            <div className="auth-logo"><div className="logo-icon">R</div><h1>{tab === 'login' ? 'Welcome back' : 'Create your workspace'}</h1></div>
            <p className="auth-subtitle">{tab === 'login' ? 'Sign in to your RenewIQ workspace' : 'Start managing recurring revenue with clarity'}</p>

            <div className="auth-tabs">
              <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { clearError(); setTab('login') }}>Login</button>
              <button className={`auth-tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => { clearError(); setTab('signup') }}>Sign Up</button>
            </div>

            {tab === 'login' ? (
              <form onSubmit={handleLogin}>
                <div className="form-group"><label>Email</label><input type="email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} placeholder="you@business.com" required /></div>
                <div className="form-group"><label>Password</label><input type="password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="Enter your password" required /></div>
                <button type="submit" className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Signing in…' : 'Login to Dashboard'}<span aria-hidden="true">→</span></button>
              </form>
            ) : (
              <form onSubmit={handleSignup}>
                <div className="form-group"><label>Business Name</label><input value={signupForm.businessName} onChange={(e) => setSignupForm({ ...signupForm, businessName: e.target.value })} placeholder="e.g. FitPro Gym" required /></div>
                <div className="form-group"><label>Your Name</label><input value={signupForm.name} onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })} placeholder="John Doe" required /></div>
                <div className="form-group"><label>Email</label><input type="email" value={signupForm.email} onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })} placeholder="you@business.com" required /></div>
                <div className="form-group"><label>Password</label><input type="password" value={signupForm.password} onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })} placeholder="Min 6 characters" required minLength={6} /></div>
                <button type="submit" className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Creating account…' : 'Create Account'}<span aria-hidden="true">→</span></button>
              </form>
            )}

            {error && <div className="api-error" role="alert">{error}</div>}
            <div className="auth-divider"><span>or explore the live workspace</span></div>
            <button type="button" className="btn btn-demo btn-full demo-login-btn" disabled={busy} onClick={() => { setTab('login'); setLoginForm({ email: 'admin@fitpro.gym', password: 'demo123' }); login('admin@fitpro.gym', 'demo123') }}>
              <span className="demo-spark">✦</span>{busy ? 'Connecting…' : 'Try Live Demo (FitPro Gym)'}<span aria-hidden="true">→</span>
            </button>
            <div className="auth-demo"><span>Demo credentials</span><strong>admin@fitpro.gym <i>·</i> demo123</strong></div>
          </div>
          <p className="auth-legal">Secure workspace access <span>·</span> Tenant-isolated by design</p>
        </section>
      </div>
    </div>
  )
}
