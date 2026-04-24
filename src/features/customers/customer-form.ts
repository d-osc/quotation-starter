import { div } from 'elit/el'
import { createState } from 'elit/state'
import { Modal } from '../../components/ui/modal'
import { InputField } from '../../components/ui/input-field'
import { TextareaField } from '../../components/ui/textarea-field'
import { button } from 'elit/el'
import type { Customer } from '../../types'

interface CustomerFormProps {
  customer?: Customer
  onSave: (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => void
  onClose: () => void
}

export function CustomerForm({ customer, onSave, onClose }: CustomerFormProps) {
  const name = createState(customer?.name || '')
  const email = createState(customer?.email || '')
  const phone = createState(customer?.phone || '')
  const address = createState(customer?.address || '')
  const taxId = createState(customer?.taxId || '')

  function handleSubmit(e: Event) {
    e.preventDefault()
    if (!name.value.trim()) return
    onSave({
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      address: address.value.trim(),
      taxId: taxId.value.trim(),
    })
  }

  return Modal({
    title: customer ? 'Edit Customer' : 'New Customer',
    onClose,
    children: [
      div({ className: 'form-section' }, [
        InputField({ labelText: 'Name', state: name, required: true, placeholder: 'Company or person name' }),
        div({ className: 'form-row' }, [
          InputField({ labelText: 'Email', state: email, type: 'email' }),
          InputField({ labelText: 'Phone', state: phone }),
        ]),
        TextareaField({ labelText: 'Address', state: address, rows: 2, placeholder: 'Street, City, Country' }),
        InputField({ labelText: 'Tax ID', state: taxId }),
        div({ className: 'form-actions' }, [
          button({ className: 'btn btn-secondary', onclick: onClose }, ['Cancel']),
          button({ className: 'btn btn-primary', onclick: handleSubmit }, [customer ? 'Update' : 'Create']),
        ]),
      ]),
    ],
  })
}
