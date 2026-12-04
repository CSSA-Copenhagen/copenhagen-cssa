# 内容维护说明

网站内容都是 Markdown 文件，按语言放在 `src/zh/`、`src/en/`、`src/da/`，三个目录的文件一一对应。改动一种语言时，同步修改另外两种；没有译文时保留中文原文。

## 最常用的文件

| 内容                               | 文件                                              |
| ---------------------------------- | ------------------------------------------------- |
| 首页：首屏文案、学联动态、成员占位 | `src/<语言>/README.md`                            |
| 关于学联、部门与团队               | `src/<语言>/about.md`                             |
| 活动文章                           | `src/<语言>/events/*.md`                          |
| 活动列表页的介绍文字               | `src/<语言>/events/README.md`                     |
| 新生指南与留学手册入口             | `src/<语言>/guide.md`                             |
| 招新条件、流程、部门要求与报名表   | `src/<语言>/join.md`                              |
| 联系方式、二维码、社群管理员微信   | `src/<语言>/contact.md`                           |
| 导航栏、页脚、404 与组件文案       | `src/.vuepress/data/i18n/zh.ts`、`en.ts`、`da.ts` |
| 正式域名、logo、合作邮箱、首屏出处 | `src/.vuepress/data/site.ts`                      |
| 品牌色与字体                       | `src/.vuepress/styles/theme.css`                  |

图片放在 `public/images/`，Markdown 里写 `/images/文件名.jpg`，省略 `public`。优先使用本地图片，避免外部图片变更、失效或未经授权。

页面排版用 Plume 的 Markdown 扩展，常用的有 `::: card` / `:::: card-grid`（卡片）、`::: steps`（步骤）、`::: collapse`（折叠）、`::: info`（提示框）。容器嵌套时外层冒号更多；列表或段落后的 `:::` 结束标记前空一行。语法见 <https://theme-plume.vuejs.press/guide/markdown/>。

## 填写活动

在三个语言的 `events/` 目录各建一个同名文件，例如 `your-event-slug.md`。文件名就是网址：`/zh/events/your-event-slug/`，建议用小写英文字母、数字和短横线。

```md
---
title: 实际活动名称
createTime: "2026-10-01"
description: 一句简短的活动介绍。
cover: /images/events/your-event.jpg
tags:
  - 实际分类
event:
  status: upcoming
  date: 实际日期与时间
  location: 实际地点
  registrationUrl: https://...
  startDate: "2026-10-10T14:00:00+02:00"
---

一句简短的活动介绍。

<!-- more -->

## 活动介绍

第一段正文。
```

- `createTime` 填实际文章发布日期，活动卡片与列表按它从新到旧排序。加引号，避免被识别成日期对象。
- `description` 用于活动卡片摘要和搜索引擎描述；`<!-- more -->` 之前的正文是摘要。
- `cover` 是卡片与文章封面，不填时卡片显示纯色占位。
- `tags` 第一项显示为卡片上的分类。
- `event.status` 为 `upcoming`（近期）或 `past`（往期），决定卡片筛选和信息框里的报名状态。
- `event.date`、`event.location` 显示在卡片和文章顶部的“活动信息”框中，无需在正文重复。
- `event.registrationUrl` 只在近期活动中显示为报名链接；不填时显示“报名信息待公布”。往期活动显示“活动已结束”。
- `event.startDate`、`event.endDate`（可选）供搜索引擎读取，如 `2026-09-19T15:30:00+02:00`（丹麦夏令时 `+02:00`，冬令时 `+01:00`）；只知道日期时写 `2026-09-17`。没有明确举办时间不填。
- 活动安排写成列表，原文海报等图片直接用 Markdown 图片语法，原文链接放在正文末尾。

## 招新与学联动态

招新公告、报名表地址、发布日期与截止日期在 `join.md` 的招新卡片中更新。截止时间按原文显示，不推断时区。招新截止后，同步调整加入我们页面的报名入口与首页“学联动态”中的招新卡片，或替换为下一届信息。

首页的“学联动态”是 `README.md` 中的卡片，按发布日期从新到旧手动排列。招新、联系信息与节日祝福不进入活动列表。

## 联系方式与二维码

微信号用组件显示，读者可以一键复制：

```md
<WechatCopy value="微信号" />
<WechatCopy value="哥本哈根CSSA" label="公众号名称" />
```

公众号二维码、小红书二维码、合作邮箱与社群管理员微信在 `contact.md` 更新，社群管理员微信同时出现在 `guide.md`。二维码应使用清晰、带白色留边的原图，注意区分微信与小红书。logo 与浏览器图标对应 `site.ts` 的 `logo`。

## 填写成员

成员卡片在 `about.md` 和首页 `README.md` 的“学联团队”卡片组中。没有资料时保留“姓名待补充”等占位文字，部门不写人数。

## 首屏影像

首屏与整体设计已定版，未经用户明确要求不替换。首页 `README.md` 的 `HomeVideoBanner` 区块使用本地 `public/videos/nyhavn.mp4`（`video`）与 `public/images/nyhavn-poster.jpg`（`banner`，同时是封面与视频加载失败时的背景）。视频静音循环，系统开启“减少动态效果”时不播放。如用户明确要求替换成学联自有影像，同步更新 `site.ts` 中 `hero` 的出处（页脚署名）。视频建议静音、约 10 秒、H.264 MP4，使用匹配的静态封面。

## 语言

网站支持 `/zh`（中文）、`/en`（英语）、`/da`（丹麦语）。导航栏、页脚与组件文案在 `src/.vuepress/data/i18n/` 维护，三份文案使用同一 TypeScript 类型，缺少字段时 `pnpm check` 会报错。Plume 没有内置丹麦语界面文字，相关标签在 `plume.config.ts` 中补充。

照片相册保留提供的原图，内嵌中文标注不改写。留学手册、招新原文及公众号名称保持原始内容，英语和丹麦语页面注明原文为中文。

## 搜索引擎

正式域名在 `src/.vuepress/data/site.ts` 的 `url` 维护，`/sitemap.xml`、`/robots.txt`、canonical 与三语 hreflang 都由它生成，更换域名时只改这一处。新增页面会自动进入 sitemap。各页面的搜索描述是 frontmatter 的 `description`。

旧网址（`/about`、`/events/<slug>` 等不带语言前缀的路径）在构建时生成跳转页，指向中文页面。

日常修改后执行 `pnpm check`，检查通过再由维护者提交和推送代码。
