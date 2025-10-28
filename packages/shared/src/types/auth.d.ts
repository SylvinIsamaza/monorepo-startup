 interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  nationality: string;
  nationalId?: string;
  passport?: string;
  role: string;
  registrationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  status: 'ACTIVE' | 'DEACTIVATED' | 'SUSPENDED';
  createdAt: Date;
  updatedAt: Date;
}

 interface LoginData {
  email?: string;
  phoneNumber?: string;
  password: string;
}

 interface RegisterData {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  dateOfBirth: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  nationality: string;
  nationalId?: string;
  passport?: string;
  role: string;
  password: string;
}