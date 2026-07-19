export type Role = 'ADMIN' | 'MANAGER' | 'USER';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

export interface JwtPayload extends AuthUser {
  iat?: number;
  exp?: number;
}
