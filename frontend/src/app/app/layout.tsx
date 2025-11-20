'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { getProfile } from '@/lib/authApi';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading, logout, username, token } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [profileImage, setProfileImage] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showDropdown && !target.closest('.profile-dropdown')) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    const loadProfile = async () => {
      if (token) {
        try {
          const profileData = await getProfile(token);
          setProfileImage(profileData.user.profileImage || '');
        } catch (err) {
          console.error('Failed to load profile:', err);
        }
      }
    };
    loadProfile();

    // Listen for profile update events
    const handleProfileUpdate = (event: CustomEvent) => {
      if (event.detail?.profileImage !== undefined) {
        setProfileImage(event.detail.profileImage);
      }
    };

    window.addEventListener('profileUpdated' as any, handleProfileUpdate as any);
    return () => window.removeEventListener('profileUpdated' as any, handleProfileUpdate as any);
  }, [token]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const isActive = (path: string) => pathname === path;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation - Simple Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">TaskFlow</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 text-sm hidden sm:block">
                Welcome, <span className="font-medium">{username}</span>
              </span>
              
              {/* Profile Image Dropdown */}
              <div className="relative profile-dropdown">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="focus:outline-none"
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 hover:border-blue-600 transition"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold hover:bg-blue-600 transition">
                      {username?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 border">
                    <Link
                      href="/app/tasks"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Tasks
                    </Link>
                    <Link
                      href="/app/statistics"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Statistics
                    </Link>
                    <Link
                      href="/app/profile"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        logout();
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content with Mini Menu */}
      <main className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Mini Tab Menu */}
          <div className="bg-white rounded-t-lg shadow-sm border-b">
            <div className="flex space-x-1 px-4">
              <Link
                href="/app/tasks"
                className={`px-6 py-3 text-sm font-medium transition border-b-2 ${
                  isActive('/app/tasks')
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                Tasks
              </Link>
              <Link
                href="/app/statistics"
                className={`px-6 py-3 text-sm font-medium transition border-b-2 ${
                  isActive('/app/statistics')
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                Statistics
              </Link>
              <Link
                href="/app/profile"
                className={`px-6 py-3 text-sm font-medium transition border-b-2 ${
                  isActive('/app/profile')
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                Profile
              </Link>
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-gray-50 rounded-b-lg shadow-sm p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
