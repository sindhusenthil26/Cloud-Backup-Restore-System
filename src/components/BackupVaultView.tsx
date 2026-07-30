import React, { useState } from 'react';
import { 
  FileArchive, 
  Search, 
  Filter, 
  Star, 
  Trash2, 
  RefreshCw, 
  Download, 
  ShieldCheck, 
  HardDrive,
  Copy,
  Check
} from 'lucide-react';
import { BackupItem } from '../types';

interface BackupVaultViewProps {
  backups: BackupItem[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onRestore: (backup: BackupItem) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export const BackupVaultView: React.FC<BackupVaultViewProps> = ({
  backups,
  searchTerm,
  setSearchTerm,
  onRestore,
  onDelete,
  onToggleFavorite
}) => {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filteredBackups = backups.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.checksum.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || b.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Enterprise Backup Vault</h2>
          <p className="text-sm text-slate-500">Manage, inspect, verify checksums, and restore snapshots stored in AWS S3</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {["All", "Full Backup", "Incremental", "Differential"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedType === type
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vault Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Snapshot & S3 Key</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Original / Compressed</th>
                <th className="px-6 py-4">Compression</th>
                <th className="px-6 py-4">SHA-256 Checksum</th>
                <th className="px-6 py-4">Device Node</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBackups.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400">
                    <FileArchive className="w-12 h-12 mx-auto mb-3 text-slate-300 stroke-1" />
                    <p className="font-medium text-slate-600">No backup snapshots found</p>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your search query or trigger a new backup.</p>
                  </td>
                </tr>
              ) : (
                filteredBackups.map((b) => {
                  const origMB = (b.sizeOriginal / (1024 * 1024)).toFixed(1);
                  const compMB = (b.sizeCompressed / (1024 * 1024)).toFixed(1);
                  return (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => onToggleFavorite(b.id)}
                            className={`p-1 rounded transition-colors ${
                              b.isFavorite ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-slate-500'
                            }`}
                          >
                            <Star className="w-4 h-4" />
                          </button>
                          <div>
                            <div className="font-semibold text-slate-900 flex items-center gap-2">
                              {b.name}
                            </div>
                            <div className="text-xs font-mono text-slate-400">
                              s3://{b.s3Bucket}/{b.s3Key}
                            </div>
                          </div>
                        </div>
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
                      <td className="px-6 py-4 font-mono text-[11px] text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate max-w-[140px]" title={b.checksum}>
                            {b.checksum}
                          </span>
                          <button
                            onClick={() => handleCopyHash(b.checksum)}
                            className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors"
                            title="Copy SHA-256 Checksum"
                          >
                            {copiedHash === b.checksum ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-slate-600">
                        {b.device}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => onRestore(b)}
                          className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" /> Restore
                        </button>
                        <button
                          onClick={() => onDelete(b.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-flex items-center"
                          title="Delete from S3"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
