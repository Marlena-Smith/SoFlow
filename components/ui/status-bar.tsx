"use client"

// 顶部状态栏 - 高度88px (移动端750px基准)
export function StatusBar() {
  return (
    <div className="h-[44px] w-full flex items-center justify-between px-[16px] bg-transparent">
      {/* 左侧时间 - 静态时间 */}
      <span className="text-[13px] font-medium text-foreground">9:41</span>
      
      {/* 右侧状态图标 */}
      <div className="flex items-center gap-[4px]">
        {/* 信号强度 */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" className="text-foreground">
          <rect x="0" y="7" width="3" height="4" rx="0.5" fill="currentColor"/>
          <rect x="4" y="5" width="3" height="6" rx="0.5" fill="currentColor"/>
          <rect x="8" y="3" width="3" height="8" rx="0.5" fill="currentColor"/>
          <rect x="12" y="0" width="3" height="11" rx="0.5" fill="currentColor"/>
        </svg>
        
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" className="text-foreground">
          <path d="M8 10.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="currentColor"/>
          <path d="M4.5 7a5 5 0 017 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M2 4a8 8 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        
        {/* 电池 */}
        <div className="flex items-center gap-[2px]">
          <div className="w-[22px] h-[11px] border border-foreground/50 rounded-[3px] p-[2px]">
            <div className="w-full h-full bg-foreground rounded-[1px]" />
          </div>
          <div className="w-[2px] h-[4px] bg-foreground/50 rounded-r-[1px]" />
        </div>
      </div>
    </div>
  )
}
