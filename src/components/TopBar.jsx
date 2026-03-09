import React from 'react';

export default function TopBar({ title, subtitle, activeTab }) {
    const now = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div style={{
            height: '60px', minHeight: '60px',
            background: '#0e1420', borderBottom: '1px solid #1e2d45',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 28px', flexShrink: 0,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '16px', fontWeight: 700, color: '#eef2f8', lineHeight: 1 }}>{title}</div>
                    <div style={{ fontSize: '12px', color: '#3d4f68', marginTop: '2px' }}>{subtitle}</div>
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '12px', fontFamily: "'IBM Plex Mono', monospace", color: '#3d4f68' }}>{now}</div>
                <div style={{ width: '1px', height: '20px', background: '#1e2d45' }} />
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '5px 12px', borderRadius: '6px',
                    background: 'rgba(34,212,114,0.08)', border: '1px solid rgba(34,212,114,0.2)',
                }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22d472' }} />
                    <span style={{ fontSize: '11px', color: '#22d472', fontFamily: "'IBM Plex Mono', monospace" }}>Systems Online</span>
                </div>
                <button style={{
                    padding: '7px 16px', borderRadius: '7px',
                    background: 'rgba(0,212,224,0.08)', border: '1px solid rgba(0,212,224,0.2)',
                    color: '#00d4e0', fontSize: '12px', cursor: 'pointer', fontWeight: 500,
                    fontFamily: "'IBM Plex Sans', sans-serif",
                }}>
                    Export PDF
                </button>
            </div>
        </div>
    );
}