import { authorizedAPI } from '../config/axios.config';
import type { ApiResponse } from '../types';

export const auditLogService = {
  async getAuditLogs(query?: AuditLogQuery): Promise<ApiResponse<AuditLog[]>> {
    const params = new URLSearchParams();
    if (query?.page) params.append('page', query.page.toString());
    if (query?.limit) params.append('limit', query.limit.toString());
    if (query?.action) params.append('action', query.action);
    if (query?.startDate) params.append('startDate', query.startDate.toISOString());
    if (query?.endDate) params.append('endDate', query.endDate.toISOString());

    const response = await authorizedAPI.get(`/audit-logs?${params}`);
    return response.data;
  },
};