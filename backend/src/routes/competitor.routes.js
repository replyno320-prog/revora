"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const competitorController_1 = require("../controllers/competitorController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
router.get('/:id/competitors', authMiddleware_1.authMiddleware, competitorController_1.competitorController.getCompetitors);
exports.default = router;
