"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const userRepository_1 = require("../repositories/userRepository");
const sessionRepository_1 = require("../repositories/sessionRepository");
const password_1 = require("../utils/password");
const errors_1 = require("../constants/errors");
const User_1 = require("../models/User");
exports.authService = {
    login(email, pass) {
        const user = userRepository_1.userRepository.findByEmail(email);
        if (!user) {
            throw new errors_1.AppError('Invalid email or password.', 401, 'AUTHENTICATION_FAILED');
        }
        const computed = (0, password_1.hashPassword)(pass, user.salt);
        if (computed !== user.password_hash) {
            throw new errors_1.AppError('Invalid email or password.', 401, 'AUTHENTICATION_FAILED');
        }
        const token = (0, password_1.generateToken)();
        sessionRepository_1.sessionRepository.createSession(token, user.id);
        return { token, user: (0, User_1.toUserDTO)(user) };
    },
    register(data) {
        const existing = userRepository_1.userRepository.findByEmail(data.email);
        if (existing) {
            throw new errors_1.AppError('An account with this email already exists.', 409, 'USER_EXISTS');
        }
        const salt = (0, password_1.generateSalt)();
        const password_hash = (0, password_1.hashPassword)(data.password, salt);
        const newUser = {
            id: `usr-${Date.now()}`,
            email: data.email,
            password_hash,
            salt,
            name: data.name,
            role: data.role || 'revenue_manager',
            hotel_id: 'hotel-nashik-resort',
            hotel_name: data.hotelName || 'Grand Revora Nashik Resort & Vineyard',
            provider: 'corporate',
            is_demo: 0,
            created_at: new Date().toISOString(),
        };
        userRepository_1.userRepository.create(newUser);
        const token = (0, password_1.generateToken)();
        sessionRepository_1.sessionRepository.createSession(token, newUser.id);
        return { token, user: (0, User_1.toUserDTO)(newUser) };
    },
    googleAuth(data) {
        if (!data.email) {
            throw new errors_1.AppError('Google authentication payload missing email.', 400, 'OAUTH_FAILED');
        }
        const cleanEmail = data.email.toLowerCase().trim();
        let user = userRepository_1.userRepository.findByEmail(cleanEmail);
        if (!user) {
            const salt = (0, password_1.generateSalt)();
            const password_hash = (0, password_1.hashPassword)((0, password_1.generateToken)(), salt);
            user = {
                id: `usr-g-${Date.now()}`,
                email: cleanEmail,
                password_hash,
                salt,
                name: data.name || 'Google Executive User',
                role: 'revenue_manager',
                hotel_id: 'hotel-nashik-resort',
                hotel_name: 'Grand Revora Nashik Resort & Vineyard',
                avatar_url: data.avatarUrl || undefined,
                provider: 'google',
                is_demo: 0,
                created_at: new Date().toISOString(),
            };
            userRepository_1.userRepository.create(user);
        }
        else {
            userRepository_1.userRepository.update(user.id, {
                name: data.name || user.name,
                avatar_url: data.avatarUrl || user.avatar_url,
                provider: 'google',
            });
            user = userRepository_1.userRepository.findById(user.id);
        }
        const token = (0, password_1.generateToken)();
        sessionRepository_1.sessionRepository.createSession(token, user.id);
        return { token, user: (0, User_1.toUserDTO)(user) };
    },
    logout(token) {
        sessionRepository_1.sessionRepository.deleteSession(token);
    },
};
