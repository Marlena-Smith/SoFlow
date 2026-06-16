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

export type SubjectItem = {
  id: string;
  name: string;
  color: string | null;
  icon: string | null;
  startDate: string | null;
  endDate: string | null;
  targetMinutesPerWeek: number | null;
  isArchived: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export async function fetchSubjects() {
  const response = await fetch("/api/subjects", {
    headers: getAuthHeaders(),
  });

  return parseResponse<SubjectItem[]>(response);
}

export async function createSubject(payload: {
  name: string;
  color?: string | null;
  icon?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  targetMinutesPerWeek?: number | null;
}) {
  const response = await fetch("/api/subjects", {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return parseResponse<SubjectItem>(response);
}

export async function updateSubject(
  id: string,
  payload: {
    name?: string;
    color?: string | null;
    icon?: string | null;
    isArchived?: boolean;
    sortOrder?: number;
  },
) {
  const response = await fetch(`/api/subjects/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return parseResponse<SubjectItem>(response);
}

export async function deleteSubject(id: string) {
  const response = await fetch(`/api/subjects/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  return parseResponse<{ success: boolean }>(response);
}
