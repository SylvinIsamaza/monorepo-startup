 interface CreateUserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  dateOfBirth: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  nationality: string;
  role: string;
  nationalId?: string;
  passport?: string;
  maritalStatus?: 'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED';
  roleIds?: string[];
  locationId?: string;
  status?: 'ACTIVE' | 'DEACTIVATED' | 'SUSPENDED';
}

 interface UserQuery {
  page?: number;
  limit?: number;
  statuses?: ('PENDING' | 'APPROVED' | 'REJECTED')[];
  roles?: string[];
  searchKey?: string;
}

 interface BulkImportResult {
  success: number;
  errors: string[];
}