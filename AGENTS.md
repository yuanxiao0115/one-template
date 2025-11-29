# Repository Guidelines

## 项目结构与模块组织

仓库以 `src/` 为中心，包含 `api/`（按业务模块就近创建接口文件）、`components/`（复用 UI）、`router/modules`（自动注册菜单）、`store/`（Pinia 持久状态）、`views/`（功能页面）、`style/` 与 `assets/`（Tailwind、SCSS 与静态资源）。`mock/` 用于本地假数据，`public/` 放置无需打包的静态内容，`scripts/clean-dev.ts` 负责清理缓存及生成环境辅助脚本；新增模块请保持扁平目录和解耦的 props/emit 通信，不允许跨层直接互调 API。全局配置集中在 `config/` 与 `platform-config.json`，路径别名通过 `tsconfig.json` 中的 `@/*` 指向 `src/*`，新增文件须同步更新。

## 构建、测试与开发命令

- `pnpm dev`：以 Vite 启动开发服务器（默认 5173/8848），自动打开浏览器并启用 HMR。
- `pnpm build`：执行 `vue-tsc --noEmit` + `vite build`，产出位于 `dist/`，用于线上验证与预发布。
- `pnpm serve`：本地预览 dist 产物，发布前务必确认静态资源、微前端子应用加载正常。
- `pnpm lint`、`pnpm fix`：运行 ESLint（2 空格缩进、单引号、`no-any`）；`fix` 会尝试自动修复常见风格问题。
- `pnpm lint:stylelint`、`pnpm lint:prettier`、`pnpm lint:lint-staged`：分别校验样式、格式与暂存区内容，可在 CI 中分阶段执行。
- `pnpm clean:dev`：清理依赖与缓存，适合 HMR 异常或版本升级后的冷启动；必要时配合删除 `node_modules`。
- `pnpm commit`：调用 cz-git 交互式提交，并自动校验 commitlint；`pnpm prepare` 安装 husky 钩子。

## 编码风格与命名约定

统一使用 Vue3 `<script setup>` + TypeScript，组件/Store/Hooks 采用 PascalCase（如 `MainDeliverySelector.vue`、`useUserStoreHook`），工具函数 lowerCamelCase，常量全大写下划线。样式优先写在 `style/*.scss` 并通过 Tailwind 原子类组合，Icon 统一使用 `@iconify/vue`；UI 交互复用 `one-ui` 组件和 `@/utils/message.ts` 的提示方法。保持函数 <80 行、文件 <500 行，复杂逻辑拆分成 hooks；必要时添加中文注释解释业务场景，并删除废弃分支。

## 测试准则

当前以静态检查作为基础门槛，提交前必须记录 `pnpm build`、`pnpm lint`、`pnpm lint:stylelint` 的成功日志与关键截图。新增功能需列出手动回归路径，尤其涉及 `mock/` 或外部接口的模块；若加入自动化，请统一使用 Vitest + Vue Test Utils，测试文件命名 `*.spec.ts` 并紧邻被测模块，同时在 `package.json` 新增 `test`/`test:watch` 命令。目标是保持核心逻辑分支覆盖率 ≥80%，并为网络请求使用可注入的拦截器方便 mock。

## 提交与 PR 流程

变更前同步主分支并 `git rebase main`，确保提交整洁。Commit 通过 `pnpm commit` 生成，使用 `feat|fix|docs|style|refactor|perf|test|build|ci|revert|chore|wip|types` 类型 + 中文描述（示例：`feat: 新增海报模板管理`），禁止直接 `git commit -m`。分支命名建议 `feature/<module>`、`fix/<issue>`。PR 描述需包含：变更摘要、关联 issue、测试结果（含命令输出或截图）、受影响模块、风险与回滚方案；UI 相关请附截图或短视频，并在描述中标注数据来源。

## 配置与安全提示

环境变量写入 `.env.*` 并通过 `import.meta.env` 访问，严禁硬编码在组件；`platform-config.json` 控制布局模式（vertical/mix）、应用标题与路由前缀，改动后需在 PR 中说明影响范围并附示意图。调用后端时统一复用 `@/utils/http` 拦截器和 token 管理，严禁在组件内实例化 axios 或直接暴露密钥；微前端、外链脚本或上传逻辑需通过安全评审，并在 `public/` 或 `scripts/` 内提供配置示例。敏感配置请使用 `.env.local` 并加入 `.gitignore`，避免泄漏。
