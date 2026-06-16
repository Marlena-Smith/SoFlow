# SoFlow 里程碑计划

## 1. 计划说明

本文档用于将 `SoFlow` 的移动端 Web App 改造工作拆解为可执行阶段。执行原则如下：
- 先完成数据闭环，再做体验增强
- 先搭建可迁移架构，再批量开发接口
- 先实现 MVP，再进入 Beta 与上线准备

本计划将以你当前已确认的方向执行：
- 后端采用 `Next.js Route Handlers`
- 业务逻辑放在独立 `service` 层
- 数据库通过 `Prisma` 封装
- 环境区分为 `.env.development`、`.env.test`、`.env.production`

---

## 2. 总体里程碑概览

建议总周期按 **8~10 周** 规划；如果为单人开发，建议按 **12~16 周** 预估。

### 里程碑划分
- Milestone 0：技术准备与架构定版
- Milestone 1：数据层与后端骨架搭建
- Milestone 2：认证与用户体系落地
- Milestone 3：科目与学习记录闭环
- Milestone 4：首页、日志页真实数据接入
- Milestone 5：任务系统与交互闭环
- Milestone 6：反馈、报告与提醒能力
- Milestone 7：性能优化、测试与上线准备

---

## 3. 分阶段实施计划

## Milestone 0：技术准备与架构定版

### 目标
统一技术实现方式、目录分层、环境与开发约定，为后续功能开发打基础。

### 主要任务
1. 阅读并确认 `readablemd/PRD.md` 与 `cursor.md` 的最终版本
2. 确认数据库字段最终版本
3. 确认 API 命名最终版本
   - `study-sessions` 被统一改为 `study-logs`
4. 确认认证第一阶段采用方案
   - JWT 作为唯一认证方案
   - 不使用 Session
   - 统一通过 `Authorization: Bearer <accessToken>` 鉴权
5. 确定项目分层结构
   - `route handlers`
   - `services`
   - `repositories`
   - `schemas`
6. 配置默认 `ESLint` 与 `Prettier`
7. 配置环境文件结构
   - `.env.development`
   - `.env.test`
   - `.env.production`

### 输出物
- 最终技术方案
- 最终 API 列表
- 最终数据库字段定义
- 工程目录约定

### 完成标准
- 团队对架构和命名没有歧义
- 可以开始正式编码而不再频繁调整基础设计

---

## Milestone 1：数据层与后端骨架搭建

### 目标
搭建“可迁移”的后端基础骨架，保证后续接口按统一方式开发。

### 主要任务
1. 初始化 Prisma
   - 连接数据库
   - 创建基础 schema
   - 完成首轮 migration
2. 建立数据库基础表
   - `users`
   - `subjects`
   - `study_logs`
   - `daily_summaries`
   - `tasks`
   - `feedback`
3. 建立 Prisma 客户端封装
4. 建立 Repository 层
   - `user.repository.ts`
   - `subject.repository.ts`
   - `study-log.repository.ts`
   - `task.repository.ts`
   - `feedback.repository.ts`
5. 建立 Service 层骨架
   - `auth.service.ts`
   - `user.service.ts`
   - `subject.service.ts`
   - `study-log.service.ts`
   - `task.service.ts`
   - `stats.service.ts`
   - `feedback.service.ts`
6. 建立 Schema 校验层
7. 建立统一 API 响应与错误处理工具
8. 建立健康检查接口 `GET /api/health`

### 输出物
- Prisma schema 初版
- 基础 migration
- Repository / Service / Schema 基础骨架
- 统一响应工具

### 完成标准
- 项目已有完整后端目录骨架
- 任意一个新接口都能按统一规范实现

---

## Milestone 2：认证与用户体系落地

### 目标
建立基于 JWT 的用户登录、获取用户信息、更新资料的基础闭环。

### 主要任务
1. 实现登录接口
   - `POST /api/auth/login`
   - 返回 `accessToken`（JWT）
2. 约定前端统一通过 `Authorization: Bearer <accessToken>` 携带 token
3. 实现退出登录接口
   - `POST /api/auth/logout`
   - 前端负责清理本地 token
4. 实现获取当前用户接口
   - `GET /api/me`
   - 服务端校验 JWT 后返回当前用户信息
5. 实现更新当前用户资料接口
   - `PATCH /api/me`
6. 落地统一鉴权方案
   - JWT
7. 建立鉴权中间件
8. 前端接入登录态判断
9. 将“我的页”接入真实用户数据
10. 支持昵称、座右铭信息维护

### 输出物
- 可用 JWT 登录闭环
- 用户资料接口
- 鉴权中间件

### 完成标准
- 用户可以通过 JWT 登录并访问受保护接口
- 前端可以正确读取当前用户信息
- 用户可以修改昵称和座右铭

---

## Milestone 3：科目与学习记录闭环

### 目标
完成 SoFlow 的核心数据闭环，让“科目管理 + 学习记录”真正可用。

### 主要任务
#### 科目模块
1. 实现获取科目列表接口
   - `GET /api/subjects`
2. 实现创建科目接口
   - `POST /api/subjects`
3. 实现更新科目接口
   - `PATCH /api/subjects/:id`
4. 实现删除或归档科目接口
   - `DELETE /api/subjects/:id`
5. 处理科目有效期和自动归档逻辑

#### 学习记录模块
6. 实现学习记录列表接口
   - `GET /api/study-logs`
7. 实现创建学习记录接口
   - `POST /api/study-logs`
8. 实现学习记录详情接口
   - `GET /api/study-logs/:id`
9. 实现学习记录更新接口
   - `PATCH /api/study-logs/:id`
10. 实现学习记录删除接口
   - `DELETE /api/study-logs/:id`
11. 在写入学习记录后，更新 `daily_summaries`

#### 前端接入
12. `subject-grid.tsx` 接入科目列表、创建、编辑、归档
13. `record-modal.tsx` 接入学习记录创建/编辑
14. `log-list.tsx` 接入学习记录真实列表
15. 补齐加载态、空状态、错误提示

### 输出物
- 科目 CRUD
- 学习记录 CRUD
- 基础聚合更新逻辑

### 完成标准
- 用户可以完整管理科目
- 用户可以创建、编辑、删除学习记录
- 日志列表展示真实数据

---

## Milestone 4：首页、日志页真实数据接入

### 目标
让首页和日志页从“静态展示”变为“真实数据驱动”。

### 主要任务
#### 统计接口
1. 实现首页总览接口
   - `GET /api/stats/overview`
2. 实现热力图接口
   - `GET /api/stats/heatmap`
3. 实现周矩阵接口
   - `GET /api/stats/weekly-matrix`
4. 实现月历接口
   - `GET /api/stats/month-calendar`
5. 实现科目统计接口
   - `GET /api/stats/subjects`

#### 页面接入
6. `home-page.tsx` 接入统计数据
7. `study-log-page.tsx` 接入热力图、周视图、月历与记录列表
8. 优化图表数据格式转换与空数据展示
9. 调整移动端布局、滚动与信息层级

### 输出物
- 首页统计接口
- 日志页统计接口
- 首页 / 日志页真实数据接入版本

### 完成标准
- 首页不再依赖本地假数据
- 日志页图表与列表均来自后端
- 移动端浏览器访问体验可接受

---

## Milestone 5：任务系统与交互闭环

### 目标
实现 PRD 中最有产品特征的“任务卡片区”能力。

### 主要任务
1. 明确任务状态机
   - `pending`
   - `in_progress`
   - `snoozed`
   - `completed`
   - `expired`
2. 实现任务列表接口
   - `GET /api/tasks`
3. 实现创建任务接口
   - `POST /api/tasks`
4. 实现更新任务接口
   - `PATCH /api/tasks/:id`
5. 实现开始任务接口
   - `POST /api/tasks/:id/start`
6. 实现搁置任务接口
   - `POST /api/tasks/:id/snooze`
7. 实现完成任务接口
   - `POST /api/tasks/:id/complete`
8. 处理 28 小时显示逻辑
9. 打通“任务完成 -> 学习记录写入/关联 -> 计时停止”流程
10. 改造 `swipeable-card.tsx` 的滑动交互
11. 在首页接入真实任务卡片区

### 输出物
- 任务系统 API
- 任务状态流转逻辑
- 首页任务真实交互

### 完成标准
- 用户可以添加任务、开始任务、搁置任务、完成任务
- 任务与学习记录形成闭环

---

## Milestone 6：反馈、报告与提醒能力

### 目标
补齐产品增强能力，让 SoFlow 从“工具雏形”走向“可运营产品”。

### 主要任务
#### 反馈模块
1. 实现反馈提交接口
   - `POST /api/feedback`
2. 在“我的”页接入反馈入口

#### 强度评价与激励反馈
3. 在完成学习记录后弹出强度评价
4. 按打星结果生成鼓励话语

#### 报告模块
5. 实现周报聚合逻辑
6. 实现月报聚合逻辑
7. 实现科目结束报告逻辑
8. 设计报告展示结构

#### 提醒模块
9. 明确提醒策略与触发方式
10. 每日早间提醒
11. 当日晚间未记录提醒
12. 周报、月报、科目报告提醒

### 输出物
- 反馈中心
- 强度评价与激励文案
- 报告聚合逻辑初版
- 提醒策略说明

### 完成标准
- 用户可以提交反馈
- 学习完成后有评价反馈体验
- 周报/月报/科目报告具备生成能力

---

## Milestone 7：性能优化、测试与上线准备

### 目标
提升稳定性、可维护性与上线可用性。

### 主要任务
#### 性能优化
1. 优化首页首屏加载
2. 优化图表组件渲染
3. 优化长列表加载体验
4. 视情况加入接口缓存

#### 质量保障
5. 补充核心 Service 层测试
6. 补充关键接口测试
7. 跑通核心业务手工测试用例

#### 可观测性
8. 接入错误追踪（如 `Sentry`）
9. 接入基础 API 日志
10. 建立上线回滚预案

#### 上线准备
11. 配置生产环境变量
12. 配置正式数据库与备份策略
13. 完成 PWA 基础能力
14. 整理上线检查清单

### 输出物
- 性能优化版本
- 测试记录
- 上线清单
- PWA 初版

### 完成标准
- 产品具备可上线条件
- 关键流程在移动端可稳定运行
