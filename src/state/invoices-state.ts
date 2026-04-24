import { createState, computed } from 'elit/state'
import type { Invoice, PaymentStatus } from '../types'
import { loadInvoices, saveInvoices } from '../db/invoice-store'
import { generateId } from '../lib/id'

export const invoices = createState<Invoice[]>([])
export const invoiceFilter = createState<PaymentStatus | 'all'>('all')
export const invoiceSearch = createState('')

export const filteredInvoices = computed(
  [invoices, invoiceFilter, invoiceSearch],
  (list, filter, search) => {
    let result = list
    if (filter !== 'all') result = result.filter(i => i.paymentStatus === filter)
    if (search) {
      const s = search.toLowerCase()
      result = result.filter(i =>
        i.number.toLowerCase().includes(s) ||
        i.customerName.toLowerCase().includes(s)
      )
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
)

export async function initInvoices(): Promise<void> {
  invoices.value = await loadInvoices()
}

export function addInvoice(data: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>): Invoice {
  const now = new Date().toISOString()
  const invoice: Invoice = { ...data, id: generateId('inv'), createdAt: now, updatedAt: now }
  invoices.value = [...invoices.value, invoice]
  saveInvoices(invoices.value).catch(console.error)
  return invoice
}

export function updateInvoice(id: string, data: Partial<Invoice>): void {
  invoices.value = invoices.value.map(i =>
    i.id === id ? { ...i, ...data, updatedAt: new Date().toISOString() } : i
  )
  saveInvoices(invoices.value).catch(console.error)
}
