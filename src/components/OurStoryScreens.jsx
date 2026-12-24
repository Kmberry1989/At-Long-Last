import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BrandIcon } from './BrandIcon.jsx'
import { PairingStory } from './Milestones.jsx'
import { JournalTimeline } from './JournalTimeline.jsx'
import { MilestonesHub } from './MilestonesHub.jsx'
import { ProgressHub } from './ProgressHub.jsx'
import { NightReplay } from './NightReplay.jsx'
import { getCompletedJournalNights, JOURNAL_FILTERS, matchesJournalFilter } from '../features/session/journalFilters.js'
import './our-story-screens.css'

const ActivityLibrary = lazy(() => import('./ActivityLibrary.jsx').then((module) => ({ default: module.ActivityLibrary })))

const DESTINATIONS = [
  { id: 'scrapbook', label: 'Scrapbook', description: 'Revisit the moments you saved together.', icon: 'book' },
  { id: 'explore', label: 'Explore', description: 'Browse activities, prompts, and mini-games.', icon: 'sparkle' },
  { id: 'keep', label: 'Keep', description: 'Find your shared collections, promises, and milestones.', icon: 'lock' },
]

const KEEP_DESTINATIONS = [
  { id: 'collection', label: 'Collection', description: 'Themes, Our Bloom, trophies, anniversaries, and data export.', icon: 'bloom' },
  { id: 'vault', label: 'Vault', description: 'Manage promises, capsules, shared stars, and your recap.', icon: 'lock' },
]

export function OurStoryScreens({ initialScreen = 'chooser', entries = [], players = [], themeLocked = false, onClose }) {
  const [screen, setScreen] = useState(initialScreen)
  const [journalFilter, setJournalFilter] = useState('all')
  const [nightScope, setNightScope] = useState('all')
  const [replaySessionId, setReplaySessionId] = useState(null)
  const [vaultReturnScreen, setVaultReturnScreen] = useState('chooser')
  const [vaultInitialTab, setVaultInitialTab] = useState('constellation')
  const [collectionReturnScreen, setCollectionReturnScreen] = useState('chooser')
  const completedNights = useMemo(() => getCompletedJournalNights(entries), [entries])
  const scopedJournalEntries = useMemo(() => nightScope === 'all'
    ? entries
    : entries.filter((entry) => entry.sessionId === nightScope.slice('night:'.length)), [entries, nightScope])
  const filteredJournalEntries = useMemo(
    () => scopedJournalEntries.filter((entry) => matchesJournalFilter(entry, journalFilter)),
    [journalFilter, scopedJournalEntries],
  )
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const replaySessionRef = useRef(replaySessionId)
  onCloseRef.current = onClose
  replaySessionRef.current = replaySessionId
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!replaySessionRef.current) closeRef.current?.focus()
    function handleKeyDown(event) {
      if (screen === 'vault') return
      if (event.key === 'Escape') {
        event.preventDefault()
        if (replaySessionRef.current) {
          setReplaySessionId(null)
          return
        }
        if (screen === 'collection') setScreen(collectionReturnScreen)
        else if (screen !== 'chooser') setScreen('chooser')
        else onCloseRef.current?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [collectionReturnScreen, screen])

  if (screen === 'vault') {
    return createPortal(<MilestonesHub initialTab={vaultInitialTab} onClose={() => setScreen(vaultReturnScreen)} />, document.body)
  }

  return createPortal(<main aria-label="Our Story" className="our-story-screen">
    <header className="our-story-header">
      <button ref={closeRef} aria-label={screen === 'chooser' ? 'Close Our Story' : screen === 'collection' && collectionReturnScreen === 'keep' ? 'Back to Keep' : 'Back to Our Story'} className="our-story-back" onClick={() => screen === 'chooser' ? onClose() : screen === 'collection' ? setScreen(collectionReturnScreen) : setScreen('chooser')} type="button">
        <BrandIcon name={screen === 'chooser' ? 'close' : 'back'} />
      </button>
      <h1>{screen === 'chooser' ? 'Our Story' : screen === 'keep' ? 'Keep' : DESTINATIONS.find((item) => item.id === screen)?.label || KEEP_DESTINATIONS.find((item) => item.id === screen)?.label}</h1>
      <span aria-hidden="true" className="our-story-spacer" />
    </header>
    {screen === 'chooser' ? <nav aria-label="Our Story sections" className="our-story-choices">
      {DESTINATIONS.map((item) => <button className="our-story-choice" key={item.id} onClick={() => setScreen(item.id)} type="button">
        <BrandIcon name={item.icon} /><span className="our-story-choice-copy"><strong>{item.label}</strong><span>{item.description}</span></span><BrandIcon className="our-story-choice-arrow" name="chevron" />
      </button>)}
    </nav> : screen === 'keep' ? <nav aria-label="Keep sections" className="our-story-choices">
      {KEEP_DESTINATIONS.map((item) => <button className="our-story-choice" key={item.id} onClick={() => {
        if (item.id === 'vault') { setVaultReturnScreen('keep'); setVaultInitialTab('constellation') }
        if (item.id === 'collection') setCollectionReturnScreen('keep')
        setScreen(item.id)
      }} type="button">
        <BrandIcon name={item.icon} /><span className="our-story-choice-copy"><strong>{item.label}</strong><span>{item.description}</span></span><BrandIcon className="our-story-choice-arrow" name="chevron" />
      </button>)}
    </nav> : screen === 'scrapbook' ? <div className="our-story-content scrapbook-screen-content">
      <PairingStory />
      <div className="scrapbook-browser-controls">
        {completedNights.length > 0 && <details className="scrapbook-night-picker">
          <summary>{nightScope === 'all' ? 'All nights' : completedNights.find((entry) => `night:${entry.sessionId}` === nightScope)?.payload?.presetLabel || 'Completed night'} · Change view</summary>
          <label>
            <span>Scrapbook night</span>
            <select aria-label="Scrapbook night" value={nightScope} onChange={(event) => setNightScope(event.target.value)}>
              <option value="all">All nights</option>
              {completedNights.map((entry) => <option key={entry.sessionId} value={`night:${entry.sessionId}`}>{entry.payload?.presetLabel || entry.title || 'Completed night'}</option>)}
            </select>
          </label>
        </details>}
        <div className="mode-toggle journal-filter-row" role="group" aria-label="Scrapbook filter">
          {JOURNAL_FILTERS.map((filter) => <button
            aria-pressed={journalFilter === filter.id}
            className={`mode-pill${journalFilter === filter.id ? ' active' : ''}`}
            key={filter.id}
            onClick={() => setJournalFilter(filter.id)}
            type="button"
          >{filter.label}</button>)}
        </div>
      </div>
      <JournalTimeline entries={filteredJournalEntries} players={players} onReplayNight={setReplaySessionId} />
    </div> : screen === 'explore' ? <div className="our-story-content"><Suspense fallback={<p aria-live="polite" className="support-copy">Loading activities…</p>}><ActivityLibrary /></Suspense></div> : <div className="our-story-content"><ProgressHub themeLocked={themeLocked} onOpenVaultTab={(tab) => { setVaultReturnScreen('collection'); setVaultInitialTab(tab); setScreen('vault') }} /></div>}
    {replaySessionId && <NightReplay entries={entries.filter(entry => entry.sessionId === replaySessionId)} players={players} onClose={() => setReplaySessionId(null)} />}
  </main>, document.body)
}
