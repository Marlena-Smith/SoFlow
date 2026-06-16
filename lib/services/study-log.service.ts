import { AppError } from "@/lib/http/errors";
import { findSubjectById } from "@/lib/repositories/subject.repository";
import { refreshDailySummary } from "@/lib/repositories/daily-summary.repository";
import {
  createStudyLog,
  deleteStudyLogById,
  findStudyLogById,
  findStudyLogsByUserId,
  updateStudyLogById,
} from "@/lib/repositories/study-log.repository";
import type {
  CreateStudyLogInput,
  ListStudyLogsQuery,
  UpdateStudyLogInput,
} from "@/lib/schemas/study-log.schema";

async function ensureSubjectBelongsToUser(userId: string, subjectId: string) {
  const subject = await findSubjectById(userId, subjectId);

  if (!subject) {
    throw new AppError("科目不存在", "SUBJECT_NOT_FOUND");
  }
}

export async function listStudyLogs(userId: string, query: ListStudyLogsQuery) {
  return findStudyLogsByUserId(userId, query);
}

export async function getStudyLog(userId: string, studyLogId: string) {
  const studyLog = await findStudyLogById(userId, studyLogId);

  if (!studyLog) {
    throw new AppError("学习记录不存在", "STUDY_LOG_NOT_FOUND");
  }

  return studyLog;
}

export async function createStudyLogForUser(userId: string, input: CreateStudyLogInput) {
  await ensureSubjectBelongsToUser(userId, input.subjectId);
  const studyLog = await createStudyLog(userId, input);
  await refreshDailySummary(userId, studyLog.date);
  return studyLog;
}

export async function updateStudyLogForUser(userId: string, studyLogId: string, input: UpdateStudyLogInput) {
  const existingLog = await findStudyLogById(userId, studyLogId);

  if (!existingLog) {
    throw new AppError("学习记录不存在", "STUDY_LOG_NOT_FOUND");
  }

  if (input.subjectId) {
    await ensureSubjectBelongsToUser(userId, input.subjectId);
  }

  const updatedLog = await updateStudyLogById(userId, studyLogId, input);

  await refreshDailySummary(userId, updatedLog.date);

  if (input.date && existingLog.date.getTime() !== updatedLog.date.getTime()) {
    await refreshDailySummary(userId, existingLog.date);
  }

  return updatedLog;
}

export async function deleteStudyLogForUser(userId: string, studyLogId: string) {
  const studyLog = await findStudyLogById(userId, studyLogId);

  if (!studyLog) {
    throw new AppError("学习记录不存在", "STUDY_LOG_NOT_FOUND");
  }

  await deleteStudyLogById(studyLogId);
  await refreshDailySummary(userId, studyLog.date);
}
