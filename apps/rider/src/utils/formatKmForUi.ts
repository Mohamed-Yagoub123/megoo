export function formatKmForUi(km: number): string {
  const rounded = Math.round(km * 10) / 10;
  return rounded.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
}
