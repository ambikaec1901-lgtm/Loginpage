/**
 * config/db.js
 * PostgreSQL connection pool — Aiven cloud database
 * Uses SSL (sslmode=require) as mandated by Aiven.
 */

import pg from 'pg';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Resolve .env from project root (one level up from /server)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../../.env') });

const { Pool } = pg;

// Validate required env vars at startup
const requiredEnvVars = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
const missing = requiredEnvVars.filter((v) => !process.env[v]);

// Fallback: also accept DATABASE_URL if individual vars are not set
const useDatabaseUrl = missing.length > 0 && !!process.env.DATABASE_URL;

if (missing.length > 0 && !useDatabaseUrl) {
    console.error(`[DB] Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

const poolConfig = useDatabaseUrl
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
        max: 10,
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
    }
    : {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 5432,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        ssl: { rejectUnauthorized: false },   // Aiven requires SSL
        max: 10,
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
    };

const pool = new Pool(poolConfig);

// Gracefully handle idle client errors
pool.on('error', (err) => {
    console.error('[DB] Unexpected error on idle client:', err.message);
});

// Test connection on startup
pool.connect()
    .then((client) => {
        console.log('[DB] ✅  PostgreSQL connection established successfully');
        client.release();
    })
    .catch((err) => {
        console.error('[DB] ❌  Failed to connect to PostgreSQL:', err.message);
        process.exit(1);
    });

export default pool;
