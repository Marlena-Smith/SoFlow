# SoFlow 移动端 Web App 技术路径与阶段排期

## 二、推荐技术路径

面向目标：将当前 `SoFlow` 演进为可上线的移动端 Web App，并逐步补齐后端能力。

### 1. 前端
- 保留当前 `Next.js` 架构（App Router）
- 延续现有组件体系，重点改造为移动端优先体验
- 增加 `PWA` 能力，用于主屏安装、启动页、基础离线能力

### 2. 后端
建议二选一：

#### 方案 A：快速上线型
- `Next.js Route Handlers`
- `Prisma`
- `PostgreSQL`

适用场景：
- 当前以快速验证产品为主
- 前后端由同一人或小团队维护
- 希望减少工程复杂度

#### 方案 B：可扩展型
- 独立后端服务：`NestJS` 或 `FastAPI`
- `PostgreSQL`

适用场景：
- 后续业务复杂度会持续上升
- 未来可能接入更多客户端或第三方系统
- 希望前后端职责边界更清晰

### 3. 认证与安全
- 认证方案：JWT（唯一方案，不使用 Session）
- 基础能力建议包含：
  - 登录态管理
  - 接口鉴权
  - 输入校验
  - 基础限流

### 4. 数据层
- ORM：`Prisma`
- 数据库：`PostgreSQL`
- 建议优先建立的核心实体：
  - `User`
  - `Subject`
  - `StudyLog`
  - `DailySummary`

### 5. 存储与部署
- 对象存储（可选）：阿里云 OSS / Cloudflare R2
- 前端部署：`Vercel` / `Cloudflare Pages`
- 后端与数据库部署：`Railway` / `Render` / `Supabase` / 阿里云

### 6. 移动端增强
- `PWA`：支持安装到主屏
- 离线缓存：对静态资源和部分页面做基础缓存
- 启动页与图标：统一品牌体验

---

## 三、分阶段排期建议

建议按 **8~10 周** 的节奏推进，优先实现“先可用，再可运营”。

### Phase 0：项目梳理与技术定版（3~5 天）

目标：明确边界，避免后续返工。

#### 任务
- 明确本期 MVP 功能边界
- 确定后端方案与数据库选型
- 统一代码规范（ESLint / Prettier / 提交规范）
- 区分开发、测试、生产环境
- 形成接口和数据模型初稿

#### 产出
- 技术方案文档
- 里程碑计划
- 数据模型初稿
- 环境配置约定

---

### Phase 1：前端移动化改造（1~2 周）

目标：把当前前端体验调整为真正适合手机使用的 Web App。

#### 任务
- 统一移动端布局规范
  - 以 375 宽度设计基准为参考
  - 增加安全区适配
- 交互改造
  - 统一滚动区域策略
  - 优化弹窗、抽屉、底部操作面板在手机上的体验
- 表单体验优化
  - 输入框、日期选择、键盘弹起后的可视区域处理
- 视觉与组件收敛
  - 提炼稳定的页面模板与常用模块

#### 验收标准
- 主流 iPhone / Android 浏览器中可顺畅使用
- 页面布局、滚动、输入与弹层行为基本稳定

---

### Phase 2：后端 MVP（2~3 周）

目标：完成数据闭环，让产品具备真实可用性。

#### 任务
- 用户体系
  - 注册
  - 登录
  - 退出
  - 用户资料读写
- 核心业务 API
  - 学习记录增删改查
  - 科目管理
  - 基础统计（周 / 月）
- 数据库建模
  - `User`
  - `Subject`
  - `StudyLog`
  - `DailySummary`
- 基础安全
  - 鉴权中间件
  - 输入校验
  - 基础限流

#### 验收标准
- 前端从本地状态切换为后端真实数据
- 核心学习流程可以完整跑通

---

### Phase 3：质量与性能优化（1~2 周）

目标：提升稳定性、性能与可观测性。

#### 任务
- 前端性能优化
  - 首屏加载优化
  - 图表渲染优化
  - 按需加载与资源优化
- 后端性能优化
  - SQL 索引
  - 慢查询排查
  - 热点接口缓存（按需）
- 可观测性建设
  - 错误追踪（如 `Sentry`）
  - API 日志与告警
- 稳定性建设
  - 自动化备份
  - 基础回滚预案

#### 验收标准
- 核心页面流畅
- 核心接口稳定
- 出现异常时可追踪、可定位

---

### Phase 4：上线准备与增长能力（1~2 周）

目标：让项目具备上线与持续迭代能力。

#### 任务
- `PWA` 完善
  - manifest
  - icon
  - 基础离线策略
- 运营能力
  - 核心事件埋点
  - 简单留存与转化分析
- 商业化（可选）
  - 会员功能
  - 权益管理
  - 支付对接
- 上线流程建设
  - 灰度发布
  - 版本回退机制
  - 上线检查清单

#### 验收标准
- 具备基本上线条件
- 支持后续运营和迭代

---

## 四、API 清单草案

以下 API 以移动端 Web App 的 MVP 为目标，优先覆盖“登录、科目管理、学习记录、统计展示”四类核心能力。

### 1. 认证与用户

当前阶段认证方案统一采用 JWT。用户通过邮箱 + 密码登录获取 `accessToken`，后续所有受保护接口统一通过 `Authorization: Bearer <accessToken>` 完成鉴权，不使用 Session。

#### `POST /api/auth/login`
- 用途：邮箱 + 密码登录
- 请求体：
  - `email`
  - `password`
- 返回：
  - `user`
  - `accessToken`（JWT）
  - `tokenType`：固定为 `Bearer`
  - `expiresIn`

前端后续请求统一通过请求头携带：
- `Authorization: Bearer <accessToken>`

#### `POST /api/auth/logout`
- 用途：退出登录
- 说明：
  - 服务端可按需记录登出日志或做 token 黑名单处理
  - 前端必须主动清理本地 `accessToken`
- 返回：
  - `success`

#### `GET /api/me`
- 用途：获取当前用户信息
- 鉴权方式：
  - 从 `Authorization` 请求头读取 `Bearer Token`
  - 服务端校验 JWT 后解析出用户身份
- 返回：
  - `id`
  - `email`
  - `nickname`
  - `avatarUrl`
  - `timezone`
  - `createdAt`

#### `PATCH /api/me`
- 用途：更新当前用户资料
- 请求体：
  - `nickname`
  - `avatarUrl`
  - `bio`
  - `targetDailyMinutes`
- 鉴权方式：
  - 从 `Authorization` 请求头读取 `Bearer Token`
  - 服务端校验 JWT 后定位当前用户
- 返回：
  - 更新后的用户信息

---

### 2. 科目管理

#### `GET /api/subjects`
- 用途：获取当前用户的科目列表
- 返回：
  - 科目数组

#### `POST /api/subjects`
- 用途：创建科目
- 请求体：
  - `name`
  - `color`
  - `icon`
  - `targetMinutesPerWeek`
- 返回：
  - 新建科目对象

#### `PATCH /api/subjects/:id`
- 用途：更新科目
- 请求体：
  - `name`
  - `color`
  - `icon`
  - `targetMinutesPerWeek`
  - `isArchived`
- 返回：
  - 更新后的科目对象

#### `DELETE /api/subjects/:id`
- 用途：删除科目
- 返回：
  - `success`

---

### 3. 学习记录

#### `GET /api/study-logs`
- 用途：获取学习记录列表
- 查询参数：
  - `subjectId`
  - `startDate`
  - `endDate`
  - `page`
  - `pageSize`
- 返回：
  - `items`
  - `total`
  - `page`
  - `pageSize`

#### `POST /api/study-logs`
- 用途：创建学习记录
- 请求体：
  - `subjectId`
  - `date`
  - `durationMinutes`
  - `note`
  - `mood`
  - `source`
- 返回：
  - 新建记录对象

#### `GET /api/study-logs/:id`
- 用途：获取单条学习记录详情
- 返回：
  - 学习记录对象

#### `PATCH /api/study-logs/:id`
- 用途：更新学习记录
- 请求体：
  - `subjectId`
  - `date`
  - `durationMinutes`
  - `note`
  - `mood`
- 返回：
  - 更新后的记录对象

#### `DELETE /api/study-logs/:id`
- 用途：删除学习记录
- 返回：
  - `success`

---

### 4. 统计与图表

#### `GET /api/stats/overview`
- 用途：获取首页总览统计
- 查询参数：
  - `range`，如 `7d`、`30d`、`90d`
- 返回：
  - `totalMinutes`
  - `totalSessions`
  - `streakDays`
  - `activeSubjects`
  - `completionRate`

#### `GET /api/stats/heatmap`
- 用途：获取热力图数据
- 查询参数：
  - `year`
- 返回：
  - 按日期聚合的学习时长数据

#### `GET /api/stats/weekly-matrix`
- 用途：获取周维度矩阵数据
- 查询参数：
  - `startDate`
  - `endDate`
- 返回：
  - 周维度统计数组

#### `GET /api/stats/month-calendar`
- 用途：获取月历统计数据
- 查询参数：
  - `year`
  - `month`
- 返回：
  - 月历展示需要的每日统计数据

#### `GET /api/stats/subjects`
- 用途：获取按科目聚合的数据
- 查询参数：
  - `range`
- 返回：
  - 每个科目的总时长、次数、占比等

---

### 5. 系统与扩展

#### `GET /api/health`
- 用途：健康检查
- 返回：
  - `status`
  - `timestamp`

#### `POST /api/uploads/avatar`
- 用途：上传头像
- 返回：
  - `url`
