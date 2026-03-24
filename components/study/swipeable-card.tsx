"use client"

import { useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface StudyTask {
  id: string
  subject: string
  task: string
  color: string
}

interface SwipeableCardProps {
  tasks: StudyTask[]
  onSwipeLeft: (task: StudyTask) => void
  onSwipeRight: (task: StudyTask) => void
}

// 卡片高度最大120px (240px/2 移动端基准)
export function SwipeableCard({ tasks, onSwipeLeft, onSwipeRight }: SwipeableCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(null)
  const startX = useRef(0)

  const currentTask = tasks[currentIndex]
  const nextTask = tasks[(currentIndex + 1) % tasks.length]
  const thirdTask = tasks[(currentIndex + 2) % tasks.length]

  const handleDragStart = (clientX: number) => {
    startX.current = clientX
    setIsDragging(true)
  }

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return
    const diff = clientX - startX.current
    setDragX(diff)
  }

  const handleDragEnd = () => {
    if (!isDragging) return
    setIsDragging(false)

    if (dragX < -80) {
      setSwipeDirection("left")
      setTimeout(() => {
        onSwipeLeft(currentTask)
        setCurrentIndex((prev) => (prev + 1) % tasks.length)
        setSwipeDirection(null)
        setDragX(0)
      }, 300)
    } else if (dragX > 80) {
      setSwipeDirection("right")
      setTimeout(() => {
        onSwipeRight(currentTask)
        setCurrentIndex((prev) => (prev + 1) % tasks.length)
        setSwipeDirection(null)
        setDragX(0)
      }, 300)
    } else {
      setDragX(0)
    }
  }

  const getCardStyle = () => {
    if (swipeDirection) return {}
    return {
      transform: `translateX(${dragX}px) rotate(${dragX * 0.03}deg)`,
      transition: isDragging ? "none" : "transform 0.3s ease",
    }
  }

  const getHintOpacity = () => {
    if (dragX < -20) return Math.min(1, Math.abs(dragX) / 80)
    if (dragX > 20) return Math.min(1, dragX / 80)
    return 0
  }

  if (tasks.length === 0) return null

  return (
    <div className="relative h-[120px] mb-[16px] mt-[8px]">
      {/* 第三层卡片 (最底层) */}
      {thirdTask && tasks.length > 2 && (
        <div
          className="absolute inset-0 glass-card rounded-[16px] p-[16px]"
          style={{ 
            backgroundColor: `${thirdTask.color}15`,
            transform: "translate(8px, -8px)",
            zIndex: 1
          }}
        >
          <div className="inline-block px-[12px] py-[4px] bg-white/80 rounded-full text-[13px] font-medium">
            {thirdTask.subject}
          </div>
        </div>
      )}

      {/* 第二层卡片 */}
      {nextTask && tasks.length > 1 && (
        <div
          className="absolute inset-0 glass-card rounded-[16px] p-[16px]"
          style={{ 
            backgroundColor: `${nextTask.color}20`,
            transform: "translate(4px, -4px)",
            zIndex: 2
          }}
        >
          <div className="inline-block px-[12px] py-[4px] bg-white/80 rounded-full text-[13px] font-medium">
            {nextTask.subject}
          </div>
        </div>
      )}

      {/* 当前卡片 (最顶层) */}
      <div
        className={cn(
          "absolute inset-0 glass-card rounded-[16px] p-[16px] cursor-grab active:cursor-grabbing",
          swipeDirection === "left" && "swipe-left",
          swipeDirection === "right" && "swipe-right"
        )}
        style={{ 
          ...getCardStyle(),
          backgroundColor: `${currentTask.color}15`,
          zIndex: 3
        }}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* 左侧提示 */}
        <div 
          className="absolute left-[16px] top-1/2 -translate-y-1/2 bg-gray-800 text-white px-[12px] py-[8px] rounded-[8px] text-[11px] transition-opacity"
          style={{ opacity: dragX < -20 ? getHintOpacity() : 0 }}
        >
          等会儿再学
        </div>

        {/* 右侧提示 */}
        <div 
          className="absolute right-[16px] top-1/2 -translate-y-1/2 bg-primary text-white px-[12px] py-[8px] rounded-[8px] text-[11px] transition-opacity"
          style={{ opacity: dragX > 20 ? getHintOpacity() : 0 }}
        >
          开始学习！
        </div>

        <div className="flex flex-col h-full justify-between">
          <div 
            className="inline-block self-start px-[12px] py-[4px] bg-white/80 rounded-full text-[13px] font-medium shadow-sm"
          >
            {currentTask.subject}
          </div>
          <p className="text-center text-[16px] text-foreground/80">
            {currentTask.task}
          </p>
          <div className="flex justify-center gap-[16px]">
            <span className="text-[11px] text-muted-foreground">{"<"} 向左滑动跳过</span>
            <span className="text-[11px] text-muted-foreground">向右滑动开始 {">"}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
