/**
 * middleware/validate.js
 * Request body validation middleware — rejects malformed payloads early
 * so controllers stay clean and don't deal with missing fields.
 */

import { sendError } from '../utils/response.js';

/**
 * Validates signup request body.
 * Required fields: username, email, phone, password
 */
export const validateSignup = (req, res, next) => {
    const { username, email, phone, password } = req.body;

    if (!username || typeof username !== 'string' || username.trim().length < 2) {
        return sendError(res, 400, 'Username must be at least 2 characters long.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return sendError(res, 400, 'A valid email address is required.');
    }

    const phoneRegex = /^[+\d][\d\s\-().]{6,19}$/;
    if (!phone || !phoneRegex.test(phone)) {
        return sendError(res, 400, 'A valid phone number is required.');
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
        return sendError(res, 400, 'Password must be at least 8 characters long.');
    }

    next();
};

/**
 * Validates login request body.
 * Required fields: usernameOrEmail, password
 */
export const validateLogin = (req, res, next) => {
    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || typeof usernameOrEmail !== 'string' || !usernameOrEmail.trim()) {
        return sendError(res, 400, 'Email or username is required.');
    }

    if (!password || typeof password !== 'string' || !password.trim()) {
        return sendError(res, 400, 'Password is required.');
    }

    next();
};
