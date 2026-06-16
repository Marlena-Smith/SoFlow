import { z } from "zod";

export const updateMeSchema = z.object({
  nickname: z.string().trim().min(1, "昵称不能为空").max(32, "昵称最多 32 个字符").optional(),
  motto: z.string().trim().max(120, "个性签名最多 120 个字符").nullable().optional(),
  avatarUrl: z.string().trim().url("头像地址格式不正确").nullable().optional(),
  timezone: z.string().trim().min(1, "时区不能为空").max(64, "时区最多 64 个字符").optional(),
  targetDailyMinutes: z.number().int("目标时长必须为整数").min(0, "目标时长不能小于 0").max(1440, "目标时长不能超过 1440").nullable().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "至少需要提供一个可更新字段",
});

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
