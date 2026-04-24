import { div, label, select, option, span } from 'elit/el'

type S<T> = { value: T; subscribe: (fn: (value: T) => void) => () => void }

interface SelectFieldProps {
  labelText: string
  state: S<string>
  options: { value: string; label: string }[]
  required?: boolean
}

export function SelectField({ labelText, state, options, required = false }: SelectFieldProps) {
  return div({ className: 'form-group' }, [
    label({ className: 'form-label' }, [
      labelText,
      required ? span({ style: { color: '#ef4444' } }, [' *']) : '',
    ]),
    select({
      className: 'form-select',
      value: state.value,
      onchange: (e: Event) => { state.value = (e.target as HTMLSelectElement).value },
    }, [
      option({ value: '', selected: state.value === '' }, ['Select...']),
      ...options.map(o => option({ value: o.value, selected: state.value === o.value }, [o.label])),
    ]),
  ])
}
