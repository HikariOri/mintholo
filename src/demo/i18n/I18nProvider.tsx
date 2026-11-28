import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { TRANSLATIONS } from './translations'
import type { Locale } from './types'
import { I18nContext } from './useI18n'

const STORAGE_KEY = 'mintholo-locale'

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh' || saved === 'ja') {
      return saved
    }
  } catch {
    // Ignore storage access errors
  }

  const navLang = (window.navigator.language || '').toLowerCase()
  if (navLang.startsWith('zh')) return 'zh'
  if (navLang.startsWith('ja')) return 'ja'
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const t = TRANSLATIONS[locale]

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
  }, [t.meta.htmlLang, t.meta.title])

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
