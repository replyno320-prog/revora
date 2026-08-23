"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const authService_1 = require("../services/authService");
const authValidator_1 = require("../validators/authValidator");
const User_1 = require("../models/User");
exports.authController = {
    login(req, res, next) {
        try {
            const { email, password } = (0, authValidator_1.validateLoginInput)(req.body);
            const result = authService_1.authService.login(email, password);
            res.json({
                success: true,
                message: 'Authentication successful',
                token: result.token,
                user: result.user,
            });
        }
        catch (err) {
            next(err);
        }
    },
    register(req, res, next) {
        try {
            const validated = (0, authValidator_1.validateRegisterInput)(req.body);
            const result = authService_1.authService.register(validated);
            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                token: result.token,
                user: result.user,
            });
        }
        catch (err) {
            next(err);
        }
    },
    googleAuth(req, res, next) {
        try {
            const result = authService_1.authService.googleAuth(req.body);
            res.json({
                success: true,
                message: 'Google authentication successful',
                token: result.token,
                user: result.user,
            });
        }
        catch (err) {
            next(err);
        }
    },
    me(req, res) {
        res.json({
            success: true,
            user: (0, User_1.toUserDTO)(req.user),
        });
    },
    logout(req, res) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            authService_1.authService.logout(token);
        }
        res.json({ success: true, message: 'Logged out successfully' });
    },
};
