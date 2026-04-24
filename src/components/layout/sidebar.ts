import { div, span, nav, svgSvg, svgPath } from 'elit/el'
import { reactive } from 'elit/state'
import { router } from '../../router'
import { sidebarOpen } from '../../state/app-state'
import { quotationCounts } from '../../state/quotations-state'

interface NavItem {
  path: string
  label: string
  icon: string
  badge?: () => string
}

const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/quotations', label: 'Quotations', icon: 'document', badge: () => {
    const c = quotationCounts.value
    return c.draft ? String(c.draft) : ''
  }},
  { path: '/invoices', label: 'Invoices', icon: 'invoice' },
  { path: '/customers', label: 'Customers', icon: 'customers' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
]

function iconSVG(name: string) {
  const paths: Record<string, string> = {
    dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
    document: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM6 20V4h5v7h7v9H6z',
    invoice: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM9 18H7v-2h2v2zm0-4H7v-2h2v2zm0-4H7V8h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V8h2v2zm4 8h-4v-2h4v2zm0-4h-4v-2h4v2z',
    customers: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
    settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z',
  }
  return svgSvg({ className: 'nav-item-icon', viewBox: '0 0 24 24', fill: 'currentColor' }, [
    svgPath({ d: paths[name] || '' }, [])
  ])
}

function isActive(path: string): boolean {
  const current = router.currentRoute.value?.path || '/'
  if (path === '/') return current === '/'
  return current.startsWith(path)
}

export function Sidebar() {
  return reactive(sidebarOpen, (open) =>
    nav({ className: `sidebar${open ? ' sidebar--open' : ''}` }, [
    div({ className: 'sidebar-brand' }, [
      span({ className: 'sidebar-brand-name' }, ['QuotationApp']),
    ]),
    reactive(router.currentRoute, () =>
      div({ className: 'sidebar-nav' }, [
        ...navItems.map(item => {
          const active = isActive(item.path)
          return div({
            className: `nav-item${active ? ' nav-item--active' : ''}`,
            onclick: () => router.push(item.path),
          }, [
            iconSVG(item.icon),
            span([item.label]),
            item.badge
              ? reactive(quotationCounts, () => {
                  const badgeText = item.badge ? item.badge() : ''
                  return badgeText ? span({ className: 'nav-badge' }, [badgeText]) : ''
                })
              : '',
          ])
        }),
      ])
    ),
  ]))
}
