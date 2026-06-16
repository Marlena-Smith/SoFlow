import { compare, hash } from "bcryptjs";

import { signAccessToken } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { createUser, findUserAuthByEmail } from "@/lib/repositories/user.repository";
import type { AuthInput, RegisterInput } from "@/lib/schemas/auth.schema";

type AuthUser = {
  id: string;
  email: string;
  nickname: string;
  motto: string | null;
  avatarUrl: string | null;
  timezone: string | null;
  targetDailyMinutes: number | null;
  createdAt: Date;
};

async function verifyPassword(password: string, passwordHash: string) {
  return compare(password, passwordHash);
}

async function hashPassword(password: string) {
  return hash(password, 10);
}

function toAuthUser(user: AuthUser) {
  return {
    id: user.id,
    email: user.email,
    nickname: user.nickname,
    motto: user.motto,
    avatarUrl: user.avatarUrl,
    timezone: user.timezone,
    targetDailyMinutes: user.targetDailyMinutes,
    createdAt: user.createdAt,
  };
}

function buildAuthResponse(user: AuthUser) {
  const token = signAccessToken({
    userId: user.id,
    email: user.email,
  });

  return {
    user: toAuthUser(user),
    ...token,
  };
}

export async function loginWithEmail(input: AuthInput) {
  const email = input.email.trim().toLowerCase();
  const user = await findUserAuthByEmail(email);

  if (!user) {
    throw new AppError("邮箱或密码错误", "INVALID_CREDENTIALS");
  }

  const isValidPassword = await verifyPassword(input.password, user.passwordHash);

  if (!isValidPassword) {
    throw new AppError("邮箱或密码错误", "INVALID_CREDENTIALS");
  }

  return buildAuthResponse(user);
}

export async function registerWithEmail(input: RegisterInput) {
  const email = input.email.trim().toLowerCase();
  const existingUser = await findUserAuthByEmail(email);

  if (existingUser) {
    throw new AppError("邮箱已被注册", "EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await hashPassword(input.password);
  const nickname = input.nickname?.trim() || email.split("@")[0] || "SoFlow 用户";

  const user = await createUser({
    email,
    passwordHash,
    nickname,
  });

  return buildAuthResponse(user);
}
