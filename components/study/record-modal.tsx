"use client"

import { useState } from "react"
import { Mic, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface RecordModalProps {
  isOpen: boolean
  subjectName?: string
  onClose: () => void
  onSubmit: (content: string) => void
}

export function RecordModal({ isOpen, subjectName, onClose, onSubmit }: RecordModalProps) {
  const [content, setContent] = useState("")
  const [isRecording, setIsRecording] = useState(false)

  const handleSubmit = () => {
    if (content.trim()) {
      onSubmit(content)
      setContent("")
      onClose()
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
  }

  if (!isOpen) return null

  return (
    <>
      {/* 背景遮罩 */}
      <div 
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      
      {/* 弹窗 */}
      <div className="fixed left-[16px] right-[16px] bottom-[120px] z-50 animate-in slide-in-from-bottom-4 duration-300">
        <div className="glass-card rounded-[16px] p-[16px] shadow-xl">
          <div className="flex items-center justify-between mb-[12px]">
            <span className="text-[13px] font-medium text-muted-foreground">
              {subjectName ? `记录 ${subjectName}` : "写下今天的新收获"}
            </span>
            <button
              onClick={onClose}
              className="p-[4px] rounded-full hover:bg-white/50 transition-colors"
            >
              <X className="w-[16px] h-[16px] text-muted-foreground" />
            </button>
          </div>
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="写下今天的新收获"
            className="w-full h-[120px] p-[12px] bg-white/80 rounded-[12px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 text-[16px] text-foreground placeholder:text-muted-foreground"
          />
          
          <div className="flex items-center justify-between mt-[12px]">
            <button
              onClick={handleSubmit}
              className="px-[16px] py-[8px] bg-primary text-white rounded-[8px] text-[13px] font-medium hover:bg-primary/90 transition-colors"
            >
              保存
            </button>
            
            <button
              onClick={toggleRecording}
              className={cn(
                "p-[12px] rounded-full transition-all",
                isRecording 
                  ? "bg-red-500 text-white animate-pulse" 
                  : "bg-white/80 text-muted-foreground hover:bg-white"
              )}
            >
              <Mic className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
