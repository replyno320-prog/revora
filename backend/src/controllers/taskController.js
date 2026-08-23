"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskController = void 0;
const taskService_1 = require("../services/taskService");
exports.taskController = {
    getTasks(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const tasks = taskService_1.taskService.getTasksByHotel(hotelId);
            res.json({ success: true, data: tasks });
        }
        catch (err) {
            next(err);
        }
    },
    createTask(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const task = taskService_1.taskService.createTask(hotelId, req.body);
            res.status(201).json({ success: true, data: task });
        }
        catch (err) {
            next(err);
        }
    },
    toggleTask(req, res, next) {
        try {
            const hotelId = req.params.id || req.tenantId;
            const { taskId } = req.params;
            const { completed } = req.body;
            const task = taskService_1.taskService.toggleTask(taskId, hotelId, Boolean(completed));
            res.json({ success: true, data: task });
        }
        catch (err) {
            next(err);
        }
    },
};
