# Quick Setup Guide

Follow these steps to get your Task Manager app running:

## Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

## Step 2: Start DynamoDB Local

```bash
docker run -p 8000:8000 amazon/dynamodb-local
```

Keep this terminal running.

## Step 3: Create DynamoDB Table

Open a new terminal and run:

```bash
aws dynamodb create-table ^
  --table-name TaskManagerTasks ^
  --attribute-definitions AttributeName=id,AttributeType=S ^
  --key-schema AttributeName=id,KeyType=HASH ^
  --billing-mode PAY_PER_REQUEST ^
  --endpoint-url http://localhost:8000 ^
  --region local
```

Verify it worked:

```bash
aws dynamodb list-tables --endpoint-url http://localhost:8000 --region local
```

You should see: `"TableNames": ["TaskManagerTasks"]`

## Step 4: Start Backend Server

Open a new terminal:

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

## Step 5: Start Frontend Server

Open another new terminal:

```bash
cd frontend
npm run dev
```

You should see:
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
```

## Step 6: Open the App

Open your browser and go to: **http://localhost:3000**

You should see the Task Manager interface!

## Testing the App

1. Create a task using the form
2. Try different statuses and priorities
3. Filter tasks using the buttons
4. Update task status using the dropdown
5. Delete a task

## Troubleshooting

**Backend won't start?**
- Make sure DynamoDB Local is running
- Check the table exists: `aws dynamodb list-tables --endpoint-url http://localhost:8000 --region local`

**Frontend shows errors?**
- Make sure backend is running on port 4000
- Check browser console for error messages

**Can't create tasks?**
- Open browser DevTools (F12) and check Network tab
- Make sure backend is responding at http://localhost:4000/api/tasks
