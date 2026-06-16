import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { weeklyMatrixQuerySchema } from "@/lib/schemas/stats.schema";
import { getWeeklyMatrix } from "@/lib/services/stats.service";

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const url = new URL(request.url);
    const { startDate, endDate } = weeklyMatrixQuerySchema.parse(Object.fromEntries(url.searchParams));
    const result = await getWeeklyMatrix(auth.userId, startDate, endDate);

    return ok(result);
  } catch (error) {
    if (error instanceof AppError) {
      return Response.json({ success: false, message: error.message, errorCode: error.errorCode }, { status: 401 });
    }

    return Response.json({ success: false, message: "获取周矩阵数据失败", errorCode: "GET_WEEKLY_MATRIX_FAILED" }, { status: 400 });
  }
}
