"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = require("../services/auth.service");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }
        const result = await auth_service_1.AuthService.register(email, password);
        res.status(201).json({
            message: 'User created successfully',
            user: result.user,
            token: result.token,
            tracky: result.tracky
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        res.status(400).json({ message: error.message || 'Registration failed' });
    }
});
// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const result = await auth_service_1.AuthService.login(email, password);
        res.json({
            message: 'Login successful',
            user: result.user,
            token: result.token,
            tracky: result.tracky
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(401).json({ message: error.message || 'Login failed' });
    }
});
// Change password (protected route)
router.post('/change-password', auth_1.authenticateToken, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Current password and new password are required' });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'New password must be at least 6 characters long' });
        }
        await auth_service_1.AuthService.changePassword(req.user.id, currentPassword, newPassword);
        res.json({ message: 'Password changed successfully' });
    }
    catch (error) {
        console.error('Change password error:', error);
        res.status(400).json({ message: error.message || 'Password change failed' });
    }
});
// Get current user (protected route)
router.get('/me', auth_1.authenticateToken, async (req, res) => {
    try {
        res.json({
            user: req.user,
            message: 'User retrieved successfully'
        });
    }
    catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ message: 'Failed to retrieve user' });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map