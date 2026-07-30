import React from 'react';
import { 
  Bell, 
  Search, 
  ShieldAlert, 
  Plus, 
  RefreshCw,
  Terminal,
  User as UserIcon,
  CheckCircle2
} from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onOpenNewBackup: () => void;
  onRefresh: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  user, 
  onOpenNewBackup, 
  onRefresh,
  searchTerm,
  setSearchTerm
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Search & Global Filter */}
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search backups, SHA-256 hashes, devices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Quick Actions & Profile */}
      <div className="flex items-center gap-4">
        <button
          onClick={onRefresh}
          title="Refresh Data & S3 Sync"
          className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-slate-200" />

        <button
          onClick={onOpenNewBackup}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-blue-500/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Backup</span>
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm ring-2 ring-blue-500/20">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'AR'}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-sm font-semibold text-slate-800">{user?.name || 'Alex Rivera'}</div>
            <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Secure JWT Active
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
