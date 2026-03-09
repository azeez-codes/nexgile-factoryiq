import React, { useState } from 'react';

const DEMO_USERS = [
    { email: 'admin@nexgile.com', password: 'admin123', name: 'Azeez', role: 'Admin', avatar: 'AM' },
    { email: 'customer@factoryiq.com', password: 'customer123', name: 'Suhana', role: 'Customer', avatar: 'JL' },
];

export default function LoginPage({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [focusEmail, setFocusEmail] = useState(false);
    const [focusPass, setFocusPass] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setTimeout(() => {
            const user = DEMO_USERS.find(u => u.email === email && u.password === password);
            if (user) {
                onLogin(user);
            } else {
                setError('Invalid email or password. Try admin@nexgile.com / admin123');
                setLoading(false);
            }
        }, 1000);
    };

    const fillDemo = (user) => {
        setEmail(user.email);
        setPassword(user.password);
        setError('');
    };

    return (
        <div style={{
            display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden',
            fontFamily: "'IBM Plex Sans', sans-serif",
        }}>
            {/* Left Panel */}
            <div style={{
                flex: 1, background: 'linear-gradient(145deg, #080c14 0%, #0d1829 50%, #0a1520 100%)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                padding: '48px', position: 'relative', overflow: 'hidden',
                borderRight: '1px solid #1e2d45',
            }}>
                {/* Background grid */}
                <div style={{
                    position: 'absolute', inset: 0, opacity: 0.04,
                    backgroundImage: 'linear-gradient(#00d4e0 1px, transparent 1px), linear-gradient(90deg, #00d4e0 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }} />
                {/* Glow orbs */}
                <div style={{
                    position: 'absolute', top: '15%', left: '20%',
                    width: '300px', height: '300px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0,212,224,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: '20%', right: '10%',
                    width: '250px', height: '250px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(139,108,247,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                {/* Logo */}
                <div style={{ position: 'relative', zIndex: 1, animation: 'fadeUp 0.6s ease both' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '12px',
                        background: 'rgba(0,212,224,0.06)', border: '1px solid rgba(0,212,224,0.15)',
                        borderRadius: '12px', padding: '10px 18px', marginBottom: '48px',
                    }}>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '8px',
                            background: 'linear-gradient(135deg, #00d4e0, #3d8ef8)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '14px', fontWeight: 800, color: '#080c14',
                            fontFamily: "'Syne', sans-serif",
                        }}>N</div>
                        <div>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '15px', color: '#eef2f8', lineHeight: 1 }}>Nexgile</div>
                            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#00d4e0', letterSpacing: '1px' }}>FactoryIQ</div>
                        </div>
                    </div>

                    <h1 style={{
                        fontFamily: "'Syne', sans-serif", fontSize: '42px', fontWeight: 800,
                        color: '#eef2f8', lineHeight: 1.15, marginBottom: '20px',
                    }}>
                        Manufacturing<br />
                        <span style={{ color: '#00d4e0' }}>Excellence</span><br />
                        Portal
                    </h1>
                    <p style={{ fontSize: '15px', color: '#7e8fa8', maxWidth: '360px', lineHeight: 1.7, fontWeight: 300 }}>
                        End-to-end visibility and collaboration across R&D, production, quality, supply chain, and after-sales.
                    </p>
                </div>

                {/* Stats */}
                <div style={{
                    position: 'relative', zIndex: 1, display: 'flex', gap: '24px',
                    animation: 'fadeUp 0.6s ease 0.2s both',
                }}>
                    {[
                        { value: '6', label: 'Core Modules', color: '#00d4e0' },
                        { value: '11', label: 'User Roles', color: '#22d472' },
                        { value: '26', label: 'Data Objects', color: '#f5a623' },
                        { value: '5', label: 'Integrations', color: '#8b6cf7' },
                    ].map((stat) => (
                        <div key={stat.label} style={{
                            background: 'rgba(255,255,255,0.03)', border: '1px solid #1e2d45',
                            borderRadius: '10px', padding: '14px 18px', minWidth: '80px',
                        }}>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '24px', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                            <div style={{ fontSize: '11px', color: '#3d4f68', marginTop: '2px' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div style={{
                width: '480px', flexShrink: 0,
                background: '#0e1420',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '48px',
            }}>
                <div style={{ width: '100%', animation: 'fadeUp 0.5s ease 0.1s both' }}>
                    <div style={{ marginBottom: '36px' }}>
                        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 800, color: '#eef2f8', marginBottom: '8px' }}>
                            Sign in
                        </h2>
                        <p style={{ fontSize: '14px', color: '#7e8fa8' }}>Access your manufacturing portal</p>
                    </div>

                    {/* Demo quick-fill */}
                    <div style={{ marginBottom: '28px' }}>
                        <div style={{ fontSize: '11px', fontFamily: "'IBM Plex Mono', monospace", color: '#3d4f68', letterSpacing: '1px', marginBottom: '10px' }}>
                            DEMO ACCOUNTS
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {DEMO_USERS.map((u) => (
                                <button key={u.email} onClick={() => fillDemo(u)} style={{
                                    flex: 1, padding: '10px 14px', borderRadius: '8px',
                                    border: '1px solid #1e2d45', background: '#141c2e',
                                    color: '#7e8fa8', fontSize: '12px', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '8px',
                                    transition: 'all 0.15s ease',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4e0'; e.currentTarget.style.color = '#00d4e0'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2d45'; e.currentTarget.style.color = '#7e8fa8'; }}
                                >
                                    <div style={{
                                        width: '26px', height: '26px', borderRadius: '6px',
                                        background: 'linear-gradient(135deg, #00d4e0, #3d8ef8)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '10px', fontWeight: 700, color: '#080c14', flexShrink: 0,
                                    }}>{u.avatar}</div>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ fontWeight: 500, fontSize: '12px' }}>{u.name}</div>
                                        <div style={{ fontSize: '10px', opacity: 0.7 }}>{u.role}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid #1e2d45', marginBottom: '28px' }} />

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                        {/* Email */}
                        <div style={{ marginBottom: '18px' }}>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#7e8fa8', marginBottom: '8px', letterSpacing: '0.3px' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => { setEmail(e.target.value); setError(''); }}
                                onFocus={() => setFocusEmail(true)}
                                onBlur={() => setFocusEmail(false)}
                                placeholder="you@company.com"
                                required
                                style={{
                                    width: '100%', padding: '12px 16px', borderRadius: '8px',
                                    border: `1px solid ${focusEmail ? '#00d4e0' : '#1e2d45'}`,
                                    background: '#141c2e', color: '#eef2f8', fontSize: '14px',
                                    outline: 'none', transition: 'border-color 0.2s ease',
                                    boxShadow: focusEmail ? '0 0 0 3px rgba(0,212,224,0.08)' : 'none',
                                }}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <label style={{ fontSize: '12px', fontWeight: 500, color: '#7e8fa8', letterSpacing: '0.3px' }}>Password</label>
                                <button type="button" style={{ fontSize: '12px', color: '#00d4e0', background: 'none', border: 'none', cursor: 'pointer' }}>
                                    Forgot password?
                                </button>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(''); }}
                                    onFocus={() => setFocusPass(true)}
                                    onBlur={() => setFocusPass(false)}
                                    placeholder="••••••••"
                                    required
                                    style={{
                                        width: '100%', padding: '12px 44px 12px 16px', borderRadius: '8px',
                                        border: `1px solid ${focusPass ? '#00d4e0' : '#1e2d45'}`,
                                        background: '#141c2e', color: '#eef2f8', fontSize: '14px',
                                        outline: 'none', transition: 'border-color 0.2s ease',
                                        boxShadow: focusPass ? '0 0 0 3px rgba(0,212,224,0.08)' : 'none',
                                    }}
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                                    color: '#3d4f68', fontSize: '16px', background: 'none', border: 'none', cursor: 'pointer',
                                }}>
                                    {showPass ? '🙈' : '👁'}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div style={{
                                padding: '12px 16px', borderRadius: '8px', marginBottom: '20px',
                                background: 'rgba(240,82,82,0.08)', border: '1px solid rgba(240,82,82,0.2)',
                                color: '#f05252', fontSize: '13px', animation: 'fadeIn 0.2s ease',
                            }}>
                                ⚠ {error}
                            </div>
                        )}

                        <button type="submit" disabled={loading} style={{
                            width: '100%', padding: '14px', borderRadius: '8px',
                            background: loading ? '#1e2d45' : 'linear-gradient(135deg, #00d4e0, #3d8ef8)',
                            color: loading ? '#3d4f68' : '#080c14',
                            fontSize: '15px', fontWeight: 700, fontFamily: "'Syne', sans-serif",
                            border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease', letterSpacing: '0.3px',
                        }}>
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <span style={{ display: 'inline-block', width: '14px', height: '14px', borderRadius: '50%', border: '2px solid #3d4f68', borderTopColor: '#00d4e0', animation: 'spin 0.7s linear infinite' }} />
                                    Signing in...
                                </span>
                            ) : 'Sign In →'}
                        </button>
                    </form>

                    <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '12px', color: '#3d4f68' }}>
                        Protected by enterprise SSO · <span style={{ color: '#00d4e0' }}>Nexgile Security</span>
                    </p>
                </div>
            </div>
        </div>
    );
}