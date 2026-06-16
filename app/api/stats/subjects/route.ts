import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { subjectsStatsQuerySchema } from "@/lib/schemas/stats.schema";
import { getSubjectsStats } from "@/lib/services/stats.service";

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const url = new URL(request.url);
    const { range } = subjectsStatsQuerySchema.parse(Object.fromEntries(url.searchParams));
    const result = await getSubjectsStats(auth.userId, range);

    return ok(result);
  } catch (error) {
    if (error instanceof AppError) {
      return Response.json({ success: false, message: error.message, errorCode: error.errorCode }, { status: 401 });
    }

    return Response.json({ success: false, message: "获取科目统计失败", errorCode: "GET_SUBJECTS_STATS_FAILED" }, { status: 400 });
  }
}
