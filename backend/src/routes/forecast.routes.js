"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const forecastController_1 = require("../controllers/forecastController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
router.get('/:id/forecast', authMiddleware_1.authMiddleware, forecastController_1.forecastController.getForecast);
exports.default = router;
