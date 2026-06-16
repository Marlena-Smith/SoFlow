"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, Calendar, ChevronDown, Plus, X } from "lucide-react"
import { WeeklyMatrix } from "@/components/charts/weekly-matrix"
import { Heatmap } from "@/components/charts/heatmap"
import { MonthCalendar } from "@/components/charts/month-calendar"
import { LogList } from "@/components/study/log-list"
import { fetchStudyLogs, type StudyLogItem } from "@/lib/api/study-logs-client"
import { createSubject } from "@/lib/api/subjects-client"
import { fetchWeeklyMatrix, fetchHeatmap, fetchMonthCalendar } from "@/lib/api/stats-client"

type ViewType = "周视图" | "档案图"

// 静态数据
const DEMO_WEEK_RECORDS = [
  { subject: "大物", days: [true, false, true, false, false, true, false] },
  { subject: "微积分", days: [false, true, true, false, true, false, false] },
  { subject: "python", days: [true, true, false, true, false, false, true] },
  { subject: "英语", days: [false, false, false, false, true, true, false] },
  { subject: "阅读", days: [true, false, false, false, true, true, false] },
]

const DEMO_HEATMAP_DATA: Record<string, number> = {
  "2026-01-15": 3,
  "2026-01-16": 2,
  "2026-01-20": 4,
  "2026-02-01": 1,
  "2026-02-05": 3,
  "2026-02-10": 2,
  "2026-02-15": 4,
  "2026-02-20": 3,
  "2026-03-01": 2,
  "2026-03-05": 4,
  "2026-03-10": 3,
  "2026-03-15": 1,
}

const DEMO_RECORD_DATES = ["2026-03-01", "2026-02-28", "2026-02-27", "2026-02-25", "2026-02-20"]

// 静态周日期数据
const STATIC_WEEK_DATES = [
  new Date(2026, 2, 2),  // Mon 03-02
  new Date(2026, 2, 3),  // Tue 03-03
  new Date(2026, 2, 4),  // Wed 03-04
  new Date(2026, 2, 5),  // Thu 03-05
  new Date(2026, 2, 6),  // Fri 03-06
  new Date(2026, 2, 7),  // Sat 03-07
  new Date(2026, 2, 8),  // Sun 03-08
]

export function StudyLogPage() {
  const [viewType, setViewType] = useState<ViewType>("周视图")
  const [showCalendar, setShowCalendar] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newSubjectName, setNewSubjectName] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [isSubmittingSubject, setIsSubmittingSubject] = useState(false)

  const [logGroups, setLogGroups] = useState<{ date: string; entries: StudyLogItem[] }[]>([])
  const [weeklyRecords, setWeeklyRecords] = useState(DEMO_WEEK_RECORDS)
  const [weekDates, setWeekDates] = useState(STATIC_WEEK_DATES)
  const [heatmapData, setHeatmapData] = useState<Record<string, number>>(DEMO_HEATMAP_DATA)
  const [calendarRecordDates, setCalendarRecordDates] = useState(DEMO_RECORD_DATES)

  useEffect(() => {
    fetchStudyLogs({ pageSize: 50 })
      .then((result) => {
        const groups: Record<string, StudyLogItem[]> = {}
        for (const item of result.items) {
          const dateKey = new Date(item.date).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" }).replace(/\//g, "月") + "日"
          if (!groups[dateKey]) groups[dateKey] = []
          groups[dateKey].push(item)
        }
        setLogGroups(Object.entries(groups).map(([date, entries]) => ({ date, entries })))
      })
      .catch(() => setLogGroups([]))

    const now = new Date()
    const dayOfWeek = now.getUTCDay()
    const monday = new Date(now)
    monday.setUTCDate(now.getUTCDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1))
    monday.setUTCHours(0, 0, 0, 0)
    const sunday = new Date(monday)
    sunday.setUTCDate(monday.getUTCDate() + 6)
    sunday.setUTCHours(23, 59, 59, 999)

    const dates: Date[] = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday)
      d.setUTCDate(monday.getUTCDate() + i)
      dates.push(d)
    }
    setWeekDates(dates)

    fetchWeeklyMatrix(monday.toISOString(), sunday.toISOString())
      .then((result) => setWeeklyRecords(result.records))
      .catch(() => {})

    fetchHeatmap(now.getFullYear())
      .then((result) => setHeatmapData(result.data))
      .catch(() => {})

    fetchMonthCalendar(now.getFullYear(), now.getMonth() + 1)
      .then((result) => setCalendarRecordDates(result.recordDates))
      .catch(() => {})
  }, [])

  const handleSubmitNewSubject = async () => {
    if (!newSubjectName.trim() || isSubmittingSubject) return

    setIsSubmittingSubject(true)
    try {
      await createSubject({
        name: newSubjectName.trim(),
        startDate: startTime ? new Date(startTime).toISOString() : null,
        endDate: endTime ? new Date(endTime).toISOString() : null,
      })
      setNewSubjectName("")
      setStartTime("")
      setEndTime("")
      setShowAddModal(false)
    } catch (error) {
      console.error("创建科目失败:", error)
    } finally {
      setIsSubmittingSubject(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* 标题栏 - 44px */}
      <div className="h-[44px] flex items-center justify-between px-[16px]">
        <button className="p-[8px] -ml-[8px]">
          <ChevronLeft className="w-[24px] h-[24px] text-foreground" />
        </button>
        <h1 className="text-[16px] font-medium text-foreground">学习日志</h1>
        <div className="w-[40px]" />
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-[16px]">
        {/* 视图切换和科目筛选 */}
        <div className="flex items-center justify-between mb-[10px]">
          <div className="flex items-center gap-[8px]">
            <span className="text-[16px] text-foreground">在学课程</span>
            <button
              onClick={() => setShowAddModal(true)}
              className="p-[4px] rounded-full bg-white/50 hover:bg-white/80 transition-colors"
            >
              <Plus className="w-[16px] h-[16px] text-muted-foreground" />
            </button>
          </div>

          {/* 视图类型下拉 */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-[4px] px-[12px] py-[8px] glass-card rounded-[8px] text-[13px]"
            >
              {viewType}
              <ChevronDown className="w-[16px] h-[16px]" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-full mt-[4px] glass-card rounded-[8px] shadow-lg overflow-hidden z-20">
                <button
                  onClick={() => { setViewType("周视图"); setShowDropdown(false) }}
                  className="block w-full px-[16px] py-[8px] text-left text-[13px] hover:bg-white/50 transition-colors"
                >
                  周视图
                </button>
                <button
                  onClick={() => { setViewType("档案图"); setShowDropdown(false) }}
                  className="block w-full px-[16px] py-[8px] text-left text-[13px] hover:bg-white/50 transition-colors"
                >
                  档案图
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 周视图矩阵或热力图 */}
        {viewType === "周视图" ? (
          <WeeklyMatrix weekDates={weekDates} records={weeklyRecords} />
        ) : (
          <Heatmap data={heatmapData} months={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]} />
        )}

        {/* 日志第一行日期 + 日历切换按钮 同行 */}
        <div className="flex items-center justify-between mb-[8px]">
          <h3 className="text-[16px] font-medium text-foreground">3月1日</h3>
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="p-[8px] glass-card rounded-[8px] hover:bg-white/80 transition-colors"
          >
            <Calendar className="w-[20px] h-[20px] text-primary" />
          </button>
        </div>

        {/* 月历视图 */}
        {showCalendar && (
          <MonthCalendar
            recordDates={calendarRecordDates}
            onSelectDate={(date) => console.log("Selected date:", date)}
          />
        )}

        {/* 日志列表（隐藏第一组标题，已在上方显示） */}
        <LogList logs={logGroups} firstGroupHideHeader />
      </div>

      {/* 添加科目弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-[16px] p-[24px] w-[300px] shadow-xl">
            <div className="flex items-center justify-between mb-[16px]">
              <h3 className="text-[16px] font-medium">添加科目</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-[24px] h-[24px] rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-[14px] h-[14px] text-gray-500" />
              </button>
            </div>

            <div className="space-y-[16px]">
              <div>
                <label className="block text-[13px] text-muted-foreground mb-[4px]">科目名称</label>
                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="例如：高等数学"
                  className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-[13px] text-muted-foreground mb-[4px]">开始时间</label>
                <input
                  type="date"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-[13px] text-muted-foreground mb-[4px]">结束时间</label>
                <input
                  type="date"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <button
              onClick={handleSubmitNewSubject}
              disabled={!newSubjectName.trim() || isSubmittingSubject}
              className="w-full mt-[24px] py-[12px] bg-primary text-white rounded-[8px] text-[13px] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmittingSubject ? "提交中..." : "确认添加"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
