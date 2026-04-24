import { div, label, textarea, span } from 'elit/el'

type S<T> = { value: T; subscribe: (fn: (value: T) => void) => () => void }

interface TextareaFieldProps {
  labelText: string
  state: S<string>
  placeholder?: string
  rows?: number
  required?: boolean
}

export function TextareaField({ labelText, state, placeholder = '', rows = 3, required = false }: TextareaFieldProps) {
  return div({ className: 'form-group' }, [
    label({ className: 'form-label' }, [
      labelText,
      required ? span({ style: { color: '#ef4444' } }, [' *']) : '',
    ]),
    textarea({
      className: 'form-textarea',
      placeholder,
      rows,
      value: state.value,
      oninput: (e: Event) => { state.value = (e.target as HTMLTextAreaElement).value },
    }),
  ])
}
