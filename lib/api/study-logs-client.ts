import { getStoredAccessToken } from "@/lib/api/auth-client";

function getAuthHeaders() {
  const accessToken = getStoredAccessToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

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

export type StudyLogSubject = {
  id: string;
  name: string;
  color: string | null;
  icon: string | null;
};

export type StudyLogItem = {
  id: string;
  subjectId: string;
  date: string;
  durationMinutes: number;
  note: string | null;
  mood: string | null;
  intensityRating: number | null;
  source: string | null;
  subject: StudyLogSubject;
  createdAt: string;
  updatedAt: string;
};

export type StudyLogListResult = {
  items: StudyLogItem[];
  total: number;
  page: number;
  pageSize: number;
};

export async function fetchStudyLogs(params?: {
  subjectId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}) {
  const searchParams = new URLSearchParams();

  if (params?.subjectId) searchParams.set("subjectId", params.subjectId);
  if (params?.startDate) searchParams.set("startDate", params.startDate);
  if (params?.endDate) searchParams.set("endDate", params.endDate);
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));

  const query = searchParams.toString();
  const url = `/api/study-logs${query ? `?${query}` : ""}`;

  const response = await fetch(url, {
    headers: getAuthHeaders(),
  });

  return parseResponse<StudyLogListResult>(response);
}

export async function createStudyLog(payload: {
  subjectId: string;
  date: string;
  durationMinutes: number;
  note?: string | null;
  mood?: string | null;
  intensityRating?: number | null;
  source?: string | null;
}) {
  const response = await fetch("/api/study-logs", {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return parseResponse<StudyLogItem>(response);
}

export async function updateStudyLog(
  id: string,
  payload: {
    subjectId?: string;
    date?: string;
    durationMinutes?: number;
    note?: string | null;
    mood?: string | null;
    intensityRating?: number | null;
  },
) {
  const response = await fetch(`/api/study-logs/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return parseResponse<StudyLogItem>(response);
}

export async function deleteStudyLog(id: string) {
  const response = await fetch(`/api/study-logs/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  return parseResponse<{ success: boolean }>(response);
}
