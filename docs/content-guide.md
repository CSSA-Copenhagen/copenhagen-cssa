# 内容维护说明

## 最常用的文件

| 内容                                     | 文件                                                                   |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| 中文学联名称、介绍、公众号、首屏素材     | `src/content/site.ts`                                                  |
| 活动记录与详情                           | `src/content/events/<活动>/index.zh.md`、`index.en.md`、`index.da.md`  |
| 学联动态（推送）                         | `src/content/updates/<动态>/index.zh.md`、`index.en.md`、`index.da.md` |
| 成员与部门                               | `src/content/team.ts`                                                  |
| 新生指南章节与正文                       | `src/content/guide.ts`、`src/content/guide-translations.ts`            |
| 社群管理员、外联部合作微信、小红书二维码 | `src/content/contact.ts`                                               |
| 招新条件、流程、部门要求与报名表         | `src/content/join.ts`                                                  |
| 三语首页标题、导航与栏目文案             | `src/i18n/dictionaries/zh.ts`、`en.ts`、`da.ts`                        |
| 往期活动照片                             | `src/content/memories.ts`、存储桶 `images/memories/`                   |
| 颜色、字号、间距与响应式规则             | `src/app/globals.css`                                                  |
| 网站文字标识                             | `src/components/layout/brand.tsx`                                      |

图片和视频存放在存储桶 `static.cssa.dk`，分别上传到 `images/`、`videos/` 目录，内容里写完整地址，如 `https://static.cssa.dk/images/文件名.jpg`。`next.config.ts` 的 `images.remotePatterns` 只允许该域名（不限路径，素材传错目录也能显示）；不使用其他外部图片，避免变更、失效或未经授权。

活动和学联动态用 Markdown 文件维护，写法见下方「填写活动」与「招新与学联动态」，也可以在「内容管理后台」中编辑；关于学联的详细介绍在 `src/content/association.ts` 维护。

## 填写成员

编辑 `src/content/team.ts`，把当前生成的四个占位对象替换成实际数组。例如：

```ts
export const team: TeamMember[] = [
  {
    id: "member-1",
    name: "实际姓名",
    role: "实际职务",
    university: "实际学校 / 专业",
    photo: "https://static.cssa.dk/images/member-1.jpg",
  },
];
```

没有资料时保留 `null`，页面自动显示占位文字。建议人像图比例接近 4:5。部门名称与职责也在这个文件中。

## 填写活动

每条活动是 `src/content/events/` 下的一个文件夹，文件夹名就是网址：`src/content/events/your-event-slug/` 对应 `/zh/events/your-event-slug`，英语、丹麦语版本分别以 `/en`、`/da` 开头。文件夹名不能重复，建议使用小写英文字母、数字和短横线。当前已录入 BII 参访、2026迎新会邀请函和 Buddy Program 2026 三条真实记录，均为往期。

文件夹里放 `index.zh.md`（必需）、`index.en.md` 和 `index.da.md`。两行 `---` 之间是活动信息，下面是正文。`index.zh.md` 示例：

```md
---
title: 实际活动名称
category: 实际分类
summary: 一句简短的活动介绍。
date: 实际日期与时间（注明时区）
location: 实际地点
status: upcoming
number: "04"
publishedAt: 2026-10-01
image: https://static.cssa.dk/images/your-event.jpg
sourceUrl: https://mp.weixin.qq.com/s/实际文章链接
---

第一段正文。

第二段正文。
```

`index.en.md`、`index.da.md` 只写需要翻译的 `title`、`category`、`summary`、`date`、`location`（有安排时加 `schedule`）和正文；状态、日期、图片和链接只写在 `index.zh.md`。没有 `index.en.md` 或 `index.da.md` 时，对应语言显示中文原文。

- `title`、`category`、`summary`、`date`、`location` 必填，`index.zh.md` 还必须有 `status` 和 `number`；缺少时构建会报错并指出文件。
- `status` 为 `upcoming`（近期）或 `past`（往期）。
- `number` 是两位编号，加引号写成 `"04"`；没有封面图时显示在占位图上。
- `publishedAt` 使用实际文章发布日期（如 `2026-10-01`），列表自动从新到旧排序；不填时显示在最后。`date` 单独记录活动举办时间。
- `startDate`（可选）填写供搜索引擎读取的活动开始时间，如 `2026-09-19T15:30:00+02:00`（丹麦夏令时 `+02:00`，冬令时 `+01:00`）；只知道日期时写 `2026-09-17`。`endDate` 同理。填写后详情页输出活动结构化数据，页面显示不变；没有明确举办时间的条目不填。
- `sourceUrl` 填原文地址，详情页会显示原文入口；联系信息与招新内容分别维护在 `contact.ts` 与 `join.ts`，不录入活动列表。
- 不填 `image` 会显示编号占位。
- 不填 `registrationUrl` 会显示“报名信息待公布”。填入完整的 `https://...` 报名链接后，近期活动详情页显示报名按钮。
- 正文是 Markdown：段落之间空一行，一段话写在同一行里不要中途换行；可以用 `**加粗**`、`[链接文字](https://...)` 和列表。正文里的 HTML 标签会原样显示为文字；链接和图片地址只能以 `https://`、`http://`、`mailto:`、`tel:`、`/`、`#`、`./` 或 `../` 开头，其他地址只保留文字。
- 修改活动后重新构建或推送到已连接 Vercel 的仓库，静态详情页会更新。

活动可以增加 `schedule`（时间与说明）及 `gallery`（图片地址、宽、高）：

```md
schedule:

- time: 15:30–15:55
  description: 入场签到
  gallery:
- src: https://static.cssa.dk/images/events/your-photo.webp
  width: 1080
  height: 720
```

英语、丹麦语活动安排写在各自文件的 `schedule`。`galleryIsChinese: true` 会在原始海报前显示中文素材说明。往期活动不显示报名按钮。

## 招新与学联动态

招新公告及官方报名表地址、公告发布日期、截止日期在 `src/content/join.ts` 的 `recruitment` 更新。申请条件、流程与各部门要求分别维护中文、英语、丹麦语版本。截止时间按原文显示，未推断时区。招新截止后，应同步调整加入我们页面的报名入口与动态摘要，或替换为下一届信息。

学联动态（招新公告、节日问候等推送）每条是 `src/content/updates/` 下的一个文件夹，放 `index.zh.md`（必需）、`index.en.md` 和 `index.da.md`，只填两行 `---` 之间的信息，不需要正文。动态按发布日期从新到旧展示。`index.zh.md` 示例：

```md
---
title: 哥哈学联祝您中秋快乐！
summary: 一两句摘要。
publishedAt: 2026-09-25
image: https://static.cssa.dk/images/updates/mid-autumn-2026.webp
imageShape: portrait
href: https://mp.weixin.qq.com/s/实际文章链接
---
```

- `index.en.md`、`index.da.md` 只写 `title`、`summary`（招新卡片还有 `coverTitle`）；没有译文时显示中文原文。
- `href` 写站内路径（如 `/join`）时链接到当前语言的对应页面；写 `https://` 开头的地址时作为原文在新窗口打开。
- `imageShape` 为 `portrait`（竖版海报）、`landscape`（横图）或 `recruitment`（招新卡片，配合 `coverTitle` 显示封面文字）。
- 招新动态的 `publishedAt` 与 `join.ts` 中的 `recruitment.publishedAt` 保持一致。招新、联系信息与节日祝福不进入活动列表。

## 内容管理后台

网站接入了 [Sveltia CMS](https://sveltiacms.app/)，可在浏览器中编辑活动与学联动态，三种语言在同一页面切换。后台页面与配置在 `public/admin/`，字段对应本文的录入规则；修改字段规则时同步更新 `public/admin/config.yml`。

- 打开网站的 `/admin`（本地为 <http://127.0.0.1:3000/admin>）。
- 登录方式一：使用 [Sveltia CMS Additions](https://sveltiacms.app/en/docs/additions) 账号登录（服务部署在 Cloudflare Worker `https://cms.cssa.dk`，即 `config.yml` 中的 `base_url`）。成员账号由管理员在 Additions 的 Administration 页面创建并分配角色（管理员、编辑、只读），成员无需 GitHub 账号，也不用填写令牌或密钥。保存后通过 Additions 的 GitHub App 提交到 `config.yml` 中 `backend` 设定的仓库与分支，触发重新部署。
- 登录方式二：本地运行 `npm run dev` 后，用 Chrome 或 Edge 打开后台，选择 Work with Local Repository 并选中项目文件夹，修改直接写入本地文件，由维护者检查和提交。
- 新建条目时填写的 slug 就是文件夹名和网址，使用小写英文字母、数字和短横线，请手动填写英文 slug，格式不符时后台不允许保存（两个栏目的 `slug.pattern`）。`config.yml` 的 `slug.encoding: ascii` 会去掉非 ASCII 字符，自动生成的 slug 不会包含中文，但中文标题可能生成空的或不达意的 slug。未填写的可选字段不会写入文件（`output.omit_empty_optional_fields`）；手动编辑的文件里留空的字段（空文字、空列表）也按未填写处理。英语、丹麦语可在编辑页关闭，关闭后不生成对应文件，页面显示中文原文。
- 后台上传的图片默认直接存入 Cloudflare R2 存储桶（`config.yml` 的 `media_libraries.cloudflare_r2`），素材库打开的是存储桶根目录，可浏览全部文件；上传时请选择或进入对应目录（活动图片放 `images/events/`，动态图片放 `images/updates/`），内容中写入 `https://static.cssa.dk/...` 完整地址。上传时图片会自动转为 WebP（宽度不超过 2048 像素，`media_libraries.all.transformations`），转换后仍超过 3MB（`media_libraries.all.max_file_size`）时后台会拒绝上传。R2 的 Secret Access Key 由管理员在 Additions 的 Administration 页面填写一次，所有成员共用，不写入仓库；存储桶的 CORS 按来源分 4 条规则（`https://www.cssa.dk`、`https://cssa.dk`、`http://localhost:3000`、`http://127.0.0.1:3000`），允许 `GET`、`PUT`、`DELETE`、`HEAD`。`cssa.dk` 区域的自动图片处理（Images 的 "Automatic Image Processing"）已停用：经它处理的图片会丢掉存储桶的 CORS 头，而这条规则只能按扩展名或路径触发，不能排除 `static.cssa.dk`。网站页面里的图片由 Next.js 的 `<Image>` 优化，不受影响；重新启用前需先确认 CORS 头仍然存在。图片来源仍需在 `docs/content-sources.md` 或 `docs/assets.md` 记录。
- 后台角色（管理员、编辑、只读）作用于整个后台，不能把编辑限制在某个目录，所有成员共用同一把 R2 密钥。因此存储桶 `image` 用 R2 锁定规则（Bucket lock）防止误删，对任何密钥都生效：
  - 永久锁定 `images/cssa-logo.jpg`、`images/nyhavn-poster.jpg`、`images/wechat-official-qr.png`、`images/wechat-qr.webp`、`images/xiaohongshu-qr.png` 和首页视频 `videos/nyhavn.mp4`，不能删除或覆盖。需要更换时，上传一个新文件名，再改内容里的地址，不用解锁；新增核心素材时由管理员在 Cloudflare 控制台补一条规则。
  - 普通上传不加锁，传错的文件（比如含个人信息或未经同意的照片）可以立即删除。
- 备份：核心素材在 `public/images/`、`public/videos/` 有本地副本，应与存储桶保持一致。整个存储桶由私有仓库 `CSSA-Copenhagen/r2-backup` 自动备份，每天一次，网站每次正式部署成功后也会备份一次（本仓库的 `.github/workflows/r2-backup.yml`）。备份只增不删，R2 中删除的文件仍留在备份里；恢复方法见该仓库的 README。
- 快速翻译通过 [AIHubMix](https://aihubmix.com) 调用模型（`config.yml` 的 `ai_providers`，请求从浏览器直接发往 `https://aihubmix.com`），可选 GPT-6 Luna（默认）、Claude Haiku 5.5、MiMo V2.6 Flash、MiMo V2.6 Pro、DeepSeek V4.1 Flash、GLM 5.3 Flash，与 AIHubMix 密钥的模型范围一致；增减模型时两边同步修改。翻译时各模型均关闭深度思考。AIHubMix API Key 由管理员在 Additions 的 Administration 页面填写一次，所有成员共用，不写入仓库（Additions 1.3.1 不接受自定义服务的 ID，Worker 仓库 `CSSA-Copenhagen/sveltia-cms` 用 `scripts/patch-additions.js` 放宽了这条校验；Additions 升级后补丁失效时部署会中止，需检查新版本是否已支持）；成员只需在后台设置的翻译服务中选择模型。共用密钥会下发到每位成员的浏览器，建议在 AIHubMix 为它设置额度上限。密钥按 `ai_providers` 中的 `name` 和接口域名保存，改动这两项后需重新填写。
- 后台保存时会重写 YAML，文件中的注释不保留。

## 联系方式与二维码

公众号搜索名称在 `src/content/site.ts` 的 `wechatName` 更新。官方 logo 在 `logo` 更新；浏览器图标对应 `src/app/[locale]/icon.jpg`。

当前联系页使用公众号搜索名称、微信公众号二维码、小红书完整二维码、合作邮箱与真实社群管理员微信。公众号二维码和邮箱在 `src/content/site.ts` 的 `wechatQr`、`email` 更新。社群、外联部联系方式及小红书图片在 `src/content/contact.ts` 更新。二维码应使用清晰、带白色留边的原图，注意区分微信与小红书。

留学手册入口和章节导览在 `src/content/guide.ts` 更新，手册共建菜单路径也在这个文件。

## 首屏影像

首屏与整体设计已定版，未经用户明确要求不替换。当前使用存储桶中的 `https://static.cssa.dk/videos/nyhavn.mp4` 与 `https://static.cssa.dk/images/nyhavn-poster.jpg`。如用户明确要求替换成学联自有影像，再同步更新 `site.hero` 的出处。视频建议静音、约 10 秒、H.264 MP4，使用匹配的静态封面。

## 语言与部门

网站支持 `/zh`（中文）、`/en`（英语）、`/da`（丹麦语）。通用文字在 `src/i18n/dictionaries/` 中维护，三份文案使用同一 TypeScript 类型，缺少字段时检查会报错。学联名称下方显示当前语言的组织全称。

部门名称和职责在 `src/content/team.ts` 以 `zh`、`en`、`da` 三个字段维护，不包含人数。成员姓名不会自动翻译。活动与学联动态的英语、丹麦语内容写在各自文件夹的 `index.en.md`、`index.da.md` 中。没有译文时保留中文原文。

照片相册在 `src/content/memories.ts` 维护，标题、说明和图片替代文字在三语文案的 `gallery` 中同步修改。相册保留提供的原图，内嵌中文标注不改写，点击可查看完整图片。留学手册、招新原文及公众号名称保持原始内容，英语和丹麦语页面注明原文为中文。

## 正式上线

先填写真实成员资料，核对现有内容，并按实际情况更新近期活动。网站已允许搜索引擎收录：`src/app/[locale]/layout.tsx` 的元数据为 `robots: { index: true, follow: true }`。如需暂时停止收录，把两个值改回 `false`；这不会限制访问权限。

正式域名在 `src/content/site.ts` 的 `url` 维护，`/sitemap.xml`、`/robots.txt`、canonical 与三语 hreflang 都由它生成，更换域名时只改这一处。新增页面时，把路径加入 `src/app/sitemap.ts` 的 `pagePaths`；活动详情页会自动进入 sitemap。各页面的搜索描述沿用页面顶部的介绍文案，无需单独维护。

日常修改后执行 `npm run check`，检查通过再由维护者提交和推送代码。
