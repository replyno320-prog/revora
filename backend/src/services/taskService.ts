import { dbQuery, dbExecute } from '../config/database';
import { RevenueTaskEntity, RevenueTaskDTO, toTaskDTO } from '../models/Task';

export const taskRepository = {
  findByHotelId(hotelId: string): RevenueTaskEntity[] {
    return dbQuery<RevenueTaskEntity>(
      'SELECT * FROM revenue_tasks WHERE hotel_id = ? ORDER BY created_at DESC',
      [hotelId]
    );
  },

  findById(id: string, hotelId: string): RevenueTaskEntity | null {
    const rows = dbQuery<RevenueTaskEntity>(
      'SELECT * FROM revenue_tasks WHERE id = ? AND hotel_id = ? LIMIT 1',
      [id, hotelId]
    );
    return rows[0] || null;
  },

  create(task: RevenueTaskEntity): RevenueTaskEntity {
    dbExecute(
      `INSERT INTO revenue_tasks (id, hotel_id, title, description, priority, category, completed, estimated_revenue_impact, created_at, completed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
      ]
    );
    return task;
  },

  toggleCompleted(id: string, hotelId: string, completed: boolean): RevenueTaskEntity | null {
    const completedAt = completed ? new Date().toISOString() : null;
    dbExecute(
      'UPDATE revenue_tasks SET completed = ?, completed_at = ? WHERE id = ? AND hotel_id = ?',
      [completed ? 1 : 0, completedAt, id, hotelId]
    );
    return this.findById(id, hotelId);
  },
};

export const taskService = {
  getTasksByHotel(hotelId: string): RevenueTaskDTO[] {
    return taskRepository.findByHotelId(hotelId).map(toTaskDTO);
  },

  createTask(hotelId: string, data: Omit<RevenueTaskDTO, 'id' | 'createdAt'>): RevenueTaskDTO {
    const newTask: RevenueTaskEntity = {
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
    taskRepository.create(newTask);
    return toTaskDTO(newTask);
  },

  toggleTask(id: string, hotelId: string, completed: boolean): RevenueTaskDTO {
    const updated = taskRepository.toggleCompleted(id, hotelId, completed);
    if (!updated) {
      throw new Error(`Task '${id}' not found`);
    }
    return toTaskDTO(updated);
  },
};
