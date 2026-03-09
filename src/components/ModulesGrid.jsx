import React, { useState } from 'react';

const modules = [
    {
        id: 'A', label: 'Program & Project Tracking', subtitle: 'R&D → NPI → Production',
        color: '#00d4e0', icon: '◈', count: 6,
        capabilities: [
            'Portfolio view with health indicators (Green/Yellow/Red), milestones, owners, and sites',
            'Planned vs actual tracking: Gantt-style milestones, dependencies, critical path flags, delay reasons',
            'Work-order drill-down: build stages, line/shift progress, throughput, cycle time, bottleneck indicators',
            'R&D/NPI stage gates: requirements traceability, design reviews, prototype iterations, qualification checklist',
            'Engineering artifacts: BOM, drawings/specs, ECO log with impact summary, revision history, change notifications',
            'Evidence repository: test plans/results, FAI/PPAP readiness artifacts, photos/videos, sign-off records',
        ],
    },
    {
        id: 'B', label: 'Production Visibility', subtitle: 'Multi-site Real-time',
        color: '#3d8ef8', icon: '⬡', count: 4,
        capabilities: [
            'Real-time dashboards: line assignment, WIP, output vs plan, yield, rework, shift performance',
            'Quality-in-line: AOI/X-ray/visual inspection results, defect Pareto, top defect modes and stations',
            'Capacity view: site/line capacity, changeovers, constraints, transfer status between facilities',
            'Customer-facing summaries vs internal deep views (same data; different permissions/filters)',
        ],
    },
    {
        id: 'C', label: 'Quality & Compliance', subtitle: 'Standards & Audits',
        color: '#f5a623', icon: '◎', count: 5,
        capabilities: [
            'Certification library: ISO/IATF/AS/EN/IRIS/NADCAP/FDA with metadata & versioning',
            'Expiry/renewal tracking: alerts, renewal tasks, downloadable audit-ready bundles',
            'NCR/CAPA workflows: containment, RCA (5-Why/Fishbone), 8D, effectiveness verification',
            'SPC & quality analytics: control charts, Cp/Cpk, out-of-control alerts, yield trends, escaped defects',
            'Audit management: schedules, checklists, findings closure, calibration/Gage R&R records',
        ],
    },
    {
        id: 'D', label: 'Supply Chain & Materials', subtitle: 'Inventory & Logistics',
        color: '#e85d9a', icon: '⬟', count: 5,
        capabilities: [
            'PO and supplier tracking: PO status, lead-time trends, incoming inspection, supplier scorecards',
            'Inventory: global stock, allocated vs available, consignment, min/max thresholds, location/bin drill-down',
            'Logistics: shipment tracking, customs milestones, exception alerts, delivery ETA updates',
            'Obsolescence: lifecycle status (Active/NRND/EOL), alternates, LTB planning, redesign tracking',
            'Forecast collaboration: customer forecast upload, MRP outputs, capacity commitments, accuracy view',
        ],
    },
    {
        id: 'E', label: 'After-Sales & Service', subtitle: 'RMA / Repair / Warranty',
        color: '#8b6cf7', icon: '⬠', count: 5,
        capabilities: [
            'RMA intake: self-service requests, reason codes, labels, shipment tracking, triage routing',
            'Repair visibility: diagnostics, quote/approval workflow, repair actions log, final test, outbound tracking',
            'Warranty handling: coverage checks, claims workflow, failure trend analytics, approvals',
            'Spare parts: catalog, stock/availability, ordering, delivery tracking, cross-references',
            'EOL support: EOL notices, LTB programs, long-term storage/consignment, redesign coordination',
        ],
    },
    {
        id: 'F', label: 'Collaboration & Knowledge', subtitle: 'Documents & Communication',
        color: '#22d472', icon: '◉', count: 4,
        capabilities: [
            'Project-scoped communication threads with attachments and full searchable history',
            'Document collaboration: versioning, approvals, baselines, change notifications, markup/annotation',
            'Engineering viewers: 3D CAD viewing, Gerber/schematics, interactive BOM with availability signals',
            'Knowledge base: processes, capabilities, test procedures, training, FAQs, contact directory/SLAs',
        ],
    },
];

export default function ModulesGrid() {
    const [expanded, setExpanded] = useState(null);

    return (
        <div style={{ padding: '28px', animation: 'fadeUp 0.4s ease both' }}>
            {/* Summary bar */}
            <div style={{
                display: 'flex', gap: '16px', marginBottom: '28px', flexWrap: 'wrap',
            }}>
                {[
                    { label: 'Total Modules', value: '6', color: '#00d4e0' },
                    { label: 'Total Capabilities', value: '29', color: '#22d472' },
                    { label: 'Customer Modules', value: '6', color: '#f5a623' },
                    { label: 'Internal Modules', value: '6', color: '#8b6cf7' },
                ].map((s) => (
                    <div key={s.label} style={{
                        flex: 1, minWidth: '120px', padding: '16px 20px', borderRadius: '10px',
                        background: '#0e1420', border: '1px solid #1e2d45',
                    }}>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 800, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '12px', color: '#3d4f68', marginTop: '2px' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '14px',
            }}>
                {modules.map((mod) => {
                    const isOpen = expanded === mod.id;
                    return (
                        <div key={mod.id} style={{
                            background: '#0e1420',
                            border: `1px solid ${isOpen ? mod.color + '50' : '#1e2d45'}`,
                            borderRadius: '12px', overflow: 'hidden',
                            transition: 'border-color 0.2s, box-shadow 0.2s',
                            boxShadow: isOpen ? `0 0 0 1px ${mod.color}20, 0 8px 24px rgba(0,0,0,0.4)` : 'none',
                            cursor: 'pointer',
                        }}
                            onClick={() => setExpanded(isOpen ? null : mod.id)}
                            onMouseEnter={e => { if (!isOpen) e.currentTarget.style.borderColor = '#2a3f5e'; }}
                            onMouseLeave={e => { if (!isOpen) e.currentTarget.style.borderColor = '#1e2d45'; }}
                        >
                            {/* Top color bar */}
                            <div style={{ height: '3px', background: mod.color, opacity: isOpen ? 1 : 0.4 }} />

                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <div style={{
                                        width: '40px', height: '40px', borderRadius: '10px',
                                        background: mod.color + '15', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', fontSize: '20px', color: mod.color,
                                    }}>{mod.icon}</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{
                                            fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px',
                                            padding: '3px 8px', borderRadius: '5px',
                                            background: mod.color + '12', color: mod.color,
                                        }}>MOD {mod.id}</span>
                                        <span style={{ fontSize: '16px', color: isOpen ? mod.color : '#3d4f68' }}>{isOpen ? '↑' : '↓'}</span>
                                    </div>
                                </div>
                                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 700, color: '#eef2f8', marginBottom: '4px' }}>{mod.label}</div>
                                <div style={{ fontSize: '12px', color: '#7e8fa8', marginBottom: '14px' }}>{mod.subtitle}</div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '12px', color: '#3d4f68', fontFamily: "'IBM Plex Mono', monospace" }}>{mod.count} capabilities</span>
                                    <div style={{ display: 'flex', gap: '3px' }}>
                                        {Array(mod.count).fill(0).map((_, i) => (
                                            <div key={i} style={{ width: '18px', height: '4px', borderRadius: '2px', background: isOpen ? mod.color : '#1e2d45', opacity: isOpen ? 1 - i * 0.1 : 1 }} />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {isOpen && (
                                <div style={{ borderTop: `1px solid ${mod.color}20`, padding: '16px 20px', background: mod.color + '05' }}>
                                    {mod.capabilities.map((cap, i) => (
                                        <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '10px', animation: 'fadeUp 0.2s ease both', animationDelay: `${i * 40}ms` }}>
                                            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: mod.color, marginTop: '7px', flexShrink: 0 }} />
                                            <span style={{ fontSize: '13px', color: '#7e8fa8', lineHeight: 1.55 }}>{cap}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}