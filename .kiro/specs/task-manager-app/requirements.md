# Requirements Document

## Introduction

This document specifies the requirements for a local-only Task Manager web application. The system enables users to manage tasks through a web interface with full CRUD operations, storing all data in a local DynamoDB instance. The application follows a monorepo architecture with a Next.js frontend and Express backend.

## Glossary

- **Task Manager System**: The complete web application including frontend, backend, and database components
- **Frontend Application**: The Next.js-based user interface running on port 3000
- **Backend API**: The Express.js REST API server running on port 4000
- **DynamoDB Local**: A local instance of Amazon DynamoDB running in Docker on port 8000
- **Task Entity**: A data structure representing a single task with properties including id, title, description, status, priority, dueDate, createdAt, and updatedAt
- **Task Status**: An enumeration with values "todo", "in_progress", or "done"
- **Task Priority**: An enumeration with values "low", "medium", or "high"
- **User Entity**: A data structure representing a user account with properties including username and password
- **Authentication Session**: A user session maintained after successful login
- **Login Page**: The initial page where users enter credentials to access the application

## Requirements

### Requirement 1: Task Creation

**User Story:** As a user, I want to create new tasks with title, description, status, priority, and due date, so that I can track my work items.

#### Acceptance Criteria

1. WHEN a user submits the task creation form with a title, THE Frontend Application SHALL send a POST request to the Backend API with the task data
2. WHEN the Backend API receives a POST request to /api/tasks with a valid title, THE Backend API SHALL generate a unique id, createdAt timestamp, and updatedAt timestamp for the Task Entity
3. WHERE status is not provided in the task creation request, THE Backend API SHALL set the status field to "todo"
4. WHERE priority is not provided in the task creation request, THE Backend API SHALL set the priority field to "medium"
5. WHEN the Backend API successfully creates a Task Entity, THE Backend API SHALL store the Task Entity in DynamoDB Local and return HTTP status 201 with the created task data

### Requirement 2: Task Retrieval

**User Story:** As a user, I want to view all my tasks in a list, so that I can see what needs to be done.

#### Acceptance Criteria

1. WHEN a user navigates to the root page, THE Frontend Application SHALL send a GET request to the Backend API to retrieve all tasks
2. WHEN the Backend API receives a GET request to /api/tasks, THE Backend API SHALL query DynamoDB Local for all Task Entities in the TaskManagerTasks table
3. WHEN the Backend API successfully retrieves tasks, THE Backend API SHALL return HTTP status 200 with an array of Task Entities
4. WHEN the Frontend Application receives task data, THE Frontend Application SHALL display each Task Entity in a card format showing title, status, priority, dueDate, and timestamps
5. THE Frontend Application SHALL provide filter controls to display tasks by status categories: All, To Do, In Progress, and Done

### Requirement 3: Task Status Update

**User Story:** As a user, I want to update the status of my tasks, so that I can track progress on my work.

#### Acceptance Criteria

1. WHEN a user changes the status of a task, THE Frontend Application SHALL send a PUT request to the Backend API with the updated status value
2. WHEN the Backend API receives a PUT request to /api/tasks/:id, THE Backend API SHALL retrieve the existing Task Entity from DynamoDB Local
3. WHEN the Backend API updates a Task Entity, THE Backend API SHALL set the updatedAt field to the current timestamp
4. WHEN the Backend API successfully updates a Task Entity, THE Backend API SHALL store the modified Task Entity in DynamoDB Local and return HTTP status 200 with the updated task data
5. IF the Backend API receives a PUT request for a non-existent task id, THEN THE Backend API SHALL return HTTP status 404 with an error message

### Requirement 4: Task Deletion

**User Story:** As a user, I want to delete tasks that are no longer needed, so that I can keep my task list clean.

#### Acceptance Criteria

1. WHEN a user clicks the delete button on a task card, THE Frontend Application SHALL send a DELETE request to the Backend API with the task id
2. WHEN the Backend API receives a DELETE request to /api/tasks/:id, THE Backend API SHALL remove the Task Entity from DynamoDB Local
3. WHEN the Backend API successfully deletes a Task Entity, THE Backend API SHALL return HTTP status 200 with a success message
4. IF the Backend API receives a DELETE request for a non-existent task id, THEN THE Backend API SHALL return HTTP status 404 with an error message
5. WHEN the Frontend Application receives a successful delete response, THE Frontend Application SHALL remove the task from the displayed list

### Requirement 5: Database Configuration

**User Story:** As a developer, I want the backend to connect to DynamoDB Local using environment variables, so that the application runs entirely on my local machine.

#### Acceptance Criteria

1. WHEN DYNAMO_LOCAL environment variable is set to true, THE Backend API SHALL configure the DynamoDB client to use endpoint http://localhost:8000
2. THE Backend API SHALL use the AWS_REGION, AWS_ACCESS_KEY_ID, and AWS_SECRET_ACCESS_KEY environment variables for DynamoDB client configuration
3. THE Backend API SHALL use the TASK_TABLE_NAME environment variable to specify the DynamoDB table name
4. THE Backend API SHALL use the PORT environment variable to determine the server listening port
5. WHEN the Backend API cannot connect to DynamoDB Local, THE Backend API SHALL return HTTP status 500 with an appropriate error message for database operations

### Requirement 6: Monorepo Structure

**User Story:** As a developer, I want the project organized as a monorepo with separate frontend and backend directories, so that the codebase is maintainable.

#### Acceptance Criteria

1. THE Task Manager System SHALL organize code in a monorepo structure with /frontend and /backend directories at the root level
2. THE Frontend Application SHALL be built with Next.js, React, TypeScript, and Tailwind CSS
3. THE Backend API SHALL be built with Node.js, Express, and TypeScript
4. THE Frontend Application SHALL use npm as the package manager
5. THE Backend API SHALL use npm as the package manager

### Requirement 7: API Error Handling

**User Story:** As a user, I want to receive clear error messages when operations fail, so that I understand what went wrong.

#### Acceptance Criteria

1. WHEN the Backend API encounters a validation error, THE Backend API SHALL return HTTP status 400 with a JSON error response describing the validation failure
2. WHEN the Backend API encounters a database error, THE Backend API SHALL return HTTP status 500 with a JSON error response
3. WHEN the Frontend Application receives an error response from the Backend API, THE Frontend Application SHALL display an error message to the user
4. THE Backend API SHALL include descriptive error messages in all error responses
5. THE Backend API SHALL log errors to the console for debugging purposes

### Requirement 8: Task Data Validation

**User Story:** As a user, I want the system to validate my input, so that I don't create invalid tasks.

#### Acceptance Criteria

1. WHEN a user attempts to create a task without a title, THE Frontend Application SHALL prevent form submission and display a validation message
2. WHEN the Backend API receives a task creation request without a title, THE Backend API SHALL return HTTP status 400 with an error message
3. WHERE status is provided in a task request, THE Backend API SHALL validate that the status value is one of "todo", "in_progress", or "done"
4. WHERE priority is provided in a task request, THE Backend API SHALL validate that the priority value is one of "low", "medium", or "high"
5. WHERE dueDate is provided in a task request, THE Backend API SHALL validate that the dueDate is a valid ISO date string

### Requirement 9: User Authentication

**User Story:** As a user, I want to log in with a username and password, so that I can securely access my tasks.

#### Acceptance Criteria

1. WHEN a user navigates to the application without an active session, THE Frontend Application SHALL display the Login Page
2. WHEN a user submits the login form with username and password, THE Frontend Application SHALL send a POST request to the Backend API with the credentials
3. WHEN the Backend API receives valid login credentials, THE Backend API SHALL create an authentication session and return HTTP status 200 with a session token
4. WHEN the Backend API receives invalid login credentials, THE Backend API SHALL return HTTP status 401 with an error message
5. WHEN the Frontend Application receives a successful login response, THE Frontend Application SHALL store the session token and redirect to the task management page

### Requirement 10: Session Management

**User Story:** As a user, I want my login session to persist, so that I don't have to log in repeatedly.

#### Acceptance Criteria

1. WHEN a user successfully logs in, THE Frontend Application SHALL store the session token in browser local storage
2. WHEN a user refreshes the page with a valid session token, THE Frontend Application SHALL maintain the authenticated state and display the task management page
3. WHEN a user clicks the logout button, THE Frontend Application SHALL clear the session token from local storage and redirect to the Login Page
4. WHEN the Backend API receives a request with an invalid or expired session token, THE Backend API SHALL return HTTP status 401 with an error message
5. WHEN the Frontend Application receives a 401 response, THE Frontend Application SHALL clear the session and redirect to the Login Page

### Requirement 11: Protected API Routes

**User Story:** As a developer, I want API routes to be protected by authentication, so that only logged-in users can access tasks.

#### Acceptance Criteria

1. WHEN the Backend API receives a request to /api/tasks without a valid session token, THE Backend API SHALL return HTTP status 401 with an error message
2. WHEN the Backend API receives a request with a valid session token, THE Backend API SHALL process the request and return the appropriate response
3. THE Backend API SHALL validate the session token on every protected route request
4. THE Backend API SHALL use middleware to check authentication before processing task operations
5. THE Login endpoint at /api/auth/login SHALL be accessible without authentication
