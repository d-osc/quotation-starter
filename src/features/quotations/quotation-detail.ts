import { div, h2, h3, button, table, thead, tbody, tr, th, td, span, p } from 'elit/el'
import { reactive } from 'elit/state'
import { quotations, updateQuotation } from '../../state/quotations-state'
import { invoices, addInvoice } from '../../state/invoices-state'
import { settings, updateSettings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { router } from '../../router'
import { Badge } from '../../components/ui/badge'
import { formatCurrency, formatDate, addDays } from '../../lib/format'
import { generateInvoiceNumber } from '../../lib/numbering'
import type { Quotation, QuotationStatus } from '../../types'

export function QuotationDetail(id: string) {
  const quotation = quotations.value.find(q => q.id === id)
  if (!quotation) {
    return div({ className: 'card' }, [p(['Quotation not found'])])
  }

  const q = quotation
  const sym = settings.value.currencySymbol

  function changeStatus(status: QuotationStatus) {
    updateQuotation(id, { status })
    showToast(`Status changed to ${status}`)
    router.push(`/quotations/${id}`)
  }

  function convertToInvoice() {
    const currentQ = quotations.value.find(x => x.id === id) || q
    const invNum = generateInvoiceNumber(settings.value.invoicePrefix, settings.value.nextInvoiceNumber)
    const inv = addInvoice({
      number: invNum,
      quotationId: currentQ.id,
      quotationNumber: currentQ.number,
      customerId: currentQ.customerId,
      customerName: currentQ.customerName,
      date: new Date().toISOString().split('T')[0],
      dueDate: addDays(new Date().toISOString().split('T')[0], 30),
      items: [...currentQ.items],
      subtotal: currentQ.subtotal,
      taxRate: currentQ.taxRate,
      taxAmount: currentQ.taxAmount,
      discountRate: currentQ.discountRate,
      discountAmount: currentQ.discountAmount,
      total: currentQ.total,
      paymentStatus: 'unpaid',
      paidDate: null,
      notes: currentQ.notes,
    })
    updateSettings({ nextInvoiceNumber: settings.value.nextInvoiceNumber + 1 })
    updateQuotation(id, { status: 'approved' })
    showToast(`Invoice ${invNum} created`)
    router.push(`/invoices/${inv.id}`)
  }

  const statusActions: Record<string, { label: string; action: () => void; class: string }[]> = {
    draft: [
      { label: 'Edit', action: () => router.push(`/quotations/${id}/edit`), class: 'btn-secondary' },
      { label: 'Send', action: () => changeStatus('sent'), class: 'btn-primary' },
    ],
    sent: [
      { label: 'Edit', action: () => router.push(`/quotations/${id}/edit`), class: 'btn-secondary' },
      { label: 'Approve', action: () => changeStatus('approved'), class: 'btn-primary' },
      { label: 'Reject', action: () => changeStatus('rejected'), class: 'btn-danger' },
    ],
    approved: [
      { label: 'Edit', action: () => router.push(`/quotations/${id}/edit`), class: 'btn-secondary' },
      { label: 'Convert to Invoice', action: convertToInvoice, class: 'btn-primary' },
    ],
    rejected: [
      { label: 'Reopen', action: () => changeStatus('draft'), class: 'btn-secondary' },
    ],
  }

  return reactive(quotations, () => {
    const q = quotations.value.find(x => x.id === id)
    if (!q) return div(['Quotation not found'])

    const actions = statusActions[q.status] || []

    return div({ style: { display: 'flex', flexDirection: 'column', gap: '20px' } }, [
      // Header
      div({ className: 'card', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, [
        div([
          h2({ style: { fontSize: '20px', fontWeight: 800 } } as any, [q.number]),
          p({ style: { color: 'var(--text-secondary)', fontSize: '13px' } } as any, [`${formatDate(q.date)} · Valid until ${formatDate(q.validUntil)}`]),
        ]),
        div({ style: { display: 'flex', alignItems: 'center', gap: '10px' } }, [
          Badge(q.status),
          ...actions.map(a =>
            button({ className: `btn ${a.class}`, onclick: a.action }, [a.label])
          ),
          button({ className: 'btn btn-ghost btn-sm', onclick: () => window.print() }, ['Print']),
        ]),
      ]),

      // Customer info
      div({ className: 'card' }, [
        h3({ style: { fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' } } as any, ['Customer']),
        p({ style: { fontWeight: '600' } }, [q.customerName]),
      ]),

      // Items
      div({ className: 'card' }, [
        table({ className: 'data-table' }, [
          thead(tr([
            th(['Description']),
            th({ style: { textAlign: 'right' } }, ['Qty']),
            th({ style: { textAlign: 'right' } }, ['Unit Price']),
            th({ style: { textAlign: 'right' } }, ['Amount']),
          ])),
          tbody(...q.items.map(item =>
            tr([
              td([item.description]),
              td({ style: { textAlign: 'right' } }, [String(item.quantity)]),
              td({ style: { textAlign: 'right' } }, [formatCurrency(item.unitPrice, sym)]),
              td({ style: { textAlign: 'right', fontWeight: 600 } } as any, [formatCurrency(item.amount, sym)]),
            ])
          )),
        ]),
      ]),

      // Totals
      div({ className: 'summary-box', style: { maxWidth: '360px', marginLeft: 'auto' } }, [
        div({ className: 'summary-row' }, [span(['Subtotal']), span([formatCurrency(q.subtotal, sym)])]),
        q.discountAmount > 0 ? div({ className: 'summary-row' }, [span(['Discount']), span([`-${formatCurrency(q.discountAmount, sym)}`])]) : '',
        div({ className: 'summary-row' }, [span(['Tax']), span([formatCurrency(q.taxAmount, sym)])]),
        div({ className: 'summary-row summary-row--total' }, [span(['Total']), span([formatCurrency(q.total, sym)])]),
      ]),

      // Notes
      q.notes ? div({ className: 'card' }, [
        h3({ style: { fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' } } as any, ['Notes']),
        p({ style: { whiteSpace: 'pre-wrap', fontSize: '13px' } } as any, [q.notes]),
      ]) : '',
    ])
  })
}
