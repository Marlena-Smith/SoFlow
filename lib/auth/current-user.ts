import { AppError } from "@/lib/http/errors";
import { findUserById } from "@/lib/repositories/user.repository";
import { requireAuth } from "@/lib/http/auth";

export async function getCurrentUser(request: Request) {
  const auth = requireAuth(request);
  const user = await findUserById(auth.userId);

  if (!user) {
    throw new AppError("用户不存在", "UNAUTHORIZED");
  }

  return user;
}
