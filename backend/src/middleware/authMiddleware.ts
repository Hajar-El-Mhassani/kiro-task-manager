import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';

// Extend Express Request type to include user info
declare global {
  namespace Express {
    interface Request {
      user?: {
        username: string;
      };
    }
  }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized - No token provided',
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Validate session
    const session = authService.validateSession(token);
    
    if (!session) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized - Invalid or expired token',
      });
    }

    // Attach user info to request
    req.user = {
      username: session.username,
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
    });
  }
};
