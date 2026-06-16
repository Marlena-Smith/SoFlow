export type AuthSession = {
  userId: string;
  email: string;
};

export type AuthUser = {
  id: string;
  email: string;
  nickname: string;
  motto: string | null;
  avatarUrl: string | null;
  timezone: string | null;
  targetDailyMinutes: number | null;
  createdAt: string;
};

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: number;
};

export type RegisterPayload = {
  email: string;
  password: string;
  nickname?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};
