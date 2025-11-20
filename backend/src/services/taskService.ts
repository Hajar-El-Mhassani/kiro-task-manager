import { ScanCommand, GetCommand, PutCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import { docClient } from '../config/dynamodb';
import { config } from '../config/env';
import { Task, CreateTaskInput, UpdateTaskInput } from '../types/task';

const VALID_STATUSES = ['todo', 'in_progress', 'done'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

export class TaskService {
  private tableName = config.taskTableName;

  async getAllTasks(username: string): Promise<Task[]> {
    try {
      const command = new ScanCommand({
        TableName: this.tableName,
        FilterExpression: 'username = :username',
        ExpressionAttributeValues: {
          ':username': username,
        },
      });

      const response = await docClient.send(command);
      return (response.Items as Task[]) || [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw new Error('Failed to fetch tasks from database');
    }
  }

  async getTaskById(id: string, username: string): Promise<Task | null> {
    try {
      const command = new GetCommand({
        TableName: this.tableName,
        Key: { id },
      });

      const response = await docClient.send(command);
      const task = response.Item as Task;
      
      // Verify task belongs to user
      if (task && task.username !== username) {
        return null;
      }
      
      return task || null;
    } catch (error) {
      console.error('Error fetching task:', error);
      throw new Error('Failed to fetch task from database');
    }
  }

  async createTask(input: CreateTaskInput, username: string): Promise<Task> {
    // Validate required fields
    if (!input.title || input.title.trim() === '') {
      throw new Error('Title is required');
    }

    // Validate status if provided
    if (input.status && !VALID_STATUSES.includes(input.status)) {
      throw new Error(`Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`);
    }

    // Validate priority if provided
    if (input.priority && !VALID_PRIORITIES.includes(input.priority)) {
      throw new Error(`Invalid priority. Must be one of: ${VALID_PRIORITIES.join(', ')}`);
    }

    // Validate dueDate if provided
    if (input.dueDate) {
      const date = new Date(input.dueDate);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid dueDate format. Must be a valid ISO date string');
      }
    }

    const now = new Date().toISOString();
    const task: Task = {
      id: uuidv4(),
      username: username,
      title: input.title.trim(),
      description: input.description?.trim(),
      status: input.status || 'todo',
      priority: input.priority || 'medium',
      dueDate: input.dueDate,
      createdAt: now,
      updatedAt: now,
    };

    try {
      const command = new PutCommand({
        TableName: this.tableName,
        Item: task,
      });

      await docClient.send(command);
      return task;
    } catch (error) {
      console.error('Error creating task:', error);
      throw new Error('Failed to create task in database');
    }
  }

  async updateTask(id: string, updates: UpdateTaskInput, username: string): Promise<Task> {
    // Validate status if provided
    if (updates.status && !VALID_STATUSES.includes(updates.status)) {
      throw new Error(`Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`);
    }

    // Validate priority if provided
    if (updates.priority && !VALID_PRIORITIES.includes(updates.priority)) {
      throw new Error(`Invalid priority. Must be one of: ${VALID_PRIORITIES.join(', ')}`);
    }

    // Validate dueDate if provided
    if (updates.dueDate) {
      const date = new Date(updates.dueDate);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid dueDate format. Must be a valid ISO date string');
      }
    }

    // Get existing task
    const existingTask = await this.getTaskById(id, username);
    if (!existingTask) {
      throw new Error('Task not found');
    }
    
    // Verify task belongs to user
    if (existingTask.username !== username) {
      throw new Error('Unauthorized');
    }

    // Merge updates with existing task
    const updatedTask: Task = {
      ...existingTask,
      ...updates,
      id: existingTask.id, // Ensure ID doesn't change
      createdAt: existingTask.createdAt, // Ensure createdAt doesn't change
      updatedAt: new Date().toISOString(),
    };

    // Trim string fields if provided
    if (updates.title) {
      updatedTask.title = updates.title.trim();
      if (updatedTask.title === '') {
        throw new Error('Title cannot be empty');
      }
    }
    if (updates.description !== undefined) {
      updatedTask.description = updates.description?.trim();
    }

    try {
      const command = new PutCommand({
        TableName: this.tableName,
        Item: updatedTask,
      });

      await docClient.send(command);
      return updatedTask;
    } catch (error) {
      console.error('Error updating task:', error);
      throw new Error('Failed to update task in database');
    }
  }

  async deleteTask(id: string, username: string): Promise<void> {
    // Check if task exists
    const existingTask = await this.getTaskById(id, username);
    if (!existingTask) {
      throw new Error('Task not found');
    }
    
    // Verify task belongs to user
    if (existingTask.username !== username) {
      throw new Error('Unauthorized');
    }

    try {
      const command = new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
      });

      await docClient.send(command);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw new Error('Failed to delete task from database');
    }
  }
}

export const taskService = new TaskService();
