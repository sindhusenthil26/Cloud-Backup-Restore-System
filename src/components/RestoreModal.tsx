import React, { useState } from 'react';
import { RotateCcw, ShieldCheck, CheckCircle2, HardDrive, FileArchive } from 'lucide-react';
import { BackupItem } from '../types';

interface RestoreModalProps {
  backup: BackupItem;
  onClose: () => void;
  onSuccess: (record: any) => void;
}

export const RestoreModal: React.FC<RestoreModalProps> = ({ backup, onClose, onSuccess }) => {
  const [targetLocation, setTargetLocation] = useState("/var/lib/postgresql/data/restore");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"verify" | "restoring" | "done">("verify");

  const handleRestore = async () => {
    setLoading(true);
    setStep("restoring");
    await new Promise(r => setTimeout(r, 1500));

    try {
      const res = await fetch(`/api/backups/restore/${backup.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetLocation })
      });
      const data = await res.json();
      if (data.success) {
        setStep("done");
        await new Promise(r => setTimeout(r, 1000));
        onSuccess(data.restoreRecord);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Restore Backup Snapshot</h3>
              <p className="text-xs text-slate-500">Verify SHA-256 integrity and restore from AWS S3</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        {step === "verify" && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Snapshot Name:</span>
                <span className="font-bold text-slate-900">{backup.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">S3 Source Key:</span>
                <span className="font-mono text-xs text-slate-700">s3://{backup.s3Bucket}/{backup.s3Key}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">SHA-256 Checksum:</span>
                <span className="font-mono text-[11px] text-emerald-600 truncate max-w-[200px]" title={backup.checksum}>
                  {backup.checksum}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Target Restoration Directory / Node</label>
              <input
                type="text"
                value={targetLocation}
                onChange={(e) => setTargetLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-mono"
              />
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
                onClick={handleRestore}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify & Restore Now</span>
              </button>
            </div>
          </div>
        )}

        {step === "restoring" && (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto animate-spin">
              <RotateCcw className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-slate-900">Verifying SHA-256 & Decompressing...</div>
              <div className="text-xs text-slate-500">Streaming bits from AWS S3 to target destination</div>
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-slate-900">Restoration Successful!</div>
              <div className="text-xs text-slate-500">Integrity verified and recorded in audit log.</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
