export interface User {
  username: string;
  email: string;
  phone?: string;
  profileImage?: string;
  password: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  username: string;
  email: string;
  phone?: string;
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface Session {
  token: string;
  username: string;
  createdAt: number;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  username?: string;
  user?: UserProfile;
  error?: string;
}
