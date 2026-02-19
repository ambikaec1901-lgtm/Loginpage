/**
 * config/init.js
 * Runs once on server boot — creates tables if they don't exist.
 * Safe to run multiple times (idempotent).
 */

import pool from './db.js';

const CREATE_USERS_TABLE = `
    CREATE TABLE IF NOT EXISTS users (
        id          SERIAL PRIMARY KEY,
        username    VARCHAR(100)  UNIQUE NOT NULL,
        email       VARCHAR(255)  UNIQUE NOT NULL,
        phone       VARCHAR(20)   NOT NULL,
        password    VARCHAR(255)  NOT NULL,          -- bcrypt hash, never plain text
        created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    );
`;

const initDatabase = async () => {
    try {
        await pool.query(CREATE_USERS_TABLE);
        console.log('[DB] ✅  Users table ready (created or already exists)');
    } catch (err) {
        console.error('[DB] ❌  Failed to initialise database schema:', err.message);
        throw err;
    }
};

export default initDatabase;
