import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './hooks/useApp';
import Sidebar from './components/Sidebar';

// Pages
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Calendar from './pages/Calendar';
import Content from './pages/Content';
import Scheduling from './pages/Scheduling';
import Approvals from './pages/Approvals';
import Publishing from './pages/Publishing';
import Media from './pages/Media';
import Team from './pages/Team';
import Kanban from './pages/Kanban';
import Reports from './pages/Reports';
import AIPage from './pages/AIPage';
import Notifications from './pages/Notifications';
import Financial from './pages/Financial';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AppProvider>
      <div className="flex h-screen overflow-hidden bg-surface-950">
        <Sidebar />
        <main className="flex-1 overflow-hidden flex flex-col">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/content" element={<Content />} />
            <Route path="/scheduling" element={<Scheduling />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/publishing" element={<Publishing />} />
            <Route path="/media" element={<Media />} />
            <Route path="/team" element={<Team />} />
            <Route path="/kanban" element={<Kanban />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/ai" element={<AIPage />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/financial" element={<Financial />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  );
}
