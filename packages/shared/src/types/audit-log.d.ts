
 interface AuditLog {
  id: string;
  tablName: string;
  recordId: string;
  operationType: string;
  oldValue?: Record<string, any>;
  newValue?: Record<string, any>;
  changedBy: User;
  changedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

 interface AuditLogQuery {
  page?: number;
  limit?: number;
  action?: 'PASSWORD_RESET' | 'SYSTEM_ACCESS' | 'ACCOUNT_MODIFICATION' | 'EMAIL_UPDATE';
  startDate?: Date;
  endDate?: Date;
}