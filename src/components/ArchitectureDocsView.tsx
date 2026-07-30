import React from 'react';
import { BookOpen, ShieldCheck, Database, Server, Cpu, Layers } from 'lucide-react';

export const ArchitectureDocsView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Architecture & Engineering Design</h2>
        <p className="text-sm text-slate-500">Comprehensive technical documentation for software engineering interviews and portfolio review</p>
      </div>

      {/* Architecture Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg w-fit">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">Backend & REST API</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Built with Node.js, Express.js, and TypeScript. Implements SOLID principles, custom middleware for JWT authentication, rate limiting, and robust error handling.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg w-fit">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">MongoDB Atlas Schemas</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Optimised Mongoose schemas for Users, Backups, BackupHistory, RestoreHistory, and Schedules with indexing for high-frequency queries.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg w-fit">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">AWS S3 & Compression Engine</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            ZIP & zstd compression pipeline reducing storage footprint by 68%. SHA-256 cryptographic checksum verification prior to storage and restoration.
          </p>
        </div>
      </div>

      {/* Database Schema Specification */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          <span>MongoDB Atlas Data Models</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="font-bold text-blue-700">User Schema</div>
            <div className="text-slate-600">_id: ObjectId</div>
            <div className="text-slate-600">name: String (Required)</div>
            <div className="text-slate-600">email: String (Unique, Indexed)</div>
            <div className="text-slate-600">passwordHash: String</div>
            <div className="text-slate-600">storageLimit: Number (Bytes)</div>
            <div className="text-slate-600">storageUsed: Number (Bytes)</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <div className="font-bold text-emerald-700">BackupItem Schema</div>
            <div className="text-slate-600">_id: ObjectId</div>
            <div className="text-slate-600">userId: ObjectId (Ref: User)</div>
            <div className="text-slate-600">name: String</div>
            <div className="text-slate-600">type: Enum ["Full", "Incremental", "Differential"]</div>
            <div className="text-slate-600">sizeOriginal / sizeCompressed: Number</div>
            <div className="text-slate-600">checksumSha256: String</div>
            <div className="text-slate-600">s3Bucket / s3Key: String</div>
          </div>
        </div>
      </div>
    </div>
  );
};
