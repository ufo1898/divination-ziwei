// =============================================================================
// divination-platform — SQLite database layer (better-sqlite3, synchronous)
// =============================================================================

import Database from "better-sqlite3";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs";

// -----------------------------------------------------------------------------
// Local DB types — these mirror the table schemas (snake_case columns)
// -----------------------------------------------------------------------------

/** Row shape from the `users` table. */
export interface DbUser {
  id: string;
  nickname: string | null;
  phone: string | null;
  email: string | null;
  plan: string;
  credits: number;
  created_at: string;
}

/** Row shape from the `records` table. `input` and `chart_data` are JSON strings. */
export interface DbRecord {
  id: string;
  user_id: string;
  type: string;
  input: string;
  chart_data: string;
  question: string | null;
  ai_reading: string | null;
  created_at: string;
}

/** Row shape from the `daily_fortunes` table. */
export interface DbDailyFortune {
  id: string;
  date: string;
  sign: string;
  content: string;
}

// -----------------------------------------------------------------------------
// Singleton database handle
// -----------------------------------------------------------------------------

let db: Database.Database | null = null;

/** Return the singleton Database handle, creating it (and the data directory) on
 *  first call. */
export function getDb(): Database.Database {
  if (db) return db;

  const dataDir = path.resolve(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });

  const dbPath = path.join(dataDir, "divination.db");
  db = new Database(dbPath);

  // Performance & integrity pragmas
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  return db;
}

// -----------------------------------------------------------------------------
// Schema initialisation
// -----------------------------------------------------------------------------

/** Create all tables (IF NOT EXISTS). Safe to call at every startup. */
export function initDb(): void {
  const database = getDb();
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          TEXT PRIMARY KEY,
      nickname    TEXT,
      phone       TEXT UNIQUE,
      email       TEXT UNIQUE,
      plan        TEXT    DEFAULT 'FREE',
      credits     INTEGER DEFAULT 3,
      created_at  TEXT
    );

    CREATE TABLE IF NOT EXISTS records (
      id          TEXT PRIMARY KEY,
      user_id     TEXT,
      type        TEXT,
      input       TEXT,
      chart_data  TEXT,
      question    TEXT,
      ai_reading  TEXT,
      created_at  TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS daily_fortunes (
      id      TEXT PRIMARY KEY,
      date    TEXT,
      sign    TEXT,
      content TEXT
    );
  `);
}

// -----------------------------------------------------------------------------
// Prepared statements (lazily cached)
// -----------------------------------------------------------------------------

// -- users ---------------------------------------------------------

const stmts = {
  _insertUser: null as Database.Statement | null,
  _selectUser: null as Database.Statement | null,
  _selectUserByPhone: null as Database.Statement | null,
  _updateCredits: null as Database.Statement | null,
  _insertRecord: null as Database.Statement | null,
  _selectRecords: null as Database.Statement | null,
  _selectRecord: null as Database.Statement | null,
  _selectFortune: null as Database.Statement | null,
};

function insertUserStmt(): Database.Statement {
  if (!stmts._insertUser) {
    stmts._insertUser = getDb().prepare(
      `INSERT INTO users (id, nickname, phone, email, plan, credits, created_at)
       VALUES (@id, @nickname, @phone, @email, @plan, @credits, @created_at)`,
    );
  }
  return stmts._insertUser;
}

function selectUserStmt(): Database.Statement {
  if (!stmts._selectUser) {
    stmts._selectUser = getDb().prepare("SELECT * FROM users WHERE id = ?");
  }
  return stmts._selectUser;
}

function selectUserByPhoneStmt(): Database.Statement {
  if (!stmts._selectUserByPhone) {
    stmts._selectUserByPhone = getDb().prepare("SELECT * FROM users WHERE phone = ?");
  }
  return stmts._selectUserByPhone;
}

function updateCreditsStmt(): Database.Statement {
  if (!stmts._updateCredits) {
    stmts._updateCredits = getDb().prepare(
      "UPDATE users SET credits = ? WHERE id = ?",
    );
  }
  return stmts._updateCredits;
}

// -- records -------------------------------------------------------

function insertRecordStmt(): Database.Statement {
  if (!stmts._insertRecord) {
    stmts._insertRecord = getDb().prepare(
      `INSERT INTO records (id, user_id, type, input, chart_data, question, ai_reading, created_at)
       VALUES (@id, @user_id, @type, @input, @chart_data, @question, @ai_reading, @created_at)`,
    );
  }
  return stmts._insertRecord;
}

function selectRecordsStmt(): Database.Statement {
  if (!stmts._selectRecords) {
    stmts._selectRecords = getDb().prepare(
      `SELECT * FROM records WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    );
  }
  return stmts._selectRecords;
}

function selectRecordStmt(): Database.Statement {
  if (!stmts._selectRecord) {
    stmts._selectRecord = getDb().prepare("SELECT * FROM records WHERE id = ?");
  }
  return stmts._selectRecord;
}

// -- daily_fortunes ------------------------------------------------

function selectFortuneStmt(): Database.Statement {
  if (!stmts._selectFortune) {
    stmts._selectFortune = getDb().prepare(
      "SELECT * FROM daily_fortunes WHERE date = ? AND sign = ?",
    );
  }
  return stmts._selectFortune;
}

// -----------------------------------------------------------------------------
// Users CRUD
// -----------------------------------------------------------------------------

/**
 * Create a new user row.
 * @param id        UUID v4 for the user (generated by caller or auto-generated).
 * @param nickname  Optional display name.
 * @param phone     Optional unique phone number.
 * @param email     Optional unique email address.
 * @returns The newly inserted `DbUser` row.
 */
export function createUser(
  id: string,
  nickname?: string,
  phone?: string,
  email?: string,
): DbUser {
  const now = new Date().toISOString();
  insertUserStmt().run({
    id,
    nickname: nickname ?? null,
    phone: phone ?? null,
    email: email ?? null,
    plan: "FREE",
    credits: 3,
    created_at: now,
  });
  return {
    id,
    nickname: nickname ?? null,
    phone: phone ?? null,
    email: email ?? null,
    plan: "FREE",
    credits: 3,
    created_at: now,
  };
}

/** Retrieve a user by primary key, or `null` if not found. */
export function getUser(id: string): DbUser | null {
  const row = selectUserStmt().get(id) as DbUser | undefined;
  return row ?? null;
}

/** Retrieve a user by phone number, or `null` if not found. */
export function getUserByPhone(phone: string): DbUser | null {
  const row = selectUserByPhoneStmt().get(phone) as DbUser | undefined;
  return row ?? null;
}

/** Atomically set the credit balance for a user. */
export function updateUserCredits(id: string, credits: number): void {
  updateCreditsStmt().run(credits, id);
}

// -----------------------------------------------------------------------------
// Records CRUD
// -----------------------------------------------------------------------------

/** Shape accepted by `saveRecord`. Caller provides plain objects for `input`
 *  and `chartData` — the function handles serialisation to JSON. */
export interface SaveRecordInput {
  /** Optional — auto-generated UUID v4 when omitted. */
  id?: string;
  user_id: string;
  type: string;
  input: unknown; // serialisable object
  chart_data: unknown; // serialisable object
  question?: string | null;
  ai_reading?: string | null;
}

/**
 * Persist a new divination record.
 * @returns The full `DbRecord` row that was inserted.
 */
export function saveRecord(record: SaveRecordInput): DbRecord {
  const id = record.id ?? uuidv4();
  const now = new Date().toISOString();
  insertRecordStmt().run({
    id,
    user_id: record.user_id,
    type: record.type,
    input: JSON.stringify(record.input),
    chart_data: JSON.stringify(record.chart_data),
    question: record.question ?? null,
    ai_reading: record.ai_reading ?? null,
    created_at: now,
  });
  return {
    id,
    user_id: record.user_id,
    type: record.type,
    input: JSON.stringify(record.input),
    chart_data: JSON.stringify(record.chart_data),
    question: record.question ?? null,
    ai_reading: record.ai_reading ?? null,
    created_at: now,
  };
}

/**
 * List records for a given user, newest-first.
 * @param userId  Owner's UUID.
 * @param limit   Max rows to return (default 20).
 * @param offset  Pagination offset (default 0).
 */
export function getRecords(
  userId: string,
  limit = 20,
  offset = 0,
): DbRecord[] {
  return selectRecordsStmt().all(userId, limit, offset) as DbRecord[];
}

/** Fetch a single record by primary key, or `null`. */
export function getRecord(id: string): DbRecord | null {
  const row = selectRecordStmt().get(id) as DbRecord | undefined;
  return row ?? null;
}

// -----------------------------------------------------------------------------
// Daily Fortunes
// -----------------------------------------------------------------------------

/** Look up a daily fortune for a given date and zodiac sign. */
export function getDailyFortune(
  date: string,
  sign: string,
): DbDailyFortune | null {
  const row = selectFortuneStmt().get(date, sign) as DbDailyFortune | undefined;
  return row ?? null;
}
