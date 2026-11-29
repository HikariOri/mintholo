import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useCallback } from 'react'
import { StudioView } from '../../demo/studio/StudioView'
import { isValidStudioTab } from '../../demo/studio/rarityCatalog'
import type { StudioTab } from '../../demo/studio/rarityCatalog'

interface StudioSearch {
  card?: string
}

function StudioTabRoutePage() {
  const { tab } = Route.useParams()
  const { card } = Route.useSearch()
  const navigate = useNavigate()

  const activeTab: StudioTab = isValidStudioTab(tab) ? tab : 'dissector'

  const handleChangeTab = useCallback(
    (nextTab: StudioTab) => {
      void navigate({
        to: '/studio/$tab',
        params: { tab: nextTab },
        search: nextTab === 'dissector' && card ? { card } : {},
      })
    },
    [navigate, card],
  )

  const handleSelectCard = useCallback(
    (cardId: string) => {
      void navigate({
        to: '/studio/$tab',
        params: { tab: 'dissector' },
        search: { card: cardId },
        replace: true,
      })
    },
    [navigate],
  )

  const handleSendToDissector = useCallback(
    (cardId: string) => {
      void navigate({
        to: '/studio/$tab',
        params: { tab: 'dissector' },
        search: { card: cardId },
      })
    },
    [navigate],
  )

  return (
    <StudioView
      activeTab={activeTab}
      cardId={card}
      onChangeTab={handleChangeTab}
      onSelectCard={handleSelectCard}
      onSendToDissector={handleSendToDissector}
    />
  )
}

export const Route = createFileRoute('/studio/$tab')({
  validateSearch: (search: Record<string, unknown>): StudioSearch => ({
    card: typeof search.card === 'string' && search.card.length > 0 ? search.card : undefined,
  }),
  component: StudioTabRoutePage,
})
