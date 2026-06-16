export type TaskStatus =
  | "pending"
  | "in_progress"
  | "snoozed"
  | "completed"
  | "expired";

export type TaskDto = {
  id: string;
  status: TaskStatus;
};
