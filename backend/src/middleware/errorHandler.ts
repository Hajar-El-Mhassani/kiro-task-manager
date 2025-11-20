import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', error.message);
  console.error('Stack:', error.stack);

  // Determine status code based on error message
  let statusCode = 500;
  let message = 'Internal server error';

  if (error.message.includes('required') || 
      error.message.includes('Invalid') || 
      error.message.includes('cannot be empty')) {
    statusCode = 400;
    message = error.message;
  } else if (error.message.includes('not found')) {
    statusCode = 404;
    message = error.message;
  } else if (error.message.includes('database') || error.message.includes('Failed to')) {
    statusCode = 500;
    message = 'Database operation failed';
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
};
