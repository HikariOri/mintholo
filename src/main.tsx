import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './demo/App'
import { I18nProvider } from './demo/i18n/I18nProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
)
