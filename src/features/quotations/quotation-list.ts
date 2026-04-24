import { div, input, button, table, thead, tbody, tr, th, td, span, svgSvg, svgPath } from 'elit/el'
import { createState, reactive } from 'elit/state'
import { quotations, quotationFilter, quotationSearch, filteredQuotations, quotationCounts, deleteQuotation } from '../../state/quotations-state'
import { invoices, addInvoice } from '../../state/invoices-state'
import { settings, updateSettings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { router } from '../../router'
import { Badge } from '../../components/ui/badge'
import { EmptyState } from '../../components/ui/empty-state'
import { ConfirmDialog } from '../../components/ui/confirm-dialog'
import { formatCurrency, formatDate } from '../../lib/format'
import { generateId } from '../../lib/id'
import { generateInvoiceNumber } from '../../lib/numbering'
import { addDays } from '../../lib/format'
import type { QuotationStatus } from '../../types'

const statusTabs: { value: QuotationStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'sent', label: 'Sent' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
]

export function QuotationList() {
  const deletingId = createState<string | null>(null)

  function handleConvertToInvoice(qId: string) {
    const q = quotations.value.find(x => x.id === qId)
    if (!q) return
    const invNum = generateInvoiceNumber(settings.value.invoicePrefix, settings.value.nextInvoiceNumber)
    addInvoice({
      number: invNum,
      quotationId: q.id,
      quotationNumber: q.number,
      customerId: q.customerId,
      customerName: q.customerName,
      date: new Date().toISOString().split('T')[0],
      dueDate: addDays(new Date().toISOString().split('T')[0], 30),
      items: [...q.items],
      subtotal: q.subtotal,
      taxRate: q.taxRate,
      taxAmount: q.taxAmount,
      discountRate: q.discountRate,
      discountAmount: q.discountAmount,
      total: q.total,
      paymentStatus: 'unpaid',
      paidDate: null,
      notes: q.notes,
    })
    updateSettings({ nextInvoiceNumber: settings.value.nextInvoiceNumber + 1 })
    showToast(`Invoice ${invNum} created`)
  }

  function handleDelete(id: string) {
    deleteQuotation(id)
    deletingId.value = null
    showToast('Quotation deleted')
  }

  return div([
    // Filter tabs
    reactive(quotationFilter, () => {
      const counts = quotationCounts.value
      return div({ className: 'filter-tabs', style: { display: 'flex', gap: '4px', marginBottom: '16px' } }, [
        ...statusTabs.map(tab =>
          button({
            className: `btn btn-sm ${quotationFilter.value === tab.value ? 'btn-primary' : 'btn-ghost'}`,
            onclick: () => { quotationFilter.value = tab.value },
          }, [`${tab.label}${counts[tab.value] ? ` (${counts[tab.value]})` : ''}`])
        ),
      ])
    }),

    // Toolbar
    div({ style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' } }, [
      input({
        className: 'form-input',
        placeholder: 'Search quotations...',
        style: { width: '280px' },
        value: quotationSearch.value,
        oninput: (e: Event) => { quotationSearch.value = (e.target as HTMLInputElement).value },
      }),
      button({ className: 'btn btn-primary', onclick: () => router.push('/quotations/new') }, [
        svgSvg({ width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          svgPath({ d: 'M12 5v14M5 12h14' }, [])
        ]),
        'New Quotation',
      ]),
    ]),

    // Table
    reactive(filteredQuotations, (list) => {
      if (list.length === 0) {
        return EmptyState({ message: 'No quotations found', actionLabel: 'Create Quotation', onAction: () => router.push('/quotations/new') })
      }

      return div({ className: 'card' }, [
        table({ className: 'data-table' }, [
          thead(tr([
            th(['Number']),
            th(['Customer']),
            th(['Date']),
            th(['Total']),
            th(['Status']),
            th({ className: 'col-actions' }, ['Actions']),
          ])),
          tbody(...list.map(q =>
            tr([
              td({ className: 'col-number', style: { cursor: 'pointer' }, onclick: () => router.push(`/quotations/${q.id}`) } as any, [q.number]),
              td([q.customerName]),
              td([formatDate(q.date)]),
              td({ className: 'col-amount' }, [formatCurrency(q.total, settings.value.currencySymbol)]),
              td([Badge(q.status)]),
              td({ className: 'col-actions' }, [
                button({ className: 'btn btn-ghost btn-sm', onclick: () => router.push(`/quotations/${q.id}/edit`) }, ['Edit']),
                q.status === 'approved'
                  ? button({ className: 'btn btn-sm', style: { background: 'var(--accent-teal)', color: '#fff', fontSize: '12px' }, onclick: () => handleConvertToInvoice(q.id) } as any, ['Invoice'])
                  : '',
                button({ className: 'btn btn-ghost btn-sm', style: { color: '#ef4444' }, onclick: () => { deletingId.value = q.id } }, ['Delete']),
              ]),
            ])
          )),
        ]),
      ])
    }),

    // Delete confirmation
    reactive(deletingId, (id) => {
      if (!id) return ''
      const q = quotations.value.find(x => x.id === id)
      return ConfirmDialog({
        title: 'Delete Quotation',
        message: `Delete "${q?.number}"? This cannot be undone.`,
        confirmLabel: 'Delete',
        danger: true,
        onConfirm: () => handleDelete(id),
        onCancel: () => { deletingId.value = null },
      })
    }),
  ])
}
