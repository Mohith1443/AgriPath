import React from 'react';
import { User, Bell, Search } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-brand-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 text-brand-500">
        <Search size={18} />
        <span className="text-sm">Global Search...</span>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Bell size={20} className="text-brand-600 hover:text-brand-800 cursor-pointer" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-alert-red rounded-full border-2 border-white"></span>
        </div>
        <div className="flex items-center gap-3 border-l border-brand-100 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-brand-900">Student User</p>
            <p className="text-xs text-brand-500">Engineering Final Year</p>
          </div>
          <div className="w-9 h-9 bg-brand-100 rounded-full flex items-center justify-center text-brand-700">
            <User size={18} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;