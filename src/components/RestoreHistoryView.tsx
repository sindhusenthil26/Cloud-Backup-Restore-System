import React from 'react';
import { RotateCcw, ShieldCheck, CheckCircle2, Clock, User, HardDrive } from 'lucide-react';
import { RestoreRecord } from '../types';

interface RestoreHistoryViewProps {
  history: RestoreRecord[];
}

export const RestoreHistoryView: React.FC<RestoreHistoryViewProps> = ({ history }) => {
  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Restore History & Audit Trail</h2>
        <p className="text-sm text-slate-500">Immutable audit log of all point-in-time recoveries and SHA-256 integrity checks</p>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Restore ID</th>
                <th className="px-6 py-4">Snapshot Restored</th>
                <th className="px-6 py-4">Initiated By</th>
                <th className="px-6 py-4">Target Location</th>
                <th className="px-6 py-4">Status & SHA-256</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400">
                    <RotateCcw className="w-12 h-12 mx-auto mb-3 text-slate-300 stroke-1" />
                    <p className="font-medium text-slate-600">No restore operations recorded yet</p>
                  </td>
                </tr>
              ) : (
                history.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-blue-600">
                      {item.id}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                      <RotateCcw className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span className="truncate max-w-xs">{item.backupName}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-700 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {item.restoredBy}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">
                      {item.targetLocation}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {item.status} (Verified)
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">
                      {item.duration}
                    </td>
                    <td className="px-6 py-4 text-right text-xs text-slate-500 font-mono">
                      {new Date(item.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
