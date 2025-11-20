# Task Manager Application

A local-only task management web application built with Next.js, Express, and DynamoDB Local.

## Architecture

- **Frontend**: Next.js + React + TypeScript + Tailwind CSS (Port 3000)
- **Backend**: Node.js + Express + TypeScript (Port 4000)
- **Database**: DynamoDB Local (Port 8000)

## Prerequisites

- Node.js 18+ and npm
- Docker (for DynamoDB Local)
- AWS CLI (for creating DynamoDB table)

## Setup Instructions

### 1. Start DynamoDB Local

Run DynamoDB Local in a Docker container:

```bash
docker run -p 8000:8000 amazon/dynamodb-local
```

### 2. Create DynamoDB Table

Use AWS CLI to create the TaskManagerTasks table:

```bash
aws dynamodb create-table ^
  --table-name TaskManagerTasks ^
  --attribute-definitions AttributeName=id,AttributeType=S ^
  --key-schema AttributeName=id,KeyType=HASH ^
  --billing-mode PAY_PER_REQUEST ^
  --endpoint-url http://localhost:8000 ^
  --region local
```

Verify the table was created:

```bash
aws dynamodb list-tables --endpoint-url http://localhost:8000 --region local
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 5. Start the Backend Server

From the `backend` directory:

```bash
npm run dev
```

The backend API will be available at http://localhost:4000

### 6. Start the Frontend Server

From the `frontend` directory (in a new terminal):

```bash
npm run dev
```

The frontend will be available at http://localhost:3000

## Environment Variables

### Backend (.env)

```
PORT=4000
DYNAMO_LOCAL=true
AWS_REGION=local
AWS_ACCESS_KEY_ID=dummy
AWS_SECRET_ACCESS_KEY=dummy
TASK_TABLE_NAME=TaskManagerTasks
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Task Entity

```typescript
{
  id: string;              // UUID v4
  title: string;           // Required
  description?: string;    // Optional
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate?: string;        // ISO date string
  createdAt: string;       // ISO datetime
  updatedAt: string;       // ISO datetime
}
```

## Features

- ✅ Create tasks with title, description, status, priority, and due date
- ✅ View all tasks in a card-based layout
- ✅ Filter tasks by status (All, To Do, In Progress, Done)
- ✅ Update task status with dropdown
- ✅ Delete tasks with confirmation
- ✅ Responsive design with Tailwind CSS
- ✅ Full TypeScript support
- ✅ Local-only storage with DynamoDB Local

## Development

### Backend Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript

### Frontend Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build production bundle
- `npm start` - Start production server

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts
│   │   │   └── dynamodb.ts
│   │   ├── types/
│   │   │   └── task.ts
│   │   ├── services/
│   │   │   └── taskService.ts
│   │   ├── routes/
│   │   │   └── taskRoutes.ts
│   │   ├── middleware/
│   │   │   └── errorHandler.ts
│   │   └── index.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   └── page.tsx
    │   ├── components/
    │   │   ├── TaskForm.tsx
    │   │   ├── TaskCard.tsx
    │   │   ├── TaskList.tsx
    │   │   └── TaskFilter.tsx
    │   ├── lib/
    │   │   └── api.ts
    │   └── types/
    │       └── task.ts
    ├── .env.local
    └── package.json
```

## Troubleshooting

### Backend won't start
- Ensure DynamoDB Local is running on port 8000
- Check that the TaskManagerTasks table exists
- Verify environment variables in backend/.env

### Frontend can't connect to backend
- Ensure backend is running on port 4000
- Check NEXT_PUBLIC_API_URL in frontend/.env.local
- Verify CORS is configured correctly

### DynamoDB errors
- Restart DynamoDB Local container
- Recreate the TaskManagerTasks table
- Check AWS CLI is installed and configured

## Notes

- This application is designed for local development only
- Data is stored in DynamoDB Local and may not persist across container restarts
- No authentication or authorization is implemented
- Dummy AWS credentials are used for local development
