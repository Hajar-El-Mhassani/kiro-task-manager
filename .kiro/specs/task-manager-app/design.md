# Design Document

## Overview

The Task Manager application follows a three-tier architecture with a React-based frontend, Express REST API backend, and DynamoDB Local database. The system is designed as a monorepo with clear separation between frontend and backend concerns. All components run locally on the developer's machine, with the frontend on port 3000, backend on port 4000, and DynamoDB Local on port 8000.

The frontend communicates with the backend exclusively through REST API calls. The backend handles all business logic, data validation, authentication, and database operations. Authentication is implemented using session tokens stored in browser local storage. All task-related API routes are protected and require a valid session token. This design ensures a clean separation of concerns and makes the application easy to test and maintain.

## Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │         Next.js Frontend (Port 3000)               │    │
│  │  - Login Page                                      │    │
│  │  - Task Management Page (Protected)               │    │
│  │  - React Components                                │    │
│  │  - Tailwind CSS Styling                           │    │
│  │  - Local Storage (Session Token)                  │    │
│  └────────────────────┬───────────────────────────────┘    │
└─────────────────────────┼───────────────────────────────────┘
                          │ HTTP REST API
                          │ (JSON + Auth Token)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│         Express Backend API (Port 4000)                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Auth Routes (/api/auth)                           │    │
│  │  - POST /api/auth/login (Public)                   │    │
│  │  - POST /api/auth/logout (Protected)               │    │
│  └────────────────────┬───────────────────────────────┘    │
│                       │                                      │
│  ┌────────────────────▼───────────────────────────────┐    │
│  │  Authentication Middleware                         │    │
│  │  - Validate session tokens                         │    │
│  │  - Protect routes                                  │    │
│  └────────────────────┬───────────────────────────────┘    │
│                       │                                      │
│  ┌────────────────────▼───────────────────────────────┐    │
│  │  Task Routes (/api/tasks) - Protected             │    │
│  │  - GET /api/tasks                                  │    │
│  │  - POST /api/tasks                                 │    │
│  │  - PUT /api/tasks/:id                              │    │
│  │  - DELETE /api/tasks/:id                           │    │
│  └────────────────────┬───────────────────────────────┘    │
│                       │                                      │
│  ┌────────────────────▼───────────────────────────────┐    │
│  │  Business Logic Layer                              │    │
│  │  - Authentication logic                            │    │
│  │  - Session management                              │    │
│  │  - Task validation                                 │    │
│  │  - ID generation                                   │    │
│  │  - Timestamp management                            │    │
│  └────────────────────┬───────────────────────────────┘    │
│                       │                                      │
│  ┌────────────────────▼───────────────────────────────┐    │
│  │  DynamoDB Service Layer                            │    │
│  │  - AWS SDK v3 DynamoDBDocumentClient              │    │
│  │  - CRUD operations                                 │    │
│  └────────────────────┬───────────────────────────────┘    │
└─────────────────────────┼───────────────────────────────────┘
                          │ AWS SDK
                          ▼
┌─────────────────────────────────────────────────────────────┐
│         DynamoDB Local (Port 8000)                           │
│  Table: TaskManagerTasks                                     │
│  Partition Key: id (String)                                  │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

**Frontend:**
- Next.js 14+ (App Router)
- React 18+
- TypeScript 5+
- Tailwind CSS 3+
- Native Fetch API for HTTP requests

**Backend:**
- Node.js 18+
- Express.js 4+
- TypeScript 5+
- AWS SDK v3 (@aws-sdk/client-dynamodb, @aws-sdk/lib-dynamodb)
- dotenv for environment configuration
- uuid for ID and session token generation
- bcrypt for password hashing

**Database:**
- DynamoDB Local (Docker container)
- Two tables: TaskManagerTasks and TaskManagerUsers

## Components and Interfaces

### Backend Components

#### 1. Environment Configuration (`backend/src/config/env.ts`)

Loads and validates environment variables:
- PORT: Server port (default 4000)
- DYNAMO_LOCAL: Boolean flag for local DynamoDB
- AWS_REGION: AWS region (use "local" for local development)
- AWS_ACCESS_KEY_ID: AWS credentials (use "dummy" for local)
- AWS_SECRET_ACCESS_KEY: AWS credentials (use "dummy" for local)
- TASK_TABLE_NAME: DynamoDB table name

#### 2. DynamoDB Client (`backend/src/config/dynamodb.ts`)

Configures and exports DynamoDB client:
- Creates DynamoDBClient with conditional endpoint configuration
- When DYNAMO_LOCAL=true, sets endpoint to http://localhost:8000
- Exports DynamoDBDocumentClient for simplified operations
- Uses environment variables for all configuration

#### 3. Authentication Service (`backend/src/services/authService.ts`)

Business logic layer for authentication:
- `login(username, password)`: Validates credentials, creates session token
- `validateSession(token)`: Verifies session token validity
- `logout(token)`: Invalidates session token
- `hashPassword(password)`: Hashes passwords using bcrypt
- `comparePassword(password, hash)`: Compares password with hash

Manages in-memory session storage (Map) for simplicity in local development.

#### 4. Task Service (`backend/src/services/taskService.ts`)

Business logic layer for task operations:
- `getAllTasks()`: Scans table and returns all tasks
- `getTaskById(id)`: Retrieves single task by ID
- `createTask(taskData)`: Validates input, generates ID and timestamps, creates task
- `updateTask(id, updates)`: Updates task fields and updatedAt timestamp
- `deleteTask(id)`: Removes task from database

Each method returns a result object with success/error status and data/error message.

#### 5. Authentication Middleware (`backend/src/middleware/authMiddleware.ts`)

Protects routes requiring authentication:
- Extracts session token from Authorization header
- Validates token using authService
- Attaches user info to request object
- Returns 401 if token is invalid or missing
- Allows request to proceed if token is valid

#### 6. Auth Routes (`backend/src/routes/authRoutes.ts`)

Express router for authentication endpoints:
- POST /api/auth/login - Authenticate user and create session
- POST /api/auth/logout - Invalidate session token

#### 7. Task Routes (`backend/src/routes/taskRoutes.ts`)

Express router defining API endpoints (all protected):
- GET /api/tasks - List all tasks
- POST /api/tasks - Create new task
- PUT /api/tasks/:id - Update existing task
- DELETE /api/tasks/:id - Delete task

Each route calls the appropriate service method and returns proper HTTP status codes.

#### 8. Error Middleware (`backend/src/middleware/errorHandler.ts`)

Centralized error handling:
- Catches all errors from routes
- Logs errors to console
- Returns consistent JSON error responses
- Maps error types to appropriate HTTP status codes

#### 9. Server Entry Point (`backend/src/index.ts`)

Main application file:
- Initializes Express app
- Configures CORS for frontend origin
- Registers JSON body parser
- Mounts task routes
- Registers error handler
- Starts server on configured port

### Frontend Components

#### 1. Type Definitions (`frontend/src/types/`)

TypeScript interfaces matching backend models:
```typescript
// task.ts
interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

// auth.ts
interface LoginCredentials {
  username: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  token?: string;
  error?: string;
}
```

#### 2. Authentication Context (`frontend/src/context/AuthContext.tsx`)

React Context for global authentication state:
- Manages authentication state (isAuthenticated, token)
- Provides login, logout, and session validation functions
- Stores/retrieves token from local storage
- Automatically validates session on app load
- Provides auth state to all child components

#### 3. Auth API Client (`frontend/src/lib/authApi.ts`)

Authentication API communication:
- `login(username, password)`: POST login credentials
- `logout(token)`: POST logout request
- Handles token storage in local storage
- Returns typed responses

#### 4. Task API Client (`frontend/src/lib/api.ts`)

Centralized task API communication:
- `fetchTasks(token)`: GET all tasks with auth token
- `createTask(taskData, token)`: POST new task with auth token
- `updateTask(id, updates, token)`: PUT task updates with auth token
- `deleteTask(id, token)`: DELETE task with auth token

All methods include Authorization header with session token and handle 401 responses.

#### 5. Login Page (`frontend/src/app/login/page.tsx`)

Authentication page:
- Username and password input fields
- Form validation
- Calls login API on submit
- Displays error messages on failure
- Redirects to task page on success
- Styled with Tailwind CSS

#### 6. Task Form Component (`frontend/src/components/TaskForm.tsx`)

Form for creating new tasks:
- Controlled inputs for all task fields
- Client-side validation (title required)
- Calls createTask API on submit with auth token
- Emits event to parent on successful creation
- Displays error messages on failure

#### 7. Task Card Component (`frontend/src/components/TaskCard.tsx`)

Displays individual task:
- Shows all task properties
- Status dropdown for quick updates
- Delete button with confirmation
- Color-coded priority badges
- Formatted date display

#### 8. Task List Component (`frontend/src/components/TaskList.tsx`)

Container for task cards:
- Receives filtered tasks as props
- Maps tasks to TaskCard components
- Handles empty state display
- Passes update/delete callbacks to cards

#### 9. Task Filter Component (`frontend/src/components/TaskFilter.tsx`)

Status filter controls:
- Tab-style buttons for All, To Do, In Progress, Done
- Highlights active filter
- Emits filter change events to parent

#### 10. Protected Route Component (`frontend/src/components/ProtectedRoute.tsx`)

Route protection wrapper:
- Checks authentication status from AuthContext
- Redirects to login page if not authenticated
- Shows loading state while checking auth
- Renders children if authenticated

#### 11. Main Task Page (`frontend/src/app/tasks/page.tsx`)

Protected task management page:
- Wrapped with ProtectedRoute component
- Manages application state (tasks, filter, loading, errors)
- Fetches tasks on mount with auth token
- Handles task creation, update, and deletion
- Filters tasks based on selected status
- Includes logout button
- Composes all child components

#### 12. Root Layout (`frontend/src/app/layout.tsx`)

Application layout wrapper:
- Wraps entire app with AuthProvider
- Provides global authentication context
- Includes global styles

## Data Models

### User Entity

**DynamoDB Schema (TaskManagerUsers table):**
```typescript
{
  username: string;        // Partition Key, unique identifier
  password: string;        // Bcrypt hashed password
  createdAt: string;       // ISO 8601 datetime
}
```

**Note:** For local development simplicity, we'll pre-seed one user:
- Username: "admin"
- Password: "admin123" (hashed with bcrypt)

### Session Storage

**In-Memory Map (not persisted):**
```typescript
{
  token: string;           // UUID v4 session token
  username: string;        // Associated username
  createdAt: number;       // Timestamp
}
```

Sessions are stored in memory and cleared on server restart.

### Task Entity

**DynamoDB Schema (TaskManagerTasks table):**
```typescript
{
  id: string;              // Partition Key, UUID v4
  title: string;           // Required, max 200 characters
  description?: string;    // Optional, max 1000 characters
  status: string;          // Enum: "todo" | "in_progress" | "done"
  priority: string;        // Enum: "low" | "medium" | "high"
  dueDate?: string;        // Optional, ISO 8601 date string
  createdAt: string;       // ISO 8601 datetime, auto-generated
  updatedAt: string;       // ISO 8601 datetime, auto-updated
}
```

**Default Values:**
- status: "todo" (if not provided)
- priority: "medium" (if not provided)
- id: Generated using uuid v4
- createdAt: Current timestamp on creation
- updatedAt: Current timestamp on creation/update

**Validation Rules:**
- title: Required, non-empty string
- status: Must be one of the three valid values
- priority: Must be one of the three valid values
- dueDate: Must be valid ISO date string if provided

### API Request/Response Models

**Login Request:**
```typescript
{
  username: string;        // Required
  password: string;        // Required
}
```

**Login Success Response:**
```typescript
{
  success: true;
  token: string;           // Session token
  username: string;
}
```

**Logout Request:**
```typescript
// Authorization header: Bearer <token>
```

**Create Task Request:**
```typescript
// Authorization header: Bearer <token>
{
  title: string;           // Required
  description?: string;    // Optional
  status?: string;         // Optional, defaults to "todo"
  priority?: string;       // Optional, defaults to "medium"
  dueDate?: string;        // Optional
}
```

**Update Task Request:**
```typescript
// Authorization header: Bearer <token>
{
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
}
```

**Success Response:**
```typescript
{
  success: true;
  data: Task | Task[];
  message?: string;
}
```

**Error Response:**
```typescript
{
  success: false;
  error: string;
}
```

**Authentication Error (401):**
```typescript
{
  success: false;
  error: "Unauthorized" | "Invalid credentials" | "Session expired"
}
```

## Error Handling

### Backend Error Handling Strategy

1. **Validation Errors (400)**
   - Missing required fields
   - Invalid enum values
   - Invalid date formats
   - Return descriptive error messages

2. **Not Found Errors (404)**
   - Task ID doesn't exist
   - Return "Task not found" message

3. **Database Errors (500)**
   - DynamoDB connection failures
   - Query/scan failures
   - Return generic error message (don't expose internals)

4. **Server Errors (500)**
   - Unexpected exceptions
   - Log full error to console
   - Return generic error message

### Frontend Error Handling Strategy

1. **Network Errors**
   - Display user-friendly message
   - Suggest checking backend is running
   - Don't retry automatically

2. **API Errors**
   - Display error message from backend
   - Keep form data intact for retry
   - Clear error after successful operation

3. **Validation Errors**
   - Show inline validation messages
   - Prevent form submission
   - Highlight invalid fields

## Testing Strategy

### Backend Testing Approach

**Unit Tests:**
- Task service methods with mocked DynamoDB client
- Validation logic for task data
- ID and timestamp generation
- Error handling paths

**Integration Tests:**
- API endpoints with test DynamoDB Local instance
- Full request/response cycle
- Database operations
- Error scenarios

**Test Tools:**
- Jest for test framework
- Supertest for API testing
- AWS SDK mocks for unit tests

### Frontend Testing Approach

**Component Tests:**
- TaskForm submission and validation
- TaskCard display and interactions
- TaskFilter selection
- TaskList rendering

**Integration Tests:**
- Main page with mocked API
- Task creation flow
- Task update flow
- Task deletion flow

**Test Tools:**
- Jest for test framework
- React Testing Library for component tests
- MSW (Mock Service Worker) for API mocking

### Manual Testing Checklist

1. Start DynamoDB Local
2. Create TaskManagerTasks table
3. Start backend server
4. Start frontend dev server
5. Test task creation with various inputs
6. Test task listing and filtering
7. Test task status updates
8. Test task deletion
9. Test error scenarios (backend down, invalid input)
10. Verify data persists in DynamoDB Local

## Development Workflow

### Initial Setup

1. **Create monorepo structure:**
   - /frontend directory
   - /backend directory
   - Root .gitignore

2. **Initialize frontend:**
   - Run create-next-app with TypeScript and Tailwind
   - Configure for App Router
   - Install dependencies

3. **Initialize backend:**
   - Create package.json with TypeScript
   - Install Express, AWS SDK, and dev dependencies
   - Configure TypeScript compiler
   - Create directory structure

3. **Setup DynamoDB Local:**
   - Run Docker container on port 8000
   - Create TaskManagerTasks table using AWS CLI
   - Verify table creation

### Development Commands

**Backend:**
```bash
cd backend
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Run compiled JavaScript
```

**Frontend:**
```bash
cd frontend
npm run dev      # Start Next.js development server
npm run build    # Build production bundle
npm start        # Start production server
```

### Environment Configuration

**Backend .env file:**
```
PORT=4000
DYNAMO_LOCAL=true
AWS_REGION=local
AWS_ACCESS_KEY_ID=dummy
AWS_SECRET_ACCESS_KEY=dummy
TASK_TABLE_NAME=TaskManagerTasks
```

**Frontend .env.local file:**
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Security Considerations

1. **Input Validation:**
   - Validate all user input on backend
   - Sanitize strings to prevent injection
   - Enforce field length limits

2. **CORS Configuration:**
   - Restrict to frontend origin only
   - Don't allow wildcard in production

3. **Error Messages:**
   - Don't expose internal errors to frontend
   - Log detailed errors server-side only
   - Return generic messages for server errors

4. **Environment Variables:**
   - Never commit .env files
   - Use dummy credentials for local DynamoDB
   - Document required variables

## Performance Considerations

1. **Database Operations:**
   - Use DynamoDBDocumentClient for simplified operations
   - Scan operations acceptable for small datasets
   - Consider pagination if task count grows large

2. **Frontend Optimization:**
   - Use React state for client-side filtering (no API calls)
   - Debounce rapid status updates
   - Optimistic UI updates for better UX

3. **API Response Times:**
   - Keep response payloads small
   - Return only necessary data
   - Use proper HTTP caching headers

## Deployment Notes

This application is designed for local development only:
- DynamoDB Local runs in Docker
- No authentication/authorization
- No production deployment configuration
- Data is not persistent across DynamoDB Local restarts (unless volume mounted)

For production deployment, consider:
- Switch to AWS DynamoDB
- Add authentication (Cognito, Auth0, etc.)
- Implement proper logging and monitoring
- Add rate limiting and security headers
- Use environment-specific configurations
