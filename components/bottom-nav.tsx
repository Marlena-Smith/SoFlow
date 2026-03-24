"use client"

import { Home, BookOpen, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface BottomNavProps {
  activeTab: "home" | "log" | "profile"
  onTabChange: (tab: "home" | "log" | "profile") => void
}

// 底部菜单栏高度 98px (移动端750px基准，实际49px)，图标大小 40px (实际20px)
export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "home" as const, label: "首页", icon: Home },
    { id: "log" as const, label: "日志", icon: BookOpen },
    { id: "profile" as const, label: "我的", icon: User },
  ]

  return (
    <nav className="h-[49px] bg-white/70 backdrop-blur-sm border-t border-white/30 shrink-0">
      <div className="flex items-center justify-around h-full">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-[4px] h-full px-[24px] transition-all duration-200",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Icon className={cn("w-[20px] h-[20px]", isActive && "stroke-[2.5px]")} />
              <span className="text-[11px] font-medium">{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-[4px] w-[32px] h-[2px] bg-primary rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
