const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function openDb(dbPath) {
  const abs = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);
  ensureDir(path.dirname(abs));

  const db = new Database(abs);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id INTEGER PRIMARY KEY,
      riderName TEXT NOT NULL,
      wheelSize TEXT NOT NULL,
      contactNumber TEXT NOT NULL,
      warrantyStatus TEXT NOT NULL,
      deviceType TEXT NOT NULL CHECK(deviceType IN ('Standard','Pro')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // Lightweight migrations for existing dbs.
  const cols = db.prepare("PRAGMA table_info(users)").all();
  const hasUsername = cols.some((c) => c.name === "username");
  if (!hasUsername) {
    db.exec("ALTER TABLE users ADD COLUMN username TEXT");
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)");

  return db;
}

module.exports = { openDb };
