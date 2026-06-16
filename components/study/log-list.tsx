"use client"

import type { StudyLogItem } from "@/lib/api/study-logs-client"

interface LogGroup {
  date: string
  entries: StudyLogItem[]
}

interface LogListProps {
  logs: LogGroup[]
  firstGroupHideHeader?: boolean
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (hours > 0 && mins > 0) return `${hours}h ${mins}min`
  if (hours > 0) return `${hours}h`
  return `${mins}min`
}

export function LogList({ logs, firstGroupHideHeader }: LogListProps) {
  return (
    <div className="space-y-[20px]">
      {logs.map((group, groupIndex) => (
        <div key={group.date}>
          {!(firstGroupHideHeader && groupIndex === 0) && (
            <div className="flex items-center justify-between mb-[8px]">
              <h3 className="text-[16px] font-medium text-foreground">{group.date}</h3>
            </div>
          )}
          <div className="space-y-[6px]">
            {group.entries.map((entry) => (
              <div
                key={entry.id}
                className="glass-card rounded-[12px] p-[10px] border-l-4"
                style={{ borderLeftColor: entry.subject?.color ?? "#3498db" }}
              >
                <div className="flex items-center justify-between mb-[4px]">
                  <span className="text-[13px] font-medium text-foreground">
                    {entry.subject?.icon ?? "📖"} {entry.subject?.name ?? "未知科目"}
                  </span>
                  <span className="text-[12px] text-muted-foreground">
                    {formatDuration(entry.durationMinutes)}
                  </span>
                </div>
                {entry.note && (
                  <p className="text-[13px] text-foreground leading-relaxed">{entry.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {logs.length === 0 && (
        <div className="text-center py-[48px] text-muted-foreground">
          <p className="text-[16px]">还没有学习记录</p>
          <p className="text-[13px] mt-[8px]">去首页添加你的第一条记录吧~</p>
        </div>
      )}

      <p className="text-center text-[13px] text-primary mt-[24px] mb-[16px]">去播种更多吧~</p>
    </div>
  )
}
