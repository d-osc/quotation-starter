import { div, p, button } from 'elit/el'
import { Modal } from './modal'

interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, message, confirmLabel = 'Confirm', danger = false, onConfirm, onCancel }: ConfirmDialogProps) {
  return Modal({
    title,
    onClose: onCancel,
    children: [
      p({ style: { fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' } } as any, [message]),
      div({ className: 'form-actions' }, [
        button({ className: 'btn btn-secondary', onclick: onCancel }, ['Cancel']),
        button({
          className: `btn ${danger ? 'btn-danger' : 'btn-primary'}`,
          onclick: () => { onConfirm(); onCancel() },
        }, [confirmLabel]),
      ]),
    ],
  })
}
