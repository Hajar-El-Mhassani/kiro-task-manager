import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { GetCommand, PutCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { docClient } from '../config/dynamodb';
import { config } from '../config/env';
import { Session, User, UserProfile } from '../types/auth';
import { RegisterInput, UpdateProfileInput } from '../validation/userSchema';

// In-memory session storage (simple for local development)
const sessions = new Map<string, Session>();

const USERS_TABLE = 'TaskManagerUsers';
const SALT_ROUNDS = 10;

export class AuthService {
  async register(input: RegisterInput): Promise<UserProfile> {
    console.log('Register called with input:', { 
      username: input.username, 
      email: input.email, 
      hasPassword: !!input.password,
      phone: input.phone 
    });

    // Validate input
    if (!input.username || !input.email || !input.password) {
      throw new Error('Username, email, and password are required');
    }

    // Trim username to avoid empty string issues
    const trimmedUsername = input.username.trim();
    if (!trimmedUsername) {
      throw new Error('Username cannot be empty');
    }

    // Check if username already exists
    console.log('Checking if username exists:', trimmedUsername);
    const existingUser = await this.getUserByUsername(trimmedUsername);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Check if email already exists
    console.log('Checking if email exists:', input.email);
    const existingEmail = await this.getUserByEmail(input.email);
    if (existingEmail) {
      throw new Error('Email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

    // Create user
    const now = new Date().toISOString();
    const user: User = {
      username: trimmedUsername,
      email: input.email.toLowerCase(),
      phone: input.phone || undefined,
      password: hashedPassword,
      createdAt: now,
      updatedAt: now,
    };

    console.log('Creating user:', { username: user.username, email: user.email });

    // Store in DynamoDB
    const command = new PutCommand({
      TableName: USERS_TABLE,
      Item: user,
    });

    await docClient.send(command);

    // Return user profile (without password)
    return this.toUserProfile(user);
  }

  async login(username: string, password: string): Promise<{ token: string; username: string; user: UserProfile } | null> {
    // Get user from database
    const user = await this.getUserByUsername(username);
    
    if (!user) {
      return null;
    }

    // Compare password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return null;
    }

    // Generate session token
    const token = uuidv4();
    const session: Session = {
      token,
      username: user.username,
      createdAt: Date.now(),
    };

    // Store session
    sessions.set(token, session);

    return {
      token,
      username: user.username,
      user: this.toUserProfile(user),
    };
  }

  async getUserByUsername(username: string): Promise<User | null> {
    try {
      if (!username || username.trim() === '') {
        return null;
      }

      const command = new GetCommand({
        TableName: USERS_TABLE,
        Key: { username },
      });

      const response = await docClient.send(command);
      return (response.Item as User) || null;
    } catch (error) {
      console.error('Error getting user by username:', error);
      return null;
    }
  }

  async getUserByEmail(email: string): Promise<User | null> {
    // Note: This requires a GSI on email in production
    // For now, we'll do a simple scan (not efficient for large datasets)
    try {
      if (!email || email.trim() === '') {
        return null;
      }

      const { ScanCommand } = await import('@aws-sdk/lib-dynamodb');
      const command = new ScanCommand({
        TableName: USERS_TABLE,
        FilterExpression: 'email = :email',
        ExpressionAttributeValues: {
          ':email': email.toLowerCase(),
        },
      });

      const response = await docClient.send(command);
      return (response.Items?.[0] as User) || null;
    } catch (error) {
      console.error('Error getting user by email:', error);
      return null;
    }
  }

  async updateProfile(username: string, updates: UpdateProfileInput): Promise<UserProfile> {
    const user = await this.getUserByUsername(username);
    if (!user) {
      throw new Error('User not found');
    }

    // If updating email, check it's not taken
    if (updates.email && updates.email !== user.email) {
      const existingEmail = await this.getUserByEmail(updates.email);
      if (existingEmail) {
        throw new Error('Email already exists');
      }
    }

    // If updating password, verify current password
    if (updates.newPassword) {
      if (!updates.currentPassword) {
        throw new Error('Current password is required to set new password');
      }
      const isValid = await bcrypt.compare(updates.currentPassword, user.password);
      if (!isValid) {
        throw new Error('Current password is incorrect');
      }
    }

    // Build update expression
    const updateExpressions: string[] = [];
    const expressionAttributeNames: Record<string, string> = {};
    const expressionAttributeValues: Record<string, any> = {};

    if (updates.email) {
      updateExpressions.push('#email = :email');
      expressionAttributeNames['#email'] = 'email';
      expressionAttributeValues[':email'] = updates.email;
    }

    if (updates.phone !== undefined) {
      updateExpressions.push('#phone = :phone');
      expressionAttributeNames['#phone'] = 'phone';
      expressionAttributeValues[':phone'] = updates.phone || undefined;
    }

    if (updates.profileImage !== undefined) {
      updateExpressions.push('#profileImage = :profileImage');
      expressionAttributeNames['#profileImage'] = 'profileImage';
      expressionAttributeValues[':profileImage'] = updates.profileImage || undefined;
    }

    if (updates.newPassword) {
      const hashedPassword = await bcrypt.hash(updates.newPassword, SALT_ROUNDS);
      updateExpressions.push('#password = :password');
      expressionAttributeNames['#password'] = 'password';
      expressionAttributeValues[':password'] = hashedPassword;
    }

    updateExpressions.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();

    const command = new UpdateCommand({
      TableName: USERS_TABLE,
      Key: { username },
      UpdateExpression: `SET ${updateExpressions.join(', ')}`,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW',
    });

    const response = await docClient.send(command);
    return this.toUserProfile(response.Attributes as User);
  }

  validateSession(token: string): Session | null {
    const session = sessions.get(token);
    
    if (!session) {
      return null;
    }

    // Check if session is expired (24 hours)
    const maxAge = 24 * 60 * 60 * 1000;
    if (Date.now() - session.createdAt > maxAge) {
      sessions.delete(token);
      return null;
    }

    return session;
  }

  logout(token: string): boolean {
    return sessions.delete(token);
  }

  private toUserProfile(user: User): UserProfile {
    return {
      username: user.username,
      email: user.email,
      phone: user.phone,
      profileImage: user.profileImage,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  // For debugging
  getActiveSessions(): number {
    return sessions.size;
  }
}

export const authService = new AuthService();
