import { prisma } from "@/lib/prisma/client";

export async function refreshDailySummary(userId: string, date: Date) {
  const dayStart = new Date(date);
  dayStart.setUTCHours(0, 0, 0, 0);

  const dayEnd = new Date(dayStart);
  dayEnd.setUTCHours(23, 59, 59, 999);

  const aggregation = await prisma.studyLog.aggregate({
    where: {
      userId,
      date: { gte: dayStart, lte: dayEnd },
    },
    _sum: { durationMinutes: true },
    _count: { id: true },
  });

  const subjectCount = await prisma.studyLog.groupBy({
    by: ["subjectId"],
    where: {
      userId,
      date: { gte: dayStart, lte: dayEnd },
    },
  });

  const totalMinutes = aggregation._sum.durationMinutes ?? 0;
  const logCount = aggregation._count.id;

  if (logCount === 0) {
    await prisma.dailySummary
      .deleteMany({
        where: { userId, date: dayStart },
      })
      .catch(() => {});

    return null;
  }

  return prisma.dailySummary.upsert({
    where: {
      userId_date: { userId, date: dayStart },
    },
    update: {
      totalMinutes,
      logCount,
      subjectCount: subjectCount.length,
    },
    create: {
      userId,
      date: dayStart,
      totalMinutes,
      logCount,
      subjectCount: subjectCount.length,
    },
  });
}
