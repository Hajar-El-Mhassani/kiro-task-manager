import { Router, Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';
import { authMiddleware } from '../middleware/authMiddleware';
import { registerSchema, loginSchema, updateProfileSchema } from '../validation/userSchema';
import { ZodError } from 'zod';

const router = Router();

// POST /api/auth/register - Register new user
router.post('/register', async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate input with Zod
    const validatedData = registerSchema.parse(req.body);

    // Register user
    const user = await authService.register(validatedData);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.errors.map(e => ({ field: e.path.join('.'), message: e.message })),
      });
    }
    next(error);
  }
});

// POST /api/auth/login - Login
router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate input with Zod
    const validatedData = loginSchema.parse(req.body);

    // Attempt login
    const result = await authService.login(validatedData.username, validatedData.password);

    if (!result) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
    }

    res.status(200).json({
      success: true,
      token: result.token,
      username: result.username,
      user: result.user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.errors.map(e => ({ field: e.path.join('.'), message: e.message })),
      });
    }
    next(error);
  }
});

// POST /api/auth/logout - Logout
router.post('/logout', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      authService.logout(token);
    }

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/auth/profile - Get user profile (protected)
router.get('/profile', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
    }

    const user = await authService.getUserByUsername(username);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      user: {
        username: user.username,
        email: user.email,
        phone: user.phone,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

// PUT /api/auth/profile - Update user profile (protected)
router.put('/profile', authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const username = req.user?.username;
    if (!username) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
    }

    // Validate input with Zod
    const validatedData = updateProfileSchema.parse(req.body);

    // Update profile
    const user = await authService.updateProfile(username, validatedData);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.errors.map(e => ({ field: e.path.join('.'), message: e.message })),
      });
    }
    next(error);
  }
});

export default router;
