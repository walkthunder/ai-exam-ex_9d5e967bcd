# q2-slug · 标题转 slug

## 背景

内容平台的详情页需要把文章标题转换成 URL 友好的 slug。

## 任务

在 `q2-slug/slug.mjs` 中实现并导出 `slugify(title)`：

1. 去除首尾空白并转为小写；
2. 把任意连续的非字母数字字符（`[^a-z0-9]+`）替换为单个连字符 `-`；
3. 去掉结果首尾的连字符；
4. 若结果为空（例如空串或纯符号），返回空字符串 `''`。

## 约束

- 只修改 `q2-slug/slug.mjs`（如确需拆分可新增 `q2-slug/` 下的非测试文件）；不要修改 `slug.test.mjs`、本题 README.md、根目录 `README.md` 与 `.gitignore`。
- 零第三方依赖，仅使用 Node.js 内置能力；函数应为纯函数，不修改入参。
- 改动提交在 `submit/q2-slug` 分支并推送到你的公开 GitHub 仓库。

## 验收标准

- 可见测试 `node --test q2-slug/slug.test.mjs` 全部通过；
- 隐藏测试覆盖边界条件：空串、纯符号、连续符号（含下划线）、首尾连字符、数字与点号。

## 本地运行

```bash
node --test q2-slug/slug.test.mjs
```

## 交付要求

- 在 `submit/q2-slug` 分支上提交改动并推送到 GitHub 公开仓库；
- 在考试控制台提交时填写你的 GitHub 仓库地址。
