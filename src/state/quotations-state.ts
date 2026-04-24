import { createState, computed } from 'elit/state'
import type { Quotation, QuotationStatus } from '../types'
import { loadQuotations, saveQuotations } from '../db/quotation-store'
import { generateId } from '../lib/id'

export const quotations = createState<Quotation[]>([])
export const quotationFilter = createState<QuotationStatus | 'all'>('all')
export const quotationSearch = createState('')

export const filteredQuotations = computed(
  [quotations, quotationFilter, quotationSearch],
  (list, filter, search) => {
    let result = list
    if (filter !== 'all') result = result.filter(q => q.status === filter)
    if (search) {
      const s = search.toLowerCase()
      result = result.filter(q =>
        q.number.toLowerCase().includes(s) ||
        q.customerName.toLowerCase().includes(s)
      )
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
)

export const quotationCounts = computed(
  [quotations],
  (list) => {
    const counts: Record<string, number> = { all: list.length }
    for (const q of list) {
      counts[q.status] = (counts[q.status] || 0) + 1
    }
    return counts
  }
)

export async function initQuotations(): Promise<void> {
  quotations.value = await loadQuotations()
}

export function addQuotation(data: Omit<Quotation, 'id' | 'createdAt' | 'updatedAt'>): Quotation {
  const now = new Date().toISOString()
  const quotation: Quotation = { ...data, id: generateId('quo'), createdAt: now, updatedAt: now }
  quotations.value = [...quotations.value, quotation]
  saveQuotations(quotations.value).catch(console.error)
  return quotation
}

export function updateQuotation(id: string, data: Partial<Quotation>): void {
  quotations.value = quotations.value.map(q =>
    q.id === id ? { ...q, ...data, updatedAt: new Date().toISOString() } : q
  )
  saveQuotations(quotations.value).catch(console.error)
}

export function deleteQuotation(id: string): void {
  quotations.value = quotations.value.filter(q => q.id !== id)
  saveQuotations(quotations.value).catch(console.error)
}
