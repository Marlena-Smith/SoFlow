"use client"

import { useState } from "react"
import { StatusBar } from "@/components/ui/status-bar"
import { HomeIndicator } from "@/components/ui/home-indicator"
import { BottomNav } from "@/components/bottom-nav"
import { HomePage } from "@/components/pages/home-page"
import { StudyLogPage } from "@/components/pages/study-log-page"
import { ProfilePage } from "@/components/pages/profile-page"

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "log" | "profile">("home")

  // 静态用户数据
  const userData = {
    name: "Lizz",
    studyDays: 22,
    recordCount: 55,
    motto: "超脱和追求时常是混在一起",
  }

  return (
    <div className="max-w-[375px] mx-auto h-screen bg-background flex flex-col overflow-hidden hide-scrollbar">
      {/* 顶部状态栏 - 44px */}
      <StatusBar />

      {/* 页面内容区域 */}
      <main className="flex-1 overflow-y-auto min-h-0 hide-scrollbar">
        {activeTab === "home" && (
          <HomePage userName={userData.name} studyDays={userData.studyDays} />
        )}
        {activeTab === "log" && <StudyLogPage />}
        {activeTab === "profile" && (
          <ProfilePage
            nickname={userData.name}
            motto={userData.motto}
            recordCount={userData.recordCount}
            studyDays={userData.studyDays}
          />
        )}
      </main>

      {/* 底部导航栏 - 24px，固定在底部 */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 底部主页指示器 - 34px，固定在底部 */}
      <HomeIndicator />
    </div>
  )
}
