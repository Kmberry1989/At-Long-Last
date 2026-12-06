import { useEffect, useMemo, useState } from 'react'
import { getBankEntriesForActivity } from '../../expandedContentIntegration.js'
import { pickFreshPrompt } from './promptRotation.js'
import { SIGNAL_SWAP_PROMPTS, STORY_STITCH_PROMPTS, WAVE_FIVE_ACTIVITY_DEFINITIONS } from './waveFiveGameData.js'

function getPlayerName(players, playerIndex) {
  return players[playerIndex]?.displayName || `Player ${playerIndex + 1}`
}

function nextPlayer(playerIndex) {
  return playerIndex === 0 ? 1 : 0
}

function ActivityHeader({ definition, eyebrow }) {
  return (
    <>
      <div className="overlay-head"><p className="eyebrow">{eyebrow}</p></div>
      <h3>{definition.label}</h3>
      <p className="support-copy">{definition.description}</p>
    </>
  )
}

function WaitingCard({ playerName, detail }) {
  return (
    <div className="connection-waiting-card">
      <span aria-hidden="true">⌛</span>
      <strong>{playerName} is taking a turn.</strong>
      <p>{detail}</p>
    </div>
  )
}

function useWaveFiveState(state) {
  useEffect(() => {
    window.__atLongLastActivityUiState = state
    return () => {
      if (window.__atLongLastActivityUiState === state) delete window.__atLongLastActivityUiState
    }
  }, [state])
}

function StoryStitchCard({ activity, definition, disabled, onSubmit, playerIndex, players }) {
  const state = activity.state
  const [line, setLine] = useState('')
  const activeName = getPlayerName(players, state.turnIndex)
  const isMine = state.turnIndex === playerIndex
  useWaveFiveState(useMemo(() => ({
    control: 'story-line',
    lines: state.lines,
    turnIndex: state.turnIndex,
    turnNumber: state.turnNumber,
  }), [state.lines, state.turnIndex, state.turnNumber]))

  useEffect(() => setLine(''), [activity.id, state.turnNumber])

  return (
    <div className="overlay-card activity-card wave-five-card story-stitch-card vibe-tender">
      <ActivityHeader definition={definition} eyebrow="Shared Story" />
      <div className="connection-game-prompt">
        <span>Opening scene</span>
        <p>{state.prompt}</p>
      </div>
      <div className="story-stitch-lines" aria-label="Story so far">
        {state.lines.length > 0
          ? state.lines.map((entry, index) => <p key={`${entry.playerIndex}-${index}`}><span>{getPlayerName(players, entry.playerIndex)}</span>{entry.text}</p>)
          : <p className="empty">The first line is waiting for its author.</p>}
      </div>
      <div className="turn-badge connection-turn-badge">
        <div><strong>{activeName}</strong><span>{isMine ? ' adds the next line' : ' is writing next'}</span></div>
        <span className="sealed-chip">{state.turnNumber}/{state.maxTurns} lines</span>
      </div>
      {isMine && !disabled ? (
        <>
          <textarea
            aria-label="Your next story line"
            className="wave-five-textarea"
            maxLength={160}
            onChange={(event) => setLine(event.target.value)}
            placeholder="Add one vivid sentence…"
            rows={3}
            value={line}
          />
          <button className="primary-btn" disabled={!line.trim()} onClick={() => onSubmit({ text: line })} type="button">Stitch This Line</button>
        </>
      ) : (
        <WaitingCard detail="The story stays visible, but the next sentence is theirs to add." playerName={activeName} />
      )}
    </div>
  )
}

function SignalSwapCard({ activity, definition, disabled, onSubmit, playerIndex, players }) {
  const state = activity.state
  const [selected, setSelected] = useState([])
  const activeName = getPlayerName(players, state.turnIndex)
  const isMine = state.turnIndex === playerIndex
  useWaveFiveState(useMemo(() => ({
    control: 'signal-grid',
    gridSize: state.gridSize,
    selected,
    turnIndex: state.turnIndex,
  }), [selected, state.gridSize, state.turnIndex]))

  useEffect(() => setSelected([]), [activity.id, state.turnIndex])

  function toggleCell(index) {
    setSelected((current) => current.includes(index)
      ? current.filter((cell) => cell !== index)
      : current.length < state.maxSignals ? [...current, index] : current)
  }

  return (
    <div className="overlay-card activity-card wave-five-card signal-swap-card vibe-playful">
      <ActivityHeader definition={definition} eyebrow="Hidden Coordinates" />
      <div className="connection-game-prompt"><span>Place your signals</span><p>{state.prompt}</p></div>
      <div className="turn-badge connection-turn-badge">
        <div><strong>{activeName}</strong><span>{isMine ? ' hides three signals' : ' is placing signals'}</span></div>
        <span className="sealed-chip">{Object.keys(state.signals).length}/2 locked</span>
      </div>
      {isMine && !disabled ? (
        <>
          <div className="signal-grid" role="group" aria-label="Choose three signal cells">
            {Array.from({ length: state.gridSize * state.gridSize }, (_, index) => (
              <button
                aria-pressed={selected.includes(index)}
                aria-label={`Row ${Math.floor(index / state.gridSize) + 1}, column ${index % state.gridSize + 1}`}
                className={`signal-cell${selected.includes(index) ? ' active' : ''}`}
                key={index}
                onClick={() => toggleCell(index)}
                type="button"
              >{selected.includes(index) ? '✦' : ''}</button>
            ))}
          </div>
          <p className="signal-count">{selected.length}/{state.maxSignals} signals placed</p>
          <button className="primary-btn" disabled={selected.length !== state.maxSignals} onClick={() => onSubmit({ cells: selected })} type="button">Lock My Signals</button>
        </>
      ) : (
        <WaitingCard detail="Your partner’s coordinates stay hidden until both paths are locked." playerName={activeName} />
      )}
    </div>
  )
}

function createStoryStitchEntry(definition) {
  return {
    ...definition,
    createInitialState(_players, options = {}) {
      const selected = pickFreshPrompt(getBankEntriesForActivity('story-stitch', STORY_STITCH_PROMPTS), options.random, options.history)
      return { activityId: definition.id, lines: [], maxTurns: 4, mode: 'story-stitch', prompt: selected.prompt, promptId: selected.id, turnIndex: options.activePlayerIndex ?? 0, turnNumber: 1 }
    },
    advance(state, { input, playerIndex }) {
      const text = String(input?.text || '').trim()
      if (playerIndex !== state.turnIndex || !text || text.length > 160 || state.turnNumber > state.maxTurns) return { completed: false, state }
      const lines = [...state.lines, { playerIndex, text }]
      const completed = lines.length >= state.maxTurns
      return { completed, state: { ...state, lines, turnIndex: completed ? -1 : nextPlayer(playerIndex), turnNumber: state.turnNumber + 1 } }
    },
    render(props) { return <StoryStitchCard {...props} definition={definition} /> },
    resolve(state, players) {
      return {
        heartBonus: state.lines.every((line) => line.text.length >= 20) ? 5 : 4,
        label: definition.label,
        payload: { lines: state.lines, prompt: state.prompt, promptId: state.promptId },
        savesToJournal: true,
        summary: 'Four lines became one shared little world.',
        text: state.lines.map((line) => `${getPlayerName(players, line.playerIndex)}: ${line.text}`).join('\n'),
        title: definition.label,
        type: definition.type,
        vibe: definition.vibe,
      }
    },
  }
}

function createSignalSwapEntry(definition) {
  return {
    ...definition,
    createInitialState(_players, options = {}) {
      const selected = pickFreshPrompt(getBankEntriesForActivity('signal-swap', SIGNAL_SWAP_PROMPTS), options.random, options.history)
      return { activityId: definition.id, gridSize: 4, maxSignals: 3, mode: 'signal-swap', prompt: selected.prompt, promptId: selected.id, signals: {}, turnIndex: options.activePlayerIndex ?? 0 }
    },
    advance(state, { input, playerIndex }) {
      const cells = Array.isArray(input?.cells) ? input.cells.map(Number) : []
      const unique = [...new Set(cells)]
      if (playerIndex !== state.turnIndex || unique.length !== state.maxSignals || unique.some((cell) => !Number.isInteger(cell) || cell < 0 || cell >= state.gridSize * state.gridSize)) return { completed: false, state }
      const signals = { ...state.signals, [String(playerIndex)]: unique }
      const completed = Object.keys(signals).length === 2
      return { completed, state: { ...state, signals, turnIndex: completed ? -1 : nextPlayer(playerIndex) } }
    },
    render(props) { return <SignalSwapCard {...props} definition={definition} /> },
    resolve(state, players) {
      const one = state.signals['0'] || []
      const two = state.signals['1'] || []
      const overlap = one.filter((cell) => two.includes(cell))
      const distance = one.reduce((total, cell, index) => {
        const partnerCell = two[index]
        return total + Math.abs(Math.floor(cell / state.gridSize) - Math.floor(partnerCell / state.gridSize)) + Math.abs(cell % state.gridSize - partnerCell % state.gridSize)
      }, 0)
      return {
        heartBonus: overlap.length === 3 ? 5 : overlap.length === 2 ? 4 : 3,
        label: definition.label,
        payload: { distance, gridSize: state.gridSize, overlap, prompt: state.prompt, signals: state.signals },
        savesToJournal: true,
        summary: overlap.length ? `${overlap.length} hidden signals met in the same place.` : 'Two hidden paths crossed without either of you seeing the map.',
        text: `${getPlayerName(players, 0)} placed ${one.join(', ')}.\n${getPlayerName(players, 1)} placed ${two.join(', ')}.\n${overlap.length} shared signal(s).`,
        title: definition.label,
        type: definition.type,
        vibe: definition.vibe,
      }
    },
  }
}

export function createWaveFiveGameEntry(definition) {
  if (definition.id === 'story-stitch') return createStoryStitchEntry(definition)
  if (definition.id === 'signal-swap') return createSignalSwapEntry(definition)
  return null
}

export { WAVE_FIVE_ACTIVITY_DEFINITIONS }
