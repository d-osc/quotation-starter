import { div, button, table, thead, tbody, tr, th, td, input, svgSvg, svgPath } from 'elit/el'
import { reactive } from 'elit/state'
import type { QuotationItem } from '../../types'
import { generateId } from '../../lib/id'
import { calculateItemAmount } from '../../lib/calculate'

type S<T> = { value: T; subscribe: (fn: (value: T) => void) => () => void; destroy: () => void }

interface QuotationItemsProps {
  items: S<QuotationItem[]>
}

export function QuotationItems({ items }: QuotationItemsProps) {
  function addItem() {
    items.value = [...items.value, {
      id: generateId('item'),
      description: '',
      quantity: 1,
      unitPrice: 0,
      amount: 0,
    }]
  }

  function removeItem(id: string) {
    items.value = items.value.filter((i: QuotationItem) => i.id !== id)
  }

  function updateField(id: string, field: 'description' | 'quantity' | 'unitPrice', value: string | number) {
    const item = items.value.find((i: QuotationItem) => i.id === id)
    if (!item) return
    ;(item as any)[field] = value
    if (field === 'quantity' || field === 'unitPrice') {
      item.amount = calculateItemAmount(item)
      const el = document.querySelector<HTMLElement>(`[data-amt="${id}"]`)
      if (el) el.textContent = item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })
    }
  }

  return div([
    table({ className: 'items-table' }, [
      thead(tr([
        th({ style: { width: '40%' } }, ['Description']),
        th({ style: { width: '15%' } }, ['Qty']),
        th({ style: { width: '20%' } }, ['Unit Price']),
        th({ style: { width: '20%' } }, ['Amount']),
        th({ style: { width: '5%' } }, ['']),
      ])),
      reactive(items, (list: QuotationItem[]) =>
        tbody(...list.map((item: QuotationItem) =>
          tr([
            td([
              input({
                type: 'text',
                placeholder: 'Item description',
                value: item.description,
                oninput: (e: Event) => updateField(item.id, 'description', (e.target as HTMLInputElement).value),
              }),
            ]),
            td([
              input({
                type: 'number',
                min: '1',
                value: String(item.quantity),
                style: { textAlign: 'right' },
                oninput: (e: Event) => updateField(item.id, 'quantity', parseFloat((e.target as HTMLInputElement).value) || 0),
              }),
            ]),
            td([
              input({
                type: 'number',
                min: '0',
                step: '0.01',
                value: String(item.unitPrice),
                style: { textAlign: 'right' },
                oninput: (e: Event) => updateField(item.id, 'unitPrice', parseFloat((e.target as HTMLInputElement).value) || 0),
              }),
            ]),
            td({ style: { textAlign: 'right', fontWeight: '600', fontFamily: 'monospace', padding: '6px 10px' }, 'data-amt': item.id } as any, [
              item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 }),
            ]),
            td([
              button({
                className: 'btn btn-ghost btn-icon btn-sm',
                style: { color: '#ef4444' },
                onclick: () => removeItem(item.id),
              }, [
                svgSvg({ width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
                  svgPath({ d: 'M18 6L6 18M6 6l12 12' }, [])
                ]),
              ]),
            ]),
          ])
        ))
      ),
    ]),
    button({ className: 'btn btn-ghost btn-sm', style: { marginTop: '8px' }, onclick: addItem }, [
      svgSvg({ width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
        svgPath({ d: 'M12 5v14M5 12h14' }, [])
      ]),
      'Add Item',
    ]),
  ])
}
