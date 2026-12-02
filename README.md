# 雪川的小站

基于 [Astro](https://astro.build) 的个人博客，暖纸底色 + 玫瑰点缀，支持深色模式、文章标签、RSS 与全文搜索友好的静态输出。

## 本地开发

需要 Node.js 22.12 或更高（GitHub Actions 使用 Node 24，自带 npm 11）。

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 生成静态站点到 dist/
npm run preview  # 预览构建结果
```

## 写一篇文章

在 `src/content/blog/` 下新建 `.md` 或 `.mdx` 文件，文件名就是 URL：

```markdown
---
title: '标题'
description: '一句话摘要，会显示在列表和搜索结果里'
pubDate: '2026-01-01'
updatedDate: '2026-01-05'   # 可选
tags: ['随笔', 'Astro']      # 可选，会自动生成标签页
heroImage: '../../assets/example.jpg'  # 可选，题图
---

正文……
```

- `tags` 会自动生成 `/tags/<标签>/` 页面，并在 `/tags/` 汇总。
- `heroImage` 可以省略；没有题图时列表与置顶卡片会走纯文字排版。
- 阅读时长按中文 400 字/分钟、英文 220 词/分钟粗略估算。
- 目前只保留了一篇 `markdown-style-guide.md` 作为排版参考，可以随时删除或替换。

## 目录结构

```text
src/
├── assets/              # 图片（头像、题图）
├── components/          # 页头、页脚、文章卡片、日期等
├── content/blog/        # 文章
├── layouts/             # BaseLayout / BlogPost / PageLayout
├── pages/               # 路由：首页、文章、关于、标签、404、RSS
├── styles/global.css    # 设计变量与全部全局样式
├── consts.ts            # 站点标题、描述、导航、社交链接
├── content.config.ts    # 文章 frontmatter schema
└── utils.ts             # 排序、阅读时长、路径工具
```

## 改配色与字体

所有颜色、圆角、阴影、字体栈都在 `src/styles/global.css` 顶部的 `:root` 与 `:root[data-theme='dark']` 里。改 `--rose`、`--paper`、`--ink` 等变量即可整体换肤。

## 依赖说明

当前把 `astro` 固定在 `7.3.8`、`@astrojs/sitemap` 固定在 `3.7.4`：Astro 7.4+ 要求 Node ≥22.23.4，sitemap 3.7.5+ 要求 ≥22.22.1，而本项目仍保留 Node 22.12+ 的兼容范围。等把 Node 升到 24 后，可以执行 `npm install astro@latest @astrojs/sitemap@latest`，剩余的 1 个 moderate 审计项也会随之消失。

## 部署

仓库已带 GitHub Pages 工作流：推送到 `master` 后自动构建并发布到 <https://yukikawas.github.io>。

部署前确认两件事：

1. 仓库名必须是 `yukikawas.github.io`（用户主页），这样站点才运行在域名根路径 `/`。
2. 在仓库 **Settings → Pages → Build and deployment** 里把 Source 设为 **GitHub Actions**。

工作流使用 Node 22，并把构建时区固定为 `Asia/Shanghai`，保证文章日期在 CI 和本地一致。`public/.nojekyll` 也已加入，避免将来切换成 branch 部署时 `_astro` 目录被 Jekyll 忽略。

> 如果以后改成项目页（`/<repo>/`），需要同时设置 Astro 的 `base`，并把站内绝对链接改成带 base 的写法。
