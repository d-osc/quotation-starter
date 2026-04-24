import { div, h2, input, button, table, thead, tbody, tr, th, td, span, svgSvg, svgPath } from 'elit/el'
import { createState, reactive } from 'elit/state'
import { customers, customerSearch, filteredCustomers, addCustomer, updateCustomer, deleteCustomer } from '../../state/customers-state'
import { showToast } from '../../state/app-state'
import { currentModal } from '../../state/app-state'
import { CustomerForm } from './customer-form'
import { EmptyState } from '../../components/ui/empty-state'
import { ConfirmDialog } from '../../components/ui/confirm-dialog'
import { formatDate } from '../../lib/format'
import { generateId } from '../../lib/id'

export function CustomerList() {
  const deletingId = createState<string | null>(null)

  function handleAdd() {
    currentModal.value = 'customer-form'
  }

  function handleDelete(id: string) {
    deleteCustomer(id)
    deletingId.value = null
    showToast('Customer deleted')
  }

  return div([
    // Toolbar
    div({ style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' } }, [
      input({
        className: 'form-input',
        placeholder: 'Search customers...',
        style: { width: '280px' },
        value: customerSearch.value,
        oninput: (e: Event) => { customerSearch.value = (e.target as HTMLInputElement).value },
      }),
      button({ className: 'btn btn-primary', onclick: handleAdd }, [
        svgSvg({ width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          svgPath({ d: 'M12 5v14M5 12h14' }, [])
        ]),
        'Add Customer',
      ]),
    ]),

    // Customer table
    reactive(filteredCustomers, (list) => {
      if (list.length === 0) {
        return EmptyState({ message: 'No customers found', actionLabel: 'Add Customer', onAction: handleAdd })
      }

      return div({ className: 'card' }, [
        table({ className: 'data-table' }, [
          thead(tr([
            th(['Name']),
            th(['Email']),
            th(['Phone']),
            th(['Created']),
            th({ className: 'col-actions' }, ['Actions']),
          ])),
          tbody(...list.map(c =>
            tr([
              td({ style: { fontWeight: 600 } } as any, [c.name]),
              td([c.email]),
              td([c.phone]),
              td([formatDate(c.createdAt)]),
              td({ className: 'col-actions' }, [
                button({
                  className: 'btn btn-ghost btn-sm',
                  onclick: () => { currentModal.value = `customer-form-${c.id}` },
                }, ['Edit']),
                button({
                  className: 'btn btn-ghost btn-sm',
                  style: { color: '#ef4444' },
                  onclick: () => { deletingId.value = c.id },
                }, ['Delete']),
              ]),
            ])
          )),
        ]),
      ])
    }),

    // Add customer modal
    reactive(currentModal, (modal) => {
      if (modal === 'customer-form') {
        return CustomerForm({
          onSave: (data) => {
            addCustomer(data)
            currentModal.value = null
            showToast('Customer created')
          },
          onClose: () => { currentModal.value = null },
        })
      }
      if (typeof modal === 'string' && modal.startsWith('customer-form-')) {
        const id = modal.replace('customer-form-', '')
        const customer = customers.value.find(c => c.id === id)
        if (customer) {
          return CustomerForm({
            customer,
            onSave: (data) => {
              updateCustomer(id, data)
              currentModal.value = null
              showToast('Customer updated')
            },
            onClose: () => { currentModal.value = null },
          })
        }
      }
      return ''
    }),

    // Delete confirmation
    reactive(deletingId, (id) => {
      if (!id) return ''
      const customer = customers.value.find(c => c.id === id)
      return ConfirmDialog({
        title: 'Delete Customer',
        message: `Are you sure you want to delete "${customer?.name}"? This cannot be undone.`,
        confirmLabel: 'Delete',
        danger: true,
        onConfirm: () => handleDelete(id),
        onCancel: () => { deletingId.value = null },
      })
    }),
  ])
}
