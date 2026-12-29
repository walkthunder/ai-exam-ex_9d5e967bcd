// 金额按十进制精确求和后再四舍五入到分，避免二进制浮点误差（如 0.1 * 3、1.005 分位舍入）
function parseDecimal(value) {
  const match = /^([+-]?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(value));
  const sign = match[1] === '-' ? -1n : 1n;
  const fraction = match[3] ?? '';
  let digits = match[2] + fraction;
  let scale = fraction.length - Number(match[4] ?? 0);
  if (scale < 0) {
    digits += '0'.repeat(-scale);
    scale = 0;
  }
  return { int: sign * BigInt(digits), scale };
}

function roundToCents(int, scale) {
  if (scale <= 2) return int * 10n ** BigInt(2 - scale);
  const divisor = 10n ** BigInt(scale - 2);
  const rounded = ((int < 0n ? -int : int) + divisor / 2n) / divisor;
  return int < 0n ? -rounded : rounded;
}

export function lowStockItems(items, threshold) {
  return items
    .filter((item) => item.stock < threshold)
    .map((item) => item.name)
    .sort();
}

export function totalValue(items) {
  let sum = 0n;
  let scale = 0;
  for (const { price, stock } of items) {
    const p = parseDecimal(price);
    const s = parseDecimal(stock);
    let lineInt = p.int * s.int;
    let lineScale = p.scale + s.scale;
    if (lineScale > scale) {
      sum *= 10n ** BigInt(lineScale - scale);
      scale = lineScale;
    }
    lineInt *= 10n ** BigInt(scale - lineScale);
    sum += lineInt;
  }
  return Number(roundToCents(sum, scale)) / 100;
}
