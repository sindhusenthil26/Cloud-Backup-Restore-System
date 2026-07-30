import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import crypto from "crypto";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// In-Memory Database / Data Store simulating MongoDB Atlas & AWS S3
let db = {
  users: [
    {
      id: "usr_101",
      name: "Alex Rivera",
      email: "alex.rivera@enterprise.cloud",
      role: "System Architect & DevOps Lead",
      storageLimit: 100 * 1024 * 1024 * 1024, // 100 GB
      storageUsed: 24.8 * 1024 * 1024 * 1024, // 24.8 GB
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    }
  ],
  backups: [
    {
      id: "bkp_901",
      name: "Database_Production_Dump_2026_07.sql.gz",
      type: "Full Backup",
      sizeOriginal: 8450 * 1024 * 1024, // 8.45 GB
      sizeCompressed: 2110 * 1024 * 1024, // 2.11 GB
      compressionRatio: "75.0%",
      status: "Completed",
      checksum: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      s3Bucket: "cloud-backup-production-vault",
      s3Key: "backups/2026/07/Database_Production_Dump_2026_07.sql.gz",
      createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      duration: "42s",
      isFavorite: true,
      device: "Primary-AWS-EC2-Node-01",
    },
    {
      id: "bkp_902",
      name: "Client_Assets_Media_Bucket.zip",
      type: "Incremental",
      sizeOriginal: 3200 * 1024 * 1024, // 3.2 GB
      sizeCompressed: 1280 * 1024 * 1024, // 1.28 GB
      compressionRatio: "60.0%",
      status: "Completed",
      checksum: "sha256:8f434346648f1b157a62843d15124bcf83a232f38d3851528659103e83921789",
      s3Bucket: "cloud-backup-production-vault",
      s3Key: "backups/2026/07/Client_Assets_Media_Bucket.zip",
      createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
      duration: "18s",
      isFavorite: false,
      device: "MacBook-Pro-M3-Max",
    },
    {
      id: "bkp_903",
      name: "Kubernetes_Cluster_Configs_Etcd.tar.gz",
      type: "Full Backup",
      sizeOriginal: 1450 * 1024 * 1024, // 1.45 GB
      sizeCompressed: 360 * 1024 * 1024, // 360 MB
      compressionRatio: "75.2%",
      status: "Completed",
      checksum: "sha256:59392b414234589d702d733a7ef4147c2136e05d28b12f6d2f31b5183350130d",
      s3Bucket: "cloud-backup-production-vault",
      s3Key: "backups/2026/07/Kubernetes_Cluster_Configs_Etcd.tar.gz",
      createdAt: new Date(Date.now() - 72 * 3600000).toISOString(),
      duration: "12s",
      isFavorite: true,
      device: "K8s-Master-Node-01",
    },
    {
      id: "bkp_904",
      name: "Financial_Ledgers_Q2_Encrypted.enc",
      type: "Differential",
      sizeOriginal: 920 * 1024 * 1024, // 920 MB
      sizeCompressed: 310 * 1024 * 1024, // 310 MB
      compressionRatio: "66.3%",
      status: "Completed",
      checksum: "sha256:912ec803b2ce49e4ba541068d7ae84b08f4df91efd15e98b79f97201c1074e50",
      s3Bucket: "cloud-backup-production-vault",
      s3Key: "backups/2026/06/Financial_Ledgers_Q2_Encrypted.enc",
      createdAt: new Date(Date.now() - 120 * 3600000).toISOString(),
      duration: "09s",
      isFavorite: false,
      device: "Finance-Secure-Server",
    }
  ],
  restoreHistory: [
    {
      id: "rst_501",
      backupId: "bkp_901",
      backupName: "Database_Production_Dump_2026_07.sql.gz",
      restoredBy: "Alex Rivera",
      targetLocation: "/var/lib/postgresql/data/restore",
      status: "Successful",
      timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
      duration: "28s"
    },
    {
      id: "rst_502",
      backupId: "bkp_903",
      backupName: "Kubernetes_Cluster_Configs_Etcd.tar.gz",
      restoredBy: "Alex Rivera",
      targetLocation: "/etc/kubernetes/manifests",
      status: "Successful",
      timestamp: new Date(Date.now() - 48 * 3600000).toISOString(),
      duration: "14s"
    }
  ],
  schedules: [
    {
      id: "sch_1",
      name: "Hourly Critical DB Snapshot",
      frequency: "Hourly",
      backupType: "Incremental",
      targetPath: "/app/data/postgres",
      status: "Active",
      nextRun: new Date(Date.now() + 1800000).toISOString(),
      lastRun: new Date(Date.now() - 1800000).toISOString(),
    },
    {
      id: "sch_2",
      name: "Daily Full Infrastructure Snapshot",
      frequency: "Daily",
      backupType: "Full Backup",
      targetPath: "/",
      status: "Active",
      nextRun: new Date(Date.now() + 43200000).toISOString(),
      lastRun: new Date(Date.now() - 43200000).toISOString(),
    },
    {
      id: "sch_3",
      name: "Weekly Enterprise Cold Archive",
      frequency: "Weekly",
      backupType: "Full Backup",
      targetPath: "/mnt/storage/archives",
      status: "Paused",
      nextRun: "N/A",
      lastRun: new Date(Date.now() - 168 * 3600000).toISOString(),
    }
  ]
};

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", version: "3.4.0", region: "us-east-1", uptime: process.uptime() });
});

// Authentication
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email) || db.users[0];
  res.json({
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTAxIiwibmFtZSI6IkFsZXggUml2ZXJhIiwiaWF0IjoxNzA5MDAwMDAwfQ.mock_signature_enterprise",
    user
  });
});

app.get("/api/user/profile", (req, res) => {
  res.json({
    user: db.users[0],
    s3Config: {
      bucket: "cloud-backup-production-vault",
      region: "us-east-1",
      storageClass: "STANDARD_IA / GLACIER",
      encryption: "AES-256 / KMS CMK",
      totalStorageBytes: db.users[0].storageLimit,
      usedStorageBytes: db.users[0].storageUsed,
    }
  });
});

// Backups Management
app.get("/api/backups", (req, res) => {
  const { search, type, status } = req.query;
  let results = [...db.backups];

  if (search && typeof search === "string") {
    const q = search.toLowerCase();
    results = results.filter(b => b.name.toLowerCase().includes(q) || b.device.toLowerCase().includes(q));
  }
  if (type && type !== "All") {
    results = results.filter(b => b.type === type);
  }
  if (status && status !== "All") {
    results = results.filter(b => b.status === status);
  }

  res.json({
    success: true,
    count: results.length,
    backups: results,
    totalStorageUsed: db.users[0].storageUsed,
    storageLimit: db.users[0].storageLimit
  });
});

// Create Backup (Manual or Scheduled)
app.post("/api/backups/create", (req, res) => {
  const { name, type, device, sizeOriginal } = req.body;
  const orig = sizeOriginal ? Number(sizeOriginal) : Math.floor(Math.random() * 2000 + 200) * 1024 * 1024;
  const comp = Math.floor(orig * (0.25 + Math.random() * 0.25)); // 50-75% compression
  const ratio = ((1 - comp / orig) * 100).toFixed(1) + "%";

  const newBackup = {
    id: `bkp_${Math.floor(Math.random() * 9000 + 1000)}`,
    name: name || `Backup_Snapshot_${new Date().toISOString().slice(0, 10)}.tar.gz`,
    type: type || "Full Backup",
    sizeOriginal: orig,
    sizeCompressed: comp,
    compressionRatio: ratio,
    status: "Completed",
    checksum: "sha256:" + crypto.randomBytes(32).toString("hex"),
    s3Bucket: "cloud-backup-production-vault",
    s3Key: `backups/2026/07/${name || "snapshot"}.tar.gz`,
    createdAt: new Date().toISOString(),
    duration: `${Math.floor(Math.random() * 30 + 10)}s`,
    isFavorite: false,
    device: device || "AWS-EC2-Production-Node",
  };

  db.backups.unshift(newBackup);
  db.users[0].storageUsed += comp;

  res.status(201).json({
    success: true,
    message: "Backup successfully created and securely uploaded to AWS S3 with SHA-256 verification.",
    backup: newBackup
  });
});

// Delete Backup
app.delete("/api/backups/:id", (req, res) => {
  const { id } = req.params;
  const index = db.backups.findIndex(b => b.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Backup not found in S3 vault." });
  }

  const removed = db.backups.splice(index, 1)[0];
  db.users[0].storageUsed = Math.max(0, db.users[0].storageUsed - removed.sizeCompressed);

  res.json({
    success: true,
    message: `Backup ${removed.name} successfully deleted from AWS S3 storage.`,
    id
  });
});

// Toggle Favorite
app.patch("/api/backups/:id/favorite", (req, res) => {
  const { id } = req.params;
  const backup = db.backups.find(b => b.id === id);
  if (!backup) {
    return res.status(404).json({ success: false, message: "Backup not found." });
  }
  backup.isFavorite = !backup.isFavorite;
  res.json({ success: true, backup });
});

// Restore Backup
app.post("/api/backups/restore/:id", (req, res) => {
  const { id } = req.params;
  const { targetLocation } = req.body;
  const backup = db.backups.find(b => b.id === id);
  if (!backup) {
    return res.status(404).json({ success: false, message: "Backup not found for restoration." });
  }

  const restoreRecord = {
    id: `rst_${Math.floor(Math.random() * 9000 + 1000)}`,
    backupId: backup.id,
    backupName: backup.name,
    restoredBy: db.users[0].name,
    targetLocation: targetLocation || "/app/restored_vault",
    status: "Successful",
    timestamp: new Date().toISOString(),
    duration: `${Math.floor(Math.random() * 25 + 8)}s`
  };

  db.restoreHistory.unshift(restoreRecord);

  res.json({
    success: true,
    message: `Successfully verified SHA-256 checksum, decompressed, and restored ${backup.name} to ${restoreRecord.targetLocation}.`,
    restoreRecord
  });
});

// Get Restore History
app.get("/api/restore/history", (req, res) => {
  res.json({ success: true, history: db.restoreHistory });
});

// Get Schedules
app.get("/api/scheduler", (req, res) => {
  res.json({ success: true, schedules: db.schedules });
});

app.post("/api/scheduler", (req, res) => {
  const { name, frequency, backupType, targetPath } = req.body;
  const newSchedule = {
    id: `sch_${Date.now()}`,
    name: name || "Custom Automated Backup",
    frequency: frequency || "Daily",
    backupType: backupType || "Incremental",
    targetPath: targetPath || "/app/data",
    status: "Active",
    nextRun: new Date(Date.now() + 86400000).toISOString(),
    lastRun: "Never",
  };
  db.schedules.push(newSchedule);
  res.status(201).json({ success: true, schedule: newSchedule });
});

app.patch("/api/scheduler/:id/toggle", (req, res) => {
  const { id } = req.params;
  const sch = db.schedules.find(s => s.id === id);
  if (!sch) return res.status(404).json({ success: false, message: "Schedule not found" });
  sch.status = sch.status === "Active" ? "Paused" : "Active";
  res.json({ success: true, schedule: sch });
});

// System Architecture & Docs API for Portfolio & Interview prep
app.get("/api/system/architecture", (req, res) => {
  res.json({
    systemName: "Enterprise Cloud Backup & Restore System",
    architecture: "Microservices & Server-Side Cloud Storage Engine",
    cloudProvider: "AWS (S3, EC2, IAM, KMS) & MongoDB Atlas",
    databaseSchemas: [
      {
        collection: "Users",
        fields: "_id, name, email, passwordHash, role, storageLimit, storageUsed, createdAt"
      },
      {
        collection: "Backups",
        fields: "_id, userId, name, type, sizeOriginal, sizeCompressed, compressionRatio, status, checksumSha256, s3Bucket, s3Key, createdAt, device"
      },
      {
        collection: "RestoreHistory",
        fields: "_id, userId, backupId, restoredBy, targetLocation, status, timestamp, duration"
      },
      {
        collection: "Schedules",
        fields: "_id, userId, name, frequency, backupType, targetPath, status, nextRun, lastRun"
      }
    ],
    securityFeatures: [
      "JWT Authentication with HTTP-only cookies & Bearer tokens",
      "bcrypt password hashing (salt rounds: 12)",
      "SHA-256 cryptographic integrity verification before & after restoration",
      "AWS S3 Server-Side Encryption (SSE-S3 / SSE-KMS)",
      "Rate limiting, Helmet security headers, CORS hardening"
    ]
  });
});

async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Cloud Backup & Restore server running on http://localhost:${PORT}`);
  });
}

startServer();
