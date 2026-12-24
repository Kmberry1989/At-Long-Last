import { describe, expect, it, vi } from 'vitest'
import { activityRegistry } from './activityRegistry.jsx'
import { buildInitialSession } from './sessionLogic.js'
import { advanceNightStep, canAnswerStep, changeNightTrade, finishIndependentNight, getNightProgress, makeRollSteps, mergeNightSteps, needsRevealInteraction, resolveNightPrize, updateNightTurn } from './independentNight.js'
import { commitChoice } from './choiceCommitment.js'

const players = [{ uid: 'a', displayName: 'A' }, { uid: 'b', displayName: 'B' }]
function session() { return { ...buildInitialSession({ id: 'couple', players, sessionPreset: 'quick' }, () => 0), phase: 'turn', vibeWeights: { tender: 0.5, playful: 0.3, spicy: 0.2 }, id: 'night', status: 'active' } }
function duels(s) { return Array.from({ length: s.totalRounds }, (_, i) => ({ id: `duel-${i + 1}`, kind: 'duel', type: 'gratitude-duel', round: i + 1, ownerIndex: -1, ready: true, completed: false, skipped: false, state: { results: { '0': { highlight: 'Played', won: true, time: 1 }, '1': { highlight: 'Played', won: true, time: 2 } } } })) }
function activity(type = 'comfort-menu', round = 1, ownerIndex = 0) {
  return { id: `roll-${round}-${ownerIndex}`, round, ownerIndex, kind: 'activity', type, ready: false, completed: false, skipped: false,
    state: activityRegistry[type].createInitialState(players, { activePlayerIndex: ownerIndex, random: () => 0 }) }
}
async function answer(s, steps, id, playerIndex, input) {
  const result = await advanceNightStep(s, steps, id, playerIndex, input)
  return result ? steps.map(step => step.id === id ? result.step : step) : steps
}

describe('independent night pacing', () => {
  it('lets only the recipient choose the return keepsake and only the sender cancel', () => {
    const start = { ...session(), keepsakes: [
      { instanceId: 'a-card', label: 'A card', ownerIndex: 0 },
      { instanceId: 'b-card', label: 'B card', ownerIndex: 1 },
    ] }
    expect(() => changeNightTrade(start, 0, { kind: 'tradeOffer', offeredInstanceId: 'a-card', requestedInstanceId: 'b-card' })).toThrow('chooses their own')
    const offered = changeNightTrade(start, 0, { kind: 'tradeOffer', offeredInstanceId: 'a-card' })
    expect(() => changeNightTrade(offered, 0, { kind: 'tradeRespond', accept: true, returnInstanceId: 'b-card' })).toThrow('partner responds')
    expect(() => changeNightTrade(offered, 1, { kind: 'tradeRespond', accept: true, returnInstanceId: 'a-card' })).toThrow('owned keepsake')
    expect(() => changeNightTrade(offered, 1, { kind: 'tradeDismiss' })).toThrow('Only the sender')
    const accepted = changeNightTrade(offered, 1, { kind: 'tradeRespond', accept: true, returnInstanceId: 'b-card' })
    expect(accepted.keepsakes.map(card => card.ownerIndex)).toEqual([1, 0])
    expect(accepted.lastMove.tradeOffer.requestedInstanceId).toBe('b-card')
    expect(() => changeNightTrade(accepted, 1, { kind: 'tradeRespond', accept: true, returnInstanceId: 'b-card' })).toThrow('no longer open')
    expect(changeNightTrade(offered, 0, { kind: 'tradeDismiss' }).lastMove.tradeOffer).toBeUndefined()
  })
  it('does not let a stale listener snapshot undo a local coin flip, card reveal, or collection', () => {
    const id = 'roll-1-0'
    const current = [{ id, kind: 'keepsake', ownerIndex: 0, round: 1, ready: true, completed: true, skipped: false, state: {
      momentPending: false,
      momentCard: { id: 'warm-mug', category: 'treasure' },
      momentResolution: { movement: 2 },
      momentMove: { id: `${id}:moment` },
    } }]
    const stale = [{ id, kind: 'keepsake', ownerIndex: 0, round: 1, ready: false, completed: false, skipped: false, state: { momentPending: true } }]
    expect(mergeNightSteps(current, stale)[0]).toMatchObject({
      ready: true, completed: true, state: { momentPending: false, momentCard: current[0].state.momentCard,
        momentResolution: current[0].state.momentResolution, momentMove: current[0].state.momentMove },
    })
  })
  it('starts fresh nights directly on the first turn without tone setup', () => {
    const opening = buildInitialSession({ id: 'couple', players, sessionPreset: 'quick' }, () => 0)
    expect(opening.phase).toBe('turn')
    expect(opening.vibeWeights).toEqual({ tender: 0.5, playful: 0.3, spicy: 0.2 })
    expect(getNightProgress(opening, [], 0).canRoll).toBe(true)
  })

  it('keeps the shared turn order even when a duel response is submitted', async () => {
    const s = session()
    const duel = { id: 'duel-1', kind: 'duel', type: 'gratitude-duel', round: 1, ownerIndex: -1, ready: false, completed: false, skipped: false, state: { results: {} } }
    const submitted = await advanceNightStep(s, [duel], duel.id, 0, { excerpt: 'Three kind words', highlight: 'Finished', time: 80, won: true })
    expect(submitted.step.ready).toBe(false)
    expect(getNightProgress(s, [submitted.step], 0).canRoll).toBe(true)
    expect(getNightProgress(s, [submitted.step], 1).canRoll).toBe(false)
    expect(canAnswerStep(submitted.step, 1)).toBe(true)
  })

  it('treats resolved turns from earlier rounds as closed in older async saves', () => {
    const s = { ...session(), round: 8, totalRounds: 8 }
    const oldTurns = [
      { id: 'roll-1-0', kind: 'board', type: 'heart', round: 1, ownerIndex: 0, ready: true, completed: true, skipped: false, state: { turnEnded: true } },
      { id: 'roll-1-1', kind: 'board', type: 'oops', round: 1, ownerIndex: 1, ready: true, completed: true, skipped: false, state: { turnEnded: false, momentCard: { category: 'trash' }, momentResolution: { movement: -1 } } },
    ]
    expect(getNightProgress(s, oldTurns, 1).pendingTurnStep).toBeNull()
    expect(updateNightTurn(s, oldTurns, 'roll-1-1', 1, 'end-turn')).toBeNull()
  })

  it('opens a bonding activity after every non-keepsake landing', () => {
    const s = session()
    // A three-space roll lands on Duel Beat, which preserves its board effect
    // while opening a shared activity for the couple.
    const landed = makeRollSteps(s, [], 0, [1, 2], [], () => 0)
    const step = landed.created.find(item => item.id === 'roll-1-0')
    expect(step.kind).toBe('activity')
    expect(step.state.landingSpace).toBe('duel-beat')

    // The Mystery Card spaces remain collectible keepsake moments.
    const keepsake = makeRollSteps(s, [], 0, [2, 2], [], () => 0)
    expect(keepsake.created.find(item => item.id === 'roll-1-0').kind).toBe('keepsake')
  })

  it('holds comparisons until both players finish their turns so the board stays clear for rolling', () => {
    const s = session()
    const steps = []
    for (let round = 1; round <= s.totalRounds; round++) {
      steps.push({ id: `roll-${round}-0`, kind: 'board', round, ownerIndex: 0, ready: true, completed: true, skipped: false, state: {} })
      if (round < s.totalRounds) steps.push({ id: `roll-${round}-1`, kind: 'board', round, ownerIndex: 1, ready: true, completed: true, skipped: false, state: {} })
      steps.push({ id: `duel-${round}`, kind: 'duel', type: 'gratitude-duel', round, ownerIndex: -1, ready: false, completed: false, skipped: false, state: { results: {} } })
    }

    expect(getNightProgress(s, steps, 0).available.some(step => step.kind === 'duel')).toBe(false)
    expect(getNightProgress(s, steps, 0).canRoll).toBe(false)
    steps.push({ id: `roll-${s.totalRounds}-1`, kind: 'board', round: s.totalRounds, ownerIndex: 1, ready: true, completed: true, skipped: false, state: {} })
    expect(getNightProgress(s, steps, 0).available.filter(step => step.kind === 'duel')).toHaveLength(s.totalRounds)
    expect(getNightProgress(s, steps, 0).readyToReveal).toBe(false)
  })

  it('lets Portrait Panic players send cues independently, continue the night, and draw once partner cues arrive', async () => {
    const s = session()
    const duel = { id: 'duel-1', kind: 'duel', type: 'portrait-panic-directed', round: 1, ownerIndex: -1, ready: false, completed: false, skipped: false, state: { results: {} } }
    const guidedByA = await advanceNightStep(s, [duel], duel.id, 0, { guideCues: ['left', 'larger', 'smile'] })

    expect(guidedByA.step.state.guides['0']).toEqual(['left', 'larger', 'smile'])
    expect(canAnswerStep(guidedByA.step, 0)).toBe(false)
    expect(canAnswerStep(guidedByA.step, 1)).toBe(true)
    expect(getNightProgress(s, [guidedByA.step], 0).canRoll).toBe(true)
    expect(await advanceNightStep(s, [guidedByA.step], duel.id, 0, { dataUrl: 'data:image/png', highlight: 'drawn', time: 0, won: true }))
      .toBeNull()

    const guidedByBoth = await advanceNightStep(s, [guidedByA.step], duel.id, 1, { guideCues: ['right', 'simple', 'closer'] })
    expect(canAnswerStep(guidedByBoth.step, 0)).toBe(true)
    expect(canAnswerStep(guidedByBoth.step, 1)).toBe(true)
    const drawing = await advanceNightStep(s, [guidedByBoth.step], duel.id, 0, { dataUrl: 'data:image/png;base64,AAAA', highlight: 'drew from cues', time: 0, won: true })
    expect(drawing.step.state.results['0'].highlight).toBe('drew from cues')
    expect(drawing.step.ready).toBe(false)
    expect(canAnswerStep(drawing.step, 0)).toBe(false)
    expect(canAnswerStep(drawing.step, 1)).toBe(true)
  })

  it('rejects sealed text shorter than three letters on the server path', async () => {
    const s = session()
    const duel = { id: 'duel-1', kind: 'duel', type: 'gratitude-duel', round: 1, ownerIndex: -1, ready: false, completed: false, skipped: false, state: { results: {} } }
    await expect(advanceNightStep(s, [duel], duel.id, 0, { excerpt: 'ok' })).rejects.toThrow('three letters')
  })

  it('alternates the board turn after the first player submits a choice', async () => {
    const s = session()
    expect(getNightProgress(s, [], 1).canRoll).toBe(false)
    expect(getNightProgress(s, [], 0).canRoll).toBe(true)
    let steps = [activity()]
    expect(getNightProgress(s, steps, 0).canRoll).toBe(false)
    steps = await answer(s, steps, steps[0].id, 0, { choiceId: steps[0].state.options[0].id })
    expect(getNightProgress(s, steps, 0).canRoll).toBe(false)
    const ended = updateNightTurn(s, steps, 'roll-1-0', 0, 'end-turn')
    steps = [ended.step]
    expect(getNightProgress(s, steps, 1).canRoll).toBe(false)
    expect(getNightProgress(s, steps, 1).available.some(step => step.id === 'roll-1-0')).toBe(true)
    steps = await answer(s, steps, steps[0].id, 1, { choiceId: steps[0].state.options[1].id })
    expect(steps[0].ready).toBe(true)
    expect(getNightProgress(s, steps, 1).canRoll).toBe(true)
    const next = makeRollSteps(s, steps, 1, [1, 1], [], () => 0)
    expect(next.created[0].round).toBe(1)
    expect(Object.keys(steps[0].state.answers)).toHaveLength(2)
    expect(getNightProgress(s, steps, 0).ownRolls).toBe(1)
    expect(getNightProgress(s, steps, 0).readyToReveal).toBe(false)
  })

  it('waits for the coin flip to select a private moment, then resolves its die-scaled movement', async () => {
    const s = session()
    const result = makeRollSteps(s, [], 0, [1, 2], [], () => 0)
    const rollStep = result.created.find(step => step.id === 'roll-1-0')
    expect(rollStep.state.move).toMatchObject({ id: 'roll-1-0', playerIndex: 0, from: 0 })
    expect(rollStep.state.momentPending).toBe(true)
    expect(rollStep.state.momentCard).toBeUndefined()
    expect(canAnswerStep(rollStep, 0)).toBe(true)
    expect(getNightProgress(s, result.created, 1).canRoll).toBe(false)

    const random = vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.1)
      .mockReturnValueOnce(0)
    const flipped = await advanceNightStep(result.session, result.created, rollStep.id, 0, { flipMoment: true })
    random.mockRestore()
    expect(flipped.step.state).toMatchObject({
      momentPending: false,
      coinResult: 'trash',
      momentCard: { category: 'trash', title: 'Cold Coffee Again', movement: -1 },
    })
    const stepsAfterFlip = result.created.map(step => step.id === rollStep.id ? flipped.step : step)
    const resolution = await advanceNightStep(flipped.session, stepsAfterFlip, rollStep.id, 0, { resolveMoment: true })
    expect(resolution.session.hearts).toBe(result.session.hearts)
    expect(resolution.session.positions[0]).toBe((result.session.positions[0] + 19) % 20)
    expect(resolution.step.state.momentResolution).toMatchObject({ movement: -1, lowerDie: 1 })
    expect(resolution.step.state.momentMove).toMatchObject({ id: 'roll-1-0:moment', playerIndex: 0, steps: -1 })
  })

  it('keeps a resolved moment from a plain board landing in the end-of-night recap', () => {
    const s = session()
    s.startingPlayerIndex = 0
    const steps = []
    for (let round = 1; round <= s.totalRounds; round++) for (const ownerIndex of [0, 1]) {
      const id = `roll-${round}-${ownerIndex}`
      const state = round === 1 && ownerIndex === 0 ? { momentCard: { category: 'trash', id: 'wrong-turn', title: 'The Wrong Turn', scene: 'A wrong turn.', effect: 'Re-route', movement: -1 }, momentResolution: { movement: -1 }, race: { progress: -1, laps: 0 } } : {}
      steps.push({ id, kind: 'board', type: 'connection', round, ownerIndex, ready: true, completed: true, skipped: false, state })
    }
    steps.push(...duels(s))
    const result = finishIndependentNight(s, steps)
    expect(result.entries.filter(entry => entry.type === 'moment-trash').map(entry => entry.title)).toEqual(['The Wrong Turn'])
    expect(result.entries.find(entry => entry.type === 'trophy').payload.winnerIndex).toBe(0)
  })

  it('keeps submitted choices immutable and accepts the partner prediction afterward', async () => {
    const s = session()
    let steps = [activity()]
    const answerId = steps[0].state.options[0].id
    const predictionId = steps[0].state.options[1].id
    steps = await answer(s, steps, steps[0].id, 0, { choiceId: answerId })
    const duplicate = await advanceNightStep(s, steps, steps[0].id, 0, { choiceId: predictionId })
    expect(duplicate).toBeNull()
    steps = await answer(s, steps, steps[0].id, 1, { choiceId: predictionId })
    expect(steps[0].ready).toBe(true)
    expect(steps[0].state.answers).toEqual({ 0: answerId, 1: predictionId })
    expect(s.hearts).toBe(6)
  })

  it('allows independent specialist input while leaving partner-dependent steps pending', async () => {
    const s = session()
    const independent = activity('vibe-check')
    expect(canAnswerStep(independent, 1)).toBe(true)
    const photo = activity('photo-flashback')
    expect(canAnswerStep(photo, 1)).toBe(false)
    expect(getNightProgress(s, [photo], 1).canRoll).toBe(false)
    expect(getNightProgress(s, [photo], 1).activeTurnPlayer).toBe(0)
    const updated = await answer(s, [independent], independent.id, 1, { value: 40 })
    expect(updated[0].state.values['1']).toBe(40)
  })

  it('defers choice opening until both players finish the board, and verifies the original commitment', async () => {
    const s = session()
    let steps = [activity('mind-meld')]
    const one = await commitChoice(steps[0].state.options[0].id)
    const two = await commitChoice(steps[0].state.options[1].id)
    steps = await answer(s, steps, steps[0].id, 1, { commitment: two.commitment })
    steps = await answer(s, steps, steps[0].id, 0, { commitment: one.commitment })
    expect(steps[0].ready).toBe(true)
    expect(needsRevealInteraction(steps[0])).toBe(true)
    expect(canAnswerStep(steps[0], 0)).toBe(false)
    expect(() => finishIndependentNight(s, steps)).toThrow()
    for (let round = 1; round <= s.totalRounds; round++) for (const ownerIndex of [0, 1]) {
      if (round === 1 && ownerIndex === 0) continue
      steps.push({ id: `roll-${round}-${ownerIndex}`, kind: 'board', round, ownerIndex, ready: true, completed: true, state: {} })
    }
    steps.push(...duels(s))
    expect(getNightProgress(s, steps, 0).readyToReveal).toBe(true)
    await expect(advanceNightStep(s, steps, steps[0].id, 0, { answerId: 'bad', nonce: one.nonce })).rejects.toThrow('verified')
    steps = await answer(s, steps, steps[0].id, 0, one)
    steps = await answer(s, steps, steps[0].id, 1, two)
    for (const index of [0, 1]) steps = await answer(s, steps, steps[0].id, index, { action: 'continue' })
    expect(steps[0].completed).toBe(true)
  })

  it('requires every roll and outstanding response, then produces exactly one finale artifact', async () => {
    const s = session()
    const steps = []
    for (let round = 1; round <= s.totalRounds; round++) for (const ownerIndex of [0, 1]) {
      let task = activity('comfort-menu', round, ownerIndex)
      const answerer = task.ownerIndex
      const predictor = 1 - answerer
      task = (await advanceNightStep(s, [task], task.id, answerer, { choiceId: task.state.options[0].id })).step
      task = (await advanceNightStep(s, [task], task.id, predictor, { choiceId: task.state.options[1].id })).step
      steps.push(task)
    }
    steps.push(...duels(s))
    expect(() => finishIndependentNight(s, steps.slice(1))).toThrow()
    const { session: final, entries } = finishIndependentNight(s, steps)
    expect(final.phase).toBe('finale')
    expect(entries.filter(item => item.type === 'finale')).toHaveLength(1)
    expect(entries.filter(item => item.type !== 'finale')).toHaveLength(13)
    expect(entries.filter(item => item.type === 'trophy')).toHaveLength(1)
    expect(entries.every(item => item.sessionId === s.id)).toBe(true)
    expect(final.hearts).toBeGreaterThan(6)
    expect(Object.keys(entries[0].payload.answers)).toHaveLength(2)
  })
})

describe('individual night prize', () => {
  it('awards the first full-circuit finisher and falls back to net progress', () => {
    const s = session()
    const steps = [
      { id: 'roll-1-0', ownerIndex: 0, round: 1, state: { race: { progress: 21, laps: 1, crossedAt: new Date(9000), crossingRound: 1 } } },
      { id: 'roll-2-0', ownerIndex: 0, round: 2, state: { race: { progress: 22, laps: 1 } } },
      { id: 'roll-1-1', ownerIndex: 1, round: 1, state: { race: { progress: 8, laps: 0 } } },
      { id: 'roll-2-1', ownerIndex: 1, round: 2, state: { race: { progress: 21, laps: 1, crossedAt: new Date(1000), crossingRound: 2 } } },
    ]
    expect(resolveNightPrize(s, steps)).toMatchObject({ winnerIndex: 0, winnerUid: 'a', loserUid: 'b', prize: 'First Lap Laurel', method: 'lap', turnsToFinish: 1 })
    expect(resolveNightPrize(s, steps.map(step => ({ ...step, state: { race: { progress: step.ownerIndex === 0 ? 9 : 7, laps: 0 } } })))).toMatchObject({ winnerIndex: 0, prize: 'Wayfinder Ribbon', method: 'progress' })
  })
})

describe('end-of-night acknowledgements', () => {
  function finishedBoard(s, task) {
    const rolls = []
    for (let round=1; round<=s.totalRounds; round++) for (const ownerIndex of [0,1]) {
      const id = `roll-${round}-${ownerIndex}`
      rolls.push(id===task.id ? task : { id, round, ownerIndex, kind:'board', ready:true, completed:true, skipped:false, state:{} })
    }
    return [...rolls, ...duels(s).filter(duel => duel.id !== task.id), ...(task.kind === 'duel' ? [task] : [])]
  }
  it('lets both players acknowledge a completed matching choice', async () => {
    const s = session()
    let task=activity('same-wavelength')
    const choiceId = task.state.options[0].id
    task=(await advanceNightStep(s,[task],task.id,0,{choiceId})).step
    task=(await advanceNightStep(s,[task],task.id,1,{choiceId})).step
    let steps=finishedBoard(s,task)
    expect(canAnswerStep(steps.find(item=>item.id===task.id),0,true)).toBe(true)
    steps=await answer(s,steps,task.id,0,{revealAck:true})
    expect(getNightProgress(s,steps,1).readyToFinish).toBe(false)
    steps=await answer(s,steps,task.id,1,{revealAck:true})
    expect(getNightProgress(s,steps,0).readyToFinish).toBe(true)
  })
  it('closes an exact Heartflash tie without a replay or points', async () => {
    const s=session()
    let task={ id:'duel-1', kind:'duel', type:'reaction-heart', round:1, ownerIndex:-1, ready:false, completed:false, skipped:false, state:{results:{}} }
    task=(await advanceNightStep(s,[task],task.id,0,{highlight:'Tapped',time:1,won:true})).step
    task=(await advanceNightStep(s,[task],task.id,1,{highlight:'Tapped',time:1,won:true})).step
    expect(task.state.retry).toBe(false)
    let steps=finishedBoard(s,task)
    expect(getNightProgress(s,steps,0).readyToFinish).toBe(true)
    const finished = finishIndependentNight(s, steps)
    const heartflash = finished.entries.find(entry => entry.type === 'duel' && entry.payload.duelId === 'reaction-heart')
    expect(heartflash.payload.outcomeStatus).toBe('noContest')
    expect(heartflash.payload.heartBonus).toBe(0)
  })
})
