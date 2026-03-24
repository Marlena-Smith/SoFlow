"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

interface MonthCalendarProps {
  recordDates: string[]
  onSelectDate: (date: Date) => void
}

export function MonthCalendar({ recordDates, onSelectDate }: MonthCalendarProps) {
  // 静态初始月份：2026年3月
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1))

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDay = firstDay.getDay()

  const monthNames = ["一月", "二月", "三月", "四月", "五月", "六月",
    "七月", "八月", "九月", "十月", "十一月", "十二月"]
  const monthNamesEn = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]
  const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]

  const days: (number | null)[] = []

  for (let i = 0; i < startDay; i++) {
    days.push(null)
  }

  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(i)
  }

  const hasRecord = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return recordDates.includes(dateStr)
  }

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  return (
    <div className="glass-card rounded-[16px] p-[16px] mb-[24px]" style={{ background: "linear-gradient(145deg, #f5e6d3, #e8dcc8)" }}>
      {/* 头部 */}
      <div className="flex items-center justify-between mb-[16px]">
        <button
          onClick={goToPrevMonth}
          className="p-[8px] rounded-full hover:bg-white/50 transition-colors"
        >
          <ChevronLeft className="w-[20px] h-[20px] text-foreground" />
        </button>
        <div className="text-center">
          <div className="text-[16px] font-medium text-primary">{monthNames[month]}</div>
          <div className="text-[11px] text-muted-foreground">{monthNamesEn[month]}</div>
        </div>
        <button
          onClick={goToNextMonth}
          className="p-[8px] rounded-full hover:bg-white/50 transition-colors"
        >
          <ChevronRight className="w-[20px] h-[20px] text-foreground" />
        </button>
      </div>

      {/* 星期名称 */}
      <div className="grid grid-cols-7 gap-[2px] mb-[2px]">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-[11px] font-medium text-muted-foreground py-[2px]">
            {day}
          </div>
        ))}
      </div>

      {/* 日历网格 */}
      <div className="grid grid-cols-7 gap-[2px]">
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => day && onSelectDate(new Date(year, month, day))}
            disabled={!day}
            className={`
              relative aspect-square flex flex-col items-center justify-center rounded-[8px]
              ${day ? "hover:bg-white/50 transition-colors" : ""}
              ${day && hasRecord(day) ? "text-primary font-medium" : "text-foreground"}
            `}
          >
            {day && (
              <>
                <span className="text-[13px]">{day}</span>
                {hasRecord(day) && (
                  <div className="w-[6px] h-[6px] rounded-full bg-primary mt-[2px]" />
                )}
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
