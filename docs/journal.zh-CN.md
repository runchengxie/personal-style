# 本地私人档案

[English](journal.md) · [简体中文](journal.zh-CN.md)

私人档案是电脑上的独立 HTML 文件。公开站不托管这款工具，也不读取个人记录。

在稳定的主仓库使用 Node.js 24，设置 DATA_ROOT 后运行 `npm ci` 和 `npm run journal`。用 Chromium 系浏览器打开 DATA_ROOT 下的 `personal-style/private/journal.html`。选择私人目录，允许本地写入后保存第一条记录。下次打开仍选同一目录。浏览器不支持选择目录时，可手动导入和导出 JSON。

工具只在选定目录写入 `style-journal-v1.json`，不会导入旧 Markdown。可选的本地照片会嵌入 JSON，建议用小尺寸副本。文件和备份均未加密，请避开共享或同步目录。一次只开一个编辑窗口，定期另存私人备份。

穿搭记录通过编号关联衣物。每条穿搭对同一件衣物只计一次穿着。评分采用五分制，统计只反映已填写的记录。另见[隐私说明](privacy.zh-CN.md)。
