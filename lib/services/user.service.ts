import { AppError } from "@/lib/http/errors";
import { findUserById, updateUserById } from "@/lib/repositories/user.repository";
import type { UpdateMeInput } from "@/lib/schemas/user.schema";

export async function getUserProfile(userId: string) {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("用户不存在", "UNAUTHORIZED");
  }

  return user;
}

export async function updateUserProfile(userId: string, input: UpdateMeInput) {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("用户不存在", "UNAUTHORIZED");
  }

  return updateUserById(userId, input);
}
