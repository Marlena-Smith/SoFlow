import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";

export async function POST(request: Request) {
  try {
    requireAuth(request);

    return ok({ success: true }, "退出成功");
  } catch (error) {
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
        message: "退出登录失败",
        errorCode: "LOGOUT_FAILED",
      },
      { status: 400 },
    );
  }
}
