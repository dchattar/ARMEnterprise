import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'
import fs from 'fs'
import path from 'path'

// Ensure the data directory exists before opening the DB
const dataDir = path.join(process.cwd(), 'data')
fs.mkdirSync(dataDir, { recursive: true })

const dbPath = path.join(dataDir, 'arm-enterprise.db')

/**
 * Singleton: reuse the same Database instance across Next.js HMR reloads.
 * Without this, every hot-reload in dev mode spawns a fresh connection while
 * the previous one is still open, causing WAL compaction conflicts:
 * "Another write batch or compaction is already active"
 */
const globalForDb = globalThis as unknown as { _armSqlite?: Database.Database }

const sqlite = globalForDb._armSqlite ?? new Database(dbPath)

if (process.env.NODE_ENV !== 'production') {
  globalForDb._armSqlite = sqlite
}

// Performance pragmas (idempotent — safe to call on the reused connection)
sqlite.pragma('journal_mode = WAL')
sqlite.pragma('foreign_keys = ON')
// Disable automatic WAL checkpoints; we only compact on process exit
sqlite.pragma('wal_autocheckpoint = 0')

export const db = drizzle(sqlite, { schema })
export { sqlite }
