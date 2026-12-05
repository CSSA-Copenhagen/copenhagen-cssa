# 维护约定

- 设计基线：2026-10-03。只改用户明确指定的内容或细节，保留其余模块；用户新的明确要求优先。
- 固定当前导航结构与语言菜单、官方名称和 logo、首页新港视频与封面、首页标题及文案、酒红配色与苹果风格系统字体、新生指南双栏、活动卡片/筛选/详情格式。禁止顺手改版、改写文案或全局重构；样式调整限目标组件。
- 保持 Next.js App Router + TypeScript、纯前端静态预渲染及 Vercel 兼容；保留现有目录和 `/zh`、`/en`、`/da` 路由。不要引入后台、数据库或更换技术栈。
- 内容在 `src/content/` 维护，三语文案同步；日期、链接、照片用真实资料，成员空位与部门不显示人数的规则保留。
- 修改后执行 `npm run check`；界面变更仅检查相关页面的桌面、手机与三语显示。修复问题时不扩展改动范围。
- 不代用户执行 git init、commit、push、创建远端仓库或部署；提供命令由用户操作。

# 项目概况

哥本哈根学联（Copenhagen CSSA）官网。Next.js 16 App Router、React 19、TypeScript 5.9，Node.js 22（见 `.nvmrc`）。运行时依赖只有 `next`、`react`、`react-dom`、`lucide-react`，以及读取 Markdown 内容用的 `marked`、`yaml`（`src/lib/markdown.ts`），新增依赖需用户同意。

## 常用命令

```bash
npm ci             # 安装依赖
npm run dev        # 本地开发，http://127.0.0.1:3000
npm run format     # Prettier 格式化
npm run check      # format:check + lint + typecheck + build，CI 同样执行这一步
```

`typecheck` 会先运行 `next typegen` 生成路由类型。GitHub Actions（`.github/workflows/ci.yml`）在 push 到 `main` 和 PR 时执行 `npm run check`。

## 目录与职责

| 路径                               | 内容                                                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/app/[locale]/`                | 三语页面：首页、`about`、`events`、`events/[slug]`、`guide`、`join`、`contact`                                      |
| `src/app/[locale]/layout.tsx`      | 页头页脚、元数据、`generateStaticParams`；`dynamicParams = false`                                                   |
| `src/app/globals.css`              | 全局变量（`--wine` 等配色、`--sans` 字体）与大部分页面样式                                                          |
| `src/app/sitemap.ts`、`robots.ts`  | 由 `site.url` 生成；新增页面需加入 `pagePaths`                                                                      |
| `src/components/`                  | 按栏目分组的组件；`layout/`、`contact/` 等部分组件配有同名 `*.module.css`                                           |
| `src/content/`                     | 全部站点内容（活动、成员、指南、招新、联系、动态、相册、站点信息）                                                  |
| `src/i18n/`                        | `config.ts` 语言列表与 `localePath()`；`dictionaries/zh.ts` 定义 `Dictionary` 类型，`en.ts`、`da.ts` 必须符合该类型 |
| `src/lib/`                         | 活动排序与日期格式化、SEO 工具（`absoluteUrl`、hreflang）、首屏视频                                                 |
| `src/types/content.ts`             | 活动、成员、指南章节等内容类型                                                                                      |
| `public/images/`、`public/videos/` | 素材本地备份；站点引用存储桶 `https://static.cssa.dk/images/...`、`/videos/...`                                     |
| `docs/`                            | `content-guide.md` 内容维护、`content-sources.md` 资料来源、`assets.md` 素材授权、`deployment.md` 部署              |

`next.config.ts` 把 `/` 和无语言前缀的栏目路径重定向到 `/zh`。

## 编码约定

- 默认使用服务端组件；只有交互组件（页头、语言切换、首屏视频、活动筛选、微信复制）加 `"use client"`。
- 页面通过 `getPageLocale(params)` 校验语言，通过 `getDictionary(locale)` 取文案；站内链接用 `localePath(locale, path)` 生成。
- 导入使用 `@/` 别名（指向 `src/`）。格式遵循 `.prettierrc.json`：100 列、双引号、分号、尾逗号。
- 三语文案改动要同时改 `zh.ts`、`en.ts`、`da.ts`；内容对象中的英语、丹麦语放在 `translations.en`、`translations.da` 或 `zh`/`en`/`da` 字段，没有译文时保留中文原文，不自行编造。
- 活动按 `publishedAt` 从新到旧排序；`date` 是显示用的举办时间，`startDate`/`endDate` 只用于结构化数据。未确认的时区、日期不推断。
- 新增或替换图片、视频时，在 `docs/content-sources.md` 或 `docs/assets.md` 记录来源；图片、视频上传到存储桶 `static.cssa.dk`，内容中写完整地址，不使用其他外链图片。
- 内容字段与录入规则的细节以 `docs/content-guide.md` 为准，修改相关规则时同步更新该文档。
