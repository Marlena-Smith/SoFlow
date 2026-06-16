import { authSchema } from "@/lib/schemas/auth.schema";
import { loginWithEmail } from "@/lib/services/auth.service";
import { ok } from "@/lib/http/response";
import { AppError } from "@/lib/http/errors";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const input = authSchema.parse(json);
    const result = await loginWithEmail(input);

    return ok(result);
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
        message: "登录失败",
        errorCode: "LOGIN_FAILED",
      },
      { status: 400 },
    );
  }
}
