import { AppError } from "@/lib/http/errors";
import {
  createSubject,
  deleteSubjectById,
  findSubjectById,
  findSubjectsByUserId,
  updateSubjectById,
} from "@/lib/repositories/subject.repository";
import type { CreateSubjectInput, UpdateSubjectInput } from "@/lib/schemas/subject.schema";

export async function listSubjects(userId: string) {
  return findSubjectsByUserId(userId);
}

export async function createSubjectForUser(userId: string, input: CreateSubjectInput) {
  return createSubject(userId, input);
}

export async function updateSubjectForUser(userId: string, subjectId: string, input: UpdateSubjectInput) {
  const subject = await findSubjectById(userId, subjectId);

  if (!subject) {
    throw new AppError("科目不存在", "SUBJECT_NOT_FOUND");
  }

  return updateSubjectById(userId, subjectId, input);
}

export async function deleteSubjectForUser(userId: string, subjectId: string) {
  const subject = await findSubjectById(userId, subjectId);

  if (!subject) {
    throw new AppError("科目不存在", "SUBJECT_NOT_FOUND");
  }

  await deleteSubjectById(userId, subjectId);
}
