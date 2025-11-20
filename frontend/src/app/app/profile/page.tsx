'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { fetchTasks } from '@/lib/api';
import { Task } from '@/types/task';

export default function ProfilePage() {
  const { username, token } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      if (!token) return;
      
      try {
        const data = await fetchTasks(token);
        setTasks(data);
      } catch (err) {
        console.error('Failed to load tasks for stats:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, [token]);

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'high').length;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Profile</h1>

      {/* User Info Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Account Information</h2>
        <div className="space-y-3">
          <div className="flex items-center">
            <span className="text-gray-600 w-32">Username:</span>
            <span className="font-medium text-gray-900">{username}</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 w-32">Account Type:</span>
            <span className="font-medium text-gray-900">Standard User</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 w-32">Status:</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Task Statistics */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Task Statistics</h2>
        
        {isLoading ? (
          <p className="text-gray-500">Loading statistics...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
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
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-red-600">{highPriorityTasks}</div>
              <div className="text-sm text-gray-600 mt-1">High Priority</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-gray-600">
                {totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600 mt-1">Completion Rate</div>
            </div>
          </div>
        )}
      </div>

      {/* Settings Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Settings</h2>
        <div className="space-y-4">
          <div className="border-b pb-4">
            <h3 className="font-medium text-gray-900 mb-2">Preferences</h3>
            <p className="text-gray-600 text-sm">
              Customize your task management experience (Coming soon)
            </p>
          </div>
          <div className="border-b pb-4">
            <h3 className="font-medium text-gray-900 mb-2">Notifications</h3>
            <p className="text-gray-600 text-sm">
              Manage your notification preferences (Coming soon)
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Account Security</h3>
            <p className="text-gray-600 text-sm">
              Change password and security settings (Coming soon)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
