"use client"

interface LogEntry {
  id: string
  date: string
  content: string
  subject?: string
}

interface LogGroup {
  date: string
  entries: LogEntry[]
}

interface LogListProps {
  logs: LogGroup[]
  firstGroupHideHeader?: boolean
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
                className="glass-card rounded-[12px] p-[6px] border-l-4 border-primary/50"
              >
                <p className="text-[13px] text-foreground leading-relaxed">{entry.content}</p>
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
