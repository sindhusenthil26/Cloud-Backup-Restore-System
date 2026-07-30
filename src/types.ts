export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  storageLimit: number;
  storageUsed: number;
  createdAt: string;
}

export interface BackupItem {
  id: string;
  name: string;
  type: "Full Backup" | "Incremental" | "Differential";
  sizeOriginal: number;
  sizeCompressed: number;
  compressionRatio: string;
  status: "Completed" | "In Progress" | "Failed" | "Queued";
  checksum: string;
  s3Bucket: string;
  s3Key: string;
  createdAt: string;
  duration: string;
  isFavorite: boolean;
  device: string;
}

export interface RestoreRecord {
  id: string;
  backupId: string;
  backupName: string;
  restoredBy: string;
  targetLocation: string;
  status: string;
  timestamp: string;
  duration: string;
}

export interface ScheduleItem {
  id: string;
  name: string;
  frequency: string;
  backupType: string;
  targetPath: string;
  status: "Active" | "Paused";
  nextRun: string;
  lastRun: string;
}

export interface S3Config {
  bucket: string;
  region: string;
  storageClass: string;
  encryption: string;
  totalStorageBytes: number;
  usedStorageBytes: number;
}
