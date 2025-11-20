# Registration Status

## Current Implementation

The registration feature is **intentionally disabled** for this demo application. Here's why:

### Why Registration is Disabled

1. **Demo/Local Development Focus**: This app is designed for local development with a simple, hardcoded user
2. **No Database User Table**: We haven't created a DynamoDB Users table yet
3. **No Password Hashing**: Production registration would require bcrypt for password hashing
4. **Simplified Auth**: Using in-memory sessions for simplicity

### Current Demo Account

- **Username:** `admin`
- **Password:** `admin123`

This account is hardcoded in `backend/src/services/authService.ts`

## What Happens When You Try to Register

1. Frontend sends registration request to `/api/auth/register`
2. Backend validates the input
3. Backend returns HTTP 501 (Not Implemented) with message:
   ```
   "Registration is not yet implemented. Please use the demo account: admin/admin123"
   ```
4. Frontend displays this error message to the user

## How to Enable Registration (Future Enhancement)

If you want to implement full registration, you would need to:

### 1. Create Users Table in DynamoDB

```bash
aws dynamodb create-table ^
  --table-name TaskManagerUsers ^
  --attribute-definitions AttributeName=username,AttributeType=S ^
  --key-schema AttributeName=username,KeyType=HASH ^
  --billing-mode PAY_PER_REQUEST ^
  --endpoint-url http://localhost:8000 ^
  --region local
```

### 2. Install bcrypt

```bash
cd backend
npm install bcrypt
npm install -D @types/bcrypt
```

### 3. Update Auth Service

Add methods to:
- Hash passwords with bcrypt
- Store users in DynamoDB
- Validate unique usernames
- Retrieve users from database for login

### 4. Update Registration Endpoint

Change from 501 response to:
- Validate username doesn't exist
- Hash password
- Store user in DynamoDB
- Return success response

### 5. Update Login Logic

Change from hardcoded users to:
- Query DynamoDB for user
- Compare hashed passwords with bcrypt

## Current User Experience

### Signup Page
- Shows registration form (for UI demonstration)
- Displays prominent warning that registration is not available
- Provides demo credentials
- Shows error message if user tries to submit
- Includes "Go to Login" link

### Login Page
- Fully functional
- Shows demo credentials hint
- Redirects to `/app/tasks` on success

## Recommendation

For this demo app, **just use the login page** with the demo credentials. The signup page is there for UI completeness but intentionally doesn't create new accounts.

If you need multi-user support, follow the enhancement steps above or consider using a proper authentication service like Auth0, Clerk, or AWS Cognito.
