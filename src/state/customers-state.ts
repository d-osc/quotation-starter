import { createState, computed } from 'elit/state'
import type { Customer } from '../types'
import { loadCustomers, saveCustomers } from '../db/customer-store'
import { generateId } from '../lib/id'

export const customers = createState<Customer[]>([])
export const customerSearch = createState('')

export const filteredCustomers = computed(
  [customers, customerSearch],
  (list, search) => {
    if (!search) return list
    const s = search.toLowerCase()
    return list.filter(c =>
      c.name.toLowerCase().includes(s) ||
      c.email.toLowerCase().includes(s) ||
      c.phone.includes(s)
    )
  }
)

export async function initCustomers(): Promise<void> {
  customers.value = await loadCustomers()
}

export function addCustomer(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Customer {
  const now = new Date().toISOString()
  const customer: Customer = { ...data, id: generateId('cust'), createdAt: now, updatedAt: now }
  customers.value = [...customers.value, customer]
  saveCustomers(customers.value).catch(console.error)
  return customer
}

export function updateCustomer(id: string, data: Partial<Customer>): void {
  customers.value = customers.value.map(c =>
    c.id === id ? { ...c, ...data, updatedAt: new Date().toISOString() } : c
  )
  saveCustomers(customers.value).catch(console.error)
}

export function deleteCustomer(id: string): void {
  customers.value = customers.value.filter(c => c.id !== id)
  saveCustomers(customers.value).catch(console.error)
}
