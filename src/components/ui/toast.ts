import { div } from 'elit/el'
import { reactive } from 'elit/state'
import { toasts } from '../../state/app-state'

export function ToastContainer() {
  return reactive(toasts, (items) =>
    div({ className: 'toast-container' },
      items.map(t =>
        div({ className: `toast toast-${t.type}` }, [t.message])
      )
    )
  )
}
