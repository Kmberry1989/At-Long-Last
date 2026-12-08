import { useEffect, useMemo, useState } from 'react'
import { BrandIcon } from './BrandIcon.jsx'
import { DuelArena } from './DuelArena.jsx'
import { activityRegistry } from '../features/session/activityRegistry.jsx'
import { duelRegistry } from '../features/session/duelRegistry.jsx'
import {
  activeActivityDefinitions,
  activityDefinitions,
  archivedActivityIds,
  duelDefinitions,
} from '../features/session/contentPackData.js'
import './developer-mode.css'

const EMPTY_PLAYERS = [
  { uid: 'developer-player-1', displayName: 'Player 1' },
  { uid: 'developer-player-2', displayName: 'Player 2' },
]

function createRunId() {
  return `developer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function playerLabel(index, players) {
  return players[index]?.displayName || `Player ${index + 1}`
}

function ActivitySelector({ value, onChange }) {
  const groups = useMemo(() => {
    const byType = new Map()
    for (const definition of activityDefinitions) {
      if (!byType.has(definition.type)) byType.set(definition.type, [])
      byType.get(definition.type).push(definition)
    }
    return [...byType.entries()].sort(([left], [right]) => left.localeCompare(right))
  }, [])

  return (
    <label className="developer-field" htmlFor="developer-activity">
      <span>Activity</span>
      <select id="developer-activity" value={value} onChange={(event) => onChange(event.target.value)}>
        {groups.map(([type, definitions]) => (
          <optgroup key={type} label={`${type} · ${definitions.length}`}>
            {definitions.map((definition) => (
              <option key={definition.id} value={definition.id}>
                {definition.label || definition.title}{archivedActivityIds.includes(definition.id) ? ' (archived)' : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}

function PlayerSwitch({ value, onChange, players }) {
  return (
    <div aria-label="Preview as player" className="developer-player-switch" role="group">
      {players.map((player, index) => (
        <button
          aria-pressed={value === index}
          className={value === index ? 'selected' : ''}
          key={player.uid}
          onClick={() => onChange(index)}
          type="button"
        >
          <span className={`developer-player-dot player-${index + 1}`} />
          {player.displayName}
        </button>
      ))}
    </div>
  )
}

function ActivityWorkbench({ activityId, players, viewingPlayer, setViewingPlayer }) {
  const definition = activityDefinitions.find((item) => item.id === activityId)
  const entry = activityRegistry[activityId]
  const [state, setState] = useState(null)
  const [history, setHistory] = useState([])
  const [roundId, setRoundId] = useState(0)
  const [resolved, setResolved] = useState(null)
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')

  function beginRound(nextHistory = history) {
    setError('')
    setResolved(null)
    setEvents([])
    setViewingPlayer(0)
    setState(entry?.createInitialState(players, { activePlayerIndex: 0, history: nextHistory }) || null)
    setRoundId((value) => value + 1)
  }

  useEffect(() => {
    setHistory([])
    setError('')
    setResolved(null)
    setEvents([])
    setViewingPlayer(0)
    setState(entry?.createInitialState(players, { activePlayerIndex: 0, history: [] }) || null)
    setRoundId((value) => value + 1)
  }, [activityId])

  function handleSubmit(input) {
    if (!entry || !state || resolved) return
    setError('')
    try {
      const step = entry.advance(state, { input, playerIndex: viewingPlayer, players })
      if (!step?.state) {
        setError('This activity did not return a next state for that action.')
        return
      }
      if (step.state === state) {
        setError('That action was not accepted for the current player or activity phase.')
        return
      }
      setState(step.state)
      setEvents((current) => [...current, {
        player: playerLabel(viewingPlayer, players),
        fields: Object.keys(input || {}).join(', ') || 'action',
        number: current.length + 1,
      }])
      if (step.completed) {
        setResolved(entry.resolve?.(step.state, players) || { summary: 'Activity completed.' })
        const prompt = step.state.prompt || state.prompt
        if (prompt) setHistory((current) => [...current, { payload: { prompt } }])
      }
      const nextTurn = step.state.turnIndex
      if (Number.isInteger(nextTurn) && nextTurn >= 0 && nextTurn < players.length) {
        setViewingPlayer(nextTurn)
      }
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : String(nextError))
    }
  }

  const disabled = Boolean(
    entry && !entry.supportsPrivateFlow && Number.isInteger(state?.turnIndex) && state.turnIndex !== viewingPlayer,
  )
  const activity = state ? { id: activityId, type: activityId, state } : null

  return (
    <>
      <div className="developer-workbench-toolbar">
        <div>
          <p className="developer-eyebrow">REAL ACTIVITY COMPONENT</p>
          <h2>{definition?.label || definition?.title || activityId}</h2>
          <p>{definition?.type} format · {definition?.vibe || 'no vibe'} · {archivedActivityIds.includes(activityId) ? 'Archived' : 'Active'}</p>
        </div>
        <div className="developer-toolbar-actions">
          <PlayerSwitch value={viewingPlayer} onChange={setViewingPlayer} players={players} />
          <button className="developer-secondary-button" onClick={() => beginRound()} type="button">
            <BrandIcon name="refresh" /> New prompt
          </button>
        </div>
      </div>

      {definition?.description && <p className="developer-description">{definition.description}</p>}
      <div className="developer-current-turn">
        <span className={`developer-player-dot player-${viewingPlayer + 1}`} />
        Previewing <strong>{playerLabel(viewingPlayer, players)}</strong>
        {Number.isInteger(state?.turnIndex) && state.turnIndex >= 0 && (
          <span className="developer-turn-note">· {playerLabel(state.turnIndex, players)} has the next action</span>
        )}
      </div>

      {error && <p className="developer-error" role="alert">{error}</p>}

      <div className="developer-activity-stage" key={`${activityId}-${roundId}-${viewingPlayer}`}>
        {entry?.render && activity ? entry.render({
          activity,
          definition: entry,
          disabled,
          error,
          isMinimized: false,
          onRevealComplete: () => {
            if (!resolved) setResolved(entry.resolve?.(state, players) || { summary: 'Activity revealed.' })
          },
          onSubmit: handleSubmit,
          onToggleMinimize: () => {},
          playerIndex: viewingPlayer,
          players,
        }) : <div className="developer-empty-state"><h3>No playable renderer</h3><p>This catalog item has a definition but no activity card component.</p></div>}
      </div>

      {resolved && (
        <section className="developer-result" aria-live="polite">
          <div><p className="developer-eyebrow">ROUND COMPLETE</p><h3>{resolved.summary || 'Activity completed'}</h3></div>
          {Number.isFinite(resolved.heartBonus) && <span className="developer-heart-bonus">+{resolved.heartBonus} hearts</span>}
          {resolved.text && <p className="developer-result-text">{resolved.text}</p>}
          <button className="developer-primary-button" onClick={() => beginRound(history)} type="button">Run another round</button>
        </section>
      )}

      <div className="developer-state-row">
        <span>{events.length} action{events.length === 1 ? '' : 's'} this round</span>
        {events.length > 0 && <span>Last action by {events.at(-1).player}: {events.at(-1).fields}</span>}
      </div>
      <details className="developer-inspector">
        <summary>Inspect activity state</summary>
        <pre>{JSON.stringify(state, null, 2)}</pre>
      </details>
    </>
  )
}

function DuelWorkbench({ duelId, players, viewingPlayer, setViewingPlayer }) {
  const definition = duelDefinitions.find((item) => item.id === duelId)
  const entry = duelRegistry[duelId]
  const [runId, setRunId] = useState(createRunId)
  const [results, setResults] = useState({})
  const [duelState, setDuelState] = useState({})

  useEffect(() => {
    setRunId(createRunId())
    setResults({})
    setDuelState({})
    setViewingPlayer(0)
  }, [duelId])

  function recordResult(result) {
    setResults((current) => ({ ...current, [String(viewingPlayer)]: result }))
    setDuelState((current) => ({ ...current, [`player${viewingPlayer + 1}`]: result }))
    setViewingPlayer((current) => 1 - current)
  }

  function restart() {
    setRunId(createRunId())
    setResults({})
    setDuelState({})
    setViewingPlayer(0)
  }

  const session = useMemo(() => ({
    id: runId,
    round: 1,
    currentDuel: { id: duelId, attempt: 0 },
  }), [duelId, runId])

  return (
    <>
      <div className="developer-workbench-toolbar">
        <div>
          <p className="developer-eyebrow">REAL DUEL COMPONENT</p>
          <h2>{definition?.label || definition?.name || duelId}</h2>
          <p>{definition?.durationSec ? `${definition.durationSec} sec` : 'Untimed'} · {definition?.vibe || 'duel'} duel</p>
        </div>
        <div className="developer-toolbar-actions">
          <PlayerSwitch value={viewingPlayer} onChange={setViewingPlayer} players={players} />
          <button className="developer-secondary-button" onClick={restart} type="button">
            <BrandIcon name="refresh" /> Restart duel
          </button>
        </div>
      </div>

      {definition?.mechanics && <p className="developer-description">{definition.mechanics}</p>}
      <div className="developer-current-turn">
        <span className={`developer-player-dot player-${viewingPlayer + 1}`} />
        Playing as <strong>{playerLabel(viewingPlayer, players)}</strong>
        <span className="developer-turn-note">· completion switches to the other player</span>
      </div>

      <div className="developer-duel-stage" key={`${duelId}-${runId}-${viewingPlayer}`}>
        {entry?.start ? (
          <DuelArena
            DuelComponent={entry.start}
            duel={definition}
            duelState={duelState}
            onComplete={recordResult}
            playerIndex={viewingPlayer}
            players={players}
            session={session}
          />
        ) : <div className="developer-empty-state"><h3>No playable renderer</h3><p>This catalog item has no duel component.</p></div>}
      </div>

      {Object.keys(results).length > 0 && (
        <section className="developer-result" aria-live="polite">
          <div><p className="developer-eyebrow">DUEL SUBMISSIONS</p><h3>{Object.keys(results).length === 2 ? 'Both sides have played' : 'One side has played'}</h3></div>
          <div className="developer-duel-results">
            {Object.entries(results).map(([player, result]) => (
              <div key={player}><strong>{playerLabel(Number(player), players)}</strong><span>{result.highlight || result.summary || (result.won ? 'Completed' : 'Submitted')}</span></div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export function DeveloperMode() {
  const firstActivityId = activeActivityDefinitions[0]?.id || activityDefinitions[0]?.id
  const firstDuelId = duelDefinitions[0]?.id
  const [mode, setMode] = useState('activity')
  const [activityId, setActivityId] = useState(firstActivityId)
  const [duelId, setDuelId] = useState(firstDuelId)
  const [viewingPlayer, setViewingPlayer] = useState(0)
  const [playerOneName, setPlayerOneName] = useState(EMPTY_PLAYERS[0].displayName)
  const [playerTwoName, setPlayerTwoName] = useState(EMPTY_PLAYERS[1].displayName)
  const players = useMemo(() => [
    { ...EMPTY_PLAYERS[0], displayName: playerOneName || 'Player 1' },
    { ...EMPTY_PLAYERS[1], displayName: playerTwoName || 'Player 2' },
  ], [playerOneName, playerTwoName])

  return (
    <main className="developer-mode-screen">
      <header className="developer-header">
        <a aria-label="Return to At Long Last" className="developer-back-link" href="/">← <span>At Long Last</span></a>
        <div className="developer-brand"><span className="developer-brand-mark"><BrandIcon name="sparkle" /></span><div><p>LOCAL PLAYGROUND</p><h1>Developer Mode</h1></div></div>
        <span className="developer-offline-badge"><span /> No shared session</span>
      </header>

      <div className="developer-layout">
        <aside className="developer-sidebar">
          <p className="developer-eyebrow">CHOOSE WHAT TO TEST</p>
          <div aria-label="Developer mode" className="developer-mode-tabs" role="tablist">
            <button aria-selected={mode === 'activity'} className={mode === 'activity' ? 'selected' : ''} onClick={() => { setMode('activity'); setViewingPlayer(0) }} role="tab" type="button">Activities <span>{activeActivityDefinitions.length}</span></button>
            <button aria-selected={mode === 'duel'} className={mode === 'duel' ? 'selected' : ''} onClick={() => { setMode('duel'); setViewingPlayer(0) }} role="tab" type="button">Duels <span>{duelDefinitions.length}</span></button>
          </div>

          {mode === 'activity' ? (
            <ActivitySelector value={activityId} onChange={setActivityId} />
          ) : (
            <label className="developer-field" htmlFor="developer-duel">
              <span>Duel</span>
              <select id="developer-duel" value={duelId} onChange={(event) => setDuelId(event.target.value)}>
                {duelDefinitions.map((duel) => <option key={duel.id} value={duel.id}>{duel.label || duel.name}</option>)}
              </select>
            </label>
          )}

          <div className="developer-name-fields">
            <p className="developer-eyebrow">TEST PLAYERS</p>
            <label className="developer-field" htmlFor="developer-player-one"><span>Player 1</span><input id="developer-player-one" maxLength={32} onChange={(event) => setPlayerOneName(event.target.value)} value={playerOneName} /></label>
            <label className="developer-field" htmlFor="developer-player-two"><span>Player 2</span><input id="developer-player-two" maxLength={32} onChange={(event) => setPlayerTwoName(event.target.value)} value={playerTwoName} /></label>
          </div>

          <div className="developer-sidebar-note"><strong>One person, both sides.</strong><p>Choose a screen, take a turn, then switch players. The workbench uses the game's actual activity and duel components.</p></div>
        </aside>

        <section className="developer-workspace" aria-label="Testing workspace">
          {mode === 'activity' ? (
            <ActivityWorkbench key={activityId} activityId={activityId} players={players} viewingPlayer={viewingPlayer} setViewingPlayer={setViewingPlayer} />
          ) : (
            <DuelWorkbench key={duelId} duelId={duelId} players={players} viewingPlayer={viewingPlayer} setViewingPlayer={setViewingPlayer} />
          )}
          <footer className="developer-workspace-footer">Local simulation · choices and results stay in this browser session and never enter a shared night.</footer>
        </section>
      </div>
    </main>
  )
}
