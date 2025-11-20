import { v4 as uuidv4 } from 'uuid';
import { Session } from '../types/auth';

// In-memory session storage (simple for local development)
const sessions = new Map<string, Session>();

// Hardcoded users for demo (in production, this would be in DynamoDB)
const users = [
  {
    username: 'admin',
    password: 'admin123', // In production, this would be hashed with bcrypt
  },
];

export class AuthService {
  async login(username: string, password: string): Promise<{ token: string; username: string } | null> {
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      return null;
    }

    // Generate session token
    const token = uuidv4();
    const session: Session = {
      token,
      username: user.username,
      createdAt: Date.now(),
    };

    // Store session
    sessions.set(token, session);

    return {
      token,
      username: user.username,
    };
  }

  validateSession(token: string): Session | null {
    const session = sessions.get(token);
    
    if (!session) {
      return null;
    }

    // Optional: Check if session is expired (e.g., 24 hours)
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours
    if (Date.now() - session.createdAt > maxAge) {
      sessions.delete(token);
      return null;
    }

    return session;
  }

  logout(token: string): boolean {
    return sessions.delete(token);
  }

  // For debugging
  getActiveSessions(): number {
    return sessions.size;
  }
}

export const authService = new AuthService();
