# Implementation Plan

- [ ] 1. Initialize project structure and dependencies
  - Create /frontend and /backend directories
  - Initialize Next.js frontend with TypeScript and Tailwind CSS
  - Initialize backend Node.js project with TypeScript
  - Install bcrypt for password hashing
  - Configure package.json scripts for both projects
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 2. Setup backend configuration and DynamoDB client
  - [ ] 2.1 Create environment configuration module
    - Implement backend/src/config/env.ts to load and export environment variables
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
  
  - [ ] 2.2 Create DynamoDB client configuration
    - Implement backend/src/config/dynamodb.ts with conditional endpoint configuration
    - Configure DynamoDBDocumentClient for local development
    - _Requirements: 5.1, 5.2_

- [ ] 3. Implement backend data models and types
  - [ ] 3.1 Create TypeScript interfaces for Task entity
    - Define Task interface with all required fields
    - Define CreateTaskInput and UpdateTaskInput types
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  
  - [ ] 3.2 Create TypeScript interfaces for User and Auth
    - Define User interface with username and password fields
    - Define LoginCredentials and AuthResponse types
    - Define Session type for in-memory storage
    - _Requirements: 9.1, 9.2, 9.3_

- [ ] 4. Implement backend authentication service
  - [ ] 4.1 Create authentication service with session management
    - Implement login() method with credential validation and bcrypt password comparison
    - Implement validateSession() method to check token validity
    - Implement logout() method to invalidate sessions
    - Create in-memory Map for session storage
    - Generate session tokens using uuid
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 10.1, 10.3_
  
  - [ ] 4.2 Create user seeding utility
    - Implement function to create default admin user in DynamoDB
    - Hash password using bcrypt before storing
    - Check if user already exists before creating
    - _Requirements: 9.1, 9.2_

- [ ] 5. Implement backend task service layer
  - [ ] 5.1 Create task service with CRUD operations
    - Implement getAllTasks() method using DynamoDB scan
    - Implement getTaskById() method using DynamoDB get
    - Implement createTask() with ID generation and timestamp management
    - Implement updateTask() with timestamp updates
    - Implement deleteTask() method
    - Add input validation for all operations
    - _Requirements: 1.2, 1.3, 1.4, 1.5, 2.2, 2.3, 3.2, 3.3, 3.4, 4.2, 8.2, 8.3, 8.4, 8.5_

- [ ] 6. Implement backend authentication middleware
  - [ ] 6.1 Create authentication middleware
    - Extract token from Authorization header
    - Validate token using authService
    - Return 401 if token is invalid or missing
    - Attach user info to request object if valid
    - _Requirements: 11.1, 11.2, 11.3, 11.4_

- [ ] 7. Implement backend API routes
  - [ ] 7.1 Create authentication routes
    - Implement POST /api/auth/login route
    - Implement POST /api/auth/logout route
    - Return proper HTTP status codes and tokens
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 10.3, 11.5_
  
  - [ ] 7.2 Create Express router with protected task endpoints
    - Apply authentication middleware to all task routes
    - Implement GET /api/tasks route
    - Implement POST /api/tasks route with validation
    - Implement PUT /api/tasks/:id route
    - Implement DELETE /api/tasks/:id route
    - Return proper HTTP status codes for all scenarios
    - _Requirements: 1.1, 1.5, 2.1, 2.3, 3.1, 3.4, 3.5, 4.1, 4.3, 4.4, 7.1, 7.2, 7.4, 8.2, 11.1, 11.2, 11.3, 11.4_

- [ ] 8. Implement backend error handling and server setup
  - [ ] 8.1 Create error handling middleware
    - Implement centralized error handler
    - Map errors to appropriate HTTP status codes including 401
    - Return consistent JSON error responses
    - _Requirements: 7.1, 7.2, 7.4, 7.5_
  
  - [ ] 8.2 Create main server entry point
    - Initialize Express app with CORS and JSON parser
    - Mount auth routes
    - Mount protected task routes
    - Register error handler
    - Seed default user on startup
    - Start server on configured port
    - _Requirements: 5.4, 6.3_

- [ ] 9. Implement frontend type definitions and API clients
  - [ ] 9.1 Create TypeScript types for Task entity
    - Define Task interface matching backend model
    - Define CreateTaskDTO and UpdateTaskDTO types
    - _Requirements: 6.2_
  
  - [ ] 9.2 Create TypeScript types for Auth
    - Define LoginCredentials interface
    - Define AuthResponse interface
    - _Requirements: 9.1, 9.2, 9.3_
  
  - [ ] 9.3 Create authentication API client module
    - Implement login() function to POST credentials
    - Implement logout() function to invalidate session
    - Handle token storage in local storage
    - Add error handling for auth API calls
    - _Requirements: 9.1, 9.2, 9.3, 10.1, 10.3_
  
  - [ ] 9.4 Create task API client module
    - Implement fetchTasks() function with auth token in header
    - Implement createTask() function with auth token
    - Implement updateTask() function with auth token
    - Implement deleteTask() function with auth token
    - Handle 401 responses and trigger logout
    - Add error handling for all API calls
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 7.3, 10.4, 10.5, 11.1, 11.2_

- [ ] 10. Implement frontend authentication context and components
  - [ ] 10.1 Create AuthContext for global auth state
    - Implement React Context with auth state (isAuthenticated, token, username)
    - Provide login, logout, and validateSession functions
    - Store and retrieve token from local storage
    - Validate session on app load
    - _Requirements: 9.5, 10.1, 10.2, 10.3_
  
  - [ ] 10.2 Create Login page component
    - Build login form with username and password inputs
    - Implement client-side validation
    - Call login API on form submission
    - Display error messages on failure
    - Redirect to tasks page on success
    - Style with Tailwind CSS
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  
  - [ ] 10.3 Create ProtectedRoute component
    - Check authentication status from AuthContext
    - Redirect to login if not authenticated
    - Show loading state while checking auth
    - Render children if authenticated
    - _Requirements: 9.1, 10.2, 10.5_

- [ ] 11. Implement frontend task form component
  - [ ] 11.1 Create TaskForm component
    - Build form with inputs for title, description, status, priority, dueDate
    - Implement client-side validation for required fields
    - Handle form submission with auth token
    - Display error messages on failure
    - Reset form on successful creation
    - _Requirements: 1.1, 7.3, 8.1_

- [ ] 12. Implement frontend task display components
  - [ ] 12.1 Create TaskCard component
    - Display all task properties with proper formatting
    - Implement status dropdown for quick updates
    - Add delete button with confirmation
    - Style with Tailwind CSS including priority badges
    - _Requirements: 2.4, 3.1, 4.1_
  
  - [ ] 12.2 Create TaskList component
    - Render array of TaskCard components
    - Handle empty state display
    - Pass callbacks for update and delete operations
    - _Requirements: 2.4_
  
  - [ ] 12.3 Create TaskFilter component
    - Build tab-style filter buttons for All, To Do, In Progress, Done
    - Highlight active filter
    - Emit filter change events
    - _Requirements: 2.5_

- [ ] 13. Implement frontend task management page
  - [ ] 13.1 Create protected tasks page component
    - Wrap with ProtectedRoute component
    - Implement state management for tasks, filter, loading, errors
    - Fetch tasks on component mount with auth token
    - Implement task creation handler
    - Implement task update handler
    - Implement task deletion handler
    - Filter tasks based on selected status
    - Add logout button
    - Compose TaskForm, TaskFilter, and TaskList components
    - Style page layout with Tailwind CSS
    - _Requirements: 1.1, 2.1, 2.4, 2.5, 3.1, 4.1, 7.3, 10.3_
  
  - [ ] 13.2 Update root layout to wrap app with AuthProvider
    - Import and wrap entire app with AuthProvider
    - Ensure global auth context is available
    - _Requirements: 9.5, 10.1, 10.2_
  
  - [ ] 13.3 Update root page to redirect to login
    - Redirect unauthenticated users to /login
    - Redirect authenticated users to /tasks
    - _Requirements: 9.1, 10.2_

- [ ] 14. Create environment configuration files
  - Create backend/.env with all required variables
  - Create frontend/.env.local with API URL
  - Add .env files to .gitignore
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 15. Create documentation files
  - Create README.md with setup instructions including authentication
  - Document AWS CLI commands for creating both DynamoDB tables (Users and Tasks)
  - Document default login credentials (admin/admin123)
  - Document how to run DynamoDB Local
  - Document how to start backend and frontend servers
  - _Requirements: 5.1, 9.1_
