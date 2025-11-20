export interface User {
  username: string;
  password: string;
  createdAt: string;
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
  error?: string;
}
