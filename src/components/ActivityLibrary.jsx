import { useMemo, useState } from 'react'
import {
  activityDefinitions,
  archivedActivityIds,
  duelDefinitions,
  selectableDuelDefinitions,
} from '../features/session/contentPackData.js'
import { ACTIVITY_PROMPT_VARIANTS } from '../features/session/expandedPromptData.js'
import './activity-library.css'

const archivedActivityIdSet = new Set(archivedActivityIds)
const selectableDuelIds = new Set(selectableDuelDefinitions.map((duel) => duel.id))

function collectPrompts(definition) {
  const prompts = [
    definition.prompt,
    ...(ACTIVITY_PROMPT_VARIANTS[definition.id] || []),
    ...(Array.isArray(definition.prompts) ? definition.prompts : []),
  ].filter((prompt) => typeof prompt === 'string' && prompt.trim())
  return [...new Set(prompts.map((prompt) => prompt.trim()))]
}

function getPreviewPrompts(prompts, query, limit) {
  const needle = query.trim().toLocaleLowerCase()
  if (!needle) return prompts.slice(0, limit)
  const matchingPrompt = prompts.find((prompt) => prompt.toLocaleLowerCase().includes(needle))
  if (!matchingPrompt) return prompts.slice(0, limit)
  return [matchingPrompt, ...prompts.filter((prompt) => prompt !== matchingPrompt)].slice(0, limit)
}

const LIBRARY_ITEMS = [
  ...activityDefinitions.map((activity) => ({
    category: 'activity',
    description: activity.description || '',
    durationSec: activity.durationSec || null,
    id: `activity:${activity.id}`,
    isCurrent: !archivedActivityIdSet.has(activity.id),
    kind: activity.type || 'Activity',
    name: activity.label || activity.title,
    prompts: collectPrompts(activity),
    tags: activity.tags || [],
    vibe: activity.vibe || '',
  })),
  ...duelDefinitions.map((duel) => ({
    category: 'mini-game',
    description: duel.mechanics || duel.tagline || duel.prompt || '',
    durationSec: duel.durationSec || null,
    id: `mini-game:${duel.id}`,
    isCurrent: selectableDuelIds.has(duel.id),
    kind: 'Mini-game',
    name: duel.label || duel.name,
    prompts: [...new Set([...(duel.howToPlay || []), duel.prompt].filter((prompt) => typeof prompt === 'string' && prompt.trim()))],
    tags: [],
    vibe: duel.vibe || '',
  })),
].sort((left, right) => left.name.localeCompare(right.name))

const STATUS_FILTERS = [
  { id: 'all', label: 'Everything' },
  { id: 'current', label: 'In the night rotation' },
  { id: 'other', label: 'Not in the rotation' },
]

const KIND_FILTERS = [
  { id: 'all', label: 'All formats' },
  { id: 'activity', label: 'Activities' },
  { id: 'mini-game', label: 'Mini-games' },
]

const VIBE_FILTERS = [
  { id: 'all', label: 'Every vibe' },
  { id: 'tender', label: 'Tender' },
  { id: 'playful', label: 'Playful' },
  { id: 'spicy', label: 'Spicy' },
]

export function ActivityLibrary() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [kind, setKind] = useState('all')
  const [vibe, setVibe] = useState('all')
  const hasActiveFilters = Boolean(query.trim() || status !== 'all' || kind !== 'all' || vibe !== 'all')

  const visibleItems = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase()
    return LIBRARY_ITEMS.filter((item) => {
      if (status === 'current' && !item.isCurrent) return false
      if (status === 'other' && item.isCurrent) return false
      if (kind !== 'all' && item.category !== kind) return false
      if (vibe !== 'all' && item.vibe !== vibe) return false
      if (!needle) return true
      return [item.name, item.description, ...item.prompts, item.vibe, item.kind, ...item.tags]
        .join(' ')
        .toLocaleLowerCase()
        .includes(needle)
    })
  }, [kind, query, status, vibe])

  return (
    <section aria-label="Activity and prompt library" className="activity-library">
      <div className="activity-library-intro">
        <p className="eyebrow">Browse together or on your own</p>
        <p>Explore conversation activities, creative prompts, and paired mini-games. The rotation filter shows what new nights can draw; other entries stay here for reference and older saved nights. Browsing does not start a night or change your saved game.</p>
      </div>

      <label className="activity-library-search">
        <span>Search activities and prompts</span>
        <input
          autoComplete="off"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try gratitude, drawing, or a vibe"
          type="search"
          value={query}
        />
      </label>

      <div aria-label="Filter by format" className="activity-library-filters" role="group">
        {KIND_FILTERS.map((filter) => <button
          aria-pressed={kind === filter.id}
          className={`activity-library-filter${kind === filter.id ? ' selected' : ''}`}
          key={filter.id}
          onClick={() => setKind(filter.id)}
          type="button"
        >{filter.label}</button>)}
      </div>

      <div className="activity-library-selects">
        <label>
          <span>Vibe</span>
          <select aria-label="Filter by vibe" onChange={(event) => setVibe(event.target.value)} value={vibe}>
            {VIBE_FILTERS.map((filter) => <option key={filter.id} value={filter.id}>{filter.label}</option>)}
          </select>
        </label>
        <label>
          <span>Availability</span>
          <select aria-label="Filter by night rotation" onChange={(event) => setStatus(event.target.value)} value={status}>
            {STATUS_FILTERS.map((filter) => <option key={filter.id} value={filter.id}>{filter.label}</option>)}
          </select>
        </label>
      </div>

      <div className="activity-library-results-heading">
        <p aria-live="polite" className="activity-library-count">{visibleItems.length} of {LIBRARY_ITEMS.length} items</p>
        {hasActiveFilters && <button className="activity-library-clear" onClick={() => { setQuery(''); setStatus('all'); setKind('all'); setVibe('all') }} type="button">Clear filters</button>}
      </div>

      {visibleItems.length ? <div className="activity-library-list">
        {visibleItems.map((item) => <details className="activity-library-item" key={item.id}>
          <summary>
            <span className="activity-library-item-copy">
              <strong>{item.name}</strong>
              <span>{[item.kind, item.vibe, item.durationSec ? `about ${Math.max(1, Math.round(item.durationSec / 60))} min` : null].filter(Boolean).join(' · ')}</span>
            </span>
            <span className={`activity-library-status${item.isCurrent ? ' current' : ''}`}>{item.isCurrent ? 'In rotation' : 'Not in rotation'}</span>
          </summary>
          <div className="activity-library-detail">
            {item.description && <p>{item.description}</p>}
            {item.prompts.length > 0 && <>
              <blockquote><span>{item.kind === 'Mini-game' ? 'How to play' : 'Sample prompts'}</span>{getPreviewPrompts(item.prompts, query, item.kind === 'Mini-game' ? 3 : 2).map((prompt) => <p key={prompt}>{prompt}</p>)}</blockquote>
              {item.prompts.length > (item.kind === 'Mini-game' ? 3 : 2) && <details className="activity-library-more-prompts">
                <summary>Show all {item.prompts.length} prompts and steps</summary>
                <ol>{item.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ol>
              </details>}
            </>}
            {item.tags.length > 0 && <p className="activity-library-tags">{item.tags.join(' · ')}</p>}
            {!item.isCurrent && <p className="activity-library-archive-note">This definition is kept for reference and may appear in older saved nights.</p>}
          </div>
        </details>)}
      </div> : <p className="activity-library-empty">No items match those filters. Try a different search or choose “Everything.”</p>}
    </section>
  )
}
