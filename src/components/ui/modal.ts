import { div, h3, button, svgSvg, svgPath } from 'elit/el'

interface ModalProps {
  title: string
  children: any[]
  onClose: () => void
}

export function Modal({ title, children, onClose }: ModalProps) {
  return div({ className: 'modal-overlay', onclick: (e: Event) => {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) onClose()
  }}, [
    div({ className: 'modal-content' }, [
      div({ className: 'modal-header' }, [
        h3({ className: 'modal-title' }, [title]),
        button({ className: 'btn btn-icon btn-ghost', onclick: onClose }, [
          svgSvg({ width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
            svgPath({ d: 'M18 6L6 18M6 6l12 12' }, [])
          ]),
        ]),
      ]),
      ...children,
    ]),
  ])
}
