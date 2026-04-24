import { div, button } from 'elit/el'
import { createState } from 'elit/state'
import { settings, updateSettings } from '../../state/settings-state'
import { showToast } from '../../state/app-state'
import { InputField } from '../../components/ui/input-field'
import { TextareaField } from '../../components/ui/textarea-field'

export function SettingsPage() {
  const companyName = createState(settings.value.companyName)
  const address = createState(settings.value.address)
  const phone = createState(settings.value.phone)
  const email = createState(settings.value.email)
  const website = createState(settings.value.website)
  const taxId = createState(settings.value.taxId)
  const defaultTaxRate = createState(String(Math.round(settings.value.defaultTaxRate * 10000) / 100))
  const quotationPrefix = createState(settings.value.quotationPrefix)
  const invoicePrefix = createState(settings.value.invoicePrefix)
  const currency = createState(settings.value.currency)
  const currencySymbol = createState(settings.value.currencySymbol)
  const paymentTerms = createState(settings.value.paymentTerms)

  function handleSave() {
    updateSettings({
      companyName: companyName.value,
      address: address.value,
      phone: phone.value,
      email: email.value,
      website: website.value,
      taxId: taxId.value,
      defaultTaxRate: Math.min(1, Math.max(0, parseFloat(defaultTaxRate.value) / 100 || 0)),
      quotationPrefix: quotationPrefix.value,
      invoicePrefix: invoicePrefix.value,
      currency: currency.value,
      currencySymbol: currencySymbol.value,
      paymentTerms: paymentTerms.value,
    })
    showToast('Settings saved')
  }

  return div({ className: 'card', style: { maxWidth: '1200px' } }, [
    div({ className: 'form-section' }, [
      div({ className: 'form-section-title' }, ['Company Information']),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Company Name', state: companyName, required: true }),
      ]),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Email', state: email, type: 'email' }),
        InputField({ labelText: 'Phone', state: phone }),
      ]),
      TextareaField({ labelText: 'Address', state: address, rows: 2 }),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Website', state: website }),
        InputField({ labelText: 'Tax ID', state: taxId }),
      ]),
    ]),
    div({ className: 'form-section' }, [
      div({ className: 'form-section-title' }, ['Quotation & Invoice Settings']),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Quotation Prefix', state: quotationPrefix }),
        InputField({ labelText: 'Invoice Prefix', state: invoicePrefix }),
      ]),
      div({ className: 'form-row' }, [
        InputField({ labelText: 'Default Tax Rate (%)', state: defaultTaxRate, type: 'number', min: 0, max: 100, step: 0.01 }),
        InputField({ labelText: 'Currency Code', state: currency }),
        InputField({ labelText: 'Currency Symbol', state: currencySymbol }),
      ]),
      TextareaField({ labelText: 'Payment Terms', state: paymentTerms, rows: 2 }),
    ]),
    div({ className: 'form-actions' }, [
      button({ className: 'btn btn-primary', onclick: handleSave }, ['Save Settings']),
    ]),
  ])
}
