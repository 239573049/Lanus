'use client';

import { useState, useCallback } from 'react';
import { useAuthStore } from '@/store';
import { apiClient } from '@/libs/api';
import type { LoginRequest, LoginResponse } from '@/types';

/**
 * useAuth Hook
 *
 * Manages authentication logic
 * Handles login, logout, and auth state
 */
export const useAuth = () => {
  const { user, token, setUser, setToken, setLoading, setError, logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      setLoading(true);
      try {
        const response = await apiClient.post<LoginResponse>('/auth/login', {
          email,
          password,
        });

        setToken(response.token);
        setUser(response.user);
        localStorage.setItem('auth_token', response.token);
        setError(null);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Login failed';
        setError(errorMessage);
        throw error;
      } finally {
        setIsLoading(false);
        setLoading(false);
      }
    },
    [setUser, setToken, setLoading, setError]
  );

  const handleLogout = useCallback(() => {
    logout();
    localStorage.removeItem('auth_token');
  }, [logout]);

  return {
    user,
    token,
    isLoading,
    login,
    logout: handleLogout,
    isAuthenticated: !!user && !!token,
  };
};
