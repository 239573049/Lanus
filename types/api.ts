/**
 * API type definitions
 */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface ChatRequest {
  content: string;
  chatId?: string;
}

export interface ChatResponse {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  chatId: string;
  createdAt: Date;
  updatedAt: Date;
}

