import React, { useState } from 'react';

const userGroups = [
    {
        type: 'Customer', color: '#00d4e0', bg: 'rgba(0,212,224,0.05)', border: 'rgba(0,212,224,0.15)',
        roles: [
            { name: 'Engineering', avatar: 'EN', perms: ['Program tracking', 'BOM/ECO', 'Technical docs', 'Quality data'] },
            { name: 'Supply Chain / Procurement', avatar: 'SC', perms: ['PO tracking', 'Inventory', 'Logistics', 'Forecasting'] },
            { name: 'Quality / Compliance', avatar: 'QC', perms: ['NCR/CAPA', 'Certifications', 'Audit records', 'SPC data'] },
            { name: 'Program / Project Mgmt', avatar: 'PM', perms: ['Portfolio view', 'Milestones', 'Dashboards', 'Reports'] },
            { name: 'After-Sales / Service', avatar: 'AS', perms: ['RMA portal', 'Repair tracking', 'Warranty claims', 'Spare parts'] },
        ],
    },
    {
        type: 'Internal', color: '#f5a623', bg: 'rgba(245,166,35,0.05)', border: 'rgba(245,166,35,0.15)',
        roles: [
            { name: 'Customer Success / Account Team', avatar: 'CS', perms: ['Full customer view', 'Communication', 'KPIs'] },
            { name: 'Production Planning', avatar: 'PP', perms: ['Work orders', 'Capacity', 'Scheduling', 'MRP'] },
            { name: 'Manufacturing Ops', avatar: 'MO', perms: ['Shop floor', 'WIP', 'Yield', 'Bottleneck'] },
            { name: 'Quality Engineering', avatar: 'QE', perms: ['Full QMS', 'NCR/CAPA mgmt', 'Calibration', 'SPC'] },
            { name: 'Logistics / Supply Chain', avatar: 'LS', perms: ['Shipments', 'Inventory', 'Supplier mgmt', 'Customs'] },
            { name: 'Service / Repair', avatar: 'SR', perms: ['RMA workflow', 'Repair cases', 'Diagnostics', 'EOL'] },
        ],
    },
];

export default function UsersPanel() {
    const [activeGroup, setActiveGroup] = useState('Customer');
    const group = userGroups.find(g => g.type === activeGroup);

    return (
        <div style={{ padding: '28px', animation: 'fadeUp 0.4s ease both' }}>
            {/* Summary */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '28px' }}>
                {[
                    { label: 'Total Roles', value: '11', color: '#00d4e0' },
                    { label: 'Customer Roles', value: '5', color: '#22d472' },
                    { label: 'Internal Roles', value: '6', color: '#f5a623' },
                    { label: 'Access Levels', value: '3', color: '#8b6cf7' },
                ].map((s) => (
                    <div key={s.label} style={{ flex: 1, minWidth: '100px', padding: '16px 20px', borderRadius: '10px', background: '#0e1420', border: '1px solid #1e2d45' }}>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 800, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '12px', color: '#3d4f68', marginTop: '2px' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Tab toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {userGroups.map((g) => (
                    <button key={g.type} onClick={() => setActiveGroup(g.type)} style={{
                        padding: '9px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 600,
                        background: activeGroup === g.type ? g.color + '15' : '#0e1420',
                        border: `1px solid ${activeGroup === g.type ? g.color + '40' : '#1e2d45'}`,
                        color: activeGroup === g.type ? g.color : '#7e8fa8',
                        cursor: 'pointer', transition: 'all 0.15s ease',
                        fontFamily: "'IBM Plex Sans', sans-serif",
                    }}>
                        {g.type} Users ({g.roles.length})
                    </button>
                ))}
            </div>

            {/* Role cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                {group.roles.map((role, i) => (
                    <div key={i} style={{
                        background: '#0e1420', border: `1px solid ${group.border}`,
                        borderRadius: '10px', padding: '18px',
                        animation: 'fadeUp 0.3s ease both', animationDelay: `${i * 50}ms`,
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '9px', flexShrink: 0,
                                background: group.color + '18', color: group.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '11px', fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace",
                            }}>{role.avatar}</div>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: '#eef2f8', lineHeight: 1.3 }}>{role.name}</div>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {role.perms.map((p, j) => (
                                <span key={j} style={{
                                    fontSize: '11px', fontFamily: "'IBM Plex Mono', monospace",
                                    padding: '3px 8px', borderRadius: '5px',
                                    background: '#141c2e', border: '1px solid #1e2d45', color: '#7e8fa8',
                                }}>{p}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}