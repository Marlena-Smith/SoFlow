import { prisma } from "@/lib/prisma/client";
import type { CreateSubjectInput, UpdateSubjectInput } from "@/lib/schemas/subject.schema";

const subjectSelect = {
  id: true,
  userId: true,
  name: true,
  color: true,
  icon: true,
  startDate: true,
  endDate: true,
  targetMinutesPerWeek: true,
  isArchived: true,
  sortOrder: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function findSubjectsByUserId(userId: string) {
  return prisma.subject.findMany({
    where: { userId },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: subjectSelect,
  });
}

export async function createSubject(userId: string, data: CreateSubjectInput) {
  const lastSubject = await prisma.subject.findFirst({
    where: { userId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  return prisma.subject.create({
    data: {
      userId,
      sortOrder: (lastSubject?.sortOrder ?? -1) + 1,
      name: data.name,
      color: data.color ?? null,
      icon: data.icon ?? null,
      startDate: data.startDate ?? null,
      endDate: data.endDate ?? null,
      targetMinutesPerWeek: data.targetMinutesPerWeek ?? null,
    },
    select: subjectSelect,
  });
}

export async function findSubjectById(userId: string, subjectId: string) {
  return prisma.subject.findFirst({
    where: {
      id: subjectId,
      userId,
    },
    select: subjectSelect,
  });
}

export async function updateSubjectById(userId: string, subjectId: string, data: UpdateSubjectInput) {
  return prisma.subject.update({
    where: {
      id: subjectId,
      userId,
    },
    data: {
      ...data,
      color: data.color === undefined ? undefined : data.color,
      icon: data.icon === undefined ? undefined : data.icon,
      startDate: data.startDate === undefined ? undefined : data.startDate,
      endDate: data.endDate === undefined ? undefined : data.endDate,
      targetMinutesPerWeek:
        data.targetMinutesPerWeek === undefined ? undefined : data.targetMinutesPerWeek,
    },
    select: subjectSelect,
  });
}

export async function deleteSubjectById(userId: string, subjectId: string) {
  return prisma.subject.delete({
    where: {
      id: subjectId,
      userId,
    },
    select: { id: true },
  });
}
