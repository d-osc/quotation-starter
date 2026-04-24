import { loadCollection, saveCollection } from './store'
import type { Quotation } from '../types'

export async function loadQuotations(): Promise<Quotation[]> {
  return loadCollection<Quotation>('quotations')
}

export async function saveQuotations(quotations: Quotation[]): Promise<void> {
  await saveCollection('quotations', quotations)
}
