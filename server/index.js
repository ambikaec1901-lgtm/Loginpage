/**
 * server/index.js  ─  Application Entry Point
 * ─────────────────────────────────────────────
 * Starts the Express server, connects to Aiven PostgreSQL,
 * initialises the DB schema, then mounts all routes.
 *
 * Folder structure:
 *   server/
 *   ├── index.js                ← you are here
 *   ├── config/
 *   │   ├── db.js               ← PostgreSQL pool (Aiven SSL)
 *   │   └── init.js             ← CREATE TABLE IF NOT EXISTS
 *   ├── controllers/
 *   │   └── authController.js   ← signup & login business logic
 *   ├── middleware/
 *   │   ├── validate.js         ← request body validation
 *   │   └── errorHandler.js     ← global Express error handler
 *   ├── routes/
 *   │   └── authRoutes.js       ← POST /api/auth/signup & /login
 *   └── utils/
 *       ├── hash.js             ← bcrypt helpers
 *       └── response.js         ← standardised JSON responses
 */

// ── Must be FIRST: disable NODE TLS rejection for Aiven self-signed cert ────
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load .env from project root
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

import express from 'express';
import cors from 'cors';

import initDatabase from './config/init.js';
import authRoutes from './routes/authRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// ── App setup ───────────────────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 3000;

// ── Global Middleware ───────────────────────────────────────────────────────
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10kb' }));      // Limit request body size
app.use(express.urlencoded({ extended: false }));

// ── Health check ────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);

// ── 404 Handler ──────────────────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' });
});

// ── Global Error Handler (must be last) ─────────────────────────────────────
app.use(errorHandler);

// ── Boot Sequence ────────────────────────────────────────────────────────────
const start = async () => {
    try {
        // 1. Initialise DB schema (creates tables if they don't exist)
        await initDatabase();

        // 2. Start listening
        app.listen(PORT, () => {
            console.log('');
            console.log('┌─────────────────────────────────────────┐');
            console.log(`│  🚀  Server running on port ${PORT}          │`);
            console.log(`│  🗄️   Database: Aiven PostgreSQL           │`);
            console.log(`│  🏥  Health: http://localhost:${PORT}/health │`);
            console.log('└─────────────────────────────────────────┘');
            console.log('');
        });

    } catch (err) {
        console.error('[BOOT] ❌  Failed to start server:', err.message);
        process.exit(1);
    }
};

start();
