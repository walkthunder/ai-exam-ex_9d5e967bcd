import test from 'node:test';
import assert from 'node:assert/strict';
import { lowStockItems, totalValue } from './inventory.mjs';

const items = [
  { name: 'b', price: 2.5, stock: 4 },
  { name: 'a', price: 1, stock: 10 },
  { name: 'c', price: 0.1, stock: 2 },
];

test('lowStockItems 返回低于阈值的商品名并按名称升序', () => {
  assert.deepEqual(lowStockItems(items, 5), ['b', 'c']);
});

test('totalValue 返回库存总金额（保留 2 位小数）', () => {
  assert.equal(totalValue(items), 20.2);
});
