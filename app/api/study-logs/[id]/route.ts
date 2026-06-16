import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { updateStudyLogSchema } from "@/lib/schemas/study-log.schema";
import {
  deleteStudyLogForUser,
  getStudyLog,
  updateStudyLogForUser,
} from "@/lib/services/study-log.service";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function toErrorResponse(error: unknown, fallbackMessage: string, fallbackCode: string) {
  if (error instanceof AppError) {
    const status =
      error.errorCode === "UNAUTHORIZED"
        ? 401
        : error.errorCode === "STUDY_LOG_NOT_FOUND" || error.errorCode === "SUBJECT_NOT_FOUND"
          ? 404
          : 400;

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

export async function GET(request: Request, context: RouteContext) {
  try {
    const auth = requireAuth(request);
    const { id } = await context.params;
    const studyLog = await getStudyLog(auth.userId, id);

    return ok(studyLog);
  } catch (error) {
    return toErrorResponse(error, "获取学习记录详情失败", "GET_STUDY_LOG_FAILED");
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const auth = requireAuth(request);
    const { id } = await context.params;
    const json = await request.json();
    const input = updateStudyLogSchema.parse(json);
    const studyLog = await updateStudyLogForUser(auth.userId, id, input);

    return ok(studyLog, "更新成功");
  } catch (error) {
    return toErrorResponse(error, "更新学习记录失败", "UPDATE_STUDY_LOG_FAILED");
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const auth = requireAuth(request);
    const { id } = await context.params;
    await deleteStudyLogForUser(auth.userId, id);

    return ok({ success: true }, "删除成功");
  } catch (error) {
    return toErrorResponse(error, "删除学习记录失败", "DELETE_STUDY_LOG_FAILED");
  }
}
