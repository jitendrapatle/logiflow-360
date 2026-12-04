export type UserRole = 
| 'ADMIN' 
| 'SUPERVISOR' 
| 'OPERATOR';

export interface User {
  id :string;
  name : string;
  email: string;
  role : UserRole;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {

  message: string;
  token: string;
  user: User;

}

export interface AuthSession {

  token: string;
  user: User;

}