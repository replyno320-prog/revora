"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bookingController_1 = require("../controllers/bookingController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
router.get('/:id/bookings', authMiddleware_1.authMiddleware, bookingController_1.bookingController.getBookings);
exports.default = router;
