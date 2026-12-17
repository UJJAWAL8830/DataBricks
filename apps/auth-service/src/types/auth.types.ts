export type UserRole = "USER" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  created_at: Date;
};

export type publicUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
};

export type jwtPayload = {
  userId: string;
  role: UserRole;
};

export type LoginResult = {
  token: string;
  user: publicUser;
};
