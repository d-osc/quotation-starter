import { div, p, button, svgSvg, svgPath } from 'elit/el'

interface EmptyStateProps {
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ message, actionLabel, onAction }: EmptyStateProps) {
  return div({ className: 'empty-state' }, [
    svgSvg({ className: 'empty-state-icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5' }, [
      svgPath({ d: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }, []),
    ]),
    p({ className: 'empty-state-text' }, [message]),
    actionLabel && onAction
      ? button({ className: 'btn btn-primary btn-sm', onclick: onAction }, [actionLabel])
      : '',
  ])
}
