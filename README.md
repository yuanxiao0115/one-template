# Art Design Pro 脚手架

Art Design Pro 是一个基于 **Vue 3 + Vite + TypeScript + Element Plus + Tailwind CSS** 的中后台脚手架。仓库内提供统一的工程化能力（脚手架壳），业务团队可在此基础上二次开发或沉淀模块化插件，实现「核心能力统一，业务代码可插拔」的协同模式。

## 🔰 项目定位

- **全栈脚手架底座**：内置路由守卫、Pinia 持久化、主题体系、错误处理、权限基础设施等。
- **工程规范中心**：统一 ESLint/Stylelint/Prettier、Commitizen、husky、lint-staged，保障多人协作一致性。
- **业务插件容器**：通过模块化目录、API/路由注册器和配置中心，让每个业务模块独立演进，可选择内嵌或远程加载。
- **CLI/模板分发友好**：可在 Monorepo 中集中维护，再通过 CLI 模板分发给业务仓库，升级可控。

## ⚙️ 技术栈与依赖

- 架构：Vue 3（`<script setup>`）、TypeScript、Pinia、Vue Router
- UI：Element Plus（按需引入 + 自定义主题）、Tailwind CSS 4.x、Iconify、ECharts、WangEditor
- 工程化：Vite 7、vite-plugin-compression、unplugin-auto-import/components、@tailwindcss/vite、Rollup Visualizer（可选）
- 工具：axios 封装、mitt 事件总线、nprogress、xgplayer、xlsx、pinia-plugin-persistedstate
- 代码规范：ESLint 9、Stylelint 16、Prettier 3、TypeScript 5.6、husky、lint-staged、cz-git

> **运行要求**：Node.js ≥ 20.19.0、pnpm ≥ 8.8.0。

## 🚀 快速开始

```bash
# 安装依赖
pnpm install

# 开发模式（默认端口 5173，可在 .env 调整）
pnpm dev

# 构建（自动执行 vue-tsc + vite build）
pnpm build

# 本地预览生产包
pnpm serve

# 代码检查 / 自动修复
pnpm lint
pnpm fix
pnpm lint:stylelint
pnpm lint:prettier
```

常用脚本：

- `pnpm clean:dev`：调用 `scripts/clean-dev.ts` 清理依赖/缓存，解决 HMR 异常。
- `pnpm commit`：基于 cz-git 的交互式提交，自动校验 commitlint。
- `pnpm prepare`：安装 husky 钩子（首次安装依赖时自动执行）。

## 🗂️ 目录结构

```text
src
├─ api/                  # 接口定义与业务服务
├─ assets/               # 静态资源（images/icons/styles/svg）
├─ components/           # 公共组件（core/business）
├─ config/               # 脚手架/业务配置（如 fastEnter、平台配置）
├─ directives/           # 自定义指令（core/business）
├─ hooks/                # 组合式函数（core & feature hooks）
├─ locales/              # 中文文案中心（$t/ useI18n 使用）
├─ router/
│  ├─ core               # 路由装载器、常量
│  ├─ guards             # 前/后置守卫
│  ├─ modules            # 菜单化动态路由
│  └─ routes             # 静态路由
├─ store/                # Pinia store（含持久化策略）
├─ utils/                # 工具库（sys/ui/http/storage 等）
├─ views/                # 页面级视图（auth/dashboard/system/result/...）
├─ plugins/              # 第三方插件封装
├─ mock/                 # 本地 mock 数据
└─ main.ts               # 应用入口（注册 store/router/指令/文案插件/错误处理）
```

## 🧭 配置与环境

- `.env.*` 控制端口、基础路径、API 代理、版本号（`VITE_VERSION` 会注入为 `__APP_VERSION__`）。
- `vite.config.ts`：统一的路径别名（`@` / `@views` / `@utils` 等）、gzip 压缩、Tailwind、Element Plus 主题编译、依赖预构建、scss 全局变量。
- `src/config`：可按模块拆分配置，如 `fastEnter.ts` 定义快捷入口，`modules/` 用于模块 manifest。
- `platform-config.json`（可选）：管理布局模式、标题、路由前缀等平台级配置。

## 🧱 核心能力速览

- **路由体系**：`staticRoutes` 提供无需权限的基础路由，`router/modules` 为功能模块路由集合；`router/core` 的 `ComponentLoader` 可支持动态组件注册，配合守卫（`beforeEach`、`afterEach`）与 `NProgress`。
- **状态管理**：Pinia + `pinia-plugin-persistedstate` + `StorageKeyManager`，按照 `sys-v{version}-{storeId}` 管理持久化键并支持自动迁移。
- **主题与 UI**：`hooks/core/useTheme` 初始化主题变量，Tailwind 全局引入 `@styles/core/tailwind.css` 与 `@styles/index.scss`，配合 Element Plus 定制 SCSS。
- **错误与日志**：`setupErrorHandle` 统一捕获错误、`@utils/sys/console` 负责控制台徽标输出，方便版本识别。
- **工具链**：自动导入（API + 组件）、gzip 压缩、可选打包分析、全局事件总线、表格/表单工具、上传/文件工具等。

## 🧩 业务模块解耦指南

为实现“每个业务模块独立维护 API/router/store，可插拔”：

1. **模块约定**
   - 在 `src/modules/<module-name>/module.config.ts` 描述模块元信息（`routes`、`stores`、`apis`、`permissions`）。
   - 提供 `registerModule(config)` API，由壳在启动阶段扫描或按 manifest 注入。

2. **API 命名空间**
   - 每个模块提供 `api/index.ts`，通过统一的 `registerApi(namespace, serviceFactory)` 与全局 axios 实例对接；业务代码使用 `useApi(namespace)` 获取服务，达到“换实现不换调用”。

3. **路由/菜单插件化**
   - 定义 `ModuleRoute` 类型，包含 `path/component/meta/layoutSlot` 等信息。
   - 壳层提供 `registerModuleRoutes(ModuleRoute[])`，支持运行时 enable/disable，并自动同步菜单与权限。

4. **Manifest & CLI**
   - 在仓库根维护 `module-manifest.json`（或 YAML），记录启用模块、版本、远程地址。
   - CLI 命令示例：`pnpm module:add <name>`、`pnpm module:enable <name>`、`pnpm module:upgrade <name>@version`，自动生成目录、更新 manifest、运行 codemod。

5. **构建策略**
   - 默认内嵌：使用 Vite 动态导入，将每个模块编译为独立 chunk，禁用模块时 tree-shaking。
   - 真正插拔：将模块构建成 npm 包或远程 ESM/UMD，壳在运行时按 manifest 远程加载（可结合 Module Federation/SystemJS）。

> 以上策略可与 Monorepo（核心壳 + 模块包）结合：你维护主仓，业务团队通过 CLI 拉取模板或升级依赖，保证一致性。

## ✅ 开发规范

- **提交规范**：使用 `pnpm commit`，commit message 形如 `feat: 新增海报模板管理`。
- **编码规范**：2 空格缩进、单引号、禁止 `any`、组件命名 PascalCase、hooks/工具 camelCase、常量大写蛇形。
- **样式规范**：优先 Tailwind 原子类，复杂样式放在 `style/*.scss`；Element Plus 主题统一从 `@styles/core` 导入。
- **测试与验证**：至少保证 `pnpm build`、`pnpm lint`、`pnpm lint:stylelint` 通过；鼓励在核心模块旁添加 Vitest 测试（`*.spec.ts`）。
- **配置安全**：环境变量写入 `.env.*`，敏感内容使用 `.env.local` 并忽略；禁止在组件中直接实例化 axios/暴露密钥。

## 🧪 排错与常见命令

- **HMR 异常 / 依赖缓存**：执行 `pnpm clean:dev`，必要时删除 `node_modules` 和 `pnpm-lock.yaml`。
- **打包分析**：临时打开 `vite.config.ts` 中的 `visualizer` 插件，构建后查看 `dist/stats.html`。
- **Mock 数据**：`src/mock` 提供升级/临时 mock，可按业务模块划分。
- **升级日志**：建议结合 Changesets 或内部 Release 工具，在发布 CLI 模板/核心包时产出 CHANGELOG，并附升级指南。

## 📦 发布与分发建议

1. **Monorepo 维护**：在根目录用 `pnpm-workspace.yaml` 管理 `packages/core-shell`、`packages/modules/*`；通过 CI 自动 lint/test/build/changeset version。
2. **CLI 模板**：将核心壳打包为 CLI 可拉取的模板，并提供 `init/upgrade/module` 命令，帮助业务仓快速同步最新改动。
3. **版本策略**：遵循 semver，Breaking 改动 bump major，并在 README/CHANGELOG 中附兼容性说明与 codemod/迁移脚本。
4. **回归流程**：发布前运行固定的 smoke test（登录、主题切换、关键路由/文案、富文本、图表等），避免影响所有下游。

## 🤝 贡献指南

1. Fork 或创建 feature 分支（推荐 `feature/<module>`、`fix/<issue>`）。
2. 开发前同步主分支并保持 rebase-clean。
3. 发布 PR 时附：变更摘要、关联 issue、测试命令输出/截图、影响模块、风险/回滚方案；UI 变更提供截图或短视频。
4. 通过 Code Review 后再合并，禁止直接推送到主分支。

## 📮 FAQ

| 问题 | 建议方案 |
| --- | --- |
| 需要新增业务模块？ | 使用 CLI `module:add` 或复制示例模块，填写 `module.config.ts`，注册 API/路由/store。 |
| 如何让业务项目快速升级壳？ | 发布新版本 CLI/核心包，业务侧运行 `cli upgrade` 或 `pnpm up @art/core-shell`，按提示解决冲突。 |
| 是否可以远程加载业务模块？ | 可以，将模块编译成独立 UMD/ESM，壳根据 manifest 通过 `import(/* @vite-ignore */ url)` 或 Module Federation 动态注入。 |
| 如何调整界面文案？ | 修改 `src/locales/langs/zh.json` 中的字段，`$t`/`useI18n` 会自动读取最新内容。 |

---

如需进一步定制（例如 CLI 设计、模块化 Manifest、Monorepo 规划等），可以在 Issues 中描述需求或直接联系维护者，我们会提供相应的架构与实现建议。
