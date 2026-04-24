import { div, span, button, svgSvg, svgPath } from 'elit/el'
import { reactive } from 'elit/state'
import { router } from '../../router'
import { sidebarOpen } from '../../state/app-state'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/quotations': 'Quotations',
  '/quotations/new': 'New Quotation',
  '/invoices': 'Invoices',
  '/customers': 'Customers',
  '/settings': 'Settings',
}

export function HeaderBar() {
  return div({ className: 'header-bar' }, [
    div({ style: { display: 'flex', alignItems: 'center', gap: '12px' } }, [
      button({
        className: 'sidebar-toggle',
        'aria-label': 'Toggle sidebar',
        onclick: () => { sidebarOpen.value = !sidebarOpen.value },
      }, [
        svgSvg({ width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
          svgPath({ d: 'M3 12h18M3 6h18M3 18h18' }, [])
        ]),
      ]),
      reactive(router.currentRoute, (route: any) => {
        const path = route?.path || '/'
        let title = 'Dashboard'
        for (const [prefix, label] of Object.entries(pageTitles)) {
          if (path === prefix || (prefix !== '/' && path.startsWith(prefix))) {
            title = label
          }
        }
        if (path.match(/\/quotations\/new/)) title = 'New Quotation'
        else if (path.match(/\/quotations\/[^/]+\/edit/)) title = 'Edit Quotation'
        else if (path.match(/\/quotations\/[^/]+$/) && !path.endsWith('/edit')) title = 'Quotation Details'
        if (path.match(/\/invoices\/[^/]+$/)) title = 'Invoice Details'
        return span({ className: 'header-title' }, [title])
      }),
    ]),
    div({ className: 'header-actions' }, [
      button({ style: { background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }, onclick: () => router.push('/settings') }, [
        svgSvg({ width: '18', height: '18', viewBox: '0 0 24 24', fill: 'var(--text-muted)' }, [
          svgPath({ d: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z' }, []),
        ]),
      ]),
    ]),
  ])
}
