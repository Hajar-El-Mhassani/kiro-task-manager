'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { fetchTasks, updateTask, deleteTask } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import TaskForm from '@/components/TaskForm';
import TaskFilter from '@/components/TaskFilter';
import TaskList from '@/components/TaskList';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'todo' | 'in_progress' | 'done'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useAuth();

  const loadTasks = async () => {
    if (!token) return;
    
    try {
      setError('');
      const data = await fetchTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [token]);

  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter((task) => task.status === activeFilter));
    }
  }, [tasks, activeFilter]);

  const handleTaskCreated = () => {
    loadTasks();
  };

  const handleTaskUpdate = async (id: string, updates: Partial<Task>) => {
    if (!token) return;
    
    try {
      setError('');
      const updatedTask = await updateTask(id, updates, token);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  const handleTaskDelete = async (id: string) => {
    if (!token) return;
    
    try {
      setError('');
      await deleteTask(id, token);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
    }
  };

  const handleFilterChange = (filter: 'all' | 'todo' | 'in_progress' | 'done') => {
    setActiveFilter(filter);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Tasks</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <TaskForm onTaskCreated={handleTaskCreated} />

      <TaskFilter activeFilter={activeFilter} onFilterChange={handleFilterChange} />

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading tasks...</p>
        </div>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onUpdate={handleTaskUpdate}
          onDelete={handleTaskDelete}
        />
      )}
    </div>
  );
}
