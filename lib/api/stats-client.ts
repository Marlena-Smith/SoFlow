import { getStoredAccessToken } from "@/lib/api/auth-client";

function getAuthHeaders() {
  const accessToken = getStoredAccessToken();
  const headers: Record<string, string> = {};

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  return headers;
}

async function parseResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "请求失败");
  }

  return result.data as T;
}

export type OverviewStats = {
  totalMinutes: number;
  totalSessions: number;
  streakDays: number;
  activeSubjects: number;
  completionRate: number;
};

export type HeatmapData = {
  year: number;
  data: Record<string, number>;
};

export type WeeklyMatrixData = {
  startDate: string;
  endDate: string;
  records: { subject: string; days: boolean[] }[];
};

export type MonthCalendarData = {
  year: number;
  month: number;
  days: Record<string, { totalMinutes: number; logCount: number }>;
  recordDates: string[];
};

export type SubjectStats = {
  id: string;
  name: string;
  color: string | null;
  icon: string | null;
  totalMinutes: number;
  sessionCount: number;
  percentage: number;
};

export async function fetchOverview(range: "7d" | "30d" | "90d" = "7d") {
  const response = await fetch(`/api/stats/overview?range=${range}`, {
    headers: getAuthHeaders(),
  });
  return parseResponse<OverviewStats>(response);
}

export async function fetchHeatmap(year: number) {
  const response = await fetch(`/api/stats/heatmap?year=${year}`, {
    headers: getAuthHeaders(),
  });
  return parseResponse<HeatmapData>(response);
}

export async function fetchWeeklyMatrix(startDate: string, endDate: string) {
  const params = new URLSearchParams({ startDate, endDate });
  const response = await fetch(`/api/stats/weekly-matrix?${params}`, {
    headers: getAuthHeaders(),
  });
  return parseResponse<WeeklyMatrixData>(response);
}

export async function fetchMonthCalendar(year: number, month: number) {
  const response = await fetch(`/api/stats/month-calendar?year=${year}&month=${month}`, {
    headers: getAuthHeaders(),
  });
  return parseResponse<MonthCalendarData>(response);
}

export async function fetchSubjectsStats(range: "7d" | "30d" | "90d" = "30d") {
  const response = await fetch(`/api/stats/subjects?range=${range}`, {
    headers: getAuthHeaders(),
  });
  return parseResponse<SubjectStats[]>(response);
}
