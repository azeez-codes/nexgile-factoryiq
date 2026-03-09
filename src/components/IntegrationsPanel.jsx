import React from 'react';

const integrations = [
    { name: 'ERP', full: 'Enterprise Resource Planning', detail: 'Orders, POs, Invoices, Customer master, Item masters', color: '#3d8ef8', status: 'Active', fields: ['Orders', 'POs', 'Invoices', 'Customer Master', 'Item Masters'] },
    { name: 'MES', full: 'Manufacturing Execution System', detail: 'Work order progress, machine/test results, yields, timestamps', color: '#22d472', status: 'Active', fields: ['Work Orders', 'Machine Results', 'Test Data', 'Yield Metrics', 'Timestamps'] },
    { name: 'PLM', full: 'Product Lifecycle Management', detail: 'BOMs, ECO/ECR, drawings/specs, revision tracking', color: '#f5a623', status: 'Active', fields: ['BOM', 'ECO/ECR', 'Drawings', 'Specs', 'Revisions'] },
    { name: 'QMS', full: 'Quality Management System', detail: 'NCR/CAPA, audits, certification/test artifacts', color: '#e85d9a', status: 'Active', fields: ['NCR', 'CAPA', 'Audits', 'Certifications', 'Test Artifacts'] },
    { name: 'WMS', full: 'Warehouse Management System', detail: 'Inventory, movements, shipments, tracking events', color: '#8b6cf7', status: 'Active', fields: ['Inventory', 'Movements', 'Shipments', 'Tracking Events'] },
];

const dataObjects = [
    'Program', 'Project', 'Site / Facility', 'Customer Account', 'Work Order',
    'Operation / Station', 'Milestone', 'BOM', 'Document / Artifact', 'Revision',
    'ECO / ECR', 'Test Plan / Result', 'Certification Package', 'NCR', 'CAPA / 8D',
    'Audit', 'Supplier', 'PO', 'Shipment', 'Inventory Item / Lot',
    'Forecast', 'RMA', 'Repair Case', 'Warranty Claim', 'Spare Part Order', 'EOL Notice',
];

export default function IntegrationsPanel() {
    return (
        <div style={{ padding: '28px', animation: 'fadeUp 0.4s ease both' }}>
            {/* Stats */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '28px' }}>
                {[
                    { label: 'Integrations', value: '5', color: '#00d4e0' },
                    { label: 'All Active', value: '100%', color: '#22d472' },
                    { label: 'Data Objects', value: '26', color: '#f5a623' },
                    { label: 'Data Flows', value: '24+', color: '#8b6cf7' },
                ].map((s) => (
                    <div key={s.label} style={{ flex: 1, minWidth: '100px', padding: '16px 20px', borderRadius: '10px', background: '#0e1420', border: '1px solid #1e2d45' }}>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 800, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '12px', color: '#3d4f68', marginTop: '2px' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Integration cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px', marginBottom: '32px' }}>
                {integrations.map((intg, i) => (
                    <div key={intg.name} style={{
                        background: '#0e1420', border: '1px solid #1e2d45', borderRadius: '12px',
                        overflow: 'hidden', animation: 'fadeUp 0.3s ease both', animationDelay: `${i * 60}ms`,
                    }}>
                        <div style={{ height: '3px', background: intg.color }} />
                        <div style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '42px', height: '42px', borderRadius: '10px',
                                        background: intg.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', fontWeight: 700, color: intg.color,
                                    }}>{intg.name}</div>
                                    <div>
                                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 700, color: '#eef2f8' }}>{intg.name}</div>
                                        <div style={{ fontSize: '11px', color: '#3d4f68' }}>{intg.full}</div>
                                    </div>
                                </div>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '5px',
                                    padding: '4px 10px', borderRadius: '20px',
                                    background: 'rgba(34,212,114,0.08)', border: '1px solid rgba(34,212,114,0.2)',
                                }}>
                                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22d472' }} />
                                    <span style={{ fontSize: '10px', color: '#22d472', fontFamily: "'IBM Plex Mono', monospace" }}>{intg.status}</span>
                                </div>
                            </div>
                            <div style={{ fontSize: '13px', color: '#7e8fa8', marginBottom: '14px', lineHeight: 1.5 }}>{intg.detail}</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                {intg.fields.map((f) => (
                                    <span key={f} style={{
                                        fontSize: '11px', fontFamily: "'IBM Plex Mono', monospace",
                                        padding: '3px 9px', borderRadius: '5px',
                                        background: intg.color + '10', border: `1px solid ${intg.color}25`, color: intg.color,
                                    }}>{f}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Data objects */}
            <div style={{ background: '#0e1420', border: '1px solid #1e2d45', borderRadius: '12px', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '16px', fontWeight: 700, color: '#eef2f8' }}>Core Data Objects</div>
                    <span style={{
                        fontSize: '11px', fontFamily: "'IBM Plex Mono', monospace", padding: '3px 9px',
                        borderRadius: '20px', background: '#141c2e', color: '#3d4f68',
                    }}>{dataObjects.length} objects</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {dataObjects.map((obj) => (
                        <span key={obj} style={{
                            fontSize: '12px', fontFamily: "'IBM Plex Mono', monospace",
                            padding: '6px 12px', borderRadius: '6px',
                            background: '#141c2e', border: '1px solid #1e2d45', color: '#7e8fa8',
                            transition: 'all 0.15s ease', cursor: 'default',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4e0'; e.currentTarget.style.color = '#00d4e0'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2d45'; e.currentTarget.style.color = '#7e8fa8'; }}
                        >{obj}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}