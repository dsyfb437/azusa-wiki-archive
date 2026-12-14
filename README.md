# azusa’s wiki 旧版归档

旧站来自 [2026 年 12 月 6 日发布的版本](https://github.com/dsyfb437/azusa-wiki-site/tree/eb28e9ffbb58310826b779a61367eb4aa303bcac)，原始提交保留在 `published-2026-12-06` 标签。归档保留全部 477 份 Markdown 和 20 个附件。原始站点的构建说明也保留在该标签内。

新站把 [静态快照](snapshot/old.tar.gz) 挂在同一域名的 `/old/`。归档保留独立的检索、导航和样式，顶部可返回新版。归档仓库不单独部署 Pages，也不绑定域名。迁移完成前保留旧版、原始内容和旧网址。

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

The site engine is based on [Quartz](https://github.com/jackyzha0/quartz), under its MIT license. Notes retain their source attribution; no global content relicensing is implied.
