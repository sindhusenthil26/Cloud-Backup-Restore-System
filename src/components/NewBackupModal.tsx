import React, { useState } from 'react';
import { Zap, FileArchive, HardDrive, CheckCircle2, ShieldCheck } from 'lucide-react';

interface NewBackupModalProps {
  onClose: () => void;
  onSuccess: (newBackup: any) => void;
}

export const NewBackupModal: React.FC<NewBackupModalProps> = ({ onClose, onSuccess }) => {
  const [name, setName] = useState("");
  const [type, setType] = useState<"Full Backup" | "Incremental" | "Differential">("Full Backup");
  const [device, setDevice] = useState("AWS-EC2-Production-Node-01");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate compression & upload progress
    for (let i = 20; i <= 100; i += 20) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 200));
    }

    try {
      const res = await fetch("/api/backups/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || undefined, type, device })
      });
      const data = await res.json();
      if (data.success) {
        onSuccess(data.backup);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Trigger Instant Backup</h3>
              <p className="text-xs text-slate-500">Compress, hash, and upload snapshot to AWS S3</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        {loading ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto animate-spin">
              <FileArchive className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-slate-900">Compressing & Uploading to AWS S3...</div>
              <div className="text-xs text-slate-500">Calculating SHA-256 checksum & ZIP compression ratio</div>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden max-w-xs mx-auto">
              <div className="bg-blue-600 h-full transition-all duration-200" style={{ width: `${progress}%` }} />
            </div>
            <div className="text-xs font-mono text-blue-600">{progress}% Completed</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Snapshot / Archive Name</label>
              <input
                type="text"
                placeholder="e.g. Enterprise_DB_Backup_2026.sql.gz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Backup Type</label>
                <select
                  value={type}
                  onChange={(e: any) => setType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="Full Backup">Full Backup</option>
                  <option value="Incremental">Incremental</option>
                  <option value="Differential">Differential</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Source Node / Device</label>
                <input
                  type="text"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-mono"
                />
              </div>
            </div>

            <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-900 leading-relaxed">
                <strong>ZIP & SHA-256 Engine:</strong> Files will be compressed using high-ratio ZIP streams, signed with a cryptographic SHA-256 hash, and securely stored in AWS S3 region <code className="font-mono">us-east-1</code>.
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Start Backup</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
