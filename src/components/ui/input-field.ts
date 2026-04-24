import { div, label, input, span } from 'elit/el'

type S<T> = { value: T; subscribe: (fn: (value: T) => void) => () => void }

interface InputFieldProps {
  labelText: string
  state: S<string>
  type?: string
  placeholder?: string
  required?: boolean
  error?: string
  min?: number
  max?: number
  step?: number
}

export function InputField({ labelText, state, type = 'text', placeholder = '', required = false, error, min, max, step }: InputFieldProps) {
  const attrs: Record<string, any> = {
    className: `form-input${error ? ' form-input--error' : ''}`,
    type,
    placeholder,
    value: state.value,
    oninput: (e: Event) => { state.value = (e.target as HTMLInputElement).value },
  }
  if (type === 'number') {
    if (min !== undefined) attrs.min = String(min)
    if (max !== undefined) attrs.max = String(max)
    attrs.step = step !== undefined ? String(step) : 'any'
  }
  return div({ className: 'form-group' }, [
    label({ className: 'form-label' }, [
      labelText,
      required ? span({ style: { color: '#ef4444' } }, [' *']) : '',
    ]),
    input(attrs),
    error ? span({ className: 'form-error' }, [error]) : '',
  ])
}
