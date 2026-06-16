import { prisma } from "@/lib/prisma/client";
import type {
  CreateStudyLogInput,
  ListStudyLogsQuery,
  UpdateStudyLogInput,
} from "@/lib/schemas/study-log.schema";

const studyLogSelect = {
  id: true,
  userId: true,
  subjectId: true,
  taskId: true,
  date: true,
  durationMinutes: true,
  note: true,
  mood: true,
  intensityRating: true,
  source: true,
  createdAt: true,
  updatedAt: true,
  subject: {
    select: {
      id: true,
      name: true,
      color: true,
      icon: true,
    },
  },
} as const;

export async function findStudyLogsByUserId(userId: string, query: ListStudyLogsQuery) {
  const where = {
    userId,
    ...(query.subjectId ? { subjectId: query.subjectId } : {}),
    ...(
      query.startDate || query.endDate
        ? {
            date: {
              ...(query.startDate ? { gte: new Date(query.startDate) } : {}),
              ...(query.endDate ? { lte: new Date(query.endDate) } : {}),
            },
          }
        : {}
    ),
  };

  const [items, total] = await prisma.$transaction([
    prisma.studyLog.findMany({
      where,
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      select: studyLogSelect,
    }),
    prisma.studyLog.count({ where }),
  ]);

  return {
    items,
    total,
    page: query.page,
    pageSize: query.pageSize,
  };
}

export async function findStudyLogById(userId: string, studyLogId: string) {
  return prisma.studyLog.findFirst({
    where: {
      id: studyLogId,
      userId,
    },
    select: studyLogSelect,
  });
}

export async function createStudyLog(userId: string, data: CreateStudyLogInput) {
  return prisma.studyLog.create({
    data: {
      userId,
      subjectId: data.subjectId,
      taskId: data.taskId ?? null,
      date: data.date,
      durationMinutes: data.durationMinutes,
      note: data.note ?? null,
      mood: data.mood ?? null,
      intensityRating: data.intensityRating ?? null,
      source: data.source ?? null,
    },
    select: studyLogSelect,
  });
}

export async function updateStudyLogById(userId: string, studyLogId: string, data: UpdateStudyLogInput) {
  return prisma.studyLog.update({
    where: { id: studyLogId },
    data,
    select: studyLogSelect,
  });
}

export async function deleteStudyLogById(studyLogId: string) {
  return prisma.studyLog.delete({
    where: { id: studyLogId },
    select: { id: true },
  });
}
