# q1-inventory · 库存统计

## 背景

仓库管理系统需要两个库存统计函数，供商品看板展示「库存告急」清单与库存总金额。

## 任务

在 `q1-inventory/inventory.mjs` 中实现并导出两个函数（入参 `items` 的每一项形如 `{ name, price, stock }`）：

1. `lowStockItems(items, threshold)`：返回库存 `stock` **严格小于** `threshold` 的商品名称数组，按名称升序排列；不得修改入参。
2. `totalValue(items)`：返回所有商品的库存总金额（`price * stock` 之和），结果四舍五入到 2 位小数（分）。

## 约束

- 只修改 `q1-inventory/inventory.mjs`（如确需拆分可新增 `q1-inventory/` 下的非测试文件）；不要修改 `inventory.test.mjs`、本题 README.md、根目录 `README.md` 与 `.gitignore`。
- 零第三方依赖，仅使用 Node.js 内置能力；函数应为纯函数，不修改入参对象与数组。
- 改动提交在 `submit/q1-inventory` 分支并推送到你的公开 GitHub 仓库。

## 验收标准

- 可见测试 `node --test q1-inventory/inventory.test.mjs` 全部通过；
- 隐藏测试覆盖边界条件：空数组、库存等于阈值、返回新数组且不修改入参、名称排序、浮点精度（按分四舍五入）。

## 本地运行

```bash
node --test q1-inventory/inventory.test.mjs
```

## 交付要求

- 在 `submit/q1-inventory` 分支上提交改动并推送到 GitHub 公开仓库；
- 在考试控制台提交时填写你的 GitHub 仓库地址。
