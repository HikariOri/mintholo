import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Navigate,
  RouterProvider,
  createHashHistory,
  createRouter,
} from '@tanstack/react-router'
import './index.css'
import { I18nProvider } from './demo/i18n/I18nProvider'
import { routeTree } from './routeTree.gen'

const hashHistory = createHashHistory()

const router = createRouter({
  routeTree,
  history: hashHistory,
  defaultNotFoundComponent: () => <Navigate to="/pokemon" replace />,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>
  </StrictMode>,
)
