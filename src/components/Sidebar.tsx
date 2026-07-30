import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Clock, 
  RotateCcw, 
  Cloud, 
  BookOpen, 
  ShieldCheck, 
  HardDrive,
  Cpu,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  storageUsed: number;
  storageLimit: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, storageUsed, storageLimit }) => {
  const usedGB = (storageUsed / (1024 * 1024 * 1024)).toFixed(1);
  const totalGB = (storageLimit / (1024 * 1024 * 1024)).toFixed(0);
  const percent = Math.min(100, Math.round((storageUsed / storageLimit) * 100));

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vault', label: 'Backup Vault', icon: Database },
    { id: 'scheduler', label: 'Backup Schedules', icon: Clock },
    { id: 'restore', label: 'Restore History', icon: RotateCcw },
    { id: 's3', label: 'AWS S3 Storage', icon: Cloud },
    { id: 'architecture', label: 'System Architecture', icon: BookOpen },
    { id: 'security', label: 'Security & Compliance', icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <HardDrive className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-white text-sm tracking-wide flex items-center gap-1.5">
            CloudVault <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-mono">AWS</span>
          </h1>
          <p className="text-xs text-slate-400">Enterprise Backup & Restore</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Core Modules
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Cloud Node Status & Storage Quota */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> S3 Vault US-East-1
          </span>
          <span className="text-emerald-400 font-mono font-medium">Online</span>
        </div>

        <div className="bg-slate-900 rounded-lg p-3 border border-slate-800/80">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-300 font-medium">Storage Quota</span>
            <span className="text-slate-400 font-mono">{usedGB} GB / {totalGB} GB</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Compression Saved: <strong className="text-blue-400 font-mono">68.4%</strong></span>
            <span className="flex items-center gap-0.5 text-amber-400">
              <Sparkles className="w-3 h-3" /> Optimised
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
