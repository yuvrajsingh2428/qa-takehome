import { CONSTANTS } from "./constants";

/**
 * Calculation helpers replicating application business rules.
 */

export function calculateSubtotal(
  items: { price: number; qty: number }[],
): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function calculateDiscount(
  subtotal: number,
  percentage: number,
): number {
  return subtotal * (percentage / 100);
}

export function calculateTax(subtotal: number): number {
  return subtotal * CONSTANTS.TAX_RATE;
}

export function getShipping(): number {
  return CONSTANTS.FLAT_SHIPPING;
}

export function calculateGrandTotal(
  subtotal: number,
  discountAmount: number,
  taxAmount: number,
  shippingAmount: number,
): number {
  return subtotal - discountAmount + taxAmount + shippingAmount;
}
