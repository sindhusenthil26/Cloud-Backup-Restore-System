import React from 'react';
import { Cloud, Server, Shield, Database, Lock, HardDrive, CheckCircle2 } from 'lucide-react';
import { S3Config } from '../types';

interface AwsS3ExplorerViewProps {
  s3Config: S3Config | null;
}

export const AwsS3ExplorerView: React.FC<AwsS3ExplorerViewProps> = ({ s3Config }) => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-mono">
              AWS Cloud Infrastructure
            </span>
            <span className="bg-emerald-500/30 text-emerald-100 text-xs px-2.5 py-1 rounded-full font-mono flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> IAM Role Assumed
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">AWS S3 Storage Vault & Lifecycle Engine</h2>
          <p className="text-amber-100 text-sm max-w-2xl">
            High-durability (99.999999999%) object storage with automated lifecycle transition from Standard to Glacier Instant Retrieval.
          </p>
        </div>
        <div className="bg-black/20 p-4 rounded-xl backdrop-blur-xs border border-white/10 text-right">
          <div className="text-xs text-amber-200">Region</div>
          <div className="text-lg font-mono font-bold text-white">us-east-1 (N. Virginia)</div>
        </div>
      </div>

      {/* S3 Specs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Bucket Name</span>
            <Cloud className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-lg font-mono font-bold text-slate-900 truncate">
            {s3Config?.bucket || 'cloud-backup-production-vault'}
          </div>
          <p className="text-xs text-slate-500">Configured with Versioning, Object Lock, and MFA Delete.</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Storage Class</span>
            <Database className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-lg font-bold text-slate-900">
            {s3Config?.storageClass || 'Standard / Glacier IA'}
          </div>
          <p className="text-xs text-slate-500">Optimised for rapid recovery and low-cost long-term retention.</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Encryption Standard</span>
            <Lock className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-lg font-bold text-slate-900">
            {s3Config?.encryption || 'AES-256 / KMS CMK'}
          </div>
          <p className="text-xs text-slate-500">Client-side hashing with SHA-256 cryptographic proof.</p>
        </div>
      </div>

      {/* S3 Bucket Structure Simulation */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">S3 Object Hierarchy & Lifecycle Policies</h3>
          <p className="text-xs text-slate-500">Prefix routing for automated backup snapshots</p>
        </div>
        <div className="p-6 space-y-4 font-mono text-sm">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="text-slate-800 font-semibold flex items-center gap-2">
              <Cloud className="w-4 h-4 text-amber-600" />
              <span>s3://cloud-backup-production-vault/</span>
            </div>
            <div className="pl-6 space-y-1.5 text-xs text-slate-600">
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span>├── backups/2026/07/Database_Production_Dump_2026_07.sql.gz</span>
                <span className="text-emerald-600 font-medium">Standard (2.11 GB)</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span>├── backups/2026/07/Client_Assets_Media_Bucket.zip</span>
                <span className="text-emerald-600 font-medium">Standard (1.28 GB)</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                <span>├── backups/2026/07/Kubernetes_Cluster_Configs_Etcd.tar.gz</span>
                <span className="text-emerald-600 font-medium">Standard (360 MB)</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>└── archives/2026/06/Financial_Ledgers_Q2_Encrypted.enc</span>
                <span className="text-amber-600 font-medium">Glacier Archive (310 MB)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
