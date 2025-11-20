'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { fetchTasks } from '@/lib/api';
import { Task } from '@/types/task';

export default function StatisticsPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, [token]);

  const loadTasks = async () => {
    if (!token) return;
    
    try {
      const tasksData = await fetchTasks(token);
      setTasks(tasksData);
    } catch (err) {
      console.error('Failed to load tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div>
        <p className="text-gray-500">Loading statistics...</p>
      </div>
    );
  }

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'high').length;
  const mediumPriorityTasks = tasks.filter(t => t.priority === 'medium').length;
  const lowPriorityTasks = tasks.filter(t => t.priority === 'low').length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Task Statistics</h1>

      {/* Overview Stats */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">{totalTasks}</div>
            <div className="text-sm text-gray-600 mt-1">Total Tasks</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-yellow-600">{todoTasks}</div>
            <div className="text-sm text-gray-600 mt-1">To Do</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">{inProgressTasks}</div>
            <div className="text-sm text-gray-600 mt-1">In Progress</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-green-600">{doneTasks}</div>
            <div className="text-sm text-gray-600 mt-1">Completed</div>
          </div>
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Priority Breakdown</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-red-600">{highPriorityTasks}</div>
            <div className="text-sm text-gray-600 mt-1">High Priority</div>
            <div className="text-xs text-gray-500 mt-2">
              {totalTasks > 0 ? Math.round((highPriorityTasks / totalTasks) * 100) : 0}% of total
            </div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-orange-600">{mediumPriorityTasks}</div>
            <div className="text-sm text-gray-600 mt-1">Medium Priority</div>
            <div className="text-xs text-gray-500 mt-2">
              {totalTasks > 0 ? Math.round((mediumPriorityTasks / totalTasks) * 100) : 0}% of total
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-3xl font-bold text-green-600">{lowPriorityTasks}</div>
            <div className="text-sm text-gray-600 mt-1">Low Priority</div>
            <div className="text-xs text-gray-500 mt-2">
              {totalTasks > 0 ? Math.round((lowPriorityTasks / totalTasks) * 100) : 0}% of total
            </div>
          </div>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Completion Rate</h2>
        
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl font-bold text-blue-600 mb-2">
              {totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0}%
            </div>
            <div className="text-gray-600">
              {doneTasks} of {totalTasks} tasks completed
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6 w-full max-w-md mx-auto">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-500"
                  style={{ 
                    width: `${totalTasks > 0 ? (doneTasks / totalTasks) * 100 : 0}%` 
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
