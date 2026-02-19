/**
 * utils/hash.js
 * Password hashing & comparison utilities using bcrypt.
 * Passwords are NEVER stored or returned in plain text.
 */

import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 12; // OWASP recommended minimum

/**
 * Hash a plain-text password.
 * @param {string} plainText
 * @returns {Promise<string>} bcrypt hash
 */
export const hashPassword = async (plainText) => {
    return bcrypt.hash(plainText, SALT_ROUNDS);
};

/**
 * Compare a plain-text password against a stored bcrypt hash.
 * @param {string} plainText  - raw password from login request
 * @param {string} hash       - stored bcrypt hash from database
 * @returns {Promise<boolean>}
 */
export const comparePassword = async (plainText, hash) => {
    return bcrypt.compare(plainText, hash);
};
