import {
  AuthService,
  LoginCredentials,
  RegisterCredentials,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  User,
  AuthTokens,
} from '@types/auth';

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    avatar: 'https://via.placeholder.com/150',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

// Mock delay to simulate network requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate mock tokens
const generateTokens = (userId: string): AuthTokens => ({
  accessToken: `mock_access_token_${userId}_${Date.now()}`,
  refreshToken: `mock_refresh_token_${userId}_${Date.now()}`,
  expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
});

export class MockAuthService implements AuthService {
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    await delay(1000); // Simulate network delay

    // Find user by email
    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (!user) {
      throw new Error('User not found');
    }

    // In a real app, you'd verify the password hash
    if (credentials.password !== 'password123') {
      throw new Error('Invalid password');
    }

    const tokens = generateTokens(user.id);

    return { user, tokens };
  }

  async register(credentials: RegisterCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    await delay(1000); // Simulate network delay

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === credentials.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Create new user
    const newUser: User = {
      id: String(mockUsers.length + 1),
      email: credentials.email,
      name: credentials.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockUsers.push(newUser);

    const tokens = generateTokens(newUser.id);

    return { user: newUser, tokens };
  }

  async logout(): Promise<void> {
    await delay(500); // Simulate network delay
    // In a real app, you'd invalidate the tokens on the server
    console.log('Mock logout completed');
  }

  async forgotPassword(request: ForgotPasswordRequest): Promise<void> {
    await delay(1000); // Simulate network delay

    const user = mockUsers.find(u => u.email === request.email);
    if (!user) {
      throw new Error('User not found');
    }

    // In a real app, you'd send a password reset email
    console.log(`Mock password reset email sent to ${request.email}`);
  }

  async resetPassword(request: ResetPasswordRequest): Promise<void> {
    await delay(1000); // Simulate network delay

    // In a real app, you'd verify the reset token and update the password
    console.log('Mock password reset completed');
  }

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    await delay(500); // Simulate network delay

    // In a real app, you'd verify the refresh token and generate new tokens
    if (!refreshToken.startsWith('mock_refresh_token_')) {
      throw new Error('Invalid refresh token');
    }

    // Extract user ID from mock token (in real app, you'd decode the JWT)
    const userId = refreshToken.split('_')[3];
    
    return generateTokens(userId);
  }

  async getCurrentUser(accessToken: string): Promise<User> {
    await delay(500); // Simulate network delay

    // In a real app, you'd verify the access token and fetch user data
    if (!accessToken.startsWith('mock_access_token_')) {
      throw new Error('Invalid access token');
    }

    // Extract user ID from mock token
    const userId = accessToken.split('_')[3];
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }
}
