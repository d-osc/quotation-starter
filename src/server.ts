import { ServerRouter } from 'elit/server'
import { Database } from 'elit/database'
import { defaultSettings, seedCustomers, seedQuotations, seedInvoices } from './db/seed-data'

const db = new Database({ dir: './databases', language: 'ts' })
export const api = new ServerRouter()

function readData(name: string): unknown {
  try {
    const source = db.read(name)
    const match = source.match(new RegExp(`export const ${name} = (.+);`, 's'))
    if (!match) return null
    return JSON.parse(match[1])
  } catch {
    return null
  }
}

function writeData(name: string, data: unknown): void {
  db.save(name, `export const ${name} = ${JSON.stringify(data)};`)
}

function hasBeenSeeded(): boolean {
  try {
    db.read('_seeded')
    return true
  } catch {
    return false
  }
}

function markSeeded(): void {
  db.save('_seeded', `export const _seeded = true;`)
}

// Customers
api.get('/api/customers', async (ctx) => {
  const data = readData('customers')
  ctx.res.json(data || [])
})

api.put('/api/customers', async (ctx) => {
  writeData('customers', ctx.body)
  ctx.res.json({ ok: true })
})

// Quotations
api.get('/api/quotations', async (ctx) => {
  const data = readData('quotations')
  ctx.res.json(data || [])
})

api.put('/api/quotations', async (ctx) => {
  writeData('quotations', ctx.body)
  ctx.res.json({ ok: true })
})

// Invoices
api.get('/api/invoices', async (ctx) => {
  const data = readData('invoices')
  ctx.res.json(data || [])
})

api.put('/api/invoices', async (ctx) => {
  writeData('invoices', ctx.body)
  ctx.res.json({ ok: true })
})

// Settings
api.get('/api/settings', async (ctx) => {
  const data = readData('settings')
  ctx.res.json(data)
})

api.put('/api/settings', async (ctx) => {
  writeData('settings', ctx.body)
  ctx.res.json({ ok: true })
})

// Seed
api.get('/api/seeded', async (ctx) => {
  ctx.res.json({ seeded: hasBeenSeeded() })
})

api.post('/api/seed', async (ctx) => {
  if (hasBeenSeeded()) {
    ctx.res.json({ ok: true, message: 'already seeded' })
    return
  }
  writeData('customers', seedCustomers)
  writeData('quotations', seedQuotations)
  writeData('invoices', seedInvoices)
  writeData('settings', defaultSettings)
  markSeeded()
  ctx.res.json({ ok: true, message: 'seeded' })
})
