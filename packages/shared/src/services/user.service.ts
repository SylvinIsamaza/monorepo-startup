import { authorizedAPI } from '../config/axios.config';
import type { ApiResponse } from '../types';

export const userService = {
  async createUser(userData: CreateUserData): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.post('/user', userData);
    return response.data;
  },

  async getUsers(query?: UserQuery): Promise<ApiResponse<User[]>> {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', query.page.toString());
    if (query?.limit) params.append('limit', query.limit.toString());
    if (query?.statuses?.length) query.statuses.forEach(status => params.append('statuses', status));
    if (query?.roles?.length) query.roles.forEach(role => params.append('roles', role));
    if (query?.searchKey) params.append('searchKey', query.searchKey);

    const response = await authorizedAPI.get(`/user?${params}`);
    return response.data;
  },

  async getUserById(id: string): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.get(`/user/by-id/${id}`);
    return response.data;
  },

  async activateUser(id: string): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.patch(`/user/${id}/activate`);
    return response.data;
  },

  async suspendUser(id: string, reason: string): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.patch(`/user/${id}/suspend`, { reason });
    return response.data;
  },

  async deactivateUser(id: string): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.patch(`/user/${id}/deactivate`);
    return response.data;
  },

  async bulkCreateUsers(users: CreateUserData[]): Promise<ApiResponse<BulkImportResult>> {
    const response = await authorizedAPI.post('/user/bulk-import/api', { users });
    return response.data;
  },

  async bulkImportFromCSV(csvData: string): Promise<ApiResponse<BulkImportResult>> {
    const response = await authorizedAPI.post('/user/bulk-import/csv', { csvData });
    return response.data;
  },

  async bulkImportFromCSVFile(file: File): Promise<ApiResponse<BulkImportResult>> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await authorizedAPI.post('/user/bulk-import/csv-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async bulkImportFromExcel(excelData: string): Promise<ApiResponse<BulkImportResult>> {
    const response = await authorizedAPI.post('/user/bulk-import/excel', { excelData });
    return response.data;
  },

  async bulkImportFromExcelFile(file: File): Promise<ApiResponse<BulkImportResult>> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await authorizedAPI.post('/user/bulk-import/excel-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async getBulkImportTemplates(): Promise<ApiResponse<{ headers: string[]; example: any }>> {
    const response = await authorizedAPI.get('/user/bulk-import/templates');
    return response.data;
  },

  async downloadCSVTemplate(): Promise<Blob> {
    const response = await authorizedAPI.get('/user/bulk-import/template/csv', {
      responseType: 'blob'
    });
    return response.data;
  },

  async downloadExcelTemplate(): Promise<Blob> {
    const response = await authorizedAPI.get('/user/bulk-import/template/excel', {
      responseType: 'blob'
    });
    return response.data;
  },

  async createInitialAdmin(adminData: CreateUserData & { adminRegistrationCode: string }): Promise<ApiResponse<User>> {
    const response = await authorizedAPI.post('/user/setup/admin', adminData);
    return response.data;
  },
};