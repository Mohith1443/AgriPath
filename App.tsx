import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import SmartFarming from './pages/SmartFarming';
import JobPortal from './pages/JobPortal';
import VisaEngine from './pages/VisaEngine';
import ScamAlert from './pages/ScamAlert';
import Admin from './pages/Admin';
import VivaPrep from './pages/VivaPrep';
import { NavigationItem } from './types';

function App() {
  const [activePage, setActivePage] = useState<NavigationItem>(NavigationItem.DASHBOARD);

  const renderContent = () => {
    switch (activePage) {
      case NavigationItem.DASHBOARD:
        return <Dashboard />;
      case NavigationItem.SMART_FARMING:
        return <SmartFarming />;
      case NavigationItem.JOBS:
        return <JobPortal />;
      case NavigationItem.VISA_ENGINE:
        return <VisaEngine />;
      case NavigationItem.SCAM_ALERT:
        return <ScamAlert />;
      case NavigationItem.ADMIN:
        return <Admin />;
      case NavigationItem.VIVA:
        return <VivaPrep />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col">
        <Header />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;