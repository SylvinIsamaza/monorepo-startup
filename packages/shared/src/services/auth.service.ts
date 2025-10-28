import { authorizedAPI, unauthorizedAPI } from '../config/axios.config';
import type { ApiResponse } from '../types';

export const authService = {
  async login(credentials: LoginData): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await unauthorizedAPI.post('/auth/login', credentials);
    return response.data;
  },

  async register(userData: RegisterData): Promise<ApiResponse<User>> {
    const response = await unauthorizedAPI.post('/auth/register', userData);
    return response.data;
  },

  async verifyToken(): Promise<ApiResponse<{ valid: boolean }>> {
    const response = await authorizedAPI.get('/auth/verify');
    return response.data;
  },

  async getProfile(): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.get('/auth/get-profile');
    return response.data;
  },

  async requestOtp(email: string): Promise<ApiResponse<void>> {
    const response = await unauthorizedAPI.post(`/auth/send-otp/${email}`);
    return response.data;
  },

  async verifyAccount(data: { email: string; otp: string }): Promise<ApiResponse<User>> {
    const response = await unauthorizedAPI.patch('/auth/verify-account', data);
    return response.data;
  },

  async requestPasswordReset(email: string): Promise<ApiResponse<void>> {
    const response = await unauthorizedAPI.post(`/auth/request-password-reset/${email}`, {});
    return response.data;
  },

  async resetPassword(userId: string, data: { otp: string; newPassword: string }): Promise<ApiResponse<void>> {
    const response = await unauthorizedAPI.patch(`/auth/reset-password/${userId}`, data);
    return response.data;
  },
};