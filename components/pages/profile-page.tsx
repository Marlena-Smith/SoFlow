"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, LogOut, X } from "lucide-react"

import { getMe, login, logout, register } from "@/lib/api/auth-client"
import type { AuthUser } from "@/types/auth"

interface ProfilePageProps {
  avatar?: string
  nickname: string
  motto: string
  recordCount: number
  studyDays: number
}

// 登录弹窗组件
function LoginModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: (user: AuthUser) => void }) {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nickname, setNickname] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canSubmit =
    email.trim().length > 0 &&
    password.length >= 8 &&
    (mode === "login" || nickname.trim().length > 0)

  const handleSubmit = async () => {
    if (!canSubmit || isSubmitting) return

    setIsSubmitting(true)
    setError("")

    try {
      const result =
        mode === "login"
          ? await login({ email, password })
          : await register({ email, password, nickname: nickname.trim() })

      onSuccess(result.user)
      onClose()
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "操作失败，请稍后重试")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "rgba(0,0,0,0.25)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative glass-card rounded-[20px] px-[24px] py-[32px] flex flex-col"
        style={{ width: 320, background: "rgba(255,255,255,0.88)", backdropFilter: "blur(20px)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-[14px] right-[14px] text-gray-400 hover:text-gray-600"
        >
          <X className="w-[18px] h-[18px]" />
        </button>

        <h2
          className="text-center mb-[20px]"
          style={{ fontSize: 16, fontWeight: 600, color: "#333", fontFamily: "'PingFang SC', '苹方', sans-serif" }}
        >
          {mode === "login" ? "邮箱登录" : "邮箱注册"}
        </h2>

        <div className="mb-[12px]">
          <input
            type="email"
            placeholder="请输入邮箱"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[10px] px-[14px] py-[10px] outline-none"
            style={{
              fontSize: 13,
              background: "rgba(240,245,250,0.9)",
              border: "1px solid rgba(200,220,240,0.6)",
              color: "#333",
              fontFamily: "'PingFang SC', '苹方', sans-serif",
            }}
          />
        </div>

        {mode === "register" && (
          <div className="mb-[12px]">
            <input
              type="text"
              placeholder="请输入昵称"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full rounded-[10px] px-[14px] py-[10px] outline-none"
              style={{
                fontSize: 13,
                background: "rgba(240,245,250,0.9)",
                border: "1px solid rgba(200,220,240,0.6)",
                color: "#333",
                fontFamily: "'PingFang SC', '苹方', sans-serif",
              }}
            />
          </div>
        )}

        <div className="mb-[16px]">
          <input
            type="password"
            placeholder="请输入密码（至少 8 位）"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-[10px] px-[14px] py-[10px] outline-none"
            style={{
              fontSize: 13,
              background: "rgba(240,245,250,0.9)",
              border: "1px solid rgba(200,220,240,0.6)",
              color: "#333",
              fontFamily: "'PingFang SC', '苹方', sans-serif",
            }}
          />
        </div>

        {error && (
          <p
            className="mb-[12px] text-center"
            style={{ fontSize: 12, color: "#e74c3c", fontFamily: "'PingFang SC', '苹方', sans-serif" }}
          >
            {error}
          </p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full rounded-[12px] py-[11px] transition-opacity"
          style={{
            fontSize: 14,
            fontWeight: 500,
            background: "rgba(52,152,219,0.85)",
            color: "#fff",
            fontFamily: "'PingFang SC', '苹方', sans-serif",
            opacity: canSubmit && !isSubmitting ? 1 : 0.5,
          }}
        >
          {isSubmitting ? "提交中..." : mode === "login" ? "登录" : "注册"}
        </button>

        <button
          onClick={() => {
            if (isSubmitting) return
            setMode(mode === "login" ? "register" : "login")
            setError("")
          }}
          className="mt-[12px] text-center"
          style={{
            fontSize: 12,
            color: "#3498db",
            fontFamily: "'PingFang SC', '苹方', sans-serif",
            background: "none",
            border: "none",
          }}
        >
          {mode === "login" ? "还没有账号？去注册" : "已有账号？去登录"}
        </button>
      </div>
    </div>
  )
}

// 版本更新弹窗
function VersionModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "rgba(0,0,0,0.25)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative glass-card rounded-[20px] px-[28px] py-[32px] flex flex-col items-center"
        style={{ width: 280, background: "rgba(255,255,255,0.90)", backdropFilter: "blur(20px)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-[14px] right-[14px] text-gray-400 hover:text-gray-600"
        >
          <X className="w-[18px] h-[18px]" />
        </button>
        <h2
          className="mb-[20px]"
          style={{ fontSize: 16, fontWeight: 600, color: "#333", fontFamily: "'PingFang SC', '苹方', sans-serif" }}
        >
          版本更新
        </h2>
        <p
          style={{ fontSize: 14, fontWeight: 400, color: "#888", fontFamily: "'PingFang SC', '苹方', sans-serif" }}
        >
          暂无更新版本
        </p>
        <button
          onClick={onClose}
          className="mt-[24px] rounded-[10px] px-[32px] py-[8px]"
          style={{
            fontSize: 13,
            background: "rgba(52,152,219,0.12)",
            color: "#3498db",
            border: "1px solid rgba(52,152,219,0.25)",
            fontFamily: "'PingFang SC', '苹方', sans-serif",
          }}
        >
          好的
        </button>
      </div>
    </div>
  )
}

// 用户反馈弹窗
function FeedbackModal({ onClose }: { onClose: () => void }) {
  const [text, setText] = useState("")

  const handleSubmit = () => {
    if (!text.trim()) return
    console.log("用户反馈:", text)
    setText("")
    onClose()
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "rgba(0,0,0,0.25)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative glass-card rounded-[20px] px-[24px] py-[28px] flex flex-col"
        style={{ width: 300, background: "rgba(255,255,255,0.90)", backdropFilter: "blur(20px)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-[14px] right-[14px] text-gray-400 hover:text-gray-600"
        >
          <X className="w-[18px] h-[18px]" />
        </button>
        <h2
          className="mb-[16px]"
          style={{ fontSize: 16, fontWeight: 600, color: "#333", fontFamily: "'PingFang SC', '苹方', sans-serif" }}
        >
          用户反馈中心
        </h2>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="想对我们说些什么呢"
          rows={5}
          className="w-full rounded-[12px] px-[14px] py-[12px] outline-none resize-none"
          style={{
            fontSize: 13,
            fontWeight: 400,
            color: "#333",
            fontFamily: "'PingFang SC', '苹方', sans-serif",
            background: "rgba(240,245,250,0.9)",
            border: "1px solid rgba(200,220,240,0.6)",
          }}
        />
        <button
          onClick={handleSubmit}
          className="w-full mt-[16px] rounded-[12px] py-[10px] transition-opacity"
          style={{
            fontSize: 14,
            fontWeight: 500,
            background: "rgba(52,152,219,0.85)",
            color: "#fff",
            fontFamily: "'PingFang SC', '苹方', sans-serif",
            opacity: text.trim() ? 1 : 0.45,
          }}
        >
          提交反馈
        </button>
      </div>
    </div>
  )
}

export function ProfilePage({
  nickname,
  motto,
  recordCount,
  studyDays,
}: ProfilePageProps) {
  const [showLogin, setShowLogin] = useState(false)
  const [showVersion, setShowVersion] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    let ignore = false

    getMe()
      .then((user) => {
        if (!ignore) setCurrentUser(user)
      })
      .catch(() => {
        if (!ignore) setCurrentUser(null)
      })

    return () => {
      ignore = true
    }
  }, [])

  const displayNickname = currentUser?.nickname ?? nickname
  const displayMotto = currentUser?.motto ?? motto

  const handleLogout = async () => {
    await logout()
    setCurrentUser(null)
  }

  // 三个圆的相对偏移（以圆2为锚点）
  // 圆1: x=-107, y=360  圆2: x=92, y=490  圆3: x=-17, y=565
  // 以圆2的圆心为原点，各圆相对偏移：
  // 圆1相对圆2: dx = -107-92 = -199,  dy = 360-490 = -130
  // 圆3相对圆2: dx = -17-92  = -109,  dy = 565-490 = +75
  // 圆2圆心放在容器垂直居中处，用CSS transform实现。

  return (
    <div className="flex flex-col h-full">
      {/* 标题栏 */}
      <div className="h-[44px] flex items-center justify-between px-[16px]">
        <button className="p-[8px] -ml-[8px]">
          <ChevronLeft className="w-[24px] h-[24px] text-foreground" />
        </button>
        <h1 className="text-[16px] font-medium text-foreground">我的</h1>
        <div className="w-[40px]" />
      </div>

      {/* 主体容器 */}
      <div className="flex-1 relative overflow-hidden">

        {/*
          ── 三圆组合装饰（集中在页面中下部分）──
          参照图片：黄圆最大居中偏右，紫圆左上，粉圆左下交叠
          所有圆锚在页面下半：bottom 定位，强模糊，透明度≤50%
        */}

        {/* 圆1 — 紫 #E1BEE7，左上，最大，zIndex:1 */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: 220, height: 220,
            left: -50,
            bottom: 90,
            borderRadius: "50%",
            background: "rgba(225,190,231,0.48)",
            filter: "blur(44px)",
            zIndex: 1,
          }}
        />

        {/* 圆2 — 黄 #FFF176，中心偏右，最亮最大，zIndex:2 */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: 200, height: 200,
            right: -20,
            bottom: 110,
            borderRadius: "50%",
            background: "rgba(255,241,118,0.50)",
            filter: "blur(40px)",
            zIndex: 2,
          }}
        />

        {/* 圆3 — 粉 #F8BBD0，左下，与紫圆交叠，zIndex:3 */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: 170, height: 170,
            left: 10,
            bottom: 30,
            borderRadius: "50%",
            background: "rgba(248,187,208,0.48)",
            filter: "blur(38px)",
            zIndex: 3,
          }}
        />

        {/* "去遇见更好的自己" — 三圆中央偏下，zIndex:10 */}
        <div
          className="absolute w-full flex justify-center pointer-events-none"
          style={{
            bottom: 90,
            zIndex: 10,
          }}
        >
          <p
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: "rgba(100,140,170,0.50)",
              fontFamily: "'PingFang SC', '苹方', sans-serif",
              letterSpacing: "0.06em",
            }}
          >
            去遇见更好的自己
          </p>
        </div>

        {/* 页面内容，zIndex:10 */}
        <div className="relative overflow-y-auto hide-scrollbar h-full px-[16px]" style={{ zIndex: 10 }}>
          {/* 头像 + 昵称 + motto */}
          <div className="flex flex-col items-center pt-[24px] pb-[16px]">
            <div
              className="rounded-full bg-white/80 shadow-lg mb-[12px]"
              style={{ width: 100, height: 100 }}
            />
            <h2
              className="mb-[6px]"
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: "#333333",
                fontFamily: "'PingFang SC', '苹方', sans-serif",
              }}
            >
              {displayNickname}
            </h2>
            <p
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: "#7f8c8d",
                fontFamily: "'PingFang SC', '苹方', sans-serif",
              }}
            >
              {displayMotto}
            </p>
          </div>

          {/* 统计数据：两张卡片横排 */}
          <div className="flex justify-center gap-[0px] mb-[24px]">
            <div
              className="glass-card flex flex-col items-center justify-center border border-white/40"
              style={{ width: 150, height: 60, borderRadius: "4px 0 0 4px" }}
            >
              <span style={{ fontSize: 16, fontWeight: 400, color: "#333333", fontFamily: "'PingFang SC', '苹方', sans-serif" }}>
                {recordCount}
              </span>
              <span style={{ fontSize: 14, fontWeight: 400, color: "#7f8c8d", fontFamily: "'PingFang SC', '苹方', sans-serif", marginTop: 2 }}>
                记录条数
              </span>
            </div>
            <div className="w-[1px] bg-white/40 self-stretch" />
            <div
              className="glass-card flex flex-col items-center justify-center border border-white/40"
              style={{ width: 150, height: 60, borderRadius: "0 4px 4px 0" }}
            >
              <span style={{ fontSize: 16, fontWeight: 400, color: "#333333", fontFamily: "'PingFang SC', '苹方', sans-serif" }}>
                {studyDays}
              </span>
              <span style={{ fontSize: 14, fontWeight: 400, color: "#7f8c8d", fontFamily: "'PingFang SC', '苹方', sans-serif", marginTop: 2 }}>
                学习天数
              </span>
            </div>
          </div>

          {/* 关于部分 */}
          <div className="mb-[16px]">
            <h3
              className="mb-[8px]"
              style={{ fontSize: 14, fontWeight: 500, color: "#333333" }}
            >
              关于
            </h3>
            <div className="glass-card rounded-[4px] overflow-hidden">
              <button
                onClick={() => setShowVersion(true)}
                className="w-full flex items-center justify-between px-[16px] py-[8px] hover:bg-white/30 transition-colors border-b border-white/20"
              >
                <span style={{ fontSize: 13, color: "#3498db" }}>版本更新</span>
                <ChevronRight className="w-[16px] h-[16px] text-muted-foreground" />
              </button>
              <button
                onClick={() => setShowFeedback(true)}
                className="w-full flex items-center justify-between px-[16px] py-[8px] hover:bg-white/30 transition-colors"
              >
                <span style={{ fontSize: 13, color: "#555" }}>用户反馈中心</span>
                <ChevronRight className="w-[16px] h-[16px] text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* 登录账号 */}
          <div className="flex justify-center">
            {currentUser ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-[4px]"
                style={{
                  fontSize: 13,
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "#888",
                  fontFamily: "'PingFang SC', '苹方', sans-serif",
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                <LogOut className="w-[14px] h-[14px]" />
                退出登录
              </button>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                style={{
                  fontSize: 13,
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "#888",
                  fontFamily: "'PingFang SC', '苹方', sans-serif",
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                登录账号
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 登录弹窗 */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={(user) => setCurrentUser(user)}
        />
      )}
      {/* 版本更新弹窗 */}
      {showVersion && <VersionModal onClose={() => setShowVersion(false)} />}
      {/* 用户反馈弹窗 */}
      {showFeedback && <FeedbackModal onClose={() => setShowFeedback(false)} />}
    </div>
  )
}
