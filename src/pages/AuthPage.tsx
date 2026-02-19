import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, signup } from '../api/auth';
import './AuthPage.css';

type AuthMode = 'login' | 'signin' | 'register' | 'email';

/* ── Shared icon components ── */
const EyeOpen = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
);
const EyeOff = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
);
const GoogleIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
);
const MicrosoftIcon = () => (
    <svg width="15" height="15" viewBox="0 0 21 21">
        <rect x="1" y="1" width="9" height="9" fill="#f25022" /><rect x="11" y="1" width="9" height="9" fill="#7fba00" />
        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" /><rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
);

/* ── Reusable Input Field ── */
interface FieldProps {
    id: string; label: string; type?: string; placeholder: string;
    value: string; onChange: (v: string) => void;
    icon: React.ReactNode; showToggle?: boolean; onToggle?: () => void; showPw?: boolean;
    autoFocus?: boolean;
}
const Field: React.FC<FieldProps> = ({ id, label, type = 'text', placeholder, value, onChange, icon, showToggle, onToggle, showPw, autoFocus }) => (
    <div className="ap-field">
        <label className="ap-label" htmlFor={id}>{label}</label>
        <div className="ap-input-wrap">
            <span className="ap-field-icon">{icon}</span>
            <input
                id={id} type={showToggle ? (showPw ? 'text' : 'password') : type}
                className="ap-input" placeholder={placeholder} value={value}
                onChange={e => onChange(e.target.value)} autoFocus={autoFocus}
                autoComplete={type === 'email' ? 'email' : type === 'password' ? (id.includes('confirm') ? 'new-password' : 'current-password') : undefined}
            />
            {showToggle && (
                <button type="button" className="ap-eye" onClick={onToggle}>
                    {showPw ? <EyeOff /> : <EyeOpen />}
                </button>
            )}
        </div>
    </div>
);

/* ── Icons with better SVGs ── */
const IconEmail = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);
const IconLock = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);
const IconUser = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="7" r="4" /><path d="M5.5 21a8.38 8.38 0 0 1 13 0" />
    </svg>
);
const IconPhone = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.7a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.04 1h3a2 2 0 0 1 2 1.72c.128.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
    </svg>
);
const IconShield = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

/* ── Password Strength ── */
const pwStrength = (pw: string) => {
    if (!pw) return { level: 0, label: '', color: '#334155' };
    if (pw.length < 6) return { level: 1, label: 'Weak', color: '#ef4444' };
    if (pw.length < 10) return { level: 2, label: 'Fair', color: '#f59e0b' };
    if (pw.length < 14) return { level: 3, label: 'Good', color: '#3b82f6' };
    return { level: 4, label: 'Strong', color: '#10b981' };
};

/* ══════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════ */
const AuthPage: React.FC = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' | 'info' } | null>(null);

    /* Login / Sign In */
    const [liEmail, setLiEmail] = useState('');
    const [liPw, setLiPw] = useState('');
    const [showLiPw, setShowLiPw] = useState(false);
    const [remember, setRemember] = useState(false);

    /* Create Account */
    const [caName, setCaName] = useState('');
    const [caEmail, setCaEmail] = useState('');
    const [caPhone, setCaPhone] = useState('');
    const [caPw, setCaPw] = useState('');
    const [caCf, setCaCf] = useState('');
    const [showCaPw, setShowCaPw] = useState(false);
    const [showCaCf, setShowCaCf] = useState(false);
    const [agree, setAgree] = useState(false);

    /* Email tab */
    const [emEmail, setEmEmail] = useState('');

    const showToast = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 4200);
    };

    const switchMode = (m: AuthMode) => {
        setMode(m);
        setToast(null);
    };

    /* ── Login / Sign In submit ── */
    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!liEmail.trim() || !liPw) { showToast('Please enter your email and password.', 'error'); return; }
        setLoading(true);
        try {
            const res: any = await login({ usernameOrEmail: liEmail.trim(), password: liPw });
            if (res?.data?.token) localStorage.setItem('token', res.data.token);
            showToast('Access granted — redirecting…', 'success');
            setTimeout(() => navigate('/dashboard'), 1100);
        } catch (err: any) {
            const msg = err?.response?.data?.message;
            const isOffline = !err?.response;
            showToast(
                isOffline
                    ? 'Cannot reach server. Please try again later.'
                    : msg || 'Authentication failed. Check your credentials.',
                'error'
            );
        } finally { setLoading(false); }
    };

    /* ── Create Account submit ── */
    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!caName.trim() || !caEmail.trim() || !caPhone.trim() || !caPw || !caCf) {
            showToast('Please complete all required fields.', 'error'); return;
        }
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(caEmail)) { showToast('Please enter a valid email address.', 'error'); return; }
        if (caPw.length < 8) { showToast('Password must be at least 8 characters.', 'error'); return; }
        if (caPw !== caCf) { showToast('Passwords do not match.', 'error'); return; }
        if (!agree) { showToast('Please accept the Terms & Privacy Policy.', 'error'); return; }

        setLoading(true);
        try {
            await signup({ username: caName.trim(), email: caEmail.trim().toLowerCase(), phone: caPhone.trim(), password: caPw });
            showToast('🎉 Account created! Please log in.', 'success');
            // Reset form & switch to login
            setCaName(''); setCaEmail(''); setCaPhone(''); setCaPw(''); setCaCf(''); setAgree(false);
            setTimeout(() => switchMode('login'), 1400);
        } catch (err: any) {
            const status = err?.response?.status;
            const msg = err?.response?.data?.message;
            const isOffline = !err?.response;

            if (status === 409) {
                // Duplicate registration
                showToast(msg || 'You have already registered. Please log in instead.', 'error');
            } else if (isOffline) {
                showToast('Cannot reach server. Please try again later.', 'error');
            } else {
                showToast(msg || 'Registration failed. Please try again.', 'error');
            }
        } finally { setLoading(false); }
    };

    /* ── Email continue submit ── */
    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emEmail.trim() || !emailRe.test(emEmail)) { showToast('Enter a valid email address.', 'error'); return; }
        // Pre-fill email in Create Account tab and switch
        setCaEmail(emEmail.trim());
        showToast(`✓ Email saved. Complete your profile.`, 'success');
        setTimeout(() => switchMode('register'), 800);
    };

    /* ── Tabs config ── */
    const TABS: { id: AuthMode; label: string; icon: React.ReactNode }[] = [
        {
            id: 'login', label: 'Log In',
            icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></svg>
        },
        {
            id: 'signin', label: 'Sign In',
            icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M6 20v-1a6 6 0 0 1 12 0v1" /></svg>
        },
        {
            id: 'register', label: 'Register',
            icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" /></svg>
        },
        {
            id: 'email', label: 'Email',
            icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
        },
    ];
    const tabIndex = TABS.findIndex(t => t.id === mode);
    const strength = pwStrength(caPw);

    /* ── SSO Row ── */
    const SSORow = () => (
        <>
            <div className="ap-sso-row">
                <button type="button" className="ap-sso-btn"><GoogleIcon /> Google</button>
                <button type="button" className="ap-sso-btn"><MicrosoftIcon /> Microsoft</button>
            </div>
            <div className="ap-divider"><span>{mode === 'register' ? 'or create with email' : mode === 'email' ? 'or enter email below' : 'or use credentials'}</span></div>
        </>
    );

    return (
        <div className="ap-root">
            {/* Animated background */}
            <div className="ap-bg" aria-hidden="true">
                <div className="ap-orb ap-orb1" /><div className="ap-orb ap-orb2" /><div className="ap-orb ap-orb3" />
                <div className="ap-grid" />
                {Array.from({ length: 18 }, (_, i) => (
                    <span key={i} className="ap-particle" style={{ '--pi': i } as React.CSSProperties} />
                ))}
            </div>

            {/* ── CENTERED CARD ── */}
            <main className="ap-center">
                <div className="ap-card">

                    {/* Brand */}
                    <div className="ap-brand">
                        <div className="ap-logo-wrap">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <rect width="40" height="40" rx="12" fill="url(#bg)" />
                                <path d="M12 20h16M20 12l8 8-8 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                <defs>
                                    <linearGradient id="bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#6366f1" /><stop offset="1" stopColor="#06b6d4" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <h1 className="ap-brand-name">Welcome to <span style={{ color: '#06b6d4' }}>The Movie App</span></h1>
                        <p className="ap-brand-tag">Your Cinema, Anytime</p>
                    </div>

                    {/* ── Tabs ── */}
                    <div className="ap-tabs" role="tablist">
                        {TABS.map(t => (
                            <button key={t.id} role="tab" aria-selected={mode === t.id}
                                className={`ap-tab ${mode === t.id ? 'ap-tab--active' : ''}`}
                                onClick={() => switchMode(t.id)}>
                                {t.icon}<span>{t.label}</span>
                            </button>
                        ))}
                        <div className="ap-tab-slider" style={{ width: `calc(25% - 3px)`, transform: `translateX(calc(${tabIndex * 100}% + ${tabIndex * 4}px))` }} />
                    </div>

                    {/* ── Toast ── */}
                    {toast && (
                        <div className={`ap-toast ap-toast--${toast.type}`} role="alert">
                            <span className="ap-toast-icon">{toast.type === 'success' ? '✓' : toast.type === 'error' ? '⚠' : 'ℹ'}</span>
                            {toast.msg}
                        </div>
                    )}

                    {/* ════════════════════════════════════
              LOG IN  /  SIGN IN
          ════════════════════════════════════ */}
                    {(mode === 'login' || mode === 'signin') && (
                        <form className="ap-form" onSubmit={handleLoginSubmit} noValidate>
                            <p className="ap-form-sub">
                                {mode === 'login' ? 'Enter your credentials to access your workspace.' : 'Welcome back — authenticate to continue.'}
                            </p>
                            <SSORow />
                            <Field id="li-email" label="Email / Username" type="text" placeholder="you@company.com"
                                value={liEmail} onChange={setLiEmail} icon={<IconEmail />} autoFocus />
                            <Field id="li-pw" label="Password" placeholder="••••••••••"
                                value={liPw} onChange={setLiPw} icon={<IconLock />}
                                showToggle onToggle={() => setShowLiPw(!showLiPw)} showPw={showLiPw} />

                            <div className="ap-row-between">
                                <label className="ap-check">
                                    <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                                    <span className="ap-checkmark" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="ap-link">Forgot password?</a>
                            </div>

                            <button type="submit" id={`btn-${mode}`} className="ap-submit" disabled={loading}>
                                {loading ? <span className="ap-spinner" /> : <>{mode === 'login' ? 'Log In' : 'Sign In'} <span className="ap-arrow">→</span></>}
                            </button>

                            <p className="ap-switch">
                                No account?{' '}
                                <button type="button" className="ap-switch-btn" onClick={() => switchMode('register')}>
                                    Create one free
                                </button>
                            </p>

                            <button type="button" className="ap-guest"
                                onClick={() => { localStorage.setItem('token', 'guest-token'); navigate('/dashboard'); }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                Continue as Guest (Demo)
                            </button>
                        </form>
                    )}

                    {/* ════════════════════════════════════
              CREATE ACCOUNT  (Register)
          ════════════════════════════════════ */}
                    {mode === 'register' && (
                        <form className="ap-form" onSubmit={handleRegisterSubmit} noValidate>
                            <p className="ap-form-sub">
                                Join the platform — free forever. No credit card required.
                            </p>
                            <SSORow />

                            {/* Name + Phone row */}
                            <div className="ap-two-col">
                                <Field id="ca-name" label="Full Name" type="text" placeholder="Jane Smith"
                                    value={caName} onChange={setCaName} icon={<IconUser />} autoFocus />
                                <Field id="ca-phone" label="Phone" type="tel" placeholder="+91 98765 43210"
                                    value={caPhone} onChange={setCaPhone} icon={<IconPhone />} />
                            </div>

                            {/* Email — full width */}
                            <Field id="ca-email" label="Work Email" type="email" placeholder="you@company.com"
                                value={caEmail} onChange={setCaEmail} icon={<IconEmail />} />

                            {/* Password + Confirm row */}
                            <div className="ap-two-col">
                                <Field id="ca-pw" label="Password" placeholder="Min 8 chars"
                                    value={caPw} onChange={setCaPw} icon={<IconLock />}
                                    showToggle onToggle={() => setShowCaPw(!showCaPw)} showPw={showCaPw} />
                                <Field id="ca-cf" label="Confirm" placeholder="Re-enter"
                                    value={caCf} onChange={setCaCf} icon={<IconShield />}
                                    showToggle onToggle={() => setShowCaCf(!showCaCf)} showPw={showCaCf} />
                            </div>

                            {/* Password strength */}
                            {caPw && (
                                <div className="ap-pw-strength">
                                    <div className="ap-pw-bars">
                                        {[1, 2, 3, 4].map(n => (
                                            <div key={n} className="ap-pw-bar"
                                                style={{ background: strength.level >= n ? strength.color : 'rgba(255,255,255,0.07)' }} />
                                        ))}
                                    </div>
                                    <span className="ap-pw-label" style={{ color: strength.color }}>{strength.label}</span>
                                </div>
                            )}

                            {/* Confirm match indicator */}
                            {caCf && (
                                <div className={`ap-pw-match ${caPw === caCf ? 'match-ok' : 'match-fail'}`}>
                                    {caPw === caCf
                                        ? <><span>✓</span> Passwords match</>
                                        : <><span>✗</span> Passwords do not match</>
                                    }
                                </div>
                            )}

                            {/* Terms checkbox */}
                            <label className="ap-check ap-terms-check">
                                <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
                                <span className="ap-checkmark" />
                                <span>I agree to the <a href="#" className="ap-link">Terms of Service</a> and <a href="#" className="ap-link">Privacy Policy</a></span>
                            </label>

                            <button type="submit" id="btn-register" className="ap-submit ap-submit--green" disabled={loading}>
                                {loading ? <span className="ap-spinner" /> : <>Create Account <span className="ap-arrow">→</span></>}
                            </button>

                            <p className="ap-switch">
                                Already have an account?{' '}
                                <button type="button" className="ap-switch-btn" onClick={() => switchMode('login')}>Log in</button>
                            </p>
                        </form>
                    )}

                    {/* ════════════════════════════════════
              CONTINUE WITH EMAIL
          ════════════════════════════════════ */}
                    {mode === 'email' && (
                        <form className="ap-form" onSubmit={handleEmailSubmit} noValidate>
                            <p className="ap-form-sub">
                                Enter your work email to get started — we'll guide you through setup.
                            </p>
                            <SSORow />

                            <Field id="em-email" label="Work Email" type="email" placeholder="you@company.com"
                                value={emEmail} onChange={setEmEmail} icon={<IconEmail />} autoFocus />

                            {/* Feature pills */}
                            <div className="ap-email-features">
                                {['🔐 End-to-end encrypted', '⚡ Instant activation', '🌐 No spam, ever'].map(f => (
                                    <span key={f} className="ap-feat-pill">{f}</span>
                                ))}
                            </div>

                            <button type="submit" id="btn-email" className="ap-submit">
                                Continue with Email <span className="ap-arrow">→</span>
                            </button>

                            <p className="ap-switch">
                                Already have an account?{' '}
                                <button type="button" className="ap-switch-btn" onClick={() => switchMode('login')}>Log in</button>
                            </p>
                        </form>
                    )}

                    {/* Footer */}
                    <footer className="ap-footer">
                        <span>© 2026 The Movie App</span>
                        <span className="ap-sep">·</span>
                        <a href="#" className="ap-link">Security</a>
                        <span className="ap-sep">·</span>
                        <a href="#" className="ap-link">Privacy</a>
                        <span className="ap-sep">·</span>
                        <a href="#" className="ap-link">Help</a>
                    </footer>
                </div>

                {/* Trust badges */}
                <div className="ap-trust-row">
                    {['🔐 Zero-Trust', '⚡ Sub-100ms Auth', '🌐 Global CDN', '📋 SOC 2 Type II'].map(b => (
                        <div key={b} className="ap-trust-chip">{b}</div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default AuthPage;
