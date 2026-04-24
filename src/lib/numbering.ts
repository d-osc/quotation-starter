export function generateQuotationNumber(prefix: string, nextNumber: number): string {
  const year = new Date().getFullYear()
  const seq = String(nextNumber).padStart(4, '0')
  return `${prefix}-${year}-${seq}`
}

export function generateInvoiceNumber(prefix: string, nextNumber: number): string {
  const year = new Date().getFullYear()
  const seq = String(nextNumber).padStart(4, '0')
  return `${prefix}-${year}-${seq}`
}
