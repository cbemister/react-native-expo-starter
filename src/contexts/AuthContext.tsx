import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import {
  AuthContextType,
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  User,
  AuthTokens,
  AuthService,
} from '@types/auth';
import { MockAuthService } from '@services/auth/MockAuthService';
import { environment } from '@config/environment';

const AUTH_TOKEN_KEY = 'auth_tokens';
const AUTH_USER_KEY = 'auth_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    tokens: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Initialize auth service based on environment
  const authService: AuthService = new MockAuthService();

  // Load stored authentication data on app start
  useEffect(() => {
    const loadStoredAuth = async () => {
      try {
        const [storedTokens, storedUser] = await Promise.all([
          SecureStore.getItemAsync(AUTH_TOKEN_KEY),
          SecureStore.getItemAsync(AUTH_USER_KEY),
        ]);

        if (storedTokens && storedUser) {
          const tokens: AuthTokens = JSON.parse(storedTokens);
          const user: User = JSON.parse(storedUser);

          // Check if tokens are still valid
          if (new Date(tokens.expiresAt) > new Date()) {
            setAuthState({
              user,
              tokens,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            // Try to refresh tokens
            try {
              const newTokens = await authService.refreshToken(tokens.refreshToken);
              await storeAuthData(user, newTokens);
              setAuthState({
                user,
                tokens: newTokens,
                isAuthenticated: true,
                isLoading: false,
                error: null,
              });
            } catch (error) {
              // Refresh failed, clear stored data
              await clearStoredAuth();
              setAuthState(prev => ({
                ...prev,
                isLoading: false,
              }));
            }
          }
        } else {
          setAuthState(prev => ({
            ...prev,
            isLoading: false,
          }));
        }
      } catch (error) {
        console.warn('Failed to load stored authentication data:', error);
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
        }));
      }
    };

    loadStoredAuth();
  }, []);

  const storeAuthData = async (user: User, tokens: AuthTokens) => {
    await Promise.all([
      SecureStore.setItemAsync(AUTH_TOKEN_KEY, JSON.stringify(tokens)),
      SecureStore.setItemAsync(AUTH_USER_KEY, JSON.stringify(user)),
    ]);
  };

  const clearStoredAuth = async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(AUTH_TOKEN_KEY),
      SecureStore.deleteItemAsync(AUTH_USER_KEY),
    ]);
  };

  const login = async (credentials: LoginCredentials) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      const { user, tokens } = await authService.login(credentials);
      await storeAuthData(user, tokens);

      setAuthState({
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      throw error;
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      const { user, tokens } = await authService.register(credentials);
      await storeAuthData(user, tokens);

      setAuthState({
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      }));
      throw error;
    }
  };

  const logout = async () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      await authService.logout();
      await clearStoredAuth();

      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      // Even if logout fails on server, clear local data
      await clearStoredAuth();
      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      });
    }
  };

  const forgotPassword = async (request: ForgotPasswordRequest) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      await authService.forgotPassword(request);
      setAuthState(prev => ({ ...prev, isLoading: false }));
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Password reset failed',
      }));
      throw error;
    }
  };

  const resetPassword = async (request: ResetPasswordRequest) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      await authService.resetPassword(request);
      setAuthState(prev => ({ ...prev, isLoading: false }));
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Password reset failed',
      }));
      throw error;
    }
  };

  const refreshToken = async () => {
    try {
      if (!authState.tokens) {
        throw new Error('No refresh token available');
      }

      const newTokens = await authService.refreshToken(authState.tokens.refreshToken);
      
      if (authState.user) {
        await storeAuthData(authState.user, newTokens);
        setAuthState(prev => ({
          ...prev,
          tokens: newTokens,
        }));
      }
    } catch (error) {
      // If refresh fails, logout user
      await logout();
      throw error;
    }
  };

  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }));
  };

  const contextValue: AuthContextType = {
    ...authState,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    refreshToken,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
