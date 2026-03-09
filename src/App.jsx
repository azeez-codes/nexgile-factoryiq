import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ModulesGrid from './components/ModulesGrid';
import UsersPanel from './components/UsersPanel';
import IntegrationsPanel from './components/IntegrationsPanel';
import RequirementsChecklist from './components/RequirementsChecklist';

const tabMeta = {
  modules: { title: 'Functional Modules', subtitle: 'Section 3 — 6 modules · 29 capabilities' },
  users: { title: 'Users & Roles', subtitle: 'Section 2 — 11 personas across 2 user groups' },
  integrations: { title: 'Integrations & Data', subtitle: 'Section 5 & 6 — 5 system integrations · 26 data objects' },
  requirements: { title: 'Key Requirements', subtitle: 'Section 7 — 13 functional requirements checklist' },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('modules');

  if (!user) return <LoginPage onLogin={setUser} />;

  const meta = tabMeta[activeTab];

  const renderContent = () => {
    switch (activeTab) {
      case 'modules': return <ModulesGrid />;
      case 'users': return <UsersPanel />;
      case 'integrations': return <IntegrationsPanel />;
      case 'requirements': return <RequirementsChecklist />;
      default: return <ModulesGrid />;
    }
  };

  return (
    <div style={{
      display: 'flex', height: '100vh', width: '100vw',
      overflow: 'hidden', background: '#080c14',
    }}>
      <Sidebar active={activeTab} setActive={setActiveTab} user={user} onLogout={() => setUser(null)} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <TopBar title={meta.title} subtitle={meta.subtitle} activeTab={activeTab} />
        <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}