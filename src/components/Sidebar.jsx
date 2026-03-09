import React from 'react';

const navItems = [
    { id: 'modules', label: 'Functional Modules', icon: '⬡', badge: '6' },
    { id: 'users', label: 'Users & Roles', icon: '◎', badge: '11' },
    { id: 'integrations', label: 'Integrations', icon: '⬟', badge: '5' },
    { id: 'requirements', label: 'Requirements', icon: '✦', badge: '13' },
];

export default function Sidebar({ active, setActive, user, onLogout }) {
    return (
        <aside style={{
            width: '256px', minWidth: '256px', maxWidth: '256px',
            height: '100vh', background: '#0e1420',
            borderRight: '1px solid #1e2d45',
            display: 'flex', flexDirection: 'column',
            flexShrink: 0, overflow: 'hidden',
        }}>
            {/* Logo */}
            <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid #1e2d45', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <div style={{
                        width: '34px', height: '34px', borderRadius: '9px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #00d4e0, #3d8ef8)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '15px', fontWeight: 800, color: '#080c14', fontFamily: "'Syne', sans-serif",
                    }}>N</div>
                    <div>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: '#eef2f8', lineHeight: 1 }}>Nexgile</div>
                        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#00d4e0', letterSpacing: '1.5px', marginTop: '2px' }}>FACTORYIQ</div>
                    </div>
                </div>
                <div style={{
                    marginTop: '12px', padding: '6px 10px', borderRadius: '6px',
                    background: 'rgba(0,212,224,0.06)', border: '1px solid rgba(0,212,224,0.12)',
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22d472', flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#7e8fa8', fontFamily: "'IBM Plex Mono', monospace" }}>Portal v1.0 · Live</span>
                </div>
            </div>

            {/* Nav */}
            <nav style={{ padding: '16px 12px', flex: 1, overflowY: 'auto' }}>
                <div style={{ fontSize: '10px', fontFamily: "'IBM Plex Mono', monospace", color: '#3d4f68', letterSpacing: '1.5px', padding: '0 8px', marginBottom: '8px' }}>
                    SPECIFICATION
                </div>
                {navItems.map((item) => {
                    const isActive = active === item.id;
                    return (
                        <button key={item.id} onClick={() => setActive(item.id)} style={{
                            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '10px 12px', borderRadius: '8px', marginBottom: '2px',
                            background: isActive ? 'rgba(0,212,224,0.1)' : 'transparent',
                            color: isActive ? '#00d4e0' : '#7e8fa8',
                            fontSize: '13.5px', fontWeight: isActive ? 600 : 400,
                            border: isActive ? '1px solid rgba(0,212,224,0.2)' : '1px solid transparent',
                            transition: 'all 0.15s ease', cursor: 'pointer',
                            fontFamily: "'IBM Plex Sans', sans-serif",
                        }}
                            onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = '#141c2e'; e.currentTarget.style.color = '#eef2f8'; } }}
                            onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#7e8fa8'; } }}
                        >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ fontSize: '16px', width: '20px', textAlign: 'center' }}>{item.icon}</span>
                                {item.label}
                            </span>
                            <span style={{
                                fontSize: '10px', fontFamily: "'IBM Plex Mono', monospace",
                                padding: '2px 7px', borderRadius: '20px',
                                background: isActive ? 'rgba(0,212,224,0.15)' : '#141c2e',
                                color: isActive ? '#00d4e0' : '#3d4f68',
                            }}>{item.badge}</span>
                        </button>
                    );
                })}

                {/* Divider */}
                <div style={{ borderTop: '1px solid #1e2d45', margin: '16px 0 12px' }} />
                <div style={{ fontSize: '10px', fontFamily: "'IBM Plex Mono', monospace", color: '#3d4f68', letterSpacing: '1.5px', padding: '0 8px', marginBottom: '8px' }}>
                    PORTAL STATUS
                </div>
                {[
                    { label: 'Modules', count: '6 / 6', color: '#22d472' },
                    { label: 'Integrations', count: '5 Active', color: '#00d4e0' },
                    { label: 'Requirements', count: '13 Items', color: '#f5a623' },
                ].map((s) => (
                    <div key={s.label} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '8px 12px', borderRadius: '6px', marginBottom: '2px',
                    }}>
                        <span style={{ fontSize: '12px', color: '#3d4f68' }}>{s.label}</span>
                        <span style={{ fontSize: '11px', fontFamily: "'IBM Plex Mono', monospace", color: s.color }}>{s.count}</span>
                    </div>
                ))}
            </nav>

            {/* User Profile */}
            <div style={{ padding: '16px', borderTop: '1px solid #1e2d45', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <div style={{
                        width: '36px', height: '36px', borderRadius: '9px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #00d4e0, #3d8ef8)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '12px', fontWeight: 700, color: '#080c14',
                    }}>{user?.avatar || 'U'}</div>
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: '#eef2f8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
                        <div style={{ fontSize: '11px', color: '#3d4f68', fontFamily: "'IBM Plex Mono', monospace" }}>{user?.role || 'Viewer'}</div>
                    </div>
                </div>
                <button onClick={onLogout} style={{
                    width: '100%', padding: '8px', borderRadius: '7px', fontSize: '12px',
                    color: '#3d4f68', border: '1px solid #1e2d45', background: 'transparent',
                    cursor: 'pointer', transition: 'all 0.15s ease', fontFamily: "'IBM Plex Sans', sans-serif",
                }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#f05252'; e.currentTarget.style.color = '#f05252'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2d45'; e.currentTarget.style.color = '#3d4f68'; }}
                >
                    Sign Out
                </button>
            </div>
        </aside>
    );
}