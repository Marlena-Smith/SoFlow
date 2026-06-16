import { z } from "zod";

export const authSchema = z.object({
  email: z.string().trim().email("请输入有效邮箱地址"),
  password: z.string().min(8, "密码至少 8 位"),
});

export const registerSchema = z.object({
  email: z.string().trim().email("请输入有效邮箱地址"),
  password: z.string().min(8, "密码至少 8 位"),
  nickname: z
    .string()
    .trim()
    .min(1, "昵称不能为空")
    .max(32, "昵称最多 32 个字符")
    .optional(),
});

export type AuthInput = z.infer<typeof authSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
