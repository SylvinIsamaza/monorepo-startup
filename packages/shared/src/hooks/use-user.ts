import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/user.service';


export const useUsers = (query?: UserQuery) => {
  return useQuery({
    queryKey: ['users', query],
    queryFn: () => userService.getUsers(query),
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useActivateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.activateUser,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user', id] });
    },
  });
};

export const useSuspendUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      userService.suspendUser(id, reason),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user', id] });
    },
  });
};

export const useDeactivateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.deactivateUser,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user', id] });
    },
  });
};

export const useBulkCreateUsers = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.bulkCreateUsers,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useBulkImportFromCSV = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.bulkImportFromCSV,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useBulkImportFromCSVFile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.bulkImportFromCSVFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useBulkImportFromExcel = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.bulkImportFromExcel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useBulkImportFromExcelFile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.bulkImportFromExcelFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useBulkImportTemplates = () => {
  return useQuery({
    queryKey: ['bulk-import-templates'],
    queryFn: userService.getBulkImportTemplates,
  });
};

export const useDownloadCSVTemplate = () => {
  return useMutation({
    mutationFn: userService.downloadCSVTemplate,
  });
};

export const useDownloadExcelTemplate = () => {
  return useMutation({
    mutationFn: userService.downloadExcelTemplate,
  });
};

export const useCreateInitialAdmin = () => {
  return useMutation({
    mutationFn: userService.createInitialAdmin,
  });
};