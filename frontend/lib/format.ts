export function formatCurrency(
  value: number | null | undefined,
  options?: Intl.NumberFormatOptions,
): string {
  if (value == null) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    ...options,
  }).format(value);
}

export function formatNumber(value: number | null | undefined): string {
  if (value == null) return "N/A";
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatCompactCurrencyTBM(value: number): string {
  if (value === 0) return "$0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1e12) return `${sign}$${(abs / 1e12).toFixed(2)}T`;
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(2)}K`;
  return formatCurrency(value, { maximumFractionDigits: 2 });
}

export function formatFinancialValue(
  value: number | string | null | undefined,
  unit?: string,
): string {
  if (value == null) return "N/A";
  if (typeof value === "string") return value;

  if (unit === "USD" || unit === "USD/shares") {
    return formatCurrency(value, { maximumFractionDigits: 2 });
  }
  return formatNumber(value);
}
