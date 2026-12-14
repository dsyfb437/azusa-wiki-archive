# azusa’s wiki 旧版归档

**[阅读旧版](https://wiki.azusaaa.com/old/)** · [新版首页](https://wiki.azusaaa.com/) · [主仓库](https://github.com/dsyfb437/azusa-wiki-site)

归档保留了 [2026 年 12 月 6 日发布的版本](https://github.com/dsyfb437/azusa-wiki-archive/tree/published-2026-12-06)，包括 477 份 Markdown 和 20 个附件。可以直接查看[首页原稿](content/index.md)、[全部笔记](content/Notes/)和[插图与附件](content/Assets/)。旧版的搜索只检索当时收录的内容。

[主站构建](https://github.com/dsyfb437/azusa-wiki-site/blob/main/.quartz/README.md)把[静态快照](snapshot/old.tar.gz)放在同一域名的 `/old/` 下。旧页顶部可以返回新版。归档仓库不单独部署 Pages，也不绑定域名。迁移完成前保留旧版、原始内容和旧网址。

## 复核快照

在区分大小写的 Linux 文件系统上操作，以同时保留 `Notes/` 下的旧别名和 `notes/` 下的正文。用全新的检出目录运行以下命令。已有线上索引备份时，可把它的路径作为参数传给检查脚本。

```sh
git diff --exit-code published-2026-12-06 -- content
npm ci
mkdir dist
tar -xzf snapshot/old.tar.gz -C dist
node scripts/check-archive.mjs
```

要从源文件复建，可在另一份全新检出中运行 `npm ci` 和 `node quartz/bootstrap-cli.mjs build --concurrency 3 -d content -o dist`，再运行同一检查。直接使用本仓库的 `content/`，无需连接笔记库。新站固定校验快照的 SHA-256，复建不会自动替换快照。

站点使用 [Quartz](https://github.com/jackyzha0/quartz) 构建，引擎采用 [MIT 许可证](LICENSE.txt)。笔记与引用资料保留各自的署名和授权。
