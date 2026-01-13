/**
 * Format a number as currency
 */
export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Calculate tax amount
 */
export function calculateTax(amount: number, taxRate: number): number {
  return Number((amount * (taxRate / 100)).toFixed(2));
}

/**
 * Calculate total with tax
 */
export function calculateTotalWithTax(amount: number, taxRate: number): number {
  return Number((amount + calculateTax(amount, taxRate)).toFixed(2));
}

/**
 * Calculate discount amount
 */
export function calculateDiscount(amount: number, discountPercent: number): number {
  return Number((amount * (discountPercent / 100)).toFixed(2));
}

/**
 * Calculate final amount after discount
 */
export function applyDiscount(amount: number, discountPercent: number): number {
  return Number((amount - calculateDiscount(amount, discountPercent)).toFixed(2));
}
