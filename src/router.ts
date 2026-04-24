import { createRouter, createRouterView } from 'elit/router'
import { div, h2, p } from 'elit/el'
import { Dashboard } from './features/dashboard/dashboard'
import { QuotationList } from './features/quotations/quotation-list'
import { QuotationForm } from './features/quotations/quotation-form'
import { QuotationDetail } from './features/quotations/quotation-detail'
import { InvoiceList } from './features/invoices/invoice-list'
import { InvoiceDetail } from './features/invoices/invoice-detail'
import { CustomerList } from './features/customers/customer-list'
import { SettingsPage } from './features/settings/settings-page'

const routerOptions = {
  mode: 'hash' as const,
  base: '/',
  routes: [
    { path: '/', component: () => Dashboard() },
    { path: '/quotations', component: () => QuotationList() },
    { path: '/quotations/new', component: () => QuotationForm() },
    { path: '/quotations/:id', component: (params: any) => QuotationDetail(params.id) },
    { path: '/quotations/:id/edit', component: (params: any) => QuotationForm(params.id) },
    { path: '/invoices', component: () => InvoiceList() },
    { path: '/invoices/:id', component: (params: any) => InvoiceDetail(params.id) },
    { path: '/customers', component: () => CustomerList() },
    { path: '/settings', component: () => SettingsPage() },
  ],
  notFound: () => div({ style: { padding: '48px', textAlign: 'center' } } as any, [
    h2(['404 — Page Not Found']),
    p({ style: { color: 'var(--text-secondary)' } } as any, ['The page you are looking for does not exist.']),
  ]),
}

export const router = createRouter(routerOptions)

export const RouterView = createRouterView(router, routerOptions)
