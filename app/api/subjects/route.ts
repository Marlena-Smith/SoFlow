import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { createSubjectSchema } from "@/lib/schemas/subject.schema";
import { createSubjectForUser, listSubjects } from "@/lib/services/subject.service";

function toErrorResponse(error: unknown, fallbackMessage: string, fallbackCode: string) {
  if (error instanceof AppError) {
    const status = error.errorCode === "UNAUTHORIZED" ? 401 : 400;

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
    const subjects = await listSubjects(auth.userId);

    return ok(subjects);
  } catch (error) {
    return toErrorResponse(error, "获取科目列表失败", "GET_SUBJECTS_FAILED");
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuth(request);
    const json = await request.json();
    const input = createSubjectSchema.parse(json);
    const subject = await createSubjectForUser(auth.userId, input);

    return ok(subject, "创建成功");
  } catch (error) {
    return toErrorResponse(error, "创建科目失败", "CREATE_SUBJECT_FAILED");
  }
}
