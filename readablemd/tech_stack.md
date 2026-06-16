# SoFlow 技术方案文档

## 1. 文档目的

本文档用于明确 `SoFlow` 移动端 Web App 的技术实现方案，作为后续开发、联调、测试与上线的统一依据。

本次方案基于以下前提：
- 产品功能以 `readablemd/PRD.md` 为准。
- 前端继续基于当前 `Next.js` 项目演进。
- 后端采用 `Next.js Route Handlers` 作为当前阶段的 API 承载方式。
- 为保证未来可以平滑迁移到独立后端，`route handlers` 只承担请求接入、鉴权、参数解析、返回响应，不承载核心业务逻辑。
- 所有业务逻辑放入独立 `service` 层。
- 所有数据库访问通过 `Prisma` 封装，不在路由层直接书写数据库操作。
- 代码规范采用默认 `ESLint`，并开启 `Prettier` 自动格式化。
- 环境拆分为 `.env.development`、`.env.test`、`.env.production`。

---

## 2. 项目目标

### 2.1 当前阶段目标
将现有 SoFlow 前端原型升级为一个可持续迭代的移动端 Web App，并补齐后端能力，使其具备以下条件：
- 支持真实用户登录与资料管理
- 支持任务、科目、学习记录的真实数据存储
- 支持首页、日志页、个人页的数据化展示
- 支持统计与报告类功能的后端聚合
- 支持后续提醒、反馈、版本更新等扩展功能

### 2.2 架构目标
在快速开发的同时，为未来演进预留空间：
- 当前可以在同一仓库内快速开发前后端
- 后续可以将 `service` 层整体迁移到独立后端框架（如 `NestJS`）
- 前端 API 调用层尽量保持稳定，降低迁移成本

---

## 3. 功能范围（依据 PRD 整理）

### 3.1 核心业务模块
1. 任务卡片区
   - 任务添加
   - 左滑搁置 / 右滑开始任务
   - 开始后计时
   - 完成任务后停止计时并关联学习记录

2. 科目卡片区
   - 创建科目
   - 设定开始/结束周期
   - 在有效时间内展示，在结束后归档
   - 快速添加学习记录
   - 完成记录后进行强度打星与激励反馈

3. 日志记录区
   - 周视图可视化
   - 热力图
   - 月历查看
   - 按时间逆序查看学习记录

4. 用户体系
   - 邮箱 + 密码登录（JWT）
   - 个人资料维护：昵称、座右铭

5. 提醒与报告
   - 每日提醒
   - 周报、月报、科目结束报告

6. 其它功能
   - 版本更新查看
   - 用户反馈中心

### 3.2 本阶段优先级建议
#### P0（MVP 必做）
- 登录 / 获取当前用户信息
- 科目管理
- 学习记录管理
- 首页统计概览
- 日志页数据展示
- 个人页资料维护

#### P1（Beta 建议做）
- 任务卡片完整流程
- 强度评价与激励话语
- 周报 / 月报 / 科目报告
- 反馈中心

#### P2（后续增强）
- 版本更新中心
- 更复杂的提醒策略
- 更丰富的数据分析与留存能力

---

## 4. 技术选型

### 4.1 前端
- 框架：`Next.js`（App Router）
- 语言：`TypeScript`
- UI：沿用现有组件体系，逐步收敛为移动端优先组件
- 样式：当前 Tailwind 风格继续保留，后续可按移动端体验继续整理
- 运行目标：移动端浏览器优先，同时兼容桌面端访问
- 增强能力：后续接入 `PWA`

### 4.2 后端
- API 承载：`Next.js Route Handlers`
- 架构原则：路由层仅做接入，不做业务编排和数据库细节处理
- 未来迁移方向：`NestJS` 或其它独立后端框架

### 4.3 数据层
- ORM：`Prisma`
- 数据库：`PostgreSQL`
- 数据访问原则：
  - 统一通过 Repository / Data Access 封装数据库读写
  - 不在 `route.ts` 中直接写 Prisma 调用
  - 不在 React 组件中直接操作数据库
- 建议优先建立的核心实体：
  - `User`
  - `Subject`
  - `StudyLog`
  - `DailySummary`

### 4.4 认证方案
当前阶段认证统一采用 JWT 方案，不使用 Session。

#### 当前阶段
- 通过 `POST /api/auth/login` 完成邮箱 + 密码登录
- 登录成功后由服务端返回 `accessToken`（JWT）
- 前端在后续请求中通过 `Authorization: Bearer <accessToken>` 携带 token
- `GET /api/me` 通过解析并校验 JWT 获取当前用户身份

#### 说明
- 所有受保护接口遵循同一认证逻辑，不混用 Session 与 Token
- `accessToken` 的签发、解析、过期校验统一放在 `lib/http/auth.ts` 与 `lib/services/auth.service.ts`

### 4.5 工程规范
- Lint：默认 `ESLint`
- 格式化：`Prettier` 自动格式化
- 环境文件：
  - `.env.development`
  - `.env.test`
  - `.env.production`

---

## 5. 分层架构设计

建议采用以下目录与职责分层。

### 5.1 分层原则
1. `route handlers` 只负责 HTTP 接入
2. `service` 层负责业务规则、流程编排
3. `repository` / `data access` 层负责 Prisma 数据访问
4. `schema` 层负责请求参数与返回结构校验
5. 前端页面只调用 API，不直接处理后端业务细节

### 5.2 推荐目录结构

```text
app/
  (app)/
    page.tsx
    layout.tsx
  api/
    auth/
      login/route.ts
      logout/route.ts
    me/
      route.ts
    subjects/
      route.ts
      [id]/route.ts
    study-logs/
      route.ts
      [id]/route.ts
    tasks/
      route.ts
      [id]/route.ts
      [id]/start/route.ts
      [id]/snooze/route.ts
      [id]/complete/route.ts
    stats/
      overview/route.ts
      heatmap/route.ts
      weekly-matrix/route.ts
      month-calendar/route.ts
      subjects/route.ts
    feedback/
      route.ts
    reports/
      weekly/latest/route.ts
      monthly/latest/route.ts
      subjects/[id]/final/route.ts
    uploads/
      avatar/route.ts
    health/
      route.ts
components/
  charts/
  pages/
  study/
  ui/
hooks/
lib/
  api/
    client.ts
    auth-client.ts
    subject-client.ts
    study-log-client.ts
    task-client.ts
    stats-client.ts
    feedback-client.ts
  auth/
    current-user.ts
  prisma/
    client.ts
  repositories/
    user.repository.ts
    subject.repository.ts
    study-log.repository.ts
    task.repository.ts
    daily-summary.repository.ts
    feedback.repository.ts
  services/
    auth.service.ts
    user.service.ts
    subject.service.ts
    study-log.service.ts
    task.service.ts
    stats.service.ts
    feedback.service.ts
    report.service.ts
    reminder.service.ts
  schemas/
    auth.schema.ts
    user.schema.ts
    subject.schema.ts
    study-log.schema.ts
    task.schema.ts
    stats.schema.ts
    feedback.schema.ts
  constants/
    task-status.ts
    report-type.ts
  mappers/
    user.mapper.ts
    subject.mapper.ts
    study-log.mapper.ts
    task.mapper.ts
    stats.mapper.ts
  http/
    response.ts
    errors.ts
    auth.ts
  utils/
    date.ts
    pagination.ts
    validation.ts
prisma/
  schema.prisma
  migrations/
public/
readablemd/
  PRD.md
  tech_stack.md
  implementation_plan.md
types/
  api.ts
  auth.ts
  subject.ts
  study-log.ts
  task.ts
  stats.ts
middleware.ts
.env.development
.env.test
.env.production
```

### 5.3 推荐文件清单

以下文件不要求一次性全部创建，但建议按“先骨架、后填充”的方式逐步补齐。

#### 一、API 接入层文件
- `app/api/auth/login/route.ts`：邮箱 + 密码登录并返回 JWT
- `app/api/auth/logout/route.ts`：退出登录接口入口（前端清理 token）
- `app/api/me/route.ts`：获取/更新当前用户
- `app/api/subjects/route.ts`：科目列表、创建科目
- `app/api/subjects/[id]/route.ts`：更新/删除单个科目
- `app/api/study-logs/route.ts`：学习记录列表、创建记录
- `app/api/study-logs/[id]/route.ts`：学习记录详情、更新、删除
- `app/api/tasks/route.ts`：任务列表、创建任务
- `app/api/tasks/[id]/route.ts`：任务信息更新
- `app/api/tasks/[id]/start/route.ts`：开始任务
- `app/api/tasks/[id]/snooze/route.ts`：搁置任务
- `app/api/tasks/[id]/complete/route.ts`：完成任务
- `app/api/stats/overview/route.ts`：首页统计总览
- `app/api/stats/heatmap/route.ts`：热力图数据
- `app/api/stats/weekly-matrix/route.ts`：周视图数据
- `app/api/stats/month-calendar/route.ts`：月历数据
- `app/api/stats/subjects/route.ts`：科目统计数据
- `app/api/feedback/route.ts`：提交反馈
- `app/api/reports/weekly/latest/route.ts`：最近一周报告
- `app/api/reports/monthly/latest/route.ts`：最近一月报告
- `app/api/reports/subjects/[id]/final/route.ts`：科目结束报告
- `app/api/uploads/avatar/route.ts`：头像上传
- `app/api/health/route.ts`：健康检查

#### 二、Service 层文件
- `lib/services/auth.service.ts`：登录鉴权、JWT 签发、JWT 校验
- `lib/services/user.service.ts`：当前用户资料查询与更新
- `lib/services/subject.service.ts`：科目创建、编辑、归档、排序
- `lib/services/study-log.service.ts`：学习记录增删改查
- `lib/services/task.service.ts`：任务状态流转与计时逻辑
- `lib/services/stats.service.ts`：首页、日志页聚合统计
- `lib/services/feedback.service.ts`：反馈提交逻辑
- `lib/services/report.service.ts`：周报、月报、科目报告生成
- `lib/services/reminder.service.ts`：提醒策略与提醒任务生成

#### 三、Repository 层文件
- `lib/repositories/user.repository.ts`：用户数据访问
- `lib/repositories/subject.repository.ts`：科目数据访问
- `lib/repositories/study-log.repository.ts`：学习记录数据访问
- `lib/repositories/task.repository.ts`：任务数据访问
- `lib/repositories/daily-summary.repository.ts`：日聚合数据访问
- `lib/repositories/feedback.repository.ts`：反馈数据访问

#### 四、Schema 校验文件
- `lib/schemas/auth.schema.ts`：登录参数校验
- `lib/schemas/user.schema.ts`：用户资料更新参数校验
- `lib/schemas/subject.schema.ts`：科目创建/编辑校验
- `lib/schemas/study-log.schema.ts`：学习记录请求参数校验
- `lib/schemas/task.schema.ts`：任务创建、更新、流转参数校验
- `lib/schemas/stats.schema.ts`：统计类查询参数校验
- `lib/schemas/feedback.schema.ts`：反馈提交参数校验

#### 五、Prisma 与数据库文件
- `prisma/schema.prisma`：数据库模型定义
- `prisma/migrations/*`：数据库迁移记录
- `lib/prisma/client.ts`：Prisma Client 单例封装

#### 六、HTTP 与鉴权工具文件
- `lib/http/response.ts`：统一成功/失败响应封装
- `lib/http/errors.ts`：统一错误类型与错误码
- `lib/http/auth.ts`：JWT 签发、解析与 API 鉴权辅助函数
- `lib/auth/current-user.ts`：基于 JWT 获取当前用户上下文
- `middleware.ts`：必要的全局鉴权/拦截逻辑

#### 七、前端 API Client 文件
- `lib/api/client.ts`：统一请求封装
- `lib/api/auth-client.ts`：认证相关请求
- `lib/api/subject-client.ts`：科目相关请求
- `lib/api/study-log-client.ts`：学习记录请求
- `lib/api/task-client.ts`：任务相关请求
- `lib/api/stats-client.ts`：统计请求
- `lib/api/feedback-client.ts`：反馈请求

#### 八、类型与映射文件
- `types/api.ts`：通用 API 响应类型
- `types/auth.ts`：认证相关类型
- `types/subject.ts`：科目类型
- `types/study-log.ts`：学习记录类型
- `types/task.ts`：任务类型
- `types/stats.ts`：统计相关类型
- `lib/mappers/user.mapper.ts`：数据库对象到 API 输出结构映射
- `lib/mappers/subject.mapper.ts`：科目输出映射
- `lib/mappers/study-log.mapper.ts`：学习记录输出映射
- `lib/mappers/task.mapper.ts`：任务输出映射
- `lib/mappers/stats.mapper.ts`：统计输出映射

#### 九、常量与工具文件
- `lib/constants/task-status.ts`：任务状态常量
- `lib/constants/report-type.ts`：报告类型常量
- `lib/utils/date.ts`：日期处理工具
- `lib/utils/pagination.ts`：分页工具
- `lib/utils/validation.ts`：通用校验辅助方法

### 5.4 请求流转方式
请求进入后的推荐链路：

```text
Client -> Route Handler -> Schema 校验 -> Service -> Repository -> Prisma -> PostgreSQL
```

这样设计的好处：
- 当前开发速度快
- 业务逻辑不依赖 `Next.js`
- 未来迁移到 `NestJS` 时，可复用 `service` 和 `repository` 层
- 测试粒度更清晰

### 5.5 建议优先创建的最小文件集

为了避免一开始建太多空文件，建议先创建最小可跑通骨架：

#### 第一批：基础设施
- `prisma/schema.prisma`
- `lib/prisma/client.ts`
- `lib/http/response.ts`
- `lib/http/errors.ts`
- `lib/http/auth.ts`
- `lib/api/client.ts`

#### 第二批：认证与用户
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/me/route.ts`
- `lib/services/auth.service.ts`
- `lib/services/user.service.ts`
- `lib/repositories/user.repository.ts`
- `lib/schemas/auth.schema.ts`
- `lib/schemas/user.schema.ts`
- `lib/auth/current-user.ts`

#### 第三批：核心业务 MVP
- `app/api/subjects/route.ts`
- `app/api/subjects/[id]/route.ts`
- `app/api/study-logs/route.ts`
- `app/api/study-logs/[id]/route.ts`
- `lib/services/subject.service.ts`
- `lib/services/study-log.service.ts`
- `lib/repositories/subject.repository.ts`
- `lib/repositories/study-log.repository.ts`
- `lib/repositories/daily-summary.repository.ts`
- `lib/schemas/subject.schema.ts`
- `lib/schemas/study-log.schema.ts`

#### 第四批：统计能力
- `app/api/stats/overview/route.ts`
- `app/api/stats/heatmap/route.ts`
- `app/api/stats/weekly-matrix/route.ts`
- `app/api/stats/month-calendar/route.ts`
- `app/api/stats/subjects/route.ts`
- `lib/services/stats.service.ts`
- `lib/schemas/stats.schema.ts`
- `lib/mappers/stats.mapper.ts`

### 5.6 目录设计注意事项
- `app/api` 下只放 HTTP 接入文件，避免写复杂逻辑。
- `lib/services` 尽量不依赖 `NextRequest`、`NextResponse` 等框架对象。
- `lib/repositories` 只做数据访问，不做业务分支判断。
- `types` 中只放跨层共享类型，避免与 Prisma 自动类型冲突。
- `lib/api` 面向前端调用，和 `app/api` 的后端入口职责分开。
- 若后续演进为独立后端，优先迁出 `lib/services`、`lib/repositories`、`lib/schemas`。

---

## 6. API 设计原则

当前阶段 API 以 `cursor.md` 中的接口清单为基础，并根据已调整的数据模型做轻微对齐。

### 6.1 API 设计要求
- 路径统一使用 REST 风格
- 统一返回结构
- 对错误码、错误消息、业务码进行明确约定
- 所有写接口都做参数校验
- 所有用户数据接口都要求鉴权

### 6.2 建议统一响应结构

```json
{
  "success": true,
  "data": {},
  "message": "ok"
}
```

错误时：

```json
{
  "success": false,
  "message": "参数错误",
  "errorCode": "VALIDATION_ERROR"
}
```

### 6.3 当前建议保留的 API 分类

#### 认证与用户
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/me`
- `PATCH /api/me`

#### 科目管理
- `GET /api/subjects`
- `POST /api/subjects`
- `PATCH /api/subjects/:id`
- `DELETE /api/subjects/:id`

#### 学习记录
- `GET /api/study-logs`
- `POST /api/study-logs`
- `GET /api/study-logs/:id`
- `PATCH /api/study-logs/:id`
- `DELETE /api/study-logs/:id`

#### 任务管理
结合 PRD 新增任务相关接口：
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `POST /api/tasks/:id/start`
- `POST /api/tasks/:id/snooze`
- `POST /api/tasks/:id/complete`

#### 统计与可视化
- `GET /api/stats/overview`
- `GET /api/stats/heatmap`
- `GET /api/stats/weekly-matrix`
- `GET /api/stats/month-calendar`
- `GET /api/stats/subjects`

#### 反馈与扩展
- `POST /api/feedback`
- `GET /api/health`
- `POST /api/uploads/avatar`

#### 报告与提醒（第二阶段）
- `GET /api/reports/weekly/latest`
- `GET /api/reports/monthly/latest`
- `GET /api/reports/subjects/:id/final`
