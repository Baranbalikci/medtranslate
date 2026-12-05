// Consistent SQLite backup with rotation (Art. 32 (1) b/c GDPR: availability and recovery).
//   npm run backup            → data/backups/mededvia-YYYYMMDD-HHMMSS.db (keeps the newest BACKUP_KEEP, default 14)
// Schedule it (e.g. daily cron/systemd timer) and copy the files encrypted to a second location.
// Backups contain all personal data: restrict access and delete them when their retention ends.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { config } from '../server/config.js';

const dir = process.env.BACKUP_DIR || path.join(config.dataDir, 'backups');
const keep = Math.max(1, Number(process.env.BACKUP_KEEP || 14));
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });

const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
const target = path.join(dir, `mededvia-${stamp}.db`);
const db = new DatabaseSync(config.dbPath);
db.exec(`VACUUM INTO '${target.replace(/'/g, "''")}'`);
db.close();
fs.chmodSync(target, 0o600);

const old = fs.readdirSync(dir).filter((f) => /^mededvia-\d{8}-\d{6}\.db$/.test(f)).sort().reverse().slice(keep);
for (const f of old) fs.rmSync(path.join(dir, f));
console.log(`Backup written: ${target}${old.length ? ` · removed ${old.length} old backup(s)` : ''}`);
