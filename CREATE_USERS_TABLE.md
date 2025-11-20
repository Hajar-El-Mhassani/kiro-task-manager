# Create DynamoDB Users Table

## Command to Create Users Table

Run this command to create the TaskManagerUsers table in DynamoDB Local:

```bash
aws dynamodb create-table ^
  --table-name TaskManagerUsers ^
  --attribute-definitions AttributeName=username,AttributeType=S ^
  --key-schema AttributeName=username,KeyType=HASH ^
  --billing-mode PAY_PER_REQUEST ^
  --endpoint-url http://localhost:8000 ^
  --region local
```

## Verify Table Creation

```bash
aws dynamodb list-tables --endpoint-url http://localhost:8000 --region local
```

You should see both tables:
```json
{
  "TableNames": [
    "TaskManagerTasks",
    "TaskManagerUsers"
  ]
}
```

## Install New Dependencies

### Backend
```bash
cd backend
npm install bcrypt zod
npm install -D @types/bcrypt
```

### Frontend
```bash
cd frontend
npm install zod
```

## Restart Servers

After installing dependencies and creating the table:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Test Registration

1. Go to http://localhost:3000/signup
2. Fill in the form:
   - Username: testuser
   - Email: test@example.com
   - Phone: +1234567890 (optional)
   - Password: password123
   - Confirm Password: password123
3. Click "Sign Up"
4. You should be redirected to login
5. Login with your new credentials!

## Validation Rules

### Username
- 3-20 characters
- Only letters, numbers, and underscores
- Must be unique

### Email
- Valid email format
- Must be unique
- Converted to lowercase

### Phone (Optional)
- International format: +[country code][number]
- Example: +1234567890

### Password
- Minimum 6 characters
- Maximum 100 characters
- Hashed with bcrypt before storage
