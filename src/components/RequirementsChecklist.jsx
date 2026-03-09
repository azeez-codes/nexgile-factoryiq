import React, { useState } from 'react';

const categories = [
    {
        category: 'Access & Security', color: '#00d4e0',
        items: [
            { label: 'Role-based access control', detail: 'Users see only their programs, projects, sites, and permitted artifacts' },
            { label: 'Customer data segregation', detail: 'Strict isolation between customer accounts; no cross-tenant data leakage' },
        ],
    },
    {
        category: 'Data & Auditability', color: '#f5a623',
        items: [
            { label: 'Real-time status', detail: 'Live current status for milestones, work orders, quality events, and shipments' },
            { label: 'Auditable history', detail: 'Full change history for milestones, ECOs, quality events, and shipments' },
            { label: 'Bulk download packages', detail: 'Audit/compliance bundles, project evidence packs, and release-ready document sets' },
        ],
    },
    {
        category: 'Navigation & Search', color: '#3d8ef8',
        items: [
            { label: 'Global search', detail: 'Search across projects, documents, issues, and parts with filters and saved views' },
            { label: 'Configurable dashboards', detail: 'Customer-configurable widgets for project status, quality, shipments, and documents' },
            { label: 'Self-serve reporting', detail: 'Filters, saved views, scheduled exports (PDF/Excel/CSV), shareable report links' },
        ],
    },
    {
        category: 'Notifications & Alerts', color: '#e85d9a',
        items: [
            { label: 'Event-triggered notifications', detail: 'Alerts for delays, quality issues, cert expiry, shipment exceptions, and ECO changes' },
            { label: 'Predictive delivery risk flags', detail: 'Delivery risk indicators based on trend analysis and historical patterns' },
            { label: 'Quality risk indicators', detail: 'Supply disruption alerts and escaped defect tracking based on SPC trends' },
        ],
    },
    {
        category: 'Analytics & Insights', color: '#22d472',
        items: [
            { label: 'Executive portfolio dashboards', detail: 'On-time delivery, quality trends, capacity utilization, and service KPIs' },
            { label: 'SPC & process analytics', detail: 'Control charts, Cp/Cpk, out-of-control alerts, yield trends' },
            { label: 'Predictive insights', detail: 'Delivery risk, quality risk, and supply disruption alerts based on trends' },
        ],
    },
];

export default function RequirementsChecklist() {
    const [checked, setChecked] = useState({});
    const toggle = (key) => setChecked(p => ({ ...p, [key]: !p[key] }));

    const total = categories.reduce((a, c) => a + c.items.length, 0);
    const done = Object.values(checked).filter(Boolean).length;
    const pct = Math.round((done / total) * 100);

    return (
        <div style={{ padding: '28px', animation: 'fadeUp 0.4s ease both' }}>
            {/* Progress card */}
            <div style={{
                padding: '24px 28px', borderRadius: '12px', marginBottom: '28px',
                background: '#0e1420', border: '1px solid #1e2d45',
                display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap',
            }}>
                <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '36px', fontWeight: 800, color: pct === 100 ? '#22d472' : '#00d4e0', lineHeight: 1 }}>{pct}%</div>
                    <div style={{ fontSize: '12px', color: '#3d4f68', marginTop: '4px' }}>Review Progress</div>
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '13px', color: '#7e8fa8' }}>{done} of {total} requirements reviewed</span>
                        <span style={{ fontSize: '12px', fontFamily: "'IBM Plex Mono', monospace", color: '#3d4f68' }}>{total - done} remaining</span>
                    </div>
                    <div style={{ height: '8px', background: '#141c2e', borderRadius: '100px', overflow: 'hidden' }}>
                        <div style={{
                            height: '100%', width: `${pct}%`, borderRadius: '100px',
                            background: pct === 100 ? '#22d472' : 'linear-gradient(90deg, #00d4e0, #3d8ef8)',
                            transition: 'width 0.4s ease',
                        }} />
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    {categories.map(cat => {
                        const catDone = cat.items.filter((_, i) => checked[`${cat.category}-${i}`]).length;
                        return (
                            <div key={cat.category} style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '14px', fontWeight: 700, color: cat.color, fontFamily: "'Syne', sans-serif" }}>{catDone}/{cat.items.length}</div>
                                <div style={{ fontSize: '10px', color: '#3d4f68', maxWidth: '60px', lineHeight: 1.3 }}>{cat.category.split(' ')[0]}</div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Categories */}
            {categories.map((cat) => (
                <div key={cat.category} style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', fontWeight: 700, color: '#7e8fa8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{cat.category}</span>
                        <div style={{ flex: 1, height: '1px', background: '#1e2d45' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {cat.items.map((item, i) => {
                            const key = `${cat.category}-${i}`;
                            const isChecked = !!checked[key];
                            return (
                                <div key={key} onClick={() => toggle(key)} style={{
                                    display: 'flex', alignItems: 'flex-start', gap: '14px',
                                    padding: '14px 18px', borderRadius: '8px', cursor: 'pointer',
                                    background: isChecked ? cat.color + '07' : '#0e1420',
                                    border: `1px solid ${isChecked ? cat.color + '30' : '#1e2d45'}`,
                                    transition: 'all 0.15s ease',
                                }}
                                    onMouseEnter={e => { if (!isChecked) e.currentTarget.style.borderColor = '#2a3f5e'; }}
                                    onMouseLeave={e => { if (!isChecked) e.currentTarget.style.borderColor = '#1e2d45'; }}
                                >
                                    <div style={{
                                        width: '20px', height: '20px', borderRadius: '5px', flexShrink: 0, marginTop: '1px',
                                        background: isChecked ? cat.color : 'transparent',
                                        border: `1.5px solid ${isChecked ? cat.color : '#2a3f5e'}`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        transition: 'all 0.15s ease', fontSize: '12px', color: '#080c14', fontWeight: 700,
                                    }}>
                                        {isChecked && '✓'}
                                    </div>
                                    <div>
                                        <div style={{
                                            fontSize: '14px', fontWeight: 500,
                                            color: isChecked ? '#3d4f68' : '#eef2f8',
                                            textDecoration: isChecked ? 'line-through' : 'none',
                                            marginBottom: '3px',
                                        }}>{item.label}</div>
                                        <div style={{ fontSize: '12px', color: '#3d4f68', lineHeight: 1.5 }}>{item.detail}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}