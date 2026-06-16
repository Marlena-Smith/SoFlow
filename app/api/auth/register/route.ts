import { registerSchema } from "@/lib/schemas/auth.schema";
import { registerWithEmail } from "@/lib/services/auth.service";
import { ok } from "@/lib/http/response";
import { AppError } from "@/lib/http/errors";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const input = registerSchema.parse(json);
    const result = await registerWithEmail(input);

    return ok(result, "注册成功");
  } catch (error) {
    if (error instanceof AppError) {
      const status = error.errorCode === "EMAIL_ALREADY_EXISTS" ? 409 : 400;

      return Response.json(
        {
          success: false,
          message: error.message,
          errorCode: error.errorCode,
        },
        { status },
      );
    }

    return Response.json(
      {
        success: false,
        message: "注册失败",
        errorCode: "REGISTER_FAILED",
      },
      { status: 400 },
    );
  }
}
