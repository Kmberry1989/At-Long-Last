import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { activityRegistry } from './activityRegistry.jsx'
import { pickSealedPrompt } from './sealedActivityData.js'
vi.mock('../../audio/AudioProvider.jsx', () => ({ useAudio: () => ({}) }))
const players = [{ uid: 'qa-a', displayName: 'Player 1' }, { uid: 'qa-b', displayName: 'Player 2' }]
describe('activity entry rendering', () => {
  it('converts structured sealed prompt-bank entries to display text', () => {
    expect(pickSealedPrompt([{ id: 'qa', prompt: 'A quiet evening?' }], () => 0)).toBe('A quiet evening?')
    expect(pickSealedPrompt(['A familiar question?'], () => 0)).toBe('A familiar question?')
  })
  it.each(Object.entries(activityRegistry))('%s renders its initial prompt without crashing', (id, entry) => {
    const state = entry.createInitialState(players, { activePlayerIndex: 0, random: () => 0 })
    if (['mutual-yes', 'same-wavelength'].includes(id)) expect(typeof state.prompt).toBe('string')
    const activity = { id: 'qa-round', type: id, state, ownerIndex: 0, kind: 'activity', round: 1 }
    expect(() => renderToStaticMarkup(entry.render({ activity, players, playerIndex: 0, onSubmit() {}, onRevealComplete() {}, disabled: false }))).not.toThrow()
  })
})
