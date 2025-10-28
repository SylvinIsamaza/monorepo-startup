import { useQuery } from '@tanstack/react-query';
import { auditLogService } from '../services/audit-log.service';

export const useAuditLogs = (query?: AuditLogQuery) => {
  return useQuery({
    queryKey: ['audit-logs', query],
    queryFn: () => auditLogService.getAuditLogs(query),
  });
};