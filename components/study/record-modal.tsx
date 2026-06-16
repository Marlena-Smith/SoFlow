"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { createStudyLog } from "@/lib/api/study-logs-client"

interface RecordModalProps {
  isOpen: boolean
  subjectId?: string
  subjectName?: string
  onClose: () => void
  onSaved: () => void
}

export function RecordModal({ isOpen, subjectId, subjectName, onClose, onSaved }: RecordModalProps) {
  const [note, setNote] = useState("")
  const [durationMinutes, setDurationMinutes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const canSubmit = subjectId && Number(durationMinutes) > 0

  const handleSubmit = async () => {
    if (!canSubmit || isSubmitting || !subjectId) return

    setIsSubmitting(true)
    setError("")

    try {
      await createStudyLog({
        subjectId,
        date: new Date().toISOString(),
        durationMinutes: Number(durationMinutes),
        note: note.trim() || null,
        source: "manual",
      })

      setNote("")
      setDurationMinutes("")
      onSaved()
      onClose()
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "保存失败")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      <div className="fixed left-[16px] right-[16px] bottom-[120px] z-50 animate-in slide-in-from-bottom-4 duration-300">
        <div className="glass-card rounded-[16px] p-[16px] shadow-xl">
          <div className="flex items-center justify-between mb-[12px]">
            <span className="text-[13px] font-medium text-muted-foreground">
              {subjectName ? `记录 ${subjectName}` : "添加学习记录"}
            </span>
            <button
              onClick={onClose}
              className="p-[4px] rounded-full hover:bg-white/50 transition-colors"
            >
              <X className="w-[16px] h-[16px] text-muted-foreground" />
            </button>
          </div>

          <div className="mb-[12px]">
            <input
              type="number"
              min={1}
              max={1440}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              placeholder="学习时长（分钟）"
              className="w-full p-[12px] bg-white/80 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary/30 text-[14px] text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="写下今天的新收获（选填）"
            className="w-full h-[100px] p-[12px] bg-white/80 rounded-[12px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 text-[14px] text-foreground placeholder:text-muted-foreground"
          />

          {error && (
            <p className="mt-[8px] text-center text-[12px]" style={{ color: "#e74c3c" }}>
              {error}
            </p>
          )}

          <div className="flex items-center justify-between mt-[12px]">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className="px-[16px] py-[8px] bg-primary text-white rounded-[8px] text-[13px] font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "保存中..." : "保存"}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
