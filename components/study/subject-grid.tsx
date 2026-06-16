"use client"

import { useState } from "react"
import { Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { createSubject, type SubjectItem } from "@/lib/api/subjects-client"

interface SubjectGridProps {
  subjects: SubjectItem[]
  onAddRecord: (subject: SubjectItem) => void
  onSubjectCreated: (subject: SubjectItem) => void
  dimmed?: boolean
  studyingSubject?: string | null
}

export function SubjectGrid({ subjects, onAddRecord, onSubjectCreated, dimmed, studyingSubject }: SubjectGridProps) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [newSubjectName, setNewSubjectName] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitNewSubject = async () => {
    if (!newSubjectName.trim() || isSubmitting) return

    setIsSubmitting(true)

    try {
      const subject = await createSubject({
        name: newSubjectName.trim(),
        startDate: startTime ? new Date(startTime).toISOString() : null,
        endDate: endTime ? new Date(endTime).toISOString() : null,
      })

      onSubjectCreated(subject)
      setNewSubjectName("")
      setStartTime("")
      setEndTime("")
      setShowAddModal(false)
    } catch (error) {
      console.error("创建科目失败:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className={cn(
        "grid grid-cols-2 gap-x-[12px] gap-y-[16px] transition-opacity duration-300",
        dimmed && "opacity-40 pointer-events-none"
      )}>
        {subjects.map((subject) => {
          const isStudying = studyingSubject === subject.name
          return (
            <div
              key={subject.id}
              className={cn(
                "relative glass-card rounded-[16px] overflow-hidden",
                isStudying && "ring-2 ring-primary"
              )}
              style={{
                backgroundColor: `${subject.color ?? "#3498db"}30`,
                width: "150px",
                height: "100px"
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[16px] mb-[8px]">{subject.icon ?? "📖"}</span>
                <span className="text-[16px] font-medium text-foreground">{subject.name}</span>
              </div>
              <button
                onClick={() => onAddRecord(subject)}
                className={cn(
                  "absolute top-[8px] right-[8px] w-[28px] h-[28px] rounded-full flex items-center justify-center shadow-md transition-colors",
                  isStudying
                    ? "bg-primary text-white"
                    : "bg-white/80 hover:bg-white"
                )}
              >
                <Plus className={cn("w-[14px] h-[14px]", isStudying ? "text-white" : "text-muted-foreground")} />
              </button>
            </div>
          )
        })}

        <button
          onClick={() => setShowAddModal(true)}
          className="neu-button rounded-[16px] flex items-center justify-center shadow-lg"
          style={{
            width: "150px",
            height: "100px"
          }}
        >
          <Plus className="w-[32px] h-[32px] text-primary" />
        </button>
      </div>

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
              disabled={!newSubjectName.trim() || isSubmitting}
              className="w-full mt-[24px] py-[12px] bg-primary text-white rounded-[8px] text-[13px] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "提交中..." : "确认添加"}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
