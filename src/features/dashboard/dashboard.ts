import { div, h2, table, thead, tbody, tr, th, td, button, span, svgSvg, svgPath } from 'elit/el'
import { computed, reactive } from 'elit/state'
import { quotations } from '../../state/quotations-state'
import { invoices } from '../../state/invoices-state'
import { settings } from '../../state/settings-state'
import { formatCurrency, formatDate } from '../../lib/format'
import { Badge } from '../../components/ui/badge'
import { router } from '../../router'

const stats = computed([quotations, invoices], (qs, invs) => {
  const totalRevenue = invs.filter(i => i.paymentStatus === 'paid').reduce((s, i) => s + i.total, 0)
  const pendingCount = qs.filter(q => q.status === 'sent').length
  const draftCount = qs.filter(q => q.status === 'draft').length
  const approvedCount = qs.filter(q => q.status === 'approved').length
  const unpaidTotal = invs.filter(i => i.paymentStatus === 'unpaid').reduce((s, i) => s + i.total, 0)
  return { totalQuotations: qs.length, totalRevenue, pendingCount, draftCount, approvedCount, totalInvoices: invs.length, unpaidTotal }
})

function StatCard(label: string, value: string, color?: string) {
  return div({ className: 'card stat-card' }, [
    span({ className: 'stat-card-label' }, [label]),
    span({ className: 'stat-card-value', style: color ? { color } : {} }, [value]),
  ])
}

function RecentQuotations() {
  const recent = quotations.value.slice(0, 5)
  if (recent.length === 0) return div({ className: 'card' }, [h2({ style: { fontSize: '14px', marginBottom: '12px' } } as any, ['Recent Quotations']), 'No quotations yet'])

  return div({ className: 'card' }, [
    h2({ style: { fontSize: '14px', marginBottom: '12px' } } as any, ['Recent Quotations']),
    table({ className: 'data-table' }, [
      thead(tr([
        th(['Number']),
        th(['Customer']),
        th(['Total']),
        th(['Status']),
      ])),
      tbody(...recent.map(q =>
        tr({
          style: { cursor: 'pointer' },
          onclick: () => router.push(`/quotations/${q.id}`),
        }, [
          td({ className: 'col-number' }, [q.number]),
          td([q.customerName]),
          td({ className: 'col-amount' }, [formatCurrency(q.total, settings.value.currencySymbol)]),
          td([Badge(q.status)]),
        ])
      )),
    ]),
  ])
}

function RecentInvoices() {
  const recent = invoices.value.slice(0, 5)
  if (recent.length === 0) return ''

  return div({ className: 'card' }, [
    h2({ style: { fontSize: '14px', marginBottom: '12px' } } as any, ['Recent Invoices']),
    table({ className: 'data-table' }, [
      thead(tr([
        th(['Number']),
        th(['Customer']),
        th(['Total']),
        th(['Status']),
      ])),
      tbody(...recent.map(i =>
        tr({
          style: { cursor: 'pointer' },
          onclick: () => router.push(`/invoices/${i.id}`),
        }, [
          td({ className: 'col-number' }, [i.number]),
          td([i.customerName]),
          td({ className: 'col-amount' }, [formatCurrency(i.total, settings.value.currencySymbol)]),
          td([Badge(i.paymentStatus)]),
        ])
      )),
    ]),
  ])
}

export function Dashboard() {
  return reactive(stats, () => {
    const s = stats.value
    const sym = settings.value.currencySymbol
    return div({ style: { display: 'flex', flexDirection: 'column', gap: '20px' } }, [
      // Stat cards row
      div({ style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' } }, [
        StatCard('Total Quotations', String(s.totalQuotations)),
        StatCard('Revenue', formatCurrency(s.totalRevenue, sym), 'var(--accent-teal)'),
        StatCard('Pending', String(s.pendingCount), '#3b82f6'),
        StatCard('Unpaid Invoices', formatCurrency(s.unpaidTotal, sym), '#d97706'),
      ]),
      // Actions
      div({ style: { display: 'flex', gap: '10px' } }, [
        button({ className: 'btn btn-primary', onclick: () => router.push('/quotations/new') }, [
          svgSvg({ width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
            svgPath({ d: 'M12 5v14M5 12h14' }, [])
          ]),
          'New Quotation',
        ]),
        button({ className: 'btn btn-secondary', onclick: () => router.push('/customers') }, [
          'Manage Customers',
        ]),
      ]),
      // Recent tables
      div({ style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' } }, [
        RecentQuotations(),
        RecentInvoices(),
      ]),
    ])
  })
}
