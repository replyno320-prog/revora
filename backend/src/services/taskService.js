"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskService = exports.taskRepository = void 0;
const database_1 = require("../config/database");
const Task_1 = require("../models/Task");
exports.taskRepository = {
    findByHotelId(hotelId) {
        return (0, database_1.dbQuery)('SELECT * FROM revenue_tasks WHERE hotel_id = ? ORDER BY created_at DESC', [hotelId]);
    },
    findById(id, hotelId) {
        const rows = (0, database_1.dbQuery)('SELECT * FROM revenue_tasks WHERE id = ? AND hotel_id = ? LIMIT 1', [id, hotelId]);
        return rows[0] || null;
    },
    create(task) {
        (0, database_1.dbExecute)(`INSERT INTO revenue_tasks (id, hotel_id, title, description, priority, category, completed, estimated_revenue_impact, created_at, completed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
            task.id,
            task.hotel_id,
            task.title,
            task.description,
            task.priority,
            task.category,
            task.completed ? 1 : 0,
            task.estimated_revenue_impact || null,
            task.created_at,
            task.completed_at || null,
        ]);
        return task;
    },
    toggleCompleted(id, hotelId, completed) {
        const completedAt = completed ? new Date().toISOString() : null;
        (0, database_1.dbExecute)('UPDATE revenue_tasks SET completed = ?, completed_at = ? WHERE id = ? AND hotel_id = ?', [completed ? 1 : 0, completedAt, id, hotelId]);
        return this.findById(id, hotelId);
    },
};
exports.taskService = {
    getTasksByHotel(hotelId) {
        return exports.taskRepository.findByHotelId(hotelId).map(Task_1.toTaskDTO);
    },
    createTask(hotelId, data) {
        const newTask = {
            id: `task-${Date.now()}`,
            hotel_id: hotelId,
            title: data.title,
            description: data.description,
            priority: data.priority,
            category: data.category,
            completed: data.completed ? 1 : 0,
            estimated_revenue_impact: data.estimatedRevenueImpact,
            created_at: new Date().toISOString(),
            completed_at: data.completedAt,
        };
        exports.taskRepository.create(newTask);
        return (0, Task_1.toTaskDTO)(newTask);
    },
    toggleTask(id, hotelId, completed) {
        const updated = exports.taskRepository.toggleCompleted(id, hotelId, completed);
        if (!updated) {
            throw new Error(`Task '${id}' not found`);
        }
        return (0, Task_1.toTaskDTO)(updated);
    },
};
