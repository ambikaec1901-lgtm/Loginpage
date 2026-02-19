/**
 * middleware/errorHandler.js
 * Global error handler — catches any unhandled errors thrown in routes/controllers.
 * Must be registered LAST in Express middleware chain (4 arguments).
 */

import { sendError } from '../utils/response.js';

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    console.error('[ERROR]', err.stack || err.message);

    // PostgreSQL unique violation (duplicate email / username)
    if (err.code === '23505') {
        const field = err.detail?.includes('username') ? 'Username' : 'Email';
        return sendError(res, 409, `${field} is already registered.`);
    }

    // PostgreSQL not-null violation
    if (err.code === '23502') {
        return sendError(res, 400, 'A required field is missing.');
    }

    // Fallback
    return sendError(
        res,
        err.status || 500,
        err.message || 'An unexpected server error occurred.',
        err.stack
    );
};

export default errorHandler;
