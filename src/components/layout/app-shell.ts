import { div, main } from 'elit/el'
import { reactive } from 'elit/state'
import { sidebarOpen } from '../../state/app-state'
import { Sidebar } from './sidebar'
import { HeaderBar } from './header-bar'
import { StatusBar } from './status-bar'
import { router, RouterView } from '../../router'

function isMobile() {
  return window.innerWidth <= 768
}

export function AppShell() {
  // Close sidebar on route change for mobile
  router.currentRoute.subscribe(() => {
    if (isMobile()) sidebarOpen.value = false
  })

  return reactive(sidebarOpen, (open) =>
    div({ className: `app-shell${open ? '' : ' app-shell--sidebar-closed'}` }, [
      open ? div({ className: 'sidebar-overlay', onclick: () => { sidebarOpen.value = false } }, []) : '',
      Sidebar(),
      HeaderBar(),
      main({ className: 'main-content' }, [
        reactive(router.currentRoute, () => RouterView()),
      ]),
      StatusBar(),
    ])
  )
}
