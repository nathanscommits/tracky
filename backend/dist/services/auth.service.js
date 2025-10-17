"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class AuthService {
    static async register(email, password) {
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if (existingUser) {
            throw new Error('User with this email already exists');
        }
        // Hash password
        const saltRounds = 12;
        const hashedPassword = await bcryptjs_1.default.hash(password, saltRounds);
        // Create user and Tracky in a transaction
        const result = await prisma.$transaction(async (tx) => {
            // Create user
            const user = await tx.user.create({
                data: {
                    email,
                    password: hashedPassword,
                },
                select: {
                    id: true,
                    email: true,
                }
            });
            // Create Tracky for the user
            const tracky = await tx.tracky.create({
                data: {
                    userId: user.id,
                    stage: 'EGG',
                    exp: 0,
                    hygiene: 50,
                    health: 50,
                    social: 50,
                    environment: 50,
                    entertainment: 50,
                    tasksCompletedForHatching: 0,
                }
            });
            return { user, tracky };
        });
        // Generate JWT token
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET not configured');
        }
        const token = jsonwebtoken_1.default.sign({ userId: result.user.id, email: result.user.email }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
        return {
            user: result.user,
            token,
            tracky: result.tracky
        };
    }
    static async login(email, password) {
        // Find user
        const user = await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                password: true,
            }
        });
        if (!user) {
            throw new Error('Invalid email or password');
        }
        // Verify password
        const isValidPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!isValidPassword) {
            throw new Error('Invalid email or password');
        }
        // Get user's Tracky
        const tracky = await prisma.tracky.findUnique({
            where: { userId: user.id }
        });
        if (!tracky) {
            throw new Error('Tracky not found for user');
        }
        // Generate JWT token
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET not configured');
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
        return {
            user: { id: user.id, email: user.email },
            token,
            tracky
        };
    }
    static async changePassword(userId, currentPassword, newPassword) {
        // Get user with current password
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { password: true }
        });
        if (!user) {
            throw new Error('User not found');
        }
        // Verify current password
        const isValidPassword = await bcryptjs_1.default.compare(currentPassword, user.password);
        if (!isValidPassword) {
            throw new Error('Current password is incorrect');
        }
        // Hash new password
        const saltRounds = 12;
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, saltRounds);
        // Update password
        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        });
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map