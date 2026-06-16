import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { getUserProfile, updateUserProfile } from "@/lib/services/user.service";
import { updateMeSchema } from "@/lib/schemas/user.schema";
import { ok } from "@/lib/http/response";

function toErrorResponse(error: unknown, fallbackMessage: string, fallbackCode: string) {
  if (error instanceof AppError) {
    return Response.json(
      {
        success: false,
        message: error.message,
        errorCode: error.errorCode,
      },
      { status: 401 },
    );
  }

  return Response.json(
    {
      success: false,
      message: fallbackMessage,
      errorCode: fallbackCode,
    },
    { status: 400 },
  );
}

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const user = await getUserProfile(auth.userId);

    return ok(user);
  } catch (error) {
    return toErrorResponse(error, "获取用户信息失败", "GET_ME_FAILED");
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = requireAuth(request);
    const json = await request.json();
    const input = updateMeSchema.parse(json);
    const user = await updateUserProfile(auth.userId, input);

    return ok(user, "更新成功");
  } catch (error) {
    return toErrorResponse(error, "更新用户信息失败", "PATCH_ME_FAILED");
  }
}
