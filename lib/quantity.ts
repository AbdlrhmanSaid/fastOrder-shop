// أدوات حساب الكميات: تدعم كسور الكيلو (0.25 / 0.5 / 1.25) وخطوة البيع

export const DEFAULT_WEIGHT_STEP = 0.25;

function formatNumber(value: number, maxDecimals: number): string {
  if (!Number.isFinite(value)) return "0";

  const factor = 10 ** maxDecimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;

  return String(rounded);
}

export function formatQty(value: number): string {
  return formatNumber(value, 3);
}

export function formatMoney(value: number): string {
  return formatNumber(value, 2);
}

export function resolveStep(step?: number): number {
  return typeof step === "number" && Number.isFinite(step) && step > 0
    ? step
    : 1;
}

// تقريب الكمية لأقرب مضاعف للخطوة دون النزول تحت أقل كمية مسموحة
export function normalizeQty(value: number, step = 1, minQty = step): number {
  const safeStep = resolveStep(step);
  const safeMin = Math.max(resolveStep(minQty), safeStep);

  if (!Number.isFinite(value)) return safeMin;

  const snapped = Math.round(value / safeStep) * safeStep;

  return Math.round(Math.max(snapped, safeMin) * 1000) / 1000;
}

export function stepQty(
  value: number,
  direction: 1 | -1,
  step = 1,
  minQty = step,
): number {
  const safeStep = resolveStep(step);

  return normalizeQty(value + direction * safeStep, safeStep, minQty);
}
