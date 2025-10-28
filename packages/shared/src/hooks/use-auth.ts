import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/auth.service';

export const useLogin = () => {
  return useMutation({
    mutationFn: authService.login,
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: authService.register,
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: authService.getProfile,
  });
};

export const useVerifyToken = () => {
  return useQuery({
    queryKey: ['verify-token'],
    queryFn: authService.verifyToken,
    retry: false,
  });
};

export const useRequestOtp = () => {
  return useMutation({
    mutationFn: authService.requestOtp,
  });
};

export const useVerifyAccount = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.verifyAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};

export const useRequestPasswordReset = () => {
  return useMutation({
    mutationFn: authService.requestPasswordReset,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ userId, ...data }: { userId: string } & { otp: string; newPassword: string }) =>
      authService.resetPassword(userId, data),
  });
};