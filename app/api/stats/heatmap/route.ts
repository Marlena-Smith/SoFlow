import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { heatmapQuerySchema } from "@/lib/schemas/stats.schema";
import { getHeatmapData } from "@/lib/services/stats.service";

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const url = new URL(request.url);
    const { year } = heatmapQuerySchema.parse(Object.fromEntries(url.searchParams));
    const result = await getHeatmapData(auth.userId, year);

    return ok(result);
  } catch (error) {
    if (error instanceof AppError) {
      return Response.json({ success: false, message: error.message, errorCode: error.errorCode }, { status: 401 });
    }

    return Response.json({ success: false, message: "获取热力图数据失败", errorCode: "GET_HEATMAP_FAILED" }, { status: 400 });
  }
}
