import { div, button, span } from 'elit/el'
import { createState, reactive, computed } from 'elit/state'
import { quotations, addQuotation, updateQuotation } from '../../state/quotations-state'
import { customers } from '../../state/customers-state'
import { settings, updateSettings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { router } from '../../router'
import { InputField } from '../../components/ui/input-field'
import { SelectField } from '../../components/ui/select-field'
import { TextareaField } from '../../components/ui/textarea-field'
import { QuotationItems } from './quotation-items'
import { generateQuotationNumber } from '../../lib/numbering'
import { generateId } from '../../lib/id'
import { recalculateAll } from '../../lib/calculate'
import { todayISO, addDays } from '../../lib/format'
import type { QuotationItem } from '../../types'

export function QuotationForm(editId?: string) {
  const existing = editId ? quotations.value.find(q => q.id === editId) : null

  const date = createState(existing?.date || todayISO())
  const validUntil = createState(existing?.validUntil || addDays(todayISO(), 30))
  const customerId = createState(existing?.customerId || '')
  const taxRate = createState(existing ? String(Math.round(existing.taxRate * 10000) / 100) : String(Math.round(settings.value.defaultTaxRate * 10000) / 100))
  const discountRate = createState(existing ? String(Math.round(existing.discountRate * 10000) / 100) : '0')
  const notes = createState(existing?.notes || '')
  const items = createState<QuotationItem[]>(existing?.items.map(i => ({ ...i })) || [{
    id: generateId('item'), description: '', quantity: 1, unitPrice: 0, amount: 0,
  }])

  const computedTotalsState = computed([items, taxRate, discountRate], (itemsVal, taxVal, discVal) => {
    const tr = parseFloat(taxVal) / 100 || 0
    const dr = parseFloat(discVal) / 100 || 0
    return recalculateAll(itemsVal, tr, dr)
  })

  function handleSave(status: 'draft' | 'sent') {
    const customer = customers.value.find(c => c.id === customerId.value)
    if (!customer || items.value.length === 0 || items.value.every(i => !i.description.trim())) {
      showToast('Please fill required fields', 'error')
      return
    }

    // Recalculate amounts for all items (clamp quantity >= 1, unitPrice >= 0)
    const finalItems = items.value.map(i => ({
      ...i,
      quantity: Math.max(1, i.quantity),
      unitPrice: Math.max(0, i.unitPrice),
      amount: Math.max(1, i.quantity) * Math.max(0, i.unitPrice),
    }))

    const totals = recalculateAll(finalItems, parseFloat(taxRate.value) / 100, parseFloat(discountRate.value) / 100)

    if (existing) {
      updateQuotation(existing.id, {
        date: date.value,
        validUntil: validUntil.value,
        customerId: customerId.value,
        customerName: customer.name,
        items: finalItems,
        ...totals,
        taxRate: parseFloat(taxRate.value) / 100,
        discountRate: parseFloat(discountRate.value) / 100,
        status,
        notes: notes.value,
      })
      showToast('Quotation updated')
    } else {
      const number = generateQuotationNumber(settings.value.quotationPrefix, settings.value.nextQuotationNumber)
      addQuotation({
        number,
        date: date.value,
        validUntil: validUntil.value,
        customerId: customerId.value,
        customerName: customer.name,
        items: finalItems,
        ...totals,
        taxRate: parseFloat(taxRate.value) / 100,
        discountRate: parseFloat(discountRate.value) / 100,
        status,
        notes: notes.value,
      })
      updateSettings({ nextQuotationNumber: settings.value.nextQuotationNumber + 1 })
      showToast(`Quotation ${number} created`)
    }

    router.push('/quotations')
  }

  return div({ className: 'card', style: { maxWidth: '1200px' } }, [
    div({ className: 'form-section' }, [
      div({ className: 'form-section-title' }, ['Quotation Details']),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Date', state: date, type: 'date', required: true }),
        InputField({ labelText: 'Valid Until', state: validUntil, type: 'date', required: true }),
      ]),
      SelectField({
        labelText: 'Customer',
        state: customerId,
        required: true,
        options: customers.value.map(c => ({ value: c.id, label: c.name })),
      }),
    ]),

    div({ className: 'form-section' }, [
      div({ className: 'form-section-title' }, ['Line Items']),
      QuotationItems({ items }),
    ]),

    div({ className: 'form-section' }, [
      div({ className: 'form-section-title' }, ['Summary']),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Tax Rate (%)', state: taxRate, type: 'number', min: 0, max: 100, step: 0.01 }),
        InputField({ labelText: 'Discount (%)', state: discountRate, type: 'number', min: 0, max: 100, step: 0.01 }),
      ]),
      reactive(computedTotalsState, (t) => {
        const sym = settings.value.currencySymbol
        return div({ className: 'summary-box' }, [
          div({ className: 'summary-row' }, [span(['Subtotal']), span([`${sym}${t.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`])]),
          t.discountAmount > 0 ? div({ className: 'summary-row' }, [span(['Discount']), span([`-${sym}${t.discountAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`])]) : '',
          div({ className: 'summary-row' }, [span(['Tax']), span([`${sym}${t.taxAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`])]),
          div({ className: 'summary-row summary-row--total' }, [span(['Total']), span([`${sym}${t.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}`])]),
        ])
      }),
    ]),

    TextareaField({ labelText: 'Notes', state: notes, placeholder: 'Additional notes or terms...' }),

    div({ className: 'form-actions' }, [
      button({ className: 'btn btn-ghost', onclick: () => router.push('/quotations') }, ['Cancel']),
      button({ className: 'btn btn-secondary', onclick: () => handleSave('draft') }, ['Save Draft']),
      button({ className: 'btn btn-primary', onclick: () => handleSave('sent') }, ['Save & Send']),
    ]),
  ])
}
