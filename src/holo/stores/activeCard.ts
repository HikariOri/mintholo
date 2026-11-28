import { useSyncExternalStore } from 'react'

let activeCardId: string | null = null
const listeners = new Set<() => void>()

function notify() {
  for (const fn of listeners) fn()
}

export function setActiveCard(id: string | null) {
  if (activeCardId === id) return
  activeCardId = id
  notify()
}

export function getActiveCard(): string | null {
  return activeCardId
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeCardId !== null) {
      setActiveCard(null)
    }
  })
}

export function useActiveCard(): string | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => activeCardId,
    () => null,
  )
}
