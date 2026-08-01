# 澳琴智聘就業平台

这是一个 React 19 + TypeScript + Vite 8 的响应式团队介绍页。页面内容以 `创造营团队介绍页面_信息填写模板.docx` 为唯一事实来源；未提供的图片、流程图、二维码和技能标签均保留为明确的待补充位。

## 本地运行

要求 Node.js 20.19+ 或 22.12+。

```powershell
npm.cmd install
npm.cmd run dev
```

构建生产文件：

```powershell
npm.cmd run build
```

构建结果位于 `dist/`，可部署为纯静态站点。

## 部署

### Vercel（推荐）

1. 将仓库推送到 GitHub。
2. 在 Vercel 导入该仓库。
3. 保持默认设置，Vercel 会读取 `vercel.json`，执行 `npm run build` 并发布 `dist`。

### Netlify

1. 在 Netlify 选择 **Import an existing project** 并连接仓库。
2. `netlify.toml` 已提供构建命令和发布目录，无需额外填写。

### GitHub Pages

1. 将默认分支命名为 `main` 并推送。
2. 在 GitHub 仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。
3. 本项目的 `.github/workflows/deploy-pages.yml` 会在推送到 `main` 后自动构建和部署；它会按仓库名设置 Vite 的资源基础路径。

## 素材替换位置

- `public/assets/word-media/image1.jpeg`：李耀祖头像
- `public/assets/word-media/image2.jpeg`：陈国源头像
- `public/assets/word-media/image3.jpeg`：苏振升头像
- `src/App.tsx` / `src/styles.css` 中所有 `TODO`：Logo、Hero 主视觉、赵扬头像、流程图、产品原型截图和页脚二维码
