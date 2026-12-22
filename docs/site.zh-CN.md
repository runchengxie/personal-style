# 构建网站

[English](site.md) · [简体中文](site.zh-CN.md)

使用 Node.js 24。依次运行 `npm ci`、`npm test` 和 `npm run preview`，打开预览服务器的 `/personal-style/`。运行 `npm run preview -- stop` 停止预览。开发服务器（`npm run dev`）不构建搜索索引。

直接修改原始 Markdown，在 `src/catalog.ts` 登记公开文章的编号和英文标题。每篇主题需要中文原文。有英文版时将编号加入 `bilingual`。导航文案放在 `src/i18n.ts`。渲染时网站会替换原文开头的标题和语言链接，请保留这两项。

只登记公开内容。`public/` 中的文件会原样发布。模板下载版会去除链接标记。Pagefind 索引中文正文、英文标题和已有的英文文章。修改笔记后重新构建。

PR 会检查类型、构建结果和链接。合并后，Site 工作流通过 GitHub Actions 只把 `dist/` 发布到 GitHub Pages。上线后检查两个首页、搜索和模板下载。`astro.config.mjs` 中的项目子路径应与 Pages 地址一致。

构建时在 Pagefind 完成后按公开文件内容生成版本号。服务工作线程在项目路径下缓存该版本。页脚显示离线副本已就绪后，断网检查[图鉴](atlas.zh-CN.md)和搜索。外部链接仍需联网。新版下载完成后，关闭本站所有标签页再打开即可使用新版。浏览器可能清理缓存。

[私人档案](journal.zh-CN.md)在本地单独构建。不要把它的 HTML 或记录复制到站点。
