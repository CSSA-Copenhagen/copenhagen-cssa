# Copenhagen CSSA

哥本哈根学联官网。基于 [VuePress 2](https://v2.vuepress.vuejs.org/) 与 [vuepress-theme-plume](https://theme-plume.vuejs.press/)，内容用 Markdown 维护，生成纯静态页面，支持中文、英语和丹麦语。

## 本地开发

使用 Node.js 22（见 `.nvmrc`）与 pnpm。

```bash
pnpm install
pnpm docs:dev        # http://127.0.0.1:8080
pnpm docs:dev-clean  # 清除缓存后启动开发服务器
```

```bash
pnpm format          # 统一格式化
pnpm typecheck       # 类型检查
pnpm docs:build      # 生产构建，输出到 src/.vuepress/dist
pnpm check           # 格式检查 + 类型检查 + 构建
```

## 项目结构

```text
src/
  README.md             根路径，跳转到 /zh/
  zh/ en/ da/           三语页面（首页、关于、活动、指南、加入、联系）
    events/             活动文章；README.md 是活动列表页
  .vuepress/
    config.ts           站点、SEO 与 Markdown 功能
    plume.config.ts     导航栏、活动集合、页脚
    client.ts           注册组件与布局插槽
    components/         首页视频、活动卡片与筛选、活动信息框、微信号复制
    plugins/cssa.ts     网址、活动数据、结构化数据、旧路径跳转
    data/               站点信息与三语词条
    styles/theme.css    品牌色与字体
public/
  images/               本地图片
  videos/               首屏视频
docs/                   内容维护、素材来源与部署说明
```

内容维护见 [docs/content-guide.md](docs/content-guide.md)，部署见 [docs/deployment.md](docs/deployment.md)。
