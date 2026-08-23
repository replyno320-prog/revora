"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.generateSalt = generateSalt;
exports.generateToken = generateToken;
const crypto_1 = __importDefault(require("crypto"));
function hashPassword(password, salt) {
    return crypto_1.default.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}
function generateSalt() {
    return crypto_1.default.randomBytes(16).toString('hex');
}
function generateToken() {
    return crypto_1.default.randomBytes(32).toString('hex');
}
