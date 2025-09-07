export interface Phone {
   _id: string;
  number: string;
}

export interface Address {
   _id: string;
  street: string;
  buildingNumber: string;
  flatNumber: string;
  city: string;
  governorate: string;
  district?: string;
  postalCode?: string;
}

export type UserRole =  'user' | 'admin';

export interface User {
  _id: string;           
  firstName: string;
  lastName: string;
  email: string;
  password?: string;      
  phones?: Phone[];
  addresses?: Address[];
  role?: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserResponse {
  message: string;
  data: User;
}
