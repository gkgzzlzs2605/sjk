# 桐林数据库 - AGENTS.md

## 项目概述

桐林数据库是一个安全存储管理系统，提供文件管理、人物信息登记、机密记录管理、制裁管理、账号管理及系统设置等功能。

### 版本信息

- **当前版本**: v2.4.0
- **发布日期**: 2026-04-27
- **架构支持**: ARM64, x64
- **应用类型**: Web 应用

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **状态管理**: Zustand
- **富文本编辑**: React Quill
- **数据可视化**: Recharts
- **文档导出**: jsPDF, docx, file-saver
- **包管理器**: pnpm

### 核心功能模块

1. **仪表盘 (Dashboard)**：展示系统概况、存储统计、系统状态、流程图和预案统计
2. **数据库 (Database)**：文件上传、搜索、下载、在线浏览编辑
3. **情报站 (Intelligence)**：人物信息登记（含出生日期、死亡状态）、企业信息管理（含关联人物）、核心机密记录管理（支持附件）
4. **流程图 (FlowCharts)**：可视化流程图设计、节点编辑、连线模式、附件支持
5. **预案管理 (Plans)**：应急预案设计、启动执行、步骤追踪、启动记录
6. **制裁管理 (Sanctions)**：违规行为登记、递进式制裁措施、证据附件管理
7. **账号管理 (Accounts)**：用户账号管理、权限控制
8. **管理 (Settings)**：系统设置、数据导出恢复（支持模块选择）、安全配置、下载路径设置

### 技术特性

- ✅ 支持 PDF/Word 文档导出
- ✅ 支持附件上传（图片、文档、视频等）
- ✅ 支持多种制裁对象类型（个人、公司、组织、政府）
- ✅ 支持自定义文件保存路径
- ✅ 支持管理员权限控制
- ✅ 支持数据备份与恢复
- ✅ **支持选择部分或指定数据导出**
- ✅ **支持导入时选择覆盖或合并模式**
- ✅ **支持人物出生日期和死亡状态登记**
- ✅ **支持企业信息管理（关联人物）**
- ✅ **支持多格式导出（JSON/CSV/Excel）**
- ✅ **支持可视化流程图设计**
- ✅ **支持应急预案管理和启动追踪**

## 目录结构

```
├── public/                 # 静态资源
├── src/
│   ├── app/                # 页面路由与布局
│   │   ├── api/
│   │   │   ├── fugitive-crawl/  # 罪犯自动抓取API（搜索+AI提取）
│   │   │   ├── search/          # 通用联网搜索API
│   │   │   └── fetch-url/       # URL内容抓取API
│   │   ├── layout.tsx      # 全局布局（包含元数据配置）
│   │   ├── page.tsx        # 主页面（路由分发）
│   │   └── globals.css     # 全局样式
│   ├── components/
│   │   ├── ui/             # Shadcn UI 组件库
│   │   ├── layout/         # 布局组件
│   │   │   └── Sidebar.tsx # 侧边栏导航
│   │   └── views/          # 页面视图组件
│   │       ├── Dashboard.tsx      # 仪表盘页面
│   │       ├── Database.tsx       # 数据库页面
│   │       ├── Intelligence.tsx   # 情报站页面
│   │       ├── FlowCharts.tsx     # 流程图页面
│   │       ├── EmergencyPlans.tsx # 预案管理页面
│   │       ├── Sanctions.tsx     # 制裁管理页面
│   │       ├── Accounts.tsx       # 账号管理页面
│   │       └── Settings.tsx      # 管理页面
│   ├── hooks/              # 自定义 Hooks
│   ├── lib/                # 工具库
│   │   ├── utils.ts        # 通用工具函数 (cn)
│   │   └── export.ts       # PDF/Word 导出工具
│   ├── store/              # 状态管理
│   │   └── useAppStore.ts  # 全局状态管理（Zustand）
│   ├── types/              # TypeScript 类型定义
│   │   └── index.ts        # 核心类型定义
│   └── server.ts           # 自定义服务端入口
├── .coze                   # Coze 项目配置
├── next.config.ts          # Next.js 配置
├── package.json            # 项目依赖管理
└── tsconfig.json           # TypeScript 配置
```

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

## 开发规范

### 状态管理
- 使用 Zustand 进行全局状态管理
- 所有业务数据存储在 `useAppStore` 中
- 数据包括：文件列表、人物信息、机密记录、系统设置等

### UI 设计规范
- 默认使用 shadcn/ui 组件库
- 所有页面必须遵循统一的设计风格
- 使用 Tailwind CSS 进行样式开发
- 侧边栏导航必须支持收起/展开功能

### 错误预防
- 严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random() 等动态数据
- 必须使用 'use client' 并配合 useEffect + useState 确保动态内容仅在客户端挂载后渲染
- 严禁非法 HTML 嵌套（如 <p> 嵌套 <div>）

### 数据安全
- 所有敏感数据应经过适当处理
- 文件上传前应进行类型和大小验证
- 数据导出/导入功能需要用户确认
- 机密信息应分级管理（机密、秘密、绝密）

## 核心文件说明

### src/types/index.ts
包含所有核心类型定义：
- `FileInfo`: 文件信息接口
- `PersonInfo`: 人物信息接口（含出生日期、死亡状态、经历、标签、分组）
- `SecretInfo`: 机密信息接口（含附件）
- `Sanction`: 制裁记录接口
- `SanctionStep`: 制裁步骤接口
- `SanctionTarget`: 制裁对象接口（支持个人、公司、组织、政府）
- `Attachment`: 附件接口
- `Report`: 报告导出接口
- `DashboardStats`: 仪表盘统计数据
- `AppSettings`: 系统设置（含下载路径配置）
- `ExportModules`: 导出模块配置
- `ImportPreview`: 导入预览信息

### src/store/useAppStore.ts
全局状态管理，包含：
- 数据存储（文件、人物、机密、制裁、账号）
- CRUD 操作（增删改查）
- 搜索功能
- 数据导出/导入（支持模块选择和覆盖/合并模式）
- 设置管理
- 权限控制

### src/components/views/
各功能模块的具体实现：
- **Dashboard.tsx**: 统计卡片、系统状态展示
- **Database.tsx**: 文件上传、搜索、预览、下载、编辑
- **Intelligence.tsx**: 人物信息管理（含出生日期、死亡状态）、机密记录管理、附件上传、PDF/Word 导出
- **Sanctions.tsx**: 制裁登记、制裁步骤管理、证据附件管理、报告导出
- **Accounts.tsx**: 账号管理、权限分配
- **Settings.tsx**: 数据管理（支持选择性导出、覆盖/合并导入）、系统设置、安全设置、下载路径配置

### src/lib/export.ts
文档导出功能：
- `exportToPDF()`: 导出为 PDF 文档（支持下载路径前缀）
- `exportToWord()`: 导出为 Word 文档（支持下载路径前缀）
- 支持的报告类型：制裁报告、机密报告、人物报告、系统汇总

## 常见问题排查

### 编译错误
1. 检查 TypeScript 类型定义是否正确
2. 确保所有导入路径正确
3. 验证组件命名是否与导入冲突（如 Settings 图标与 Settings 组件）

### 运行时错误
1. 检查浏览器控制台日志
2. 验证 Zustand store 初始化是否正确
3. 确认所有组件都已正确标记 'use client'

### 功能异常
1. 检查状态管理逻辑
2. 验证事件处理函数是否正确绑定
3. 确认数据格式符合类型定义

## 技能集成

项目已加载以下技能（可通过 `load_skill` 使用）：
- `/skills/public/prod/storage`: 对象存储服务
- `/skills/public/prod/supabase`: 数据库服务

当前版本使用本地状态管理（Zustand），如需持久化存储，可集成上述技能。

## 构建和测试

### 类型检查
```bash
npx tsc --noEmit
```

### 开发环境
- 服务端口：5000（已通过 `.coze` 配置）
- 热更新：已启用，修改代码自动刷新
- 启动命令：`coze dev`（后台运行）

### 服务健康检查
```bash
curl -I http://localhost:5000
```

### 日志查看
```bash
# 应用日志
tail -n 50 /app/work/logs/bypass/app.log

# 控制台日志
tail -n 50 /app/work/logs/bypass/console.log

# 开发日志
tail -n 50 /app/work/logs/bypass/dev.log
```

## 版本历史

### v2.5.0 (2026-05-22)
**自动罪犯抓取模块升级**

**新增功能**：
- ✨ 新增自动抓取罪犯功能（AI增强）
- ✨ 多源网络搜索：自动搜索多个公开来源的犯罪人员信息
- ✨ AI智能提取：使用豆包大模型自动提取结构化嫌疑人信息（姓名、别名、性别、年龄、身高等）
- ✨ 自动获取照片：网络搜索嫌疑人照片并展示在预览中
- ✨ 智能提取犯罪类型、通缉级别、体貌特征、悬赏金额等详细字段
- ✨ 一键导入：预览确认后可直接导入为在逃罪犯记录
- ✨ 全新 `/api/fugitive-crawl` API 支持文字搜索+图片搜索+AI提取
- ✨ 增强的标签系统（自动标记危险等级、通缉级别等）

**技术改进**：
- 🔧 新增 `fugitive-crawl` API 端点，集成 SearchClient + LLMClient
- 🔧 支持兜底的基础文本提取引擎（无AI模式仍可提取关键信息）
- 🔧 LLM JSON解析增强，支持多种LLM输出格式容错

### v2.4.0 (2026-04-27)
**流程图与预案管理模块**

**新增功能**：
- ✨ 新增流程图管理模块（FlowCharts）
- ✨ 可视化流程图设计，支持拖拽节点
- ✨ 节点支持添加基本信息、描述、附件
- ✨ 连线模式，支持节点间连线
- ✨ 缩放、视图重置功能
- ✨ 新增预案管理模块（EmergencyPlans）
- ✨ 应急预案设计，支持步骤排序
- ✨ 启动预案，记录启动原因和启动人
- ✨ 步骤详情管理（负责人、截止时间、备注、附件）
- ✨ 启动记录追踪（进行中/已完成/已取消）
- ✨ 仪表盘新增流程图和预案统计卡片
- ✨ 侧边栏新增流程图和预案管理入口

**技术改进**：
- 🔧 新增类型定义：FlowChart、FlowChartNode、FlowChartEdge、EmergencyPlan、PlanStep、ActivationRecord
- 🔧 状态管理新增流程图和预案相关操作
- 🔧 数据导出/导入支持流程图和预案模块

### v2.3.0 (2026-04-27)
**多格式导出与企业信息管理**

**新增功能**：
- ✨ 增加导出导入格式支持：JSON、CSV、Excel 三种格式
- ✨ 情报站新增企业信息标签页
- ✨ 企业信息管理功能（添加、编辑、删除）
- ✨ 企业关联人物功能（多对多关系）
- ✨ 支持企业详情查看和关联人物管理

**企业信息字段**：
- 基本信息：企业名称、统一社会信用代码、企业类型
- 经营信息：成立日期、注册资本、经营状态
- 联系信息：法定代表人、联系电话、邮箱、地址
- 其他：登记状态、经营范围、标签、备注

**技术改进**：
- 🔧 新增 xlsx 库用于 Excel 导出
- 🔧 添加企业数据表格转换函数
- 🔧 CompanyInfo 类型及相关状态管理

### v2.2.0 (2026-04-18)
**功能增强与精简部署**

**新增功能**：
- ✨ 升级备份功能：支持选择部分或指定数据导出
- ✨ 导入数据支持覆盖或合并模式选择
- ✨ 人物信息可登记出生日期
- ✨ 人物信息可登记死亡状态（已故标记）
- ✨ 人物卡片和详情页显示死亡状态和出生日期

**技术改进**：
- 🔧 移除 Electron 桌面应用支持，优化为纯 Web 部署
- 🔧 清理不必要的 Electron 相关文件和脚本
- 🔧 简化项目依赖，减少打包体积
- 🔧 更新导出/导入类型定义，支持模块选择
- 🔧 PersonInfo 类型新增 birthDate、isDeceased、deathDate 字段

**清理内容**：
- 删除 src/electron/ 目录
- 删除 scripts/ 目录
- 删除 tsconfig.electron.json
- 删除 build/ 目录
- 移除 package.json 中的 Electron 相关依赖

### v2.1.0 (2026-04-10)
**网络情报搜索功能增强**

**新增功能**：
- ✨ 添加多数据源网络搜索支持（豆包、知网、新闻媒体、政府公开、企业信息、社交媒体、财经金融、百度百科等）
- ✨ 实现人物信息多源搜索（百度百科、人物搜索、学术文献、新闻媒体）
- ✨ 支持将联网搜索的情报一键导入为机密记录
- ✨ 支持多数据源组合搜索，按权威性排序结果
- ✨ 添加数据源选择器，支持自定义组合搜索来源
- ✨ **新增豆包AI生成报告模式**，使用豆包大模型智能分析搜索结果并生成分析报告
- ✨ **人物信息搜索也支持豆包AI生成人物分析报告**
- ✨ **AI报告导入时可智能解析并精准填充人物信息**（姓名、性别、年龄、籍贯、经历、职位等）

**技术改进**：
- 🔧 重构搜索API，新增9种数据源配置
- 🔧 添加情报导入对话框，支持预览和编辑导入内容
- 🔧 优化搜索结果展示，显示权威性等级和来源信息
- 🔧 集成LLM客户端，支持AI生成报告功能
- 🔧 新增智能解析函数，从AI报告内容中提取结构化人物信息
- 🔧 支持自动解析工作经历、教育经历、关键事件等
- 🔧 更新TypeScript target为ES2018，支持正则表达式global标志

**API变更**：
- `/api/search` 接口支持 `sources` 参数，可指定多数据源
- `/api/search` 接口支持 `useAI` 参数，启用豆包AI生成报告
- 支持的数据源：intelligence, doubao, baidu, person, cnki, news, government, company, social, finance

### v2.0.0 (2026-04-03)
**重大更新：桌面应用与完整功能**

**新增功能**：
- ✨ 添加制裁管理模块（Sanctions.tsx）
- ✨ 支持多种制裁对象类型（个人、公司、组织、政府）
- ✨ 实现递进式制裁步骤管理
- ✨ 支持制裁证据附件上传
- ✨ 添加账号管理模块（Accounts.tsx）
- ✨ 实现管理员权限控制
- ✨ 添加 PDF/Word 文档导出功能
- ✨ 支持附件上传（图片、文档、视频等）
- ✨ 添加文件保存位置设置功能
- ✨ 集成 Electron 桌面应用支持
- ✨ 支持 ARM64 架构打包
- ✨ 支持跨平台部署（Windows, macOS, Linux）

**技术改进**：
- 🐛 修复 TypeScript 类型错误（jsPDF 字体设置）
- 🐛 添加缺失的 autoOpenDownloadFolder 字段
- 🔧 优化导出函数，支持下载路径前缀
- 🔧 添加 Electron 主进程和预加载脚本
- 🔧 配置 electron-builder 打包配置
- 🔧 创建 ARM64 架构打包脚本

**依赖更新**：
- 新增：electron, electron-builder, electron-is-dev
- 新增：concurrently, cross-env, wait-on
- 新增：docx, jspdf, file-saver（文档导出）

**数据导入修复**（2026-04-03）：
- 修复：导入数据时日期字段转换问题（JSON 序列化后变成字符串）
- 修复：制裁数据导入后无法查看的问题（日期字段类型错误）
- 修复：为所有日期字段添加类型恢复逻辑

**PDF 导出修复**（2026-04-03）：
- 修复：PDF 导出中文乱码问题（jsPDF 默认不支持中文字符）
- 修复：PDF 标签改为英文，避免显示乱码
- 修复：添加 PDF 导出提示，建议用户使用 Word 格式
- 优化：Word 格式保留中文标签，对中文支持良好

### v1.0.0 (2026-03-xx)
**初始版本，实现四大核心功能模块**
- 仪表盘（Dashboard）
- 数据库（Database）
- 情报站（Intelligence）
- 管理（Settings）

## 部署说明

### 前置要求

1. **Node.js 环境**: 需要 Node.js 20+
2. **包管理器**: 必须使用 pnpm

### 开发环境

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

### 生产环境构建

```bash
# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start
```

### 使用 Coze CLI 部署

```bash
# 初始化项目（如需要）
coze init /path/to/project

# 开发环境
coze dev

# 生产环境
coze build && coze start
```

## 开发环境变量

项目使用以下环境变量（通过 `.coze` 配置）：

- `COZE_WORKSPACE_PATH`: 项目工作目录
- `COZE_PROJECT_DOMAIN_DEFAULT`: 对外访问域名
- `DEPLOY_RUN_PORT`: 服务监听端口（5000）
- `COZE_PROJECT_ENV`: 环境类型（DEV/PROD）

在代码中通过 `process.env` 访问这些变量。
