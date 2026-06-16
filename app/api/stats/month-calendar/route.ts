import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { monthCalendarQuerySchema } from "@/lib/schemas/stats.schema";
import { getMonthCalendar } from "@/lib/services/stats.service";

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const url = new URL(request.url);
    const { year, month } = monthCalendarQuerySchema.parse(Object.fromEntries(url.searchParams));
    const result = await getMonthCalendar(auth.userId, year, month);

    return ok(result);
  } catch (error) {
    if (error instanceof AppError) {
      return Response.json({ success: false, message: error.message, errorCode: error.errorCode }, { status: 401 });
    }

    return Response.json({ success: false, message: "获取月历数据失败", errorCode: "GET_MONTH_CALENDAR_FAILED" }, { status: 400 });
  }
}
