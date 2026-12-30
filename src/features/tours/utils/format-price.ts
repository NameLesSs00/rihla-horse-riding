export function formatPrice(
  price: number | null | undefined,
  currency = "EUR",
): string {
  const numeric = typeof price === "number" ? price : Number(price);
  if (!Number.isFinite(numeric)) {
    return `0.0 ${currency || "EUR"}`.trim();
  }
  return `${numeric.toFixed(1)} ${currency || "EUR"}`.trim();
}
