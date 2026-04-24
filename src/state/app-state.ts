import { createState } from 'elit/state'
import type { Toast } from '../types'

export const sidebarOpen = createState(window.innerWidth > 768)
export const toasts = createState<Toast[]>([])
export const currentModal = createState<string | null>(null)

export function showToast(message: string, type: Toast['type'] = 'success') {
  const id = Math.random().toString(36).slice(2, 8)
  toasts.value = [...toasts.value, { id, message, type }]
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 3000)
}
