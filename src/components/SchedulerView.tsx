import React, { useState } from 'react';
import { 
  Clock, 
  Calendar, 
  Play, 
  Pause, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  Server,
  Zap
} from 'lucide-react';
import { ScheduleItem } from '../types';

interface SchedulerViewProps {
  schedules: ScheduleItem[];
  onToggleSchedule: (id: string) => void;
  onCreateSchedule: (newSch: { name: string; frequency: string; backupType: string; targetPath: string }) => void;
}

export const SchedulerView: React.FC<SchedulerViewProps> = ({
  schedules,
  onToggleSchedule,
  onCreateSchedule
}) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [backupType, setBackupType] = useState("Full Backup");
  const [targetPath, setTargetPath] = useState("/app/data/postgres");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onCreateSchedule({ name, frequency, backupType, targetPath });
    setName("");
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Automated Backup Schedules</h2>
          <p className="text-sm text-slate-500">Configure cron-based periodic backup jobs, incremental syncs, and retention policies</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Scheduled Job</span>
        </button>
      </div>

      {/* Schedules List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {schedules.map((sch) => {
          const isActive = sch.status === "Active";
          return (
            <div key={sch.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    {sch.status}
                  </span>
                  <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    {sch.frequency}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">{sch.name}</h3>
                <p className="text-xs text-slate-500 font-mono mb-4">Target: {sch.targetPath}</p>

                <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Backup Type:</span>
                    <span className="font-medium text-slate-800">{sch.backupType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Last Execution:</span>
                    <span className="font-mono">{new Date(sch.lastRun).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Next Scheduled:</span>
                    <span className="font-mono text-blue-600 font-medium">{sch.nextRun}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">AWS Cron Engine</span>
                <button
                  onClick={() => onToggleSchedule(sch.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' 
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {isActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isActive ? 'Pause Job' : 'Resume Job'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Schedule Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Create Automated Schedule</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Schedule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Daily EBS Snapshot"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="Hourly">Hourly</option>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Backup Type</label>
                  <select
                    value={backupType}
                    onChange={(e) => setBackupType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="Full Backup">Full Backup</option>
                    <option value="Incremental">Incremental</option>
                    <option value="Differential">Differential</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Target Path / Node</label>
                <input
                  type="text"
                  required
                  placeholder="/var/lib/data"
                  value={targetPath}
                  onChange={(e) => setTargetPath(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium shadow-md shadow-blue-500/20 transition-all"
                >
                  Create Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
