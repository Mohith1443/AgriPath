import React from 'react';
import { 
  LayoutDashboard, 
  Sprout, 
  Briefcase, 
  FileCheck, 
  ShieldAlert, 
  ShieldCheck,
  BookOpenText
} from 'lucide-react';
import { NavigationItem } from '../types';

interface SidebarProps {
  activePage: NavigationItem;
  onNavigate: (page: NavigationItem) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  const menuItems = [
    { id: NavigationItem.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: NavigationItem.SMART_FARMING, label: 'Smart Farming', icon: Sprout },
    { id: NavigationItem.JOBS, label: 'Job Portal', icon: Briefcase },
    { id: NavigationItem.VISA_ENGINE, label: 'Visa Engine (DFA)', icon: FileCheck },
    { id: NavigationItem.SCAM_ALERT, label: 'Scam Alerts', icon: ShieldAlert },
    { id: NavigationItem.ADMIN, label: 'Admin Panel', icon: ShieldCheck },
    { id: NavigationItem.VIVA, label: 'Viva & Report', icon: BookOpenText },
  ];

  return (
    <div className="w-64 bg-brand-900 text-white h-screen flex flex-col fixed left-0 top-0 z-10 shadow-xl">
      <div className="p-6 border-b border-brand-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-agri-green rounded-md flex items-center justify-center font-bold text-white">AP</div>
        <div>
            <h1 className="text-xl font-bold tracking-tight">AgriPath</h1>
            <p className="text-xs text-brand-500 uppercase tracking-widest">Enterprise</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
              activePage === item.id
                ? 'bg-brand-800 text-white shadow-sm border-l-4 border-agri-green'
                : 'text-brand-100 hover:bg-brand-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-brand-800">
        <div className="text-xs text-brand-500">
          <p>System Ver: 1.0.4</p>
          <p>Status: Online</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;