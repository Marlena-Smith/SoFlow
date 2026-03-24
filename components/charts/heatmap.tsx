"use client"

interface HeatmapProps {
  data: Record<string, number>
  months: string[]
}

// 静态日期：以2026年为基准
export function Heatmap({ data, months }: HeatmapProps) {
  const weeks: { date: Date; level: number }[][] = []
  const today = new Date(2026, 2, 9) // 静态日期：2026年3月9日
  const startDate = new Date(2026, 0, 1)
  
  while (startDate.getDay() !== 0) {
    startDate.setDate(startDate.getDate() - 1)
  }

  let currentWeek: { date: Date; level: number }[] = []
  const currentDate = new Date(startDate)

  while (currentDate <= today || currentWeek.length > 0) {
    const dateStr = currentDate.toISOString().split("T")[0]
    const level = data[dateStr] || 0

    currentWeek.push({
      date: new Date(currentDate),
      level: currentDate <= today ? level : -1,
    })

    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }

    currentDate.setDate(currentDate.getDate() + 1)
    if (currentDate > today && currentWeek.length === 0) break
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek)
  }

  return (
    <div className="glass-card rounded-[16px] p-[16px] mb-[24px]">
      {/* 月份标签 */}
      <div className="flex gap-[4px] mb-[8px] pl-0">
        {months.map((month) => (
          <div key={month} className="text-[11px] text-foreground font-medium w-[48px] text-center">
            {month}
          </div>
        ))}
      </div>

      {/* 热力图网格 */}
      <div className="flex gap-[2px] overflow-x-auto hide-scrollbar pb-[8px]">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-[2px]">
            {week.map((day, dayIndex) => (
              <div
                key={dayIndex}
                className={`w-[12px] h-[12px] rounded-[2px] ${
                  day.level === -1
                    ? "bg-transparent"
                    : day.level === 0
                    ? "heatmap-0"
                    : day.level === 1
                    ? "heatmap-1"
                    : day.level === 2
                    ? "heatmap-2"
                    : day.level === 3
                    ? "heatmap-3"
                    : "heatmap-4"
                }`}
                title={day.date.toLocaleDateString()}
              />
            ))}
          </div>
        ))}
      </div>

      {/* 图例 */}
      <div className="flex items-center justify-end gap-[4px] mt-[12px] text-[11px] text-muted-foreground">
        <span>少</span>
        <div className="w-[12px] h-[12px] rounded-[2px] heatmap-0" />
        <div className="w-[12px] h-[12px] rounded-[2px] heatmap-1" />
        <div className="w-[12px] h-[12px] rounded-[2px] heatmap-2" />
        <div className="w-[12px] h-[12px] rounded-[2px] heatmap-3" />
        <div className="w-[12px] h-[12px] rounded-[2px] heatmap-4" />
        <span>多</span>
      </div>
    </div>
  )
}
