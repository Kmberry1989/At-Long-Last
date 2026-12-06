import { describe, expect, it } from 'vitest'
import { activityRegistry, activityIds } from './activityRegistry.jsx'

const players = [
  { displayName: 'Kyle' },
  { displayName: 'Elaine' },
]

describe('activityRegistry', () => {
  it('contains the full 90-item activity pack with balanced vibes and unique content', () => {
    expect(activityIds).toHaveLength(90)
    expect(new Set(activityIds).size).toBe(90)
    const entries = Object.values(activityRegistry)
    expect(entries.filter((entry) => entry.vibe === 'tender')).toHaveLength(29)
    expect(entries.filter((entry) => entry.vibe === 'playful')).toHaveLength(35)
    expect(entries.filter((entry) => entry.vibe === 'spicy')).toHaveLength(26)
    expect(new Set(entries.map((entry) => entry.prompt).filter(Boolean)).size).toBe(76)

  })

  it('lets Story Stitch alternate four authored lines before resolving', () => {
    const entry = activityRegistry['story-stitch']
    let state = entry.createInitialState(players, { activePlayerIndex: 0, random: () => 0 })

    expect(entry.advance(state, { input: { text: 'Not their turn.' }, playerIndex: 1 }).state).toBe(state)
    for (const [playerIndex, text] of [
      [0, 'The train arrived with a blue suitcase.'],
      [1, 'Inside was a map to the place we had dreamed about.'],
      [0, 'We followed it through the rain and found warm lights.'],
      [1, 'By morning, the strange passenger felt like an old friend.'],
    ]) {
      const step = entry.advance(state, { input: { text }, playerIndex })
      state = step.state
      if (playerIndex === 1 && state.lines.length < 4) expect(step.completed).toBe(false)
    }

    const result = entry.resolve(state, players)
    expect(state.lines).toHaveLength(4)
    expect(state.turnIndex).toBe(-1)
    expect(result.heartBonus).toBe(5)
    expect(result.payload.lines.map((line) => line.playerIndex)).toEqual([0, 1, 0, 1])
    expect(result.text).toContain('Elaine: By morning')
  })

  it('validates Signal Swap coordinates and rewards overlapping hidden signals', () => {
    const entry = activityRegistry['signal-swap']
    let state = entry.createInitialState(players, { activePlayerIndex: 0, random: () => 0 })

    expect(entry.advance(state, { input: { cells: [0, 0, 1] }, playerIndex: 0 }).state).toBe(state)
    state = entry.advance(state, { input: { cells: [0, 1, 5] }, playerIndex: 0 }).state
    const completed = entry.advance(state, { input: { cells: [0, 1, 6] }, playerIndex: 1 })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.overlap).toEqual([0, 1])
    expect(result.heartBonus).toBe(4)
    expect(result.text).toContain('2 shared signal(s).')
  })

  it('completes a normal two-turn activity and produces journal-ready text', () => {
    const entry = activityRegistry['comfort-menu']
    let state = entry.createInitialState()

    let step = entry.advance(state, {
      input: { choiceId: state.options[0].id },
      playerIndex: 0,
    })
    expect(step.completed).toBe(false)

    step = entry.advance(step.state, {
      input: { choiceId: step.state.options[1].id },
      playerIndex: 1,
    })
    expect(step.completed).toBe(true)

    const result = entry.resolve(step.state, players)
    expect(result.heartBonus).toBe(3)
    expect(result.payload.answers).toEqual({ '0': state.options[0].id, '1': state.options[1].id })
    expect(result.text).toContain('Kyle:')
    expect(result.vibe).toBe('tender')
  })

  it('adds an openAt timestamp for postcard-next-year', () => {
    const entry = activityRegistry['postcard-next-year']
    let state = entry.createInitialState()

    state = entry.advance(state, {
      input: { text: 'Remember when we finally slowed down?' },
      playerIndex: 0,
    }).state

    const step = entry.advance(state, {
      input: { text: 'And started laughing again on purpose.' },
      playerIndex: 1,
    })

    const result = entry.resolve(step.state, players)
    expect(result.openAt).toBeTypeOf('string')
    expect(result.payload.openAt).toBe(result.openAt)
  })

  it('normalizes every original two-player response into a scrapbook result', () => {
    const entry = activityRegistry['weather-report']
    let state = entry.createInitialState()

    state = entry.advance(state, {
      input: { choiceId: state.options[0].id },
      playerIndex: 0,
    }).state
    const completed = entry.advance(state, {
      input: { choiceId: state.options[1].id },
      playerIndex: 1,
    })
    const result = entry.resolve(completed.state, players)

    expect(result.savesToJournal).toBe(true)
    expect(result.text).toContain('Kyle:')
    expect(result.text).toContain('Elaine:')
    expect(result.text).toContain(state.options[0].label)
    expect(result.text).toContain(state.options[1].label)
  })

  it('keeps all spicy activities skippable', () => {
    const spicyEntries = Object.values(activityRegistry).filter((entry) => entry.vibe === 'spicy')
    expect(spicyEntries).toHaveLength(26)

    expect(spicyEntries.every((entry) => entry.skippable)).toBe(true)
  })

  it('resolves a matching Mind Meld with the larger heart reward', () => {
    const entry = activityRegistry['mind-meld']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })
    delete state.commitments // Existing saved nights still accept the original protocol.

    let step = entry.advance(state, {
      input: { answerId: 'road-trip' },
      playerIndex: 0,
    })
    expect(step.completed).toBe(false)
    expect(step.state.turnIndex).toBe(1)

    step = entry.advance(step.state, {
      input: { answerId: 'road-trip' },
      playerIndex: 1,
    })

    expect(step.completed).toBe(false)
    expect(step.state.phase).toBe('reveal')
    step = entry.advance(step.state, { input: { action: 'continue' }, playerIndex: 0 })
    expect(step.completed).toBe(false)
    step = entry.advance(step.state, { input: { action: 'continue' }, playerIndex: 1 })
    expect(step.completed).toBe(true)
    const result = entry.resolve(step.state, players)
    expect(result.heartBonus).toBe(4)
    expect(result.payload.matched).toBe(true)
    expect(result.text).toContain('Kyle: Unexpected road trip')
  })

  it('keeps Prediction Box asymmetric until the subject answers', () => {
    const entry = activityRegistry['prediction-box']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 1,
      random: () => 0,
    })
    delete state.commitments

    const earlySubject = entry.advance(state, {
      input: { answerId: 'reservation' },
      playerIndex: 0,
    })
    expect(earlySubject.state).toBe(state)

    state = entry.advance(state, {
      input: { answerId: 'drive' },
      playerIndex: 1,
    }).state
    expect(state.phase).toBe('answer')
    expect(state.turnIndex).toBe(0)

    let completed = entry.advance(state, {
      input: { answerId: 'drive' },
      playerIndex: 0,
    })
    expect(completed.completed).toBe(false)
    expect(completed.state.phase).toBe('reveal')
    completed = entry.advance(completed.state, { input: { action: 'continue' }, playerIndex: 1 })
    completed = entry.advance(completed.state, { input: { action: 'continue' }, playerIndex: 0 })
    const result = entry.resolve(completed.state, players)
    expect(completed.completed).toBe(true)
    expect(result.heartBonus).toBe(5)
    expect(result.payload.prediction.playerIndex).toBe(1)
    expect(result.payload.actual.playerIndex).toBe(0)
  })

  it('seals two Vault notes for finale-gated scrapbook reveal', () => {
    const entry = activityRegistry['the-vault']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    state = entry.advance(state, {
      input: { text: 'You make ordinary days feel chosen.' },
      playerIndex: 0,
    }).state
    const completed = entry.advance(state, {
      input: { text: 'I hope we keep making room for slow mornings.' },
      playerIndex: 1,
    })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.sealed).toBe(true)
    expect(result.payload.revealAt).toBe('finale')
    expect(result.payload.entries).toHaveLength(2)
    expect(result.heartBonus).toBe(3)
  })

  it('reveals Vibe Check markers only after both values are placed', () => {
    const entry = activityRegistry['vibe-check']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    let step = entry.advance(state, {
      input: { value: 46 },
      playerIndex: 0,
    })
    expect(step.completed).toBe(false)
    expect(step.state.values).toEqual({ 0: 46 })

    step = entry.advance(step.state, {
      input: { value: 52 },
      playerIndex: 1,
    })
    const result = entry.resolve(step.state, players)
    expect(step.completed).toBe(true)
    expect(result.payload.distance).toBe(6)
    expect(result.payload.syncScore).toBe(94)
    expect(result.heartBonus).toBe(5)
  })

  it('scores two validated Tempo Tap results as a shared rhythm', () => {
    const entry = activityRegistry['tempo-tap']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 1,
      random: () => 0,
    })
    const firstInput = {
      accuracy: 92,
      averageErrorMs: 64,
      averageIntervalMs: 812,
      bestStreak: 4,
    }
    const secondInput = {
      accuracy: 88,
      averageErrorMs: 96,
      averageIntervalMs: 784,
      bestStreak: 3,
    }

    state = entry.advance(state, { input: firstInput, playerIndex: 1 }).state
    const completed = entry.advance(state, {
      input: secondInput,
      playerIndex: 0,
    })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.averageAccuracy).toBe(90)
    expect(result.heartBonus).toBe(5)
  })

  it('validates Word Weaver submissions against the shared tray', () => {
    const entry = activityRegistry['word-weaver']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    const rejected = entry.advance(state, {
      input: { words: ['banana'] },
      playerIndex: 0,
    })
    expect(rejected.state).toBe(state)

    state = entry.advance(state, {
      input: { words: ['heart', 'star'] },
      playerIndex: 0,
    }).state
    const completed = entry.advance(state, {
      input: { words: ['earth', 'star'] },
      playerIndex: 1,
    })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.combinedWordCount).toBe(3)
    expect(result.payload.sharedWords).toEqual(['star'])
    expect(result.payload.uniqueFinds[0].words).toEqual(['heart'])
  })

  it('requires alternating horizontal and vertical moves in Dual-Axis Maze', () => {
    const entry = activityRegistry['dual-axis-maze']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })
    const route = [
      { delta: 1, playerIndex: 0 },
      { delta: -1, playerIndex: 1 },
      { delta: 1, playerIndex: 0 },
      { delta: -1, playerIndex: 1 },
      { delta: 1, playerIndex: 0 },
      { delta: -1, playerIndex: 1 },
      { delta: 1, playerIndex: 0 },
      { delta: -1, playerIndex: 1 },
    ]

    let step
    route.forEach((move) => {
      step = entry.advance(state, {
        input: { delta: move.delta },
        playerIndex: move.playerIndex,
      })
      state = step.state
    })

    const result = entry.resolve(state, players)
    expect(step.completed).toBe(true)
    expect(state.position).toEqual({ x: 4, y: 0 })
    expect(state.moves).toBe(8)
    expect(state.bumps).toBe(0)
    expect(result.heartBonus).toBe(5)
  })

  it('joins two validated Blind Canvas halves in left-to-right order', () => {
    const entry = activityRegistry['blind-canvas']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 1,
      random: () => 0,
    })
    const imageDataUrl = 'data:image/webp;base64,AAAA'

    state = entry.advance(state, {
      input: { imageDataUrl, strokeCount: 3 },
      playerIndex: 1,
    }).state
    const completed = entry.advance(state, {
      input: { imageDataUrl, strokeCount: 2 },
      playerIndex: 0,
    })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.halves.map((half) => half.side)).toEqual(['left', 'right'])
    expect(result.payload.halves[0].playerIndex).toBe(1)
    expect(result.heartBonus).toBe(4)
  })

  it('scores Harmonic Lock by closeness to the shared resonance', () => {
    const entry = activityRegistry['harmonic-lock']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    state = entry.advance(state, {
      input: { value: 36 },
      playerIndex: 0,
    }).state
    const completed = entry.advance(state, {
      input: { value: 38 },
      playerIndex: 1,
    })
    const result = entry.resolve(completed.state, players)

    expect(completed.completed).toBe(true)
    expect(result.payload.averageResonance).toBe(97)
    expect(result.payload.distance).toBe(2)
    expect(result.heartBonus).toBe(5)
  })

  it('raises, challenges, and resolves Bluff Bidding on the honor system', () => {
    const entry = activityRegistry['bluff-bidding']
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    let step = entry.advance(state, {
      input: { action: 'raise' },
      playerIndex: 1,
    })
    expect(step.completed).toBe(false)
    expect(step.state.currentBid).toBe(3)
    expect(step.state.bidderIndex).toBe(1)
    expect(step.state.turnIndex).toBe(0)

    step = entry.advance(step.state, {
      input: { action: 'challenge' },
      playerIndex: 0,
    })
    expect(step.state.phase).toBe('proof')
    expect(step.state.turnIndex).toBe(1)

    step = entry.advance(step.state, {
      input: { answers: step.state.proofOptions.slice(0, 3) },
      playerIndex: 1,
    })
    const result = entry.resolve(step.state, players)

    expect(step.completed).toBe(true)
    expect(result.payload.succeeded).toBe(true)
    expect(result.payload.bid).toBe(3)
    expect(result.heartBonus).toBe(4)
  })

  it('collects a shared photo with two sealed Flashback captions', () => {
    const entry = activityRegistry['photo-flashback']
    const imageDataUrl = 'data:image/webp;base64,AAAA'
    let state = entry.createInitialState(players, {
      activePlayerIndex: 0,
      random: () => 0,
    })

    let step = entry.advance(state, {
      input: {
        caption: 'The rain started one minute later.',
        imageDataUrl,
      },
      playerIndex: 0,
    })
    expect(step.completed).toBe(false)
    expect(step.state.phase).toBe('caption')
    expect(step.state.turnIndex).toBe(1)

    step = entry.advance(step.state, {
      input: { caption: 'Still my favorite accidental detour.' },
      playerIndex: 1,
    })
    const result = entry.resolve(step.state, players)

    expect(step.completed).toBe(true)
    expect(result.payload.imageDataUrl).toBe(imageDataUrl)
    expect(result.payload.captions).toHaveLength(2)
    expect(result.heartBonus).toBe(4)
  })
})
