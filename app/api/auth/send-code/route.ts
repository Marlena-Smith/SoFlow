import { AppError } from "@/lib/http/errors";

export async function POST() {
  return Response.json(
    {
      success: false,
      message: "当前认证方案为邮箱+密码，不支持验证码登录",
      errorCode: "UNSUPPORTED_AUTH_METHOD",
    },
    { status: 410 },
  );
}
