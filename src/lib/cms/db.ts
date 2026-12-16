import fs from 'fs';
import path from 'path';
import type { CmsDatabase } from './types';
import { createSeedData } from './seed';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'cms-store.json');

function ensureDbFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedData();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf8');
  }
}

export function readDb(): CmsDatabase {
  ensureDbFile();
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw) as CmsDatabase;
}

export function writeDb(data: CmsDatabase): void {
  ensureDbFile();
  const payload = JSON.stringify(data, null, 2);
  const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(tmpPath, payload, 'utf8');
    fs.renameSync(tmpPath, DB_PATH);
  } catch {
    fs.writeFileSync(DB_PATH, payload, 'utf8');
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {}
  }
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
