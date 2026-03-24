"use client"

import { useState } from "react"
import { SwipeableCard } from "@/components/study/swipeable-card"
import { SubjectGrid } from "@/components/study/subject-grid"
import { RecordModal } from "@/components/study/record-modal"
import { Plus, X, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const DEMO_TASKS = [
  { id: "1", subject: "微积分", task: "习题40-44页", color: "#3498db" },
  { id: "2", subject: "python", task: "网课两节，搞懂字典和列表", color: "#27ae60" },
  { id: "3", subject: "阅读", task: "《呼啸山庄》第二至三章", color: "#e74c3c" },
]

const DEMO_SUBJECTS = [
  { id: "1", name: "大物", color: "#9b59b6", icon: "⚛️" },
  { id: "2", name: "微积分", color: "#3498db", icon: "∫" },
  { id: "3", name: "python", color: "#27ae60", icon: "🐍" },
  { id: "4", name: "英语", color: "#f39c12", icon: "🔤" },
  { id: "5", name: "阅读", color: "#e74c3c", icon: "📚" },
]

interface HomePageProps {
  userName: string
  studyDays: number
}

// ── 打星弹窗 ────────────────────────────────────────────────
function RatingSheet({ onRate }: { onRate: (stars: number) => void }) {
  const [hovered, setHovered] = useState(0)
  const [selected, setSelected] = useState(0)

  const handleSelect = (star: number) => {
    setSelected(star)
    setTimeout(() => onRate(star), 300)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" />
      <div className="fixed left-0 right-0 bottom-0 z-50 animate-in slide-in-from-bottom-4 duration-300"
           style={{ maxWidth: 375, margin: "0 auto" }}>
        <div
          className="glass-card rounded-t-[24px] px-[24px] pt-[24px] pb-[36px] shadow-2xl"
          style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)" }}
        >
          <p
            className="text-center mb-[24px]"
            style={{ fontSize: 16, fontWeight: 600, color: "#333", fontFamily: "'PingFang SC','苹方',sans-serif" }}
          >
            为今天的学习任务强度打星吧！
          </p>
          <div className="flex justify-center gap-[16px]">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => handleSelect(star)}
                className="transition-transform active:scale-125"
              >
                <Star
                  className="w-[36px] h-[36px] transition-colors duration-150"
                  style={{
                    fill: star <= (hovered || selected) ? "#f39c12" : "none",
                    stroke: star <= (hovered || selected) ? "#f39c12" : "#ccc",
                  }}
                />
              </button>
            ))}
          </div>
          <p
            className="text-center mt-[16px]"
            style={{ fontSize: 11, color: "#aaa", fontFamily: "'PingFang SC','苹方',sans-serif" }}
          >
            点击星星完成评分
          </p>
        </div>
      </div>
    </>
  )
}

// ── 明日任务弹窗 ──────────────────────────────────────────────
function TomorrowSheet({
  subjects,
  onClose,
  onAddSubjectRequest,
}: {
  subjects: typeof DEMO_SUBJECTS
  onClose: () => void
  onAddSubjectRequest: () => void
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [taskContent, setTaskContent] = useState("")

  const toggleSubject = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const handleConfirm = () => {
    const chosen = subjects.filter((s) => selectedIds.includes(s.id))
    console.log("明日任务:", { subjects: chosen, content: taskContent })
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div
        className="fixed left-0 right-0 bottom-0 z-50 animate-in slide-in-from-bottom-4 duration-300"
        style={{ maxWidth: 375, margin: "0 auto" }}
      >
        <div
          className="glass-card rounded-t-[24px] px-[24px] pt-[24px] pb-[36px] shadow-2xl"
          style={{ background: "rgba(255,255,255,0.94)", backdropFilter: "blur(20px)" }}
        >
          {/* 标题行 */}
          <div className="flex items-center justify-between mb-[16px]">
            <p
              style={{ fontSize: 16, fontWeight: 600, color: "#333", fontFamily: "'PingFang SC','苹方',sans-serif" }}
            >
              明天要做这些……
            </p>
            <button
              onClick={onClose}
              className="w-[24px] h-[24px] rounded-full bg-gray-100 flex items-center justify-center"
            >
              <X className="w-[14px] h-[14px] text-gray-500" />
            </button>
          </div>

          {/* 科目小方格 */}
          <div className="flex flex-wrap gap-[8px] mb-[16px]">
            {subjects.map((subject) => {
              const isSelected = selectedIds.includes(subject.id)
              return (
                <button
                  key={subject.id}
                  onClick={() => toggleSubject(subject.id)}
                  className="flex items-center gap-[4px] px-[12px] py-[8px] rounded-[10px] transition-all duration-150"
                  style={{
                    fontSize: 13,
                    fontFamily: "'PingFang SC','苹方',sans-serif",
                    color: "#333",
                    background: isSelected ? `${subject.color}18` : "rgba(240,244,248,0.9)",
                    border: isSelected ? `2px solid #B7DB93` : "2px solid transparent",
                    fontWeight: isSelected ? 500 : 400,
                  }}
                >
                  <span style={{ fontSize: 13 }}>{subject.icon}</span>
                  <span>{subject.name}</span>
                </button>
              )
            })}

            {/* 添加科目按钮 */}
            <button
              onClick={onAddSubjectRequest}
              className="flex items-center gap-[4px] px-[12px] py-[8px] rounded-[10px] transition-colors"
              style={{
                fontSize: 13,
                fontFamily: "'PingFang SC','苹方',sans-serif",
                color: "#aaa",
                background: "rgba(240,244,248,0.9)",
                border: "2px dashed #ddd",
              }}
            >
              <Plus className="w-[13px] h-[13px]" />
              <span>添加</span>
            </button>
          </div>

          {/* 学习内容输入框 */}
          <textarea
            value={taskContent}
            onChange={(e) => setTaskContent(e.target.value)}
            placeholder="学习内容"
            rows={3}
            className="w-full rounded-[12px] px-[14px] py-[12px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
            style={{
              fontSize: 13,
              fontFamily: "'PingFang SC','苹方',sans-serif",
              color: "#333",
              background: "rgba(240,245,250,0.9)",
              border: "1px solid rgba(200,220,240,0.5)",
            }}
          />
          <p
            className="mt-[4px]"
            style={{
              fontSize: 11,
              color: "#aaa",
              fontFamily: "'PingFang SC','苹方',sans-serif",
            }}
          >
            回车提行可输入多个科目内容（记得按顺序哦）
          </p>

          {/* 确认按钮 */}
          <button
            onClick={handleConfirm}
            className="w-full mt-[16px] rounded-[12px] py-[12px] transition-opacity"
            style={{
              fontSize: 13,
              fontWeight: 500,
              fontFamily: "'PingFang SC','苹方',sans-serif",
              background: "rgba(52,152,219,0.85)",
              color: "#fff",
              opacity: selectedIds.length > 0 ? 1 : 0.45,
            }}
          >
            确认明日计划
          </button>
        </div>
      </div>
    </>
  )
}

// ── 添加科目弹窗（复用 subject-grid 逻辑）────────────────────
function AddSubjectModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (name: string, startTime: string, endTime: string) => void
}) {
  const [name, setName] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")

  const handleSubmit = () => {
    if (name.trim()) {
      onSubmit(name, startTime, endTime)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-[16px] p-[24px] w-[300px] shadow-xl">
        <div className="flex items-center justify-between mb-[16px]">
          <h3
            style={{ fontSize: 16, fontFamily: "'PingFang SC','苹方',sans-serif", fontWeight: 600, color: "#333" }}
          >
            添加科目
          </h3>
          <button
            onClick={onClose}
            className="w-[24px] h-[24px] rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X className="w-[14px] h-[14px] text-gray-500" />
          </button>
        </div>

        <div className="space-y-[16px]">
          <div>
            <label className="block mb-[4px]" style={{ fontSize: 13, color: "#888", fontFamily: "'PingFang SC','苹方',sans-serif" }}>科目名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：高等数学"
              className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30"
              style={{ fontSize: 13, fontFamily: "'PingFang SC','苹方',sans-serif" }}
            />
          </div>
          <div>
            <label className="block mb-[4px]" style={{ fontSize: 13, color: "#888", fontFamily: "'PingFang SC','苹方',sans-serif" }}>开始时间</label>
            <input
              type="date"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30"
              style={{ fontSize: 13, fontFamily: "'PingFang SC','苹方',sans-serif" }}
            />
          </div>
          <div>
            <label className="block mb-[4px]" style={{ fontSize: 13, color: "#888", fontFamily: "'PingFang SC','苹方',sans-serif" }}>结束时间</label>
            <input
              type="date"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-[12px] py-[8px] rounded-[8px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30"
              style={{ fontSize: 13, fontFamily: "'PingFang SC','苹方',sans-serif" }}
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!name.trim()}
          className="w-full mt-[24px] py-[12px] bg-primary text-white rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ fontSize: 13, fontWeight: 500, fontFamily: "'PingFang SC','苹方',sans-serif" }}
        >
          确认添加
        </button>
      </div>
    </div>
  )
}

// ── 主页面 ────────────────────────────────────────────────────
export function HomePage({ userName, studyDays }: HomePageProps) {
  const [tasks, setTasks] = useState(DEMO_TASKS)
  const [subjects, setSubjects] = useState(DEMO_SUBJECTS)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>()
  const [isStudying, setIsStudying] = useState(false)
  const [currentStudySubject, setCurrentStudySubject] = useState<string | null>(null)

  // 打星 & 明日任务弹窗状态
  const [showRating, setShowRating] = useState(false)
  const [showTomorrow, setShowTomorrow] = useState(false)
  const [showAddSubjectInTomorrow, setShowAddSubjectInTomorrow] = useState(false)

  const dateStr = "2026年3月9日"
  const greeting = "早上好"

  const handleSwipeLeft = (task: typeof DEMO_TASKS[0]) => {
    setTasks(prev => {
      const filtered = prev.filter(t => t.id !== task.id)
      return [...filtered, task]
    })
  }

  const handleSwipeRight = (task: typeof DEMO_TASKS[0]) => {
    setIsStudying(true)
    setCurrentStudySubject(task.subject)
  }

  const handleStopStudying = () => {
    setIsStudying(false)
    setCurrentStudySubject(null)
  }

  const handleAddRecord = (subject: typeof DEMO_SUBJECTS[0]) => {
    if (isStudying && currentStudySubject === subject.name) {
      setIsStudying(false)
      setCurrentStudySubject(null)
    }
    setSelectedSubject(subject.name)
    setIsModalOpen(true)
  }

  // 记录弹窗提交后 → 打星弹窗
  const handleSaveRecord = (content: string) => {
    console.log("Saving record:", { subject: selectedSubject, content })
    setIsModalOpen(false)
    setSelectedSubject(undefined)
    setShowRating(true)
  }

  // 打星后 → 关闭弹窗，不再跳明日任务
  const handleRate = (stars: number) => {
    console.log("Rating:", stars)
    setShowRating(false)
  }

  const handleAddSubjectFromTomorrow = (name: string, startTime: string, endTime: string) => {
    const newId = String(subjects.length + 1)
    const colors = ["#9b59b6", "#3498db", "#27ae60", "#f39c12", "#e74c3c", "#16a085"]
    setSubjects(prev => [...prev, {
      id: newId,
      name,
      color: colors[prev.length % colors.length],
      icon: "📖",
    }])
    console.log("Added subject from tomorrow modal:", { name, startTime })
  }

  return (
    <div className="flex flex-col h-full px-[16px] pt-[8px]">
      {/* 头부 区域 */}
      <div className="flex items-start justify-between mb-[16px]">
        <div className="flex-1">
          <p className="text-[13px] text-primary font-medium">{dateStr}</p>
          <h1 className="text-[24px] font-medium mt-[4px] text-foreground">
            {greeting}，{userName}
          </h1>
          {!isStudying && (
            <p className="text-[13px] text-muted-foreground mt-[8px]">今天的学习从哪里开始呢~</p>
          )}
          {isStudying && currentStudySubject && (
            <button
              onClick={handleStopStudying}
              className="mt-[8px] px-[16px] py-[8px] bg-white/40 backdrop-blur-sm border border-white/30 rounded-[8px] transition-all hover:bg-white/60"
            >
              <span className="text-[13px] text-primary font-medium">正在学习 {currentStudySubject}...</span>
            </button>
          )}
        </div>

        <div className="flex flex-col items-center ml-[16px]">
          <div className="w-[56px] h-[56px] rounded-full border-2 border-primary/30 flex items-center justify-center glass-card">
            <span className="text-[24px] font-bold text-primary">{studyDays}</span>
          </div>
          <span className="text-[11px] text-muted-foreground mt-[4px]">坚持学习天数</span>
        </div>
      </div>

      {/* 可滑动任务卡片 + 右下角规划按钮 */}
      <div className="relative">
        <SwipeableCard
          tasks={tasks}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
        />
        {/* 右下角圆形"+"按钮，进入明日任务规划弹窗 */}
        <button
          onClick={() => setShowTomorrow(true)}
          className="absolute bottom-[24px] right-[16px] z-10 flex items-center justify-center rounded-full shadow-md transition-transform active:scale-95"
          style={{
            width: 28,
            height: 28,
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(8px)",
            border: "1.5px solid rgba(52,152,219,0.25)",
          }}
          aria-label="规划明日任务"
        >
          <Plus className="w-[14px] h-[14px] text-primary" />
        </button>
      </div>

      {/* 科目网格 */}
      <div className="flex-1 overflow-y-auto hide-scrollbar pb-[16px] mt-[24px]">
        <SubjectGrid
          subjects={subjects}
          onAddRecord={handleAddRecord}
          onAddSubject={(name, startTime, endTime) => {
            const newId = String(subjects.length + 1)
            const colors = ["#9b59b6", "#3498db", "#27ae60", "#f39c12", "#e74c3c", "#16a085"]
            setSubjects(prev => [...prev, {
              id: newId,
              name,
              color: colors[prev.length % colors.length],
              icon: "📖",
            }])
          }}
          dimmed={isModalOpen}
          studyingSubject={currentStudySubject}
        />
      </div>

      {/* 记录弹窗 */}
      <RecordModal
        isOpen={isModalOpen}
        subjectName={selectedSubject}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedSubject(undefined)
        }}
        onSubmit={handleSaveRecord}
      />

      {/* 打星弹窗 */}
      {showRating && <RatingSheet onRate={handleRate} />}

      {/* 明日任务弹窗 */}
      {showTomorrow && (
        <TomorrowSheet
          subjects={subjects}
          onClose={() => setShowTomorrow(false)}
          onAddSubjectRequest={() => setShowAddSubjectInTomorrow(true)}
        />
      )}

      {/* 明日任务弹窗内的添加科目弹窗 */}
      {showAddSubjectInTomorrow && (
        <AddSubjectModal
          onClose={() => setShowAddSubjectInTomorrow(false)}
          onSubmit={handleAddSubjectFromTomorrow}
        />
      )}
    </div>
  )
}
