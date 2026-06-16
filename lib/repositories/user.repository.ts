import { prisma } from "@/lib/prisma/client";
import type { UpdateMeInput } from "@/lib/schemas/user.schema";

const userProfileSelect = {
  id: true,
  email: true,
  nickname: true,
  motto: true,
  avatarUrl: true,
  timezone: true,
  targetDailyMinutes: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function findUserById(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: userProfileSelect,
  });
}

export async function findUserAuthByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: {
      ...userProfileSelect,
      passwordHash: true,
    },
  });
}

export async function createUser(data: {
  email: string;
  passwordHash: string;
  nickname: string;
}) {
  return prisma.user.create({
    data: {
      email: data.email,
      passwordHash: data.passwordHash,
      nickname: data.nickname,
      motto: null,
      avatarUrl: null,
      timezone: "Asia/Shanghai",
      targetDailyMinutes: 120,
    },
    select: userProfileSelect,
  });
}

export async function updateUserById(userId: string, data: UpdateMeInput) {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: userProfileSelect,
  });
}
