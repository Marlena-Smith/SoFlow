import { prisma } from "@/lib/prisma/client";

function getRangeStartDate(range: "7d" | "30d" | "90d") {
  const now = new Date();
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const start = new Date(now);
  start.setDate(start.getDate() - days);
  start.setUTCHours(0, 0, 0, 0);
  return start;
}

export async function getOverviewStats(userId: string, range: "7d" | "30d" | "90d") {
  const rangeStart = getRangeStartDate(range);

  const summaries = await prisma.dailySummary.findMany({
    where: {
      userId,
      date: { gte: rangeStart },
    },
    orderBy: { date: "asc" },
  });

  const totalMinutes = summaries.reduce((sum, s) => sum + s.totalMinutes, 0);
  const totalSessions = summaries.reduce((sum, s) => sum + s.logCount, 0);

  const daysWithRecords = new Set(summaries.map((s) => s.date.toISOString().split("T")[0]));

  let streakDays = 0;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const cursor = new Date(today);
  while (true) {
    const key = cursor.toISOString().split("T")[0];
    if (daysWithRecords.has(key)) {
      streakDays++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  const subjectIds = new Set<string>();
  const logsInRange = await prisma.studyLog.findMany({
    where: { userId, date: { gte: rangeStart } },
    select: { subjectId: true },
  });
  for (const log of logsInRange) subjectIds.add(log.subjectId);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { targetDailyMinutes: true },
  });
  const targetDaily = user?.targetDailyMinutes ?? 120;
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const totalTarget = targetDaily * days;
  const completionRate = totalTarget > 0 ? Math.min(1, totalMinutes / totalTarget) : 0;

  return {
    totalMinutes,
    totalSessions,
    streakDays,
    activeSubjects: subjectIds.size,
    completionRate: Math.round(completionRate * 100) / 100,
  };
}

export async function getHeatmapData(userId: string, year: number) {
  const yearStart = new Date(Date.UTC(year, 0, 1));
  const yearEnd = new Date(Date.UTC(year, 11, 31, 23, 59, 59, 999));

  const summaries = await prisma.dailySummary.findMany({
    where: {
      userId,
      date: { gte: yearStart, lte: yearEnd },
    },
    select: { date: true, totalMinutes: true },
  });

  const data: Record<string, number> = {};
  for (const s of summaries) {
    const key = s.date.toISOString().split("T")[0];
    const level =
      s.totalMinutes >= 180 ? 4 :
      s.totalMinutes >= 120 ? 3 :
      s.totalMinutes >= 60 ? 2 :
      s.totalMinutes > 0 ? 1 : 0;
    data[key] = level;
  }

  return { year, data };
}

export async function getWeeklyMatrix(userId: string, startDate: string, endDate: string) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const logs = await prisma.studyLog.findMany({
    where: {
      userId,
      date: { gte: start, lte: end },
    },
    select: {
      date: true,
      subject: { select: { id: true, name: true } },
    },
  });

  const subjectMap = new Map<string, { name: string; days: Set<number> }>();

  for (const log of logs) {
    const dayOfWeek = log.date.getUTCDay();
    const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    if (!subjectMap.has(log.subject.id)) {
      subjectMap.set(log.subject.id, { name: log.subject.name, days: new Set() });
    }
    subjectMap.get(log.subject.id)!.days.add(dayIndex);
  }

  const records = Array.from(subjectMap.values()).map((entry) => ({
    subject: entry.name,
    days: [0, 1, 2, 3, 4, 5, 6].map((d) => entry.days.has(d)),
  }));

  return { startDate, endDate, records };
}

export async function getMonthCalendar(userId: string, year: number, month: number) {
  const monthStart = new Date(Date.UTC(year, month - 1, 1));
  const monthEnd = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));

  const summaries = await prisma.dailySummary.findMany({
    where: {
      userId,
      date: { gte: monthStart, lte: monthEnd },
    },
    select: { date: true, totalMinutes: true, logCount: true },
  });

  const days: Record<string, { totalMinutes: number; logCount: number }> = {};
  for (const s of summaries) {
    const key = s.date.toISOString().split("T")[0];
    days[key] = { totalMinutes: s.totalMinutes, logCount: s.logCount };
  }

  const recordDates = Object.keys(days);

  return { year, month, days, recordDates };
}

export async function getSubjectsStats(userId: string, range: "7d" | "30d" | "90d") {
  const rangeStart = getRangeStartDate(range);

  const logs = await prisma.studyLog.findMany({
    where: {
      userId,
      date: { gte: rangeStart },
    },
    select: {
      durationMinutes: true,
      subject: { select: { id: true, name: true, color: true, icon: true } },
    },
  });

  const subjectMap = new Map<string, {
    id: string;
    name: string;
    color: string | null;
    icon: string | null;
    totalMinutes: number;
    sessionCount: number;
  }>();

  for (const log of logs) {
    const existing = subjectMap.get(log.subject.id);
    if (existing) {
      existing.totalMinutes += log.durationMinutes;
      existing.sessionCount += 1;
    } else {
      subjectMap.set(log.subject.id, {
        id: log.subject.id,
        name: log.subject.name,
        color: log.subject.color,
        icon: log.subject.icon,
        totalMinutes: log.durationMinutes,
        sessionCount: 1,
      });
    }
  }

  const subjects = Array.from(subjectMap.values()).sort((a, b) => b.totalMinutes - a.totalMinutes);
  const grandTotal = subjects.reduce((sum, s) => sum + s.totalMinutes, 0);

  return subjects.map((s) => ({
    ...s,
    percentage: grandTotal > 0 ? Math.round((s.totalMinutes / grandTotal) * 100) / 100 : 0,
  }));
}
