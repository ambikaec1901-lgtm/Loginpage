import client from './client';

export interface SignupData {
    username: string;
    email: string;
    phone: string;
    password: string;
}

export interface LoginData {
    usernameOrEmail: string;
    password: string;
}

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// ─── Helper: persist registered users in localStorage ────────────────────────
const STORAGE_KEY = 'nexauth_mock_users';

interface StoredUser {
    id: number;
    username: string;
    email: string;
    phone: string;
    passwordHash: string; // In mock we just store it as-is (no real bcrypt in browser)
    created_at: string;
}

const getUsers = (): StoredUser[] => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
};

const saveUsers = (users: StoredUser[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

// ─── Mock Signup ─────────────────────────────────────────────────────────────
const mockSignup = async (data: SignupData): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = getUsers();

            // Check for duplicate email
            const emailExists = users.some(u => u.email.toLowerCase() === data.email.toLowerCase());
            if (emailExists) {
                return reject({
                    response: {
                        status: 409,
                        data: {
                            success: false,
                            message: 'You have already registered with this email address. Please log in instead.',
                        },
                    },
                });
            }

            // Check for duplicate username
            const usernameExists = users.some(u => u.username.toLowerCase() === data.username.toLowerCase());
            if (usernameExists) {
                return reject({
                    response: {
                        status: 409,
                        data: {
                            success: false,
                            message: 'This username is already taken. Please choose a different one.',
                        },
                    },
                });
            }

            // Save new user
            const newUser: StoredUser = {
                id: Date.now(),
                username: data.username.trim(),
                email: data.email.trim().toLowerCase(),
                phone: data.phone.trim(),
                passwordHash: data.password, // mock — no real hashing in browser
                created_at: new Date().toISOString(),
            };
            users.push(newUser);
            saveUsers(users);

            console.log('[Mock] ✅ User registered:', newUser.email);

            resolve({
                data: {
                    success: true,
                    message: 'Registration successful!',
                    user: {
                        id: newUser.id,
                        username: newUser.username,
                        email: newUser.email,
                        phone: newUser.phone,
                        created_at: newUser.created_at,
                    },
                },
            });
        }, 900);
    });
};

// ─── Mock Login ──────────────────────────────────────────────────────────────
const mockLogin = async (data: LoginData): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!data.usernameOrEmail?.trim() || !data.password) {
                return reject({
                    response: { data: { success: false, message: 'Email and password are required.' } },
                });
            }

            const users = getUsers();
            const identifier = data.usernameOrEmail.trim().toLowerCase();

            // Find user by email or username
            const user = users.find(
                u => u.email === identifier || u.username.toLowerCase() === identifier
            );

            if (!user) {
                return reject({
                    response: {
                        status: 401,
                        data: {
                            success: false,
                            message: 'No account found with that email or username. Please register first.',
                        },
                    },
                });
            }

            // Compare password (mock — plain text comparison)
            if (user.passwordHash !== data.password) {
                return reject({
                    response: {
                        status: 401,
                        data: { success: false, message: 'Incorrect password. Please try again.' },
                    },
                });
            }

            console.log('[Mock] ✅ User logged in:', user.email);

            resolve({
                data: {
                    success: true,
                    message: 'Login successful!',
                    token: `mock-token-${user.id}`,
                    user: {
                        id: user.id,
                        username: user.username,
                        email: user.email,
                        phone: user.phone,
                        created_at: user.created_at,
                    },
                },
            });
        }, 900);
    });
};

// ─── Exports ─────────────────────────────────────────────────────────────────
export const signup = async (data: SignupData) => {
    if (USE_MOCK) return mockSignup(data);
    return client.post('/auth/signup', data);
};

export const login = async (data: LoginData) => {
    if (USE_MOCK) return mockLogin(data);
    return client.post('/auth/login', data);
};
