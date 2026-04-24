import { dom } from 'elit/dom'
import { injectAllStyles } from './styles.js'
import { seedDatabase } from './db/seed'
import { initCustomers } from './state/customers-state'
import { initQuotations } from './state/quotations-state'
import { initInvoices } from './state/invoices-state'
import { initSettings } from './state/settings-state'
import { AppShell } from './components/layout/app-shell'
import { ToastContainer } from './components/ui/toast'

async function init() {
  await seedDatabase()
  await initSettings()
  await initCustomers()
  await initQuotations()
  await initInvoices()

  injectAllStyles()

  dom.render('#app', AppShell())
  dom.render('#toast-root', ToastContainer())
}

init()
