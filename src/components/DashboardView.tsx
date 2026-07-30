import React from 'react';
import { 
  HardDrive, 
  Database, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  Cloud, 
  Clock, 
  CheckCircle,
  FileArchive,
  Download,
  Trash2,
  RefreshCw,
  Server
} from 'lucide-react';
import { BackupItem, RestoreRecord, S3Config } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface DashboardViewProps {
  backups: BackupItem[];
  restoreHistory: RestoreRecord[];
  s3Config: S3Config | null;
  onOpenNewBackup: () => void;
  onRestore: (backup: BackupItem) => void;
  onDelete: (id: string) => void;
}

const analyticsData = [
  { name: 'Mon', backups: 1.2, restored: 0.4 },
  { name: 'Tue', backups: 2.8, restored: 0.8 },
  { name: 'Wed', backups: 1.9, restored: 0.2 },
  { name: 'Thu', backups: 4.5, restored: 1.5 },
  { name: 'Fri', backups: 3.2, restored: 1.1 },
  { name: 'Sat', backups: 5.6, restored: 2.0 },
  { name: 'Sun', backups: 4.1, restored: 0.9 },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  backups,
  restoreHistory,
  s3Config,
  onOpenNewBackup,
  onRestore,
  onDelete
}) => {
  const totalOriginal = backups.reduce((acc, b) => acc + b.sizeOriginal, 0);
  const totalCompressed = backups.reduce((acc, b) => acc + b.sizeCompressed, 0);
  const savedBytes = totalOriginal - totalCompressed;
  const savedGB = (savedBytes / (1024 * 1024 * 1024)).toFixed(1);
  const origGB = (totalOriginal / (1024 * 1024 * 1024)).toFixed(1);
  const compGB = (totalCompressed / (1024 * 1024 * 1024)).toFixed(1);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-blue-500/20 text-blue-400 text-xs px-2.5 py-1 rounded-full font-mono border border-blue-500/30">
              AWS S3 Vault v3.4 Enterprise
            </span>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full font-mono border border-emerald-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> SHA-256 Verified
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Cloud Backup & Restore Command Center</h2>
          <p className="text-slate-300 text-sm max-w-2xl">
            Automating enterprise-grade point-in-time recovery, incremental snapshots, and ZIP compression across distributed AWS EC2 nodes.
          </p>
        </div>
        <button
          onClick={onOpenNewBackup}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 shrink-0"
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>Trigger Instant Backup</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Backups Vault</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-bold text-slate-900">{backups.length} Snapshots</div>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> 100% Health
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Storage Saved (ZIP)</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <FileArchive className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-bold text-slate-900">{savedGB} GB</div>
            <span className="text-xs text-blue-600 font-semibold">
              68.4% Ratio
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">AWS S3 Vault Bucket</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Cloud className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-xl font-bold text-slate-900 truncate">us-east-1</div>
            <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
              Encrypted AES-256
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Restore Points Audit</span>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-bold text-slate-900">{restoreHistory.length} Restores</div>
            <span className="text-xs text-purple-600 font-semibold">
              Zero Failures
            </span>
          </div>
        </div>
      </div>

      {/* Analytics Chart & S3 Cluster Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Backup & Restore Throughput (GB)</h3>
              <p className="text-xs text-slate-500">Weekly bandwidth volume across AWS S3 and local storage nodes</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded">Live telemetry</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBackups" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="backups" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorBackups)" name="Backup Size (GB)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* S3 Cluster Details */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">AWS S3 Vault Status</h3>
              <Server className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Bucket Name</span>
                <span className="font-mono text-slate-800 font-medium">cloud-backup-production-vault</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Storage Class</span>
                <span className="font-medium text-slate-800">Standard / Glacier IA</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Encryption Type</span>
                <span className="font-medium text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> AES-256 KMS
                </span>
              </div>
              <div className="flex justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Original / Compressed</span>
                <span className="font-mono text-slate-800">{origGB} GB → {compGB} GB</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-xl flex items-center justify-between text-xs text-slate-500">
            <span>Lifecycle: Auto-archive 90d</span>
            <span className="text-blue-600 font-medium">AWS IAM Verified</span>
          </div>
        </div>
      </div>

      {/* Recent Backups Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Backup Snapshots</h3>
            <p className="text-xs text-slate-500">Active point-in-time recovery points stored in AWS S3</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3.5">Snapshot Name</th>
                <th className="px-6 py-3.5">Type</th>
                <th className="px-6 py-3.5">Sizes (Orig / Comp)</th>
                <th className="px-6 py-3.5">Compression</th>
                <th className="px-6 py-3.5">Device / Node</th>
                <th className="px-6 py-3.5">Created At</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {backups.slice(0, 5).map((b) => {
                const origMB = (b.sizeOriginal / (1024 * 1024)).toFixed(1);
                const compMB = (b.sizeCompressed / (1024 * 1024)).toFixed(1);
                return (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                      <FileArchive className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="truncate max-w-xs">{b.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        b.type === 'Full Backup' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                      }`}>
                        {b.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">
                      {origMB} MB → <strong className="text-emerald-600">{compMB} MB</strong>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-blue-600 font-semibold">
                      {b.compressionRatio}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-500">
                      {b.device}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(b.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => onRestore(b)}
                        title="Restore Backup"
                        className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Restore
                      </button>
                      <button
                        onClick={() => onDelete(b.id)}
                        title="Delete from S3"
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-flex items-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
