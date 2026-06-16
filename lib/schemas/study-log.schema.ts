import { z } from "zod";

const dateInput = z
  .string()
  .datetime("日期时间格式不正确")
  .transform((value) => new Date(value));

export const listStudyLogsQuerySchema = z.object({
  subjectId: z.string().optional(),
  startDate: z.string().datetime("开始日期格式不正确").optional(),
  endDate: z.string().datetime("结束日期格式不正确").optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const createStudyLogSchema = z.object({
  subjectId: z.string().min(1, "科目不能为空"),
  taskId: z.string().min(1).nullable().optional(),
  date: dateInput,
  durationMinutes: z.number().int("学习时长必须为整数").min(1, "学习时长不能小于 1").max(1440, "学习时长不能超过 1440"),
  note: z.string().trim().max(500, "备注最多 500 个字符").nullable().optional(),
  mood: z.string().trim().max(32, "心情最多 32 个字符").nullable().optional(),
  intensityRating: z.number().int().min(1).max(5).nullable().optional(),
  source: z.string().trim().max(32).nullable().optional(),
});

export const updateStudyLogSchema = z.object({
  subjectId: z.string().min(1, "科目不能为空").optional(),
  taskId: z.string().min(1).nullable().optional(),
  date: dateInput.optional(),
  durationMinutes: z.number().int("学习时长必须为整数").min(1, "学习时长不能小于 1").max(1440, "学习时长不能超过 1440").optional(),
  note: z.string().trim().max(500, "备注最多 500 个字符").nullable().optional(),
  mood: z.string().trim().max(32, "心情最多 32 个字符").nullable().optional(),
  intensityRating: z.number().int().min(1).max(5).nullable().optional(),
  source: z.string().trim().max(32).nullable().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "至少需要提供一个可更新字段",
});

export type ListStudyLogsQuery = z.infer<typeof listStudyLogsQuerySchema>;
export type CreateStudyLogInput = z.infer<typeof createStudyLogSchema>;
export type UpdateStudyLogInput = z.infer<typeof updateStudyLogSchema>;
