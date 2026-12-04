# 构建与部署

网站是纯静态站点，构建结果可以放到任何静态托管服务上（GitHub Pages、Cloudflare Pages、Netlify、自有服务器等），不依赖特定平台。以下步骤由你自行操作。

## 构建

```bash
pnpm install --frozen-lockfile
pnpm check
```

`pnpm check` 依次执行格式检查、类型检查和构建，产物在 `src/.vuepress/dist/`。把这个目录的全部内容上传到托管服务的网站根目录即可。只想构建时执行 `pnpm docs:build`。

托管服务需要的设置：

| 项目     | 值                                           |
| -------- | -------------------------------------------- |
| Node.js  | 22（见 `.nvmrc`）                            |
| 安装命令 | `pnpm install --frozen-lockfile`             |
| 构建命令 | `pnpm docs:build`                            |
| 输出目录 | `src/.vuepress/dist`                         |
| 网站路径 | 域名根路径 `/`（`config.ts` 中 `base: "/"`） |

根路径 `/` 和旧的无语言前缀网址都由构建生成的静态跳转页处理，不需要在托管服务中配置重定向。404 页面是 `404.html`，多数静态托管会自动使用。

## 示例：GitHub Pages

1. 在仓库 Settings → Pages 中，Source 选择 **GitHub Actions**。
2. 仓库已包含 `.github/workflows/deploy.yml`，推送到 `main` 或在 Actions 页面手动运行时依次执行：
   - 检查 `vuepress-theme-plume` 是否有新版本（比较 GitHub Release 与 npm，只升级不降级）。有新版本时用 `vp-update` 更新依赖、提交到 `main`，再重新触发一次部署；本次不部署。
   - 执行 `pnpm check`，把 `src/.vuepress/dist` 部署到 GitHub Pages。
   - 通过 Server酱推送部署结果。需要在 Settings → Secrets and variables → Actions 中添加 `SERVERCHAN_SENDKEY`（Server酱³ 的 `scx-...` 密钥）；未设置时只跳过推送，不影响部署。
3. 使用自有域名（当前为 `https://www.cssa.dk`）时，在 Settings → Pages → Custom domain 填写域名，并按提示在域名服务商处添加 DNS 记录。

GitHub Pages 文档：<https://docs.github.com/en/pages>。私有仓库能否使用 Pages 取决于账号套餐。

## 以后更新内容

在本地修改 `src/<语言>/` 下的 Markdown，`pnpm docs:dev` 预览满意后：

```bash
pnpm check
git add .
git commit -m "Update website content"
git push
```

托管服务与仓库连接后，推送到 `main` 会触发新部署。

## 更换域名

只改 `src/.vuepress/data/site.ts` 的 `url`，sitemap、robots.txt、canonical、hreflang 与结构化数据会一起更新。
