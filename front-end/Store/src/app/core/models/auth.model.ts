import { User } from './user.model';

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phones?: { number: string }[];
  addresses?: {
    street: string;
    buildingNumber: string;
    flatNumber: string;
    city: string;
    governorate: string;
    district?: string;
    postalCode?: string;
  }[];
}



export interface RegisterResponse {
  message: string;
  data: User;
  token: string;
}

export interface TokenPayload {
  id: string;
  role: string;
  username: string;
  exp: number
}

export interface LoginRequest{
    email: string;
    password:string;
}

export interface LoginResponse{
    message: string;
    token?:string;
}