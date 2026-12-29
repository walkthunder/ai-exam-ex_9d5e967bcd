# AI Coding 笔试 · 演示场

本工作区由考试控制台下载的题库包解压得到，已初始化为 git 仓库（基线分支 `main`）。请在题目目录内完成作答。

## 题目

| 题号 | 目录 | 题目 | 建议用时 | 本地自测 |
| --- | --- | --- | --- | --- |
| q1 | `q1-inventory/` | 库存统计 | 30 分钟 | `node --test q1-inventory/inventory.test.mjs` |
| q2 | `q2-slug/` | 标题转 slug | 25 分钟 | `node --test q2-slug/slug.test.mjs` |

## 作答流程

1. 阅读题面：`q1-inventory/README.md`、`q2-slug/README.md`。
2. 针对每道题从 `main` 切出提交分支作答：

   ```bash
   git checkout -b submit/q1-inventory
   # 编辑 q1-inventory/inventory.mjs
   node --test q1-inventory/inventory.test.mjs
   git add q1-inventory
   git commit -m "q1-inventory: 实现库存统计"
   ```

3. 把仓库推送到你自建的**公开** GitHub 仓库（见下一节），每个题目分支都要推送：

   ```bash
   git push -u github main
   git push -u github submit/q1-inventory
   git push -u github submit/q2-slug
   ```

4. 交卷：在考试控制台点击「提交本题 / 交卷」，填写你的 GitHub 仓库地址（如 `https://github.com/<账号>/<仓库名>`）。

## 提交到 GitHub 公开仓库

1. 在 GitHub 新建一个**公开（Public）**空仓库（不要勾选 README / .gitignore / License）。
2. 关联并推送：

   ```bash
   git remote add github https://github.com/<账号>/<仓库名>.git
   git push -u github main
   ```

3. 分题推送：`git push -u github submit/<题目目录>`。
4. 仓库地址只支持 GitHub，形如 `https://github.com/<账号>/<仓库名>`；交卷时在控制台「仓库地址」输入框填写。

## 规则

- 仓库必须是公开仓库（Public）；阅卷时会克隆该仓库并在 `submit/<题目目录>` 分支上评分。
- 未提供公开仓库地址、或对应分支未推送，视为该题未交付（按 0 分处理）。
- 只允许修改题目目录内的业务代码；不要修改 `*.test.mjs`、题目 README.md、根目录 README.md、`.gitignore`（阅卷会比对基线，改动视为违规）。
- 不要新增依赖（无 `node_modules`、无第三方包），也不要在运行时访问外网。
- 不要 force-push 或改写已推送的提交历史；截止时间之后不会重新拉取。
- 每道题独立一个 `submit/<题目目录>` 分支，基于 `main` 基线。
