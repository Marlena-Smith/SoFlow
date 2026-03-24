"use client"

interface SubjectRecord {
  subject: string
  days: boolean[]
}

interface WeeklyMatrixProps {
  weekDates: Date[]
  records: SubjectRecord[]
}

const ICONS = ["⭐", "⭐", "⭐", "⭐", "⭐"]
const COLORS = ["F491BC", "F491BC", "F491BC", "F491BC", "F491BC"]

export function WeeklyMatrix({ weekDates, records }: WeeklyMatrixProps) {
  const dayNames = ["一", "二", "三", "四", "五", "六", "日"]

  // 科目名列固定宽度，7天列均分剩余空间
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "52px repeat(7, 1fr)",
    gap: "2px",
  }

  return (
    <div className="glass-card rounded-[16px] p-[16px] mb-[24px]">
      <h3 className="text-center text-[13px] font-medium text-foreground mb-[6px]">本周学习记录</h3>

      {/* 表头 */}
      <div style={gridStyle} className="mb-[2px]">
        <div className="text-[11px] text-muted-foreground"></div>
        {dayNames.map((day, i) => (
          <div key={day} className="text-center">
            <span className="text-[11px] font-medium text-foreground">{day}</span>
            <div className="text-[11px] text-muted-foreground">
              {(weekDates[i]?.getMonth() ?? 0) + 1}/{(weekDates[i]?.getDate() ?? 1).toString().padStart(2, "0")}
            </div>
          </div>
        ))}
      </div>

      {/* 科目行 */}
      {records.map((record) => (
        <div key={record.subject} style={gridStyle} className="items-center py-[5px]">
          <div
            className="text-[11px] font-medium px-[6px] py-[3px] rounded-full text-center whitespace-nowrap overflow-hidden"
            style={{
              backgroundColor: "#F491BC20",
              color: "#F491BC",
              textOverflow: "ellipsis",
            }}
            title={record.subject}
          >
            {record.subject}
          </div>
          {record.days.map((hasRecord, dayIndex) => (
            <div key={dayIndex} className="flex justify-center">
              {hasRecord ? (
                <span style={{ color: "#F491BC", fontSize: "13px" }}>★</span>
              ) : (
                <span className="text-gray-300">○</span>
              )}
            </div>
          ))}
        </div>
      ))}

      <p className="text-center text-[11px] text-muted-foreground mt-[8px] mb-[-2px] italic">
        Stay focused and keep going! :)
      </p>
    </div>
  )
}
