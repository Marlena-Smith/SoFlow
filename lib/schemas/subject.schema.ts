import { z } from "zod";

const nullableDateString = z
  .string()
  .datetime("日期时间格式不正确")
  .transform((value) => new Date(value))
  .nullable();

export const createSubjectSchema = z.object({
  name: z.string().trim().min(1, "科目名称不能为空").max(50, "科目名称最多 50 个字符"),
  color: z.string().trim().max(32, "颜色值最多 32 个字符").nullable().optional(),
  icon: z.string().trim().max(32, "图标标识最多 32 个字符").nullable().optional(),
  startDate: nullableDateString.optional(),
  endDate: nullableDateString.optional(),
  targetMinutesPerWeek: z.number().int("每周目标时长必须为整数").min(0, "每周目标时长不能小于 0").max(10080, "每周目标时长不能超过 10080").nullable().optional(),
});

export const updateSubjectSchema = z.object({
  name: z.string().trim().min(1, "科目名称不能为空").max(50, "科目名称最多 50 个字符").optional(),
  color: z.string().trim().max(32, "颜色值最多 32 个字符").nullable().optional(),
  icon: z.string().trim().max(32, "图标标识最多 32 个字符").nullable().optional(),
  startDate: nullableDateString.optional(),
  endDate: nullableDateString.optional(),
  targetMinutesPerWeek: z.number().int("每周目标时长必须为整数").min(0, "每周目标时长不能小于 0").max(10080, "每周目标时长不能超过 10080").nullable().optional(),
  isArchived: z.boolean().optional(),
  sortOrder: z.number().int("排序值必须为整数").min(0, "排序值不能小于 0").max(9999, "排序值不能超过 9999").optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "至少需要提供一个可更新字段",
});

export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type UpdateSubjectInput = z.infer<typeof updateSubjectSchema>;
