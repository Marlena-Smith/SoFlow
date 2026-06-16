import { z } from "zod";

export const overviewQuerySchema = z.object({
  range: z.enum(["7d", "30d", "90d"]).default("7d"),
});

export const heatmapQuerySchema = z.object({
  year: z.coerce.number().int().min(2020).max(2100),
});

export const weeklyMatrixQuerySchema = z.object({
  startDate: z.string().datetime("开始日期格式不正确"),
  endDate: z.string().datetime("结束日期格式不正确"),
});

export const monthCalendarQuerySchema = z.object({
  year: z.coerce.number().int().min(2020).max(2100),
  month: z.coerce.number().int().min(1).max(12),
});

export const subjectsStatsQuerySchema = z.object({
  range: z.enum(["7d", "30d", "90d"]).default("30d"),
});
