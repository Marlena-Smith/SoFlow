import { requireAuth } from "@/lib/http/auth";
import { AppError } from "@/lib/http/errors";
import { ok } from "@/lib/http/response";
import { updateSubjectSchema } from "@/lib/schemas/subject.schema";
import { deleteSubjectForUser, updateSubjectForUser } from "@/lib/services/subject.service";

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
        : error.errorCode === "SUBJECT_NOT_FOUND"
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

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const auth = requireAuth(request);
    const { id } = await context.params;
    const json = await request.json();
    const input = updateSubjectSchema.parse(json);
    const subject = await updateSubjectForUser(auth.userId, id, input);

    return ok(subject, "更新成功");
  } catch (error) {
    return toErrorResponse(error, "更新科目失败", "UPDATE_SUBJECT_FAILED");
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const auth = requireAuth(request);
    const { id } = await context.params;
    await deleteSubjectForUser(auth.userId, id);

    return ok({ success: true }, "删除成功");
  } catch (error) {
    return toErrorResponse(error, "删除科目失败", "DELETE_SUBJECT_FAILED");
  }
}
