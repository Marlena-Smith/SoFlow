"use client"

// 底部主页指示器 - 高度68px (移动端750px基准，实际34px)
export function HomeIndicator() {
  return (
    <div className="h-[34px] w-full flex items-end justify-center pb-[8px] bg-transparent">
      <div className="w-[134px] h-[5px] bg-black rounded-full" />
    </div>
  )
}
