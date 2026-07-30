import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, Key, FileCode } from 'lucide-react';

export const SecurityView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Security & Compliance Dashboard</h2>
        <p className="text-sm text-slate-500">Enterprise encryption, JWT authentication, and SHA-256 integrity protocols</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Cryptographic Integrity (SHA-256)</h3>
              <p className="text-xs text-slate-500">Zero-trust file hashing verification</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Every file uploaded or backed up undergoes instant SHA-256 calculation. During restoration, checksums are re-verified against the S3 metadata store to guarantee zero bit-rot or tampering.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg font-mono text-xs text-slate-600">
            sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">AWS S3 Encryption at Rest</h3>
              <p className="text-xs text-slate-500">AES-256 / KMS Key Management</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            All backups stored in AWS S3 are automatically encrypted using Server-Side Encryption with Customer Master Keys (SSE-KMS), complying with SOC2, ISO 27001, and HIPAA standards.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
            <CheckCircle2 className="w-4 h-4" /> Enforced by AWS IAM Bucket Policy
          </div>
        </div>
      </div>
    </div>
  );
};
