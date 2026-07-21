/**
 * Utility for formatting currency and strings
 */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
