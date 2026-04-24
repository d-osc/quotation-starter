import { loadCollection, saveCollection } from './store'
import type { Customer } from '../types'

export async function loadCustomers(): Promise<Customer[]> {
  return loadCollection<Customer>('customers')
}

export async function saveCustomers(customers: Customer[]): Promise<void> {
  await saveCollection('customers', customers)
}
