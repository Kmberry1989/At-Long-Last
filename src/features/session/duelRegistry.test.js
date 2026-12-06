import { fireEvent, render, screen } from '@testing-library/react'
import { createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { duelIds, duelRegistry, resolveTieByTime } from './duelRegistry.jsx'
import { duelDefinitions, selectableDuelDefinitions } from './contentPackData.js'

describe('duelRegistry', () => {
  it('exposes the prediction-based heart reward to the reveal and session resolver', () => {
    const perfect = { excerpt: 'a=aaaaa;g=aaaaa' }
    expect(duelRegistry['wavelength-duel'].resolveHearts(perfect, perfect)).toBe(10)
    expect(duelRegistry['wavelength-duel'].resolveHearts(perfect, { excerpt: 'a=bbbbb;g=bbbbb' })).toBe(2)
  })
  it('contains the full 21-item duel pack with unique ids', () => {
    expect(duelIds).toHaveLength(21)
    expect(new Set(duelIds).size).toBe(21)
    expect(duelIds).toContain('wavelength-duel')
    expect(duelIds).toContain('love-in-the-blanks')
    expect(duelIds).toContain('our-next-line')
    expect(duelIds).toEqual(expect.arrayContaining([
      'doodle-duel-postcard',
      'doodle-duel-tiny-world',
      'doodle-duel-repair',
    ]))
  })

  it('keeps legacy duel implementations available without adding them to new nights', () => {
    expect(duelIds).toHaveLength(21)
    expect(selectableDuelDefinitions).toHaveLength(13)
    expect(duelRegistry['heartbeat-hold-tender']).toBeDefined()
    expect(duelRegistry['reaction-heart']).toBeDefined()
    expect(selectableDuelDefinitions.map((entry) => entry.id)).not.toContain('heartbeat-hold-tender')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).not.toContain('reaction-heart')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).not.toContain('voice-note-trailer')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toContain('letterpress-one-word')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toContain('love-in-the-blanks')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toContain('our-next-line')
    const gratitudePrompts = duelDefinitions.find((entry) => entry.id === 'gratitude-duel').prompts
    expect(gratitudePrompts).toHaveLength(36)
    expect(new Set(gratitudePrompts).size).toBe(36)
    expect(gratitudePrompts).toContain('A kind boundary you respect that helps me feel safe')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toContain('gratitude-duel')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toContain('portrait-panic-directed')
    expect(selectableDuelDefinitions.map((entry) => entry.id)).toEqual(expect.arrayContaining([
      'doodle-duel-postcard',
      'doodle-duel-tiny-world',
      'doodle-duel-repair',
    ]))
  })

  it('retries when both players are too close', () => {
    const outcome = resolveTieByTime(
      { won: true, time: 1 },
      { won: true, time: 1.05 },
    )

    expect(outcome).toEqual({ retry: true })
  })

  it('awards no points when Heartflash has an exact tie', () => {
    expect(duelRegistry['reaction-heart'].resolveTie(
      { won: true, time: 1 },
      { won: true, time: 1 },
    )).toEqual({ noContest: true })
  })

  it('renders and completes the selectable grounding pause', () => {
    const onComplete = vi.fn()
    const CalmPause = duelRegistry['sync-breath'].start
    render(createElement(CalmPause, { disabled: false, onComplete }))

    fireEvent.click(screen.getByRole('button', { name: /Ground/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Next', exact: true }))
    fireEvent.click(screen.getByRole('button', { name: 'Next', exact: true }))
    fireEvent.click(screen.getByRole('button', { name: 'Complete pause', exact: true }))

    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ practice: 'ground', won: true }))
  })

  it('completes the selectable Kiss Courier send and catch', () => {
    const onComplete = vi.fn()
    const Start = duelRegistry['kiss-courier'].start
    render(createElement(Start, { disabled: false, onComplete }))
    fireEvent.click(screen.getByRole('button', { name: 'Blow Kiss' }))
    fireEvent.click(screen.getByRole('button', { name: 'Catch It' }))
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ won: true, score: 1 }))
  })

  it('completes Love in the Blanks after each word choice', () => {
    const onComplete = vi.fn()
    const Start = duelRegistry['love-in-the-blanks'].start
    render(createElement(Start, { disabled: false, onComplete, promptSeed: 'catalog', round: 1 }))
    for (let step = 0; step < 12 && !onComplete.mock.calls.length; step++) {
      fireEvent.click(screen.getAllByRole('button', { name: /.+/ }).find(button => button.classList.contains('mad-lib-choice')))
    }
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ won: true, excerpt: expect.stringContaining('text') }))
  })

  it('picks the faster winner when both clear the duel', () => {
    const outcome = resolveTieByTime(
      { won: true, time: 0.92 },
      { won: true, time: 1.14 },
    )

    expect(outcome.winnerIndex).toBe(0)
  })

  it('retries when both players miss', () => {
    const outcome = resolveTieByTime(
      { won: false, time: 99 },
      { won: false, time: 99 },
    )

    expect(outcome).toEqual({ retry: true })
  })

  it('treats creative and closeness challenges as shared completions', () => {
    const sharedIds = [
      'constellation-home',
      'doodle-duel-memory',
      'emoji-court',
      'fever-dream-date',
      'gratitude-duel',
      'love-in-the-blanks',
      'our-next-line',
      'letterpress-one-word',
      'portrait-panic-directed',
      'slow-draw-portrait-romantic',
      'temperature-check',
      'voice-note-trailer',
      'wavelength-slider',
    ]

    sharedIds.forEach((id) => {
      expect(duelRegistry[id].resolveTie(
        { score: 1, time: 9, value: 2, won: true },
        { score: 99, time: 1, value: 10, won: true },
      )).toEqual({ shared: true })
    })
  })
})
