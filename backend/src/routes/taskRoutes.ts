import { Router, Request, Response, NextFunction } from 'express';
import { taskService } from '../services/taskService';
import { CreateTaskInput, UpdateTaskInput } from '../types/task';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/tasks - Get all tasks
router.get('/tasks', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    
    const tasks = await taskService.getAllTasks(username);
    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks - Create a new task
router.post('/tasks', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    
    const input: CreateTaskInput = req.body;
    const task = await taskService.createTask(input, username);
    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /api/tasks/:id - Update a task
router.put('/tasks/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    
    const { id } = req.params;
    const updates: UpdateTaskInput = req.body;
    const task = await taskService.updateTask(id, updates, username);
    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete('/tasks/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    
    const { id } = req.params;
    await taskService.deleteTask(id, username);
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
