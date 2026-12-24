export const JOURNAL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'activities', label: 'Activities' },
  { id: 'duels', label: 'Duels' },
  { id: 'keepsakes', label: 'Keepsakes' },
]

export function matchesJournalFilter(entry, filterId) {
  if (filterId === 'activities') {
    return !['duel', 'finale', 'keepsake'].includes(entry.type)
  }

  if (filterId === 'duels') {
    return entry.type === 'duel'
  }

  if (filterId === 'keepsakes') {
    return entry.type === 'keepsake'
  }

  return entry.type !== 'finale'
}

export function getCompletedJournalNights(entries = []) {
  const seen = new Set()
  return entries.filter((entry) => {
    if (entry.type !== 'finale' || !entry.sessionId || seen.has(entry.sessionId)) return false
    seen.add(entry.sessionId)
    return true
  })
}
