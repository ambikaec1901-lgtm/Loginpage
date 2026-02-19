/**
 * utils/response.js
 * Standardised HTTP response helpers — keeps controllers clean.
 */

/**
 * Send a success response.
 * @param {import('express').Response} res
 * @param {number} statusCode
 * @param {string} message
 * @param {object} [data]
 */
export const sendSuccess = (res, statusCode, message, data = {}) => {
    return res.status(statusCode).json({
        success: true,
        message,
        ...data,
    });
};

/**
 * Send an error response.
 * @param {import('express').Response} res
 * @param {number} statusCode
 * @param {string} message
 * @param {string} [detail]  - optional technical detail (shown in non-production)
 */
export const sendError = (res, statusCode, message, detail = null) => {
    const body = { success: false, message };
    if (detail && process.env.NODE_ENV !== 'production') {
        body.detail = detail;
    }
    return res.status(statusCode).json(body);
};
