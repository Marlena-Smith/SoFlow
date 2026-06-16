import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { createStudyLogSchema, listStudyLogsQuerySchema } from "@/lib/schemas/study-log.schema";
import { createStudyLogForUser, listStudyLogs } from "@/lib/services/study-log.service";

function toErrorResponse(error: unknown, fallbackMessage: string, fallbackCode: string) {
  if (error instanceof AppError) {
    const status = error.errorCode === "UNAUTHORIZED" ? 401 : error.errorCode === "SUBJECT_NOT_FOUND" ? 404 : 400;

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
      message: fallbackMessage,
      errorCode: fallbackCode,
    },
    { status: 400 },
  );
}

export async function GET(request: Request) {
  try {
    const auth = requireAuth(request);
    const url = new URL(request.url);
    const query = listStudyLogsQuerySchema.parse(Object.fromEntries(url.searchParams));
    const result = await listStudyLogs(auth.userId, query);

    return ok(result);
  } catch (error) {
    return toErrorResponse(error, "获取学习记录失败", "GET_STUDY_LOGS_FAILED");
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuth(request);
    const json = await request.json();
    const input = createStudyLogSchema.parse(json);
    const studyLog = await createStudyLogForUser(auth.userId, input);

    return ok(studyLog, "创建成功");
  } catch (error) {
    return toErrorResponse(error, "创建学习记录失败", "CREATE_STUDY_LOG_FAILED");
  }
}
