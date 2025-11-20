# Backend Authentication Setup Complete

## What Was Created

### 1. Auth Types (`backend/src/types/auth.ts`)
- User, LoginCredentials, Session, AuthResponse interfaces

### 2. Auth Service (`backend/src/services/authService.ts`)
- In-memory session storage
- Hardcoded demo user: `admin / admin123`
- Methods: login(), validateSession(), logout()

### 3. Auth Middleware (`backend/src/middleware/authMiddleware.ts`)
- Validates Bearer tokens
- Protects routes
- Attaches user info to request

### 4. Auth Routes (`backend/src/routes/authRoutes.ts`)
- POST /api/auth/login - Login endpoint
- POST /api/auth/logout - Logout endpoint

### 5. Updated Files
- `backend/src/routes/taskRoutes.ts` - Added auth middleware to all task routes
- `backend/src/index.ts` - Mounted auth routes at /api/auth

## How to Test

### 1. Restart Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:4000
📊 DynamoDB Local: Enabled
📋 Table Name: TaskManagerTasks
```

### 2. Test Login Endpoint

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Expected response:
```json
{
  "success": true,
  "token": "some-uuid-token",
  "username": "admin"
}
```

### 3. Test Protected Task Endpoint

```bash
# Without token (should fail)
curl http://localhost:4000/api/tasks

# With token (should work)
curl http://localhost:4000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Demo Credentials

- **Username:** admin
- **Password:** admin123

## API Endpoints

### Public Endpoints
- POST /api/auth/login
- POST /api/auth/logout

### Protected Endpoints (require Bearer token)
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

## Frontend Integration

The frontend is already configured to:
1. Call `/api/auth/login` on login page
2. Store token in localStorage
3. Include token in all task API requests
4. Handle 401 errors and redirect to login

## Next Steps

1. **Restart your backend server** with `npm run dev`
2. **Restart your frontend** with `npm run dev`
3. Navigate to http://localhost:3000
4. Click "Login" and use `admin / admin123`
5. You should be redirected to `/app/tasks`

## Troubleshooting

**Error: "Unexpected token '<'"**
- Backend is not running or not responding
- Check backend is running on port 4000
- Check NEXT_PUBLIC_API_URL in frontend/.env.local

**Error: "Invalid credentials"**
- Make sure you're using `admin / admin123`
- Check backend console for errors

**Error: "Unauthorized"**
- Token is missing or invalid
- Try logging out and logging in again
- Check browser localStorage for authToken
