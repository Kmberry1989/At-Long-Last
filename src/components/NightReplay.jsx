import { useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { JournalTimeline } from './JournalTimeline.jsx'
import { BrandIcon } from './BrandIcon.jsx'
import { BOARD_SPACES } from '../features/session/boardConfig.js'
import './night-replay.css'

const HIGHLIGHT_LIMIT = 8
const HIGHLIGHT_PRIORITY = {
  keepsake: 5,
  duel: 4,
  canvas: 3,
  harmonic: 3,
  maze: 3,
  photo: 3,
  bluff: 2,
  journal: 2,
  match: 2,
  prediction: 2,
  prompt: 2,
  ritual: 2,
  tempo: 2,
  vault: 2,
  word: 2,
}
const HIGHLIGHT_FAMILY = {
  keepsake: 'keepsake',
  duel: 'duel',
  canvas: 'shared-activity',
  harmonic: 'shared-activity',
  maze: 'shared-activity',
  photo: 'shared-activity',
  bluff: 'conversation',
  journal: 'conversation',
  match: 'conversation',
  prediction: 'conversation',
  prompt: 'conversation',
  ritual: 'conversation',
  tempo: 'shared-activity',
  vault: 'conversation',
  word: 'shared-activity',
}

function isSealed(entry, now) {
  const openAt = entry.openAt || entry.payload?.openAt
  if (!openAt) return false
  const timestamp = typeof openAt.toDate === 'function' ? openAt.toDate().getTime() : new Date(openAt).getTime()
  return Number.isFinite(timestamp) && timestamp > now
}

function createdTime(entry) {
  const value = entry.createdAt
  const timestamp = typeof value?.toDate === 'function' ? value.toDate().getTime() : new Date(value || 0).getTime()
  return Number.isFinite(timestamp) ? timestamp : 0
}

export function selectNightHighlights(entries, now = Date.now()) {
  const candidates = entries
    .filter(entry => entry.type !== 'finale' && entry.type !== 'trophy' && !isSealed(entry, now))
    .map((entry, index) => ({ entry, index, family: HIGHLIGHT_FAMILY[entry.type] || 'other', priority: HIGHLIGHT_PRIORITY[entry.type] || 1, time: createdTime(entry) }))
    .sort((a, b) => b.priority - a.priority || a.time - b.time || a.index - b.index)
  const selected = []
  const families = new Set()
  for (const candidate of candidates) {
    if (families.has(candidate.family)) continue
    selected.push(candidate)
    families.add(candidate.family)
    if (selected.length === HIGHLIGHT_LIMIT) break
  }
  for (const candidate of candidates) {
    if (selected.length === HIGHLIGHT_LIMIT) break
    if (!selected.includes(candidate)) selected.push(candidate)
  }
  selected.sort((a, b) => a.time - b.time || a.index - b.index)
  return selected.map(({ entry }) => entry)
}

const ROUTE_ICONS = { connection: 'promise', duel: 'duel', heart: 'heart', keepsake: 'treasure', oops: 'reset' }

function decodeBoardRoute(boardRoute) {
  if (typeof boardRoute !== 'string' || boardRoute.length > 750) return null
  const [startIndex, encodedTurns = ''] = boardRoute.split(';', 2)
  if (startIndex !== '0' && startIndex !== '1') return null
  const turns = encodedTurns.split('|').filter(Boolean).slice(0, 16).flatMap(record => {
    const [roundValue, playerValue, spaceId, diceValue] = record.split(',')
    const round = Number(roundValue)
    const playerIndex = Number(playerValue)
    const diceTotal = Number(diceValue)
    if (!Number.isInteger(round) || round < 1 || round > 8 || ![0, 1].includes(playerIndex)
      || !Number.isInteger(diceTotal) || diceTotal < 2 || diceTotal > 12
      || !BOARD_SPACES.some(space => space.id === spaceId)) return []
    return [{ round, playerIndex, spaceId, diceTotal, completed: true }]
  })
  return { startingPlayerIndex: Number(startIndex), turns }
}

function NightRoute({ steps, players, totalRounds, startingPlayerIndex = 0, boardRoute }) {
  const savedRoute = decodeBoardRoute(boardRoute)
  const liveTurns = Array.isArray(steps)
    ? steps.filter(step => step.id.startsWith('roll-') && step.state?.move?.spaceId).map(step => ({
        round: step.round,
        playerIndex: step.ownerIndex,
        spaceId: step.state.move.spaceId,
        diceTotal: Array.isArray(step.state.move.dice)
          ? step.state.move.dice.reduce((sum, die) => sum + die, 0)
          : step.state.move.steps,
        completed: step.completed,
      }))
    : []
  const turns = liveTurns.length ? liveTurns : savedRoute?.turns || []
  if (!turns.length) return null

  const roundCount = Math.max(1, Number(totalRounds) || Math.max(...turns.map(turn => turn.round)))
  const firstPlayerIndex = liveTurns.length ? startingPlayerIndex : savedRoute?.startingPlayerIndex ?? startingPlayerIndex
  const rounds = Array.from({ length: roundCount }, (_, index) => index + 1)
  const laneOrder = players.length === 2
    ? [firstPlayerIndex, 1 - firstPlayerIndex]
    : players.map((_, playerIndex) => playerIndex)
  const movesByPlayer = players.map((_, playerIndex) => new Map(
    turns
      .filter(turn => turn.playerIndex === playerIndex)
      .map(turn => [turn.round, turn]),
  ))

  return (
    <section aria-label="Our shared route" className="night-route-section">
      <h3>Our shared route</h3>
      <div className="night-route-scroll" tabIndex="0" aria-label="Scroll through the night’s board rounds">
        <div className="night-route-grid" style={{ '--route-rounds': rounds.length }}>
          <span className="night-route-corner" aria-hidden="true" />
          {rounds.map(round => <strong className="night-route-round" key={round}>Round {round}</strong>)}
          {laneOrder.map(playerIndex => {
            const player = players[playerIndex]
            const color = player.color || (playerIndex === 0 ? '#be7180' : '#709b9b')
            const label = player.displayName || `Player ${playerIndex + 1}`
            return (
              <div className="night-route-lane" key={player.uid || playerIndex}>
                <strong className="night-route-player" style={{ '--route-player': color }}>{label}</strong>
                {rounds.map(round => {
                  const record = movesByPlayer[playerIndex].get(round)
                  const destination = record ? BOARD_SPACES.find(space => space.id === record.spaceId) : null
                  const diceTotal = record?.diceTotal
                  return (
                    <div
                      aria-label={record ? `Round ${round}: ${label} rolled ${diceTotal} and landed on ${destination?.label || 'a board space'}${record.completed ? ', completed' : ''}` : `Round ${round}: no saved move`}
                      className={`night-route-stop${record?.completed ? ' complete' : ''}${record ? '' : ' empty'}`}
                      key={round}
                      role="group"
                    >
                      {record ? <>
                        <span className="night-route-marker" style={{ '--route-player': color }}><BrandIcon name={ROUTE_ICONS[destination?.type] || 'sparkle'} /></span>
                        <strong>{destination?.label || 'Board stop'}</strong>
                        <span className="night-route-roll"><BrandIcon name="dice" /> {diceTotal}</span>
                      </> : <span aria-hidden="true">·</span>}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function NightReplay({ entries, players = [], steps, totalRounds, startingPlayerIndex = 0, onClose }) {
  const closeRef = useRef(null)
  const highlights = useMemo(() => selectNightHighlights(entries), [entries])
  const finalePayload = entries.find(entry => entry.type === 'finale')?.payload || {}

  useEffect(() => {
    const previousFocus = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = event => {
      if (event.key === 'Escape') onClose?.()
      if (event.key === 'Tab') {
        const dialog = closeRef.current?.closest('[role="dialog"]')
        const items = [...(dialog?.querySelectorAll('button:not(:disabled),a[href],select,input,textarea,[tabindex]:not([tabindex="-1"])') || [])]
        if (!items.length) return
        const first = items[0], last = items.at(-1)
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { window.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.() }
  }, [onClose])

  return createPortal(<div className="night-replay-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose?.() }}>
    <section aria-label="Replay this night" aria-modal="true" className="night-replay-dialog" role="dialog">
      <header className="night-replay-header">
        <h2>Replay this night</h2>
      </header>
      <p className="night-replay-intro">A little rewind through the moments you saved together.</p>
      <NightRoute boardRoute={finalePayload.boardRoute} startingPlayerIndex={startingPlayerIndex} players={players} steps={steps} totalRounds={totalRounds || finalePayload.totalRounds} />
      <h3 className="night-replay-saved-heading">Saved moments</h3>
      {highlights.length
        ? <JournalTimeline entries={highlights} players={players} revealVaults />
        : <div className="journal-card journal-empty scrapbook-empty"><strong>No saved moments to replay yet</strong></div>}
      <button aria-label="Close replay" className="night-replay-close" onClick={onClose} ref={closeRef} type="button">Close</button>
    </section>
  </div>, document.body)
}
