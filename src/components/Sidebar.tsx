import React from 'react';
import { 
  Users, Brain, Book, Globe, Cpu, List, Zap, 
  Briefcase, Play, Lock, Database, Key, Settings, Layers 
} from 'lucide-react';
import { cn } from '../utils/cn';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "flex items-center space-x-3 px-4 py-2 text-sm font-medium transition-colors cursor-pointer border-l-2",
        active 
          ? "text-primary border-primary bg-primary/10" 
          : "text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-100"
      )}
    >
      <span className="w-5 h-5">{icon}</span>
      <span>{label}</span>
    </div>
  );
};

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <div className="px-4 py-2 mt-4 mb-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
    {title}
  </div>
);

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { section: "My Projects", items: [
      { label: "Agents", icon: <Users className="w-5 h-5" /> },
      { label: "AI Models", icon: <Brain className="w-5 h-5" /> },
      { label: "Library", icon: <Book className="w-5 h-5" /> },
    ]},
    { section: "Orchestrator", items: [
      { label: "Published", icon: <Globe className="w-5 h-5" /> },
      { label: "Machines", icon: <Cpu className="w-5 h-5" /> },
      { label: "Queues", icon: <List className="w-5 h-5" /> },
      { label: "Triggers", icon: <Zap className="w-5 h-5" /> },
      { label: "Jobs", icon: <Briefcase className="w-5 h-5" /> },
      { label: "Executions", icon: <Play className="w-5 h-5" /> },
      { label: "Vault", icon: <Lock className="w-5 h-5" /> },
      { label: "Knowledge Base", icon: <Database className="w-5 h-5" /> },
      { label: "Key Store", icon: <Key className="w-5 h-5" /> },
    ]},
    { section: "Admin", items: [
      { label: "Tenant", icon: <Settings className="w-5 h-5" /> },
      { label: "Integrations", icon: <Layers className="w-5 h-5" /> },
    ]}
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen overflow-y-auto shrink-0 transition-all">
      {menuItems.map((section, idx) => (
        <React.Fragment key={idx}>
          <SectionTitle title={section.section} />
          {section.items.map((item) => (
            <SidebarItem 
              key={item.label}
              icon={item.icon} 
              label={item.label} 
              active={activeTab === item.label}
              onClick={() => onTabChange(item.label)}
            />
          ))}
        </React.Fragment>
      ))}
    </aside>
  );
};

export default Sidebar;
