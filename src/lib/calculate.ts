import type { QuotationItem } from '../types'

export function calculateItemAmount(item: { quantity: number; unitPrice: number }): number {
  return round(item.quantity * item.unitPrice)
}

export function calculateSubtotal(items: QuotationItem[]): number {
  return round(items.reduce((sum, item) => sum + item.amount, 0))
}

export function calculateTax(subtotal: number, taxRate: number): number {
  return round(subtotal * taxRate)
}

export function calculateDiscount(subtotal: number, discountRate: number): number {
  return round(subtotal * discountRate)
}

export function calculateTotal(subtotal: number, taxAmount: number, discountAmount: number): number {
  return round(subtotal + taxAmount - discountAmount)
}

export function recalculateAll(items: QuotationItem[], taxRate: number, discountRate: number) {
  const subtotal = calculateSubtotal(items)
  const taxAmount = calculateTax(subtotal, taxRate)
  const discountAmount = calculateDiscount(subtotal, discountRate)
  const total = calculateTotal(subtotal, taxAmount, discountAmount)
  return { subtotal, taxAmount, discountAmount, total }
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}
