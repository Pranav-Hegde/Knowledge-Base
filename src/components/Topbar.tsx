import React from 'react';
import { Search, Bell, ChevronDown, Command, Triangle } from 'lucide-react';

const Topbar: React.FC = () => {
  return (
    <header className="h-14 bg-secondary flex items-center justify-between px-4 text-white shrink-0">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="bg-primary p-1 rounded-md">
            <Triangle className="w-5 h-5 fill-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Worcspace</span>
        </div>
        
        <div className="flex items-center bg-slate-800/50 hover:bg-slate-700/50 transition-colors px-3 py-1.5 rounded-lg border border-slate-700 cursor-pointer text-sm">
          <span>Worcspace 1</span>
          <ChevronDown className="w-4 h-4 ml-2 text-slate-400" />
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search..." 
          className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-12 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all font-light"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-0.5 text-slate-500 bg-slate-900 border border-slate-700 rounded-md px-1 px-1.5">
          <Command className="w-2.5 h-2.5" />
          <span className="text-[10px] font-bold">K</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative cursor-pointer hover:bg-slate-800 p-2 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-slate-300" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-secondary rounded-full"></span>
        </div>
        <div className="flex items-center space-x-3 pl-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center text-secondary font-bold text-xs ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
            GK
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
