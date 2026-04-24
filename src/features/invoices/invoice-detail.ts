import { div, h2, h3, button, table, thead, tbody, tr, th, td, span, p } from 'elit/el'
import { reactive } from 'elit/state'
import { invoices, updateInvoice } from '../../state/invoices-state'
import { settings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { router } from '../../router'
import { Badge } from '../../components/ui/badge'
import { formatCurrency, formatDate } from '../../lib/format'

export function InvoiceDetail(id: string) {
  return reactive(invoices, () => {
    const inv = invoices.value.find(i => i.id === id)
    if (!inv) return div({ className: 'card' }, [p(['Invoice not found'])])

    const sym = settings.value.currencySymbol

    function markPaid() {
      updateInvoice(id, { paymentStatus: 'paid', paidDate: new Date().toISOString().split('T')[0] })
      showToast('Invoice marked as paid')
      router.push(`/invoices/${id}`)
    }

    return div({ style: { display: 'flex', flexDirection: 'column', gap: '20px' } }, [
      // Header
      div({ className: 'card', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, [
        div([
          h2({ style: { fontSize: '20px', fontWeight: 800 } } as any, [inv.number]),
          p({ style: { color: 'var(--text-secondary)', fontSize: '13px' } } as any, [
            `${formatDate(inv.date)} · Due ${formatDate(inv.dueDate)}`,
          ]),
          inv.quotationNumber
            ? p({ style: { color: 'var(--text-muted)', fontSize: '12px' } } as any, [
                `From quotation: `,
                span({ style: { color: 'var(--accent-teal)', cursor: 'pointer', fontWeight: 600 }, onclick: () => router.push(`/quotations/${inv.quotationId}`) } as any, [inv.quotationNumber]),
              ])
            : '',
        ]),
        div({ style: { display: 'flex', alignItems: 'center', gap: '10px' } }, [
          Badge(inv.paymentStatus),
          inv.paymentStatus === 'unpaid'
            ? button({ className: 'btn btn-primary', onclick: markPaid }, ['Mark as Paid'])
            : '',
          inv.paymentStatus === 'paid' && inv.paidDate
            ? span({ style: { fontSize: '12px', color: 'var(--accent-teal)' } }, [`Paid on ${formatDate(inv.paidDate)}`])
            : '',
          button({ className: 'btn btn-ghost btn-sm', onclick: () => window.print() }, ['Print']),
        ]),
      ]),

      // Customer info
      div({ className: 'card' }, [
        h3({ style: { fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' } } as any, ['Bill To']),
        p({ style: { fontWeight: '600' } }, [inv.customerName]),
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
          tbody(...inv.items.map(item =>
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
        div({ className: 'summary-row' }, [span(['Subtotal']), span([formatCurrency(inv.subtotal, sym)])]),
        inv.discountAmount > 0 ? div({ className: 'summary-row' }, [span(['Discount']), span([`-${formatCurrency(inv.discountAmount, sym)}`])]) : '',
        div({ className: 'summary-row' }, [span(['Tax']), span([formatCurrency(inv.taxAmount, sym)])]),
        div({ className: 'summary-row summary-row--total' }, [span(['Total Due']), span([formatCurrency(inv.total, sym)])]),
      ]),

      // Notes
      inv.notes ? div({ className: 'card' }, [
        h3({ style: { fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' } } as any, ['Notes']),
        p({ style: { whiteSpace: 'pre-wrap', fontSize: '13px' } } as any, [inv.notes]),
      ]) : '',
    ])
  })
}
