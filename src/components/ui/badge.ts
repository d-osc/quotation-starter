import { span } from 'elit/el'

export function Badge(status: string) {
  return span({ className: `badge badge-${status}` }, [status])
}
