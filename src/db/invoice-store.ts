import { loadCollection, saveCollection } from './store'
import type { Invoice } from '../types'

export async function loadInvoices(): Promise<Invoice[]> {
  return loadCollection<Invoice>('invoices')
}

export async function saveInvoices(invoices: Invoice[]): Promise<void> {
  await saveCollection('invoices', invoices)
}
