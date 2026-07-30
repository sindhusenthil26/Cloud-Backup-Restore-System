import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { BackupVaultView } from './components/BackupVaultView';
import { SchedulerView } from './components/SchedulerView';
import { RestoreHistoryView } from './components/RestoreHistoryView';
import { AwsS3ExplorerView } from './components/AwsS3ExplorerView';
import { ArchitectureDocsView } from './components/ArchitectureDocsView';
import { SecurityView } from './components/SecurityView';
import { NewBackupModal } from './components/NewBackupModal';
import { RestoreModal } from './components/RestoreModal';
import { User, BackupItem, RestoreRecord, ScheduleItem, S3Config } from './types';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState<User | null>(null);
  const [backups, setBackups] = useState<BackupItem[]>([]);
  const [restoreHistory, setRestoreHistory] = useState<RestoreRecord[]>([]);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [s3Config, setS3Config] = useState<S3Config | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [showNewBackupModal, setShowNewBackupModal] = useState(false);
  const [restoreTargetBackup, setRestoreTargetBackup] = useState<BackupItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchData = async () => {
    try {
      const [userRes, backupsRes, restoreRes, schedRes] = await Promise.all([
        axios.get("/api/user/profile"),
        axios.get("/api/backups"),
        axios.get("/api/restore/history"),
        axios.get("/api/scheduler")
      ]);

      setUser(userRes.data.user);
      setS3Config(userRes.data.s3Config);
      setBackups(backupsRes.data.backups);
      setRestoreHistory(restoreRes.data.history);
      setSchedules(schedRes.data.schedules);
    } catch (err) {
      console.error("Failed to fetch backend data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteBackup = async (id: string) => {
    try {
      const res = await axios.delete(`/api/backups/${id}`);
      if (res.data.success) {
        setBackups(prev => prev.filter(b => b.id !== id));
        if (user) {
          // fetch fresh profile
          axios.get("/api/user/profile").then(r => setUser(r.data.user));
        }
        showToast("Backup successfully deleted from AWS S3 storage.");
      }
    } catch (err) {
      console.error(err);
      showToast("Failed to delete backup.");
    }
  };

  const handleToggleFavorite = async (id: string) => {
    try {
      const res = await axios.patch(`/api/backups/${id}/favorite`);
      if (res.data.success) {
        setBackups(prev => prev.map(b => b.id === id ? res.data.backup : b));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleSchedule = async (id: string) => {
    try {
      const res = await axios.patch(`/api/scheduler/${id}/toggle`);
      if (res.data.success) {
        setSchedules(prev => prev.map(s => s.id === id ? res.data.schedule : s));
        showToast("Schedule status updated successfully.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateSchedule = async (newSch: { name: string; frequency: string; backupType: string; targetPath: string }) => {
    try {
      const res = await axios.post("/api/scheduler", newSch);
      if (res.data.success) {
        setSchedules(prev => [...prev, res.data.schedule]);
        showToast("New automated schedule created.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        storageUsed={user?.storageUsed || 0}
        storageLimit={user?.storageLimit || 100 * 1024 * 1024 * 1024}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar 
          user={user}
          onOpenNewBackup={() => setShowNewBackupModal(true)}
          onRefresh={fetchData}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView 
              backups={backups}
              restoreHistory={restoreHistory}
              s3Config={s3Config}
              onOpenNewBackup={() => setShowNewBackupModal(true)}
              onRestore={(b) => setRestoreTargetBackup(b)}
              onDelete={handleDeleteBackup}
            />
          )}

          {activeTab === 'vault' && (
            <BackupVaultView 
              backups={backups}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onRestore={(b) => setRestoreTargetBackup(b)}
              onDelete={handleDeleteBackup}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'scheduler' && (
            <SchedulerView 
              schedules={schedules}
              onToggleSchedule={handleToggleSchedule}
              onCreateSchedule={handleCreateSchedule}
            />
          )}

          {activeTab === 'restore' && (
            <RestoreHistoryView history={restoreHistory} />
          )}

          {activeTab === 's3' && (
            <AwsS3ExplorerView s3Config={s3Config} />
          )}

          {activeTab === 'architecture' && (
            <ArchitectureDocsView />
          )}

          {activeTab === 'security' && (
            <SecurityView />
          )}
        </main>
      </div>

      {/* Modals */}
      {showNewBackupModal && (
        <NewBackupModal 
          onClose={() => setShowNewBackupModal(false)}
          onSuccess={(newB) => {
            setShowNewBackupModal(false);
            setBackups(prev => [newB, ...prev]);
            fetchData();
            showToast("Backup successfully created and uploaded to AWS S3.");
          }}
        />
      )}

      {restoreTargetBackup && (
        <RestoreModal 
          backup={restoreTargetBackup}
          onClose={() => setRestoreTargetBackup(null)}
          onSuccess={(record) => {
            setRestoreTargetBackup(null);
            setRestoreHistory(prev => [record, ...prev]);
            showToast("Restore completed with SHA-256 integrity verification.");
          }}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-slate-800 flex items-center gap-3 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
