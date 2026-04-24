import { div, input, button, table, thead, tbody, tr, th, td, span } from 'elit/el'
import { reactive } from 'elit/state'
import { invoices, invoiceFilter, invoiceSearch, filteredInvoices, updateInvoice } from '../../state/invoices-state'
import { settings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { router } from '../../router'
import { Badge } from '../../components/ui/badge'
import { EmptyState } from '../../components/ui/empty-state'
import { formatCurrency, formatDate } from '../../lib/format'
import type { PaymentStatus } from '../../types'

const paymentTabs: { value: PaymentStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'paid', label: 'Paid' },
  { value: 'overdue', label: 'Overdue' },
]

export function InvoiceList() {
  function handleMarkPaid(id: string) {
    updateInvoice(id, { paymentStatus: 'paid', paidDate: new Date().toISOString().split('T')[0] })
    showToast('Invoice marked as paid')
  }

  return div([
    // Filter tabs
    reactive(invoiceFilter, () =>
      div({ className: 'filter-tabs', style: { display: 'flex', gap: '4px', marginBottom: '16px' } }, [
        ...paymentTabs.map(tab =>
          button({
            className: `btn btn-sm ${invoiceFilter.value === tab.value ? 'btn-primary' : 'btn-ghost'}`,
            onclick: () => { invoiceFilter.value = tab.value },
          }, [tab.label])
        ),
      ])
    ),

    // Toolbar
    div({ style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' } }, [
      input({
        className: 'form-input',
        placeholder: 'Search invoices...',
        style: { width: '280px' },
        value: invoiceSearch.value,
        oninput: (e: Event) => { invoiceSearch.value = (e.target as HTMLInputElement).value },
      }),
      button({ className: 'btn btn-primary', onclick: () => router.push('/quotations') }, ['Go to Quotations']),
    ]),

    // Table
    reactive(filteredInvoices, (list) => {
      if (list.length === 0) {
        return EmptyState({ message: 'No invoices found', actionLabel: 'View Quotations', onAction: () => router.push('/quotations') })
      }

      return div({ className: 'card' }, [
        table({ className: 'data-table' }, [
          thead(tr([
            th(['Number']),
            th(['Customer']),
            th(['Date']),
            th(['Due Date']),
            th(['Total']),
            th(['Status']),
            th({ className: 'col-actions' }, ['Actions']),
          ])),
          tbody(...list.map(inv =>
            tr([
              td({ className: 'col-number', style: { cursor: 'pointer' }, onclick: () => router.push(`/invoices/${inv.id}`) } as any, [inv.number]),
              td([inv.customerName]),
              td([formatDate(inv.date)]),
              td([formatDate(inv.dueDate)]),
              td({ className: 'col-amount' }, [formatCurrency(inv.total, settings.value.currencySymbol)]),
              td([Badge(inv.paymentStatus)]),
              td({ className: 'col-actions' }, [
                inv.paymentStatus === 'unpaid'
                  ? button({ className: 'btn btn-sm', style: { background: 'var(--accent-teal)', color: '#fff', fontSize: '12px' }, onclick: () => handleMarkPaid(inv.id) } as any, ['Mark Paid'])
                  : '',
                button({ className: 'btn btn-ghost btn-sm', onclick: () => window.print() }, ['Print']),
              ]),
            ])
          )),
        ]),
      ])
    }),
  ])
}
