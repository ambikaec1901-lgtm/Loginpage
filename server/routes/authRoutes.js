/**
 * routes/authRoutes.js
 * Mounts auth endpoints with validation middleware before controllers.
 *
 * POST /api/auth/signup  →  validateSignup → signup controller
 * POST /api/auth/login   →  validateLogin  → login controller
 */

import { Router } from 'express';
import { validateSignup, validateLogin } from '../middleware/validate.js';
import { signup, login } from '../controllers/authController.js';

const router = Router();

/**
 * @route  POST /api/auth/signup
 * @desc   Register a new user
 * @access Public
 * @body   { username, email, phone, password }
 */
router.post('/signup', validateSignup, signup);

/**
 * @route  POST /api/auth/login
 * @desc   Authenticate an existing user
 * @access Public
 * @body   { usernameOrEmail, password }
 */
router.post('/login', validateLogin, login);

export default router;
