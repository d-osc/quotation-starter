import { div, span } from 'elit/el'
import { reactive, computed } from 'elit/state'
import { quotations } from '../../state/quotations-state'
import { invoices } from '../../state/invoices-state'

export function StatusBar() {
  const counts = computed([quotations, invoices], (qs, invs) => ({
    qc: qs.length,
    ic: invs.length,
  }))

  return div({ className: 'status-bar' }, [
    reactive(counts, ({ qc, ic }) => {
      return span([`${qc} quotations · ${ic} invoices`])
    }),
    span(['QuotationApp v1.0']),
  ])
}
