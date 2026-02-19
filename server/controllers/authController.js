/**
 * controllers/authController.js
 * Signup & Login business logic.
 *
 * Security guarantees:
 *  - Passwords are ALWAYS hashed with bcrypt before storage
 *  - Plain-text passwords are NEVER logged or returned
 *  - Consistent error messages on login failure (prevent user enumeration)
 */

import pool from '../config/db.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { sendSuccess, sendError } from '../utils/response.js';

// ─── SIGNUP ──────────────────────────────────────────────────────────────────
export const signup = async (req, res, next) => {
    const { username, email, phone, password } = req.body;

    try {
        // 1. Check for duplicate email or username
        const { rows: existing } = await pool.query(
            'SELECT id FROM users WHERE email = $1 OR username = $2 LIMIT 1',
            [email.toLowerCase(), username.trim()]
        );

        if (existing.length > 0) {
            return sendError(res, 409, 'An account with that email or username already exists.');
        }

        // 2. Hash the password — never store plain text
        const hashedPassword = await hashPassword(password);

        // 3. Insert new user into the database
        const { rows } = await pool.query(
            `INSERT INTO users (username, email, phone, password)
             VALUES ($1, $2, $3, $4)
             RETURNING id, username, email, phone, created_at`,
            [username.trim(), email.toLowerCase(), phone.trim(), hashedPassword]
        );

        const newUser = rows[0];

        console.log(`[AUTH] ✅  New user registered: ${newUser.email} (id: ${newUser.id})`);

        return sendSuccess(res, 201, 'Registration successful! Welcome aboard.', {
            user: newUser,  // password hash is NOT included (RETURNING excludes it)
        });

    } catch (err) {
        console.error('[AUTH] Signup error:', err.message);
        next(err);  // Pass to global error handler
    }
};

// ─── LOGIN ───────────────────────────────────────────────────────────────────
export const login = async (req, res, next) => {
    const { usernameOrEmail, password } = req.body;

    try {
        // 1. Fetch user by email OR username
        const { rows } = await pool.query(
            `SELECT id, username, email, phone, password, created_at
             FROM users
             WHERE email = $1 OR username = $1
             LIMIT 1`,
            [usernameOrEmail.trim()]
        );

        // 2. User not found — use the same generic message to prevent user enumeration
        if (rows.length === 0) {
            return sendError(res, 401, 'Invalid email/username or password.');
        }

        const user = rows[0];

        // 3. Compare provided password against stored bcrypt hash
        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            console.warn(`[AUTH] ⚠️  Failed login attempt for: ${user.email}`);
            return sendError(res, 401, 'Invalid email/username or password.');
        }

        // 4. Build safe user object — NEVER return the password hash
        const { password: _omit, ...safeUser } = user;

        console.log(`[AUTH] ✅  User logged in: ${safeUser.email} (id: ${safeUser.id})`);

        // Note: In production, replace 'fake-jwt-token' with a real JWT
        // e.g. jwt.sign({ id: safeUser.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
        return sendSuccess(res, 200, 'Login successful!', {
            token: 'fake-jwt-token',  // TODO: replace with JWT in production
            user: safeUser,
        });

    } catch (err) {
        console.error('[AUTH] Login error:', err.message);
        next(err);
    }
};
