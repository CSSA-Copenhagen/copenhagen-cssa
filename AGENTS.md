# 维护约定

- 只改用户明确指定的内容或细节，保留其余模块；用户新的明确要求优先。
- 外观沿用 vuepress-theme-plume 默认样式，只自定义酒红配色与苹果风格系统字体（`src/.vuepress/styles/theme.css`）。固定当前导航结构与语言菜单、官方名称和 logo、首页新港视频与封面、首页标题及文案、活动卡片/筛选/信息框格式。禁止顺手改版、改写文案或全局重构；样式调整限目标组件。
- 保持 VuePress 2 + vuepress-theme-plume + TypeScript 的纯静态站点，构建产物不依赖特定托管平台；保留 `/zh`、`/en`、`/da` 路由。不要引入后台、数据库或更换技术栈。
- 内容用 Markdown 在 `src/<语言>/` 维护，三语页面同步；日期、链接、照片用真实资料，成员空位与部门不显示人数的规则保留。
- 修改后执行 `pnpm check`；界面变更仅检查相关页面的桌面、手机与三语显示。修复问题时不扩展改动范围。
- 不代用户执行 git init、commit、push、创建远端仓库或部署；提供命令由用户操作。

# 项目概况

哥本哈根学联（Copenhagen CSSA）官网。VuePress 2、vuepress-theme-plume、Vue 3、TypeScript，Node.js 22（见 `.nvmrc`），pnpm 管理依赖（版本见 `package.json` 的 `packageManager`）。运行时依赖只有图表库 `mermaid`、`echarts`、`chart.js`，新增依赖需用户同意。VuePress 与 Plume 是预发布版本，固定精确版本号。

## 常用命令

```bash
pnpm install --frozen-lockfile  # 安装依赖
pnpm docs:dev                   # 本地开发，http://127.0.0.1:8080
pnpm docs:dev-clean             # 清除缓存与临时文件后启动开发服务器
pnpm format                     # Prettier 格式化
pnpm check                      # format:check + typecheck + docs:build，CI 同样执行这一步
```

构建产物在 `src/.vuepress/dist`。GitHub Actions：`.github/workflows/ci.yml` 在 PR 时执行 `pnpm check`；`.github/workflows/deploy.yml` 在 push 到任意分支或手动触发时检查 Plume 新版本（有新版本则自动更新依赖并提交、重新触发部署），执行 `pnpm check` 后部署到 GitHub Pages，并通过 Server酱推送结果。

## 目录与职责

| 路径                               | 内容                                                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `src/zh/`、`src/en/`、`src/da/`    | 三语页面，文件一一对应：`README.md` 首页、`about`、`guide`、`join`、`contact`、`events/`                             |
| `src/<语言>/events/*.md`           | 活动文章（Plume post 集合）；`events/README.md` 是活动列表页                                                         |
| `src/README.md`                    | 根路径 `/`，跳转到 `/zh/`                                                                                            |
| `src/.vuepress/config.ts`          | 站点语言、SEO、Markdown 功能开关等 `plumeTheme()` 选项                                                               |
| `src/.vuepress/plume.config.ts`    | 导航栏、活动集合、页脚、主题文案（可热更新）                                                                         |
| `src/.vuepress/client.ts`          | 注册自定义组件与布局插槽                                                                                             |
| `src/.vuepress/components/`        | `HomeVideoBanner`（首页视频）、`EventCards`（活动卡片与筛选）、`EventInfo`（活动信息框）、`WechatCopy`（微信号复制） |
| `src/.vuepress/plugins/cssa.ts`    | 按文件路径生成网址、活动数据传给客户端、结构化数据、旧路径跳转页                                                     |
| `src/.vuepress/data/`              | 站点信息（`site.ts`，含正式域名）、语言列表、配置与组件用到的三语词条（`i18n/`）                                     |
| `public/images/`、`public/videos/` | frontmatter（封面、首页视频）与 logo 用的素材，写 `/images/...`                                                      |
| `src/assets/images/`               | 正文图片，用相对 Markdown 文件的路径引用（`../assets/images/...`）                                                   |
| `docs/`                            | `content-guide.md` 内容维护、`content-sources.md` 资料来源、`assets.md` 素材授权、`deployment.md` 部署               |

## 编码约定

- 网址由 `plugins/cssa.ts` 按文件路径生成（`zh/about.md` → `/zh/about/`），关闭了 Plume 的 `autoFrontmatter`，不手写 `permalink`。
- 自定义组件在 `client.ts` 全局注册，样式只用 Plume 的 CSS 变量（`--vp-c-brand-1` 等），组件内 `<style scoped>`。组件文案放在 `data/i18n/`，`zh.ts` 定义 `Dictionary` 类型，`en.ts`、`da.ts` 必须符合该类型。
- Plume 配置遵循 “一个选项只写一处”：能热更新的放 `plume.config.ts`，其余放 `config.ts`。修改配置或使用 Plume 扩展语法前，参考 `vuepress-plume-config`、`vuepress-plume-markdown` 两个技能（pnpm 安装时链接到 `.agents/skills/`、`.claude/skills/`，不提交、不修改）；以 `node_modules/vuepress-theme-plume/dist/shared/index.d.ts` 为准。
- 格式遵循 `.prettierrc.json`：100 列、双引号、分号、尾逗号。
- 三语页面改动要同时改 `zh`、`en`、`da` 三个文件；没有译文时保留中文原文，不自行编造。
- 活动按 frontmatter `createTime`（文章发布日期）从新到旧排序；`event.date` 是显示用的举办时间，`event.startDate`/`endDate` 只用于结构化数据。未确认的时区、日期不推断。
- 新增或替换图片、视频时，在 `docs/content-sources.md` 或 `docs/assets.md` 记录来源；不使用外链图片。
- 内容字段与录入规则的细节以 `docs/content-guide.md` 为准，修改相关规则时同步更新该文档。
