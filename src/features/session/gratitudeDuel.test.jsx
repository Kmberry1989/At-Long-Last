import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { duelRegistry } from './duelRegistry.jsx'
import { getGratitudePrompt } from './gratitudeData.js'

describe('Gratitude Duel', () => {
  afterEach(cleanup)

  it('shows one shared rotating prompt and accepts a private appreciation choice', () => {
    const onComplete = vi.fn()
    const Gratitude = duelRegistry['gratitude-duel'].start
    render(<Gratitude disabled={false} onComplete={onComplete} promptSeed="night-one" round={1} />)

    expect(screen.getByText(getGratitudePrompt(duelRegistry['gratitude-duel'].prompts, 'night-one', 1))).not.toBeUndefined()
    fireEvent.click(screen.getByRole('radio', { name: 'You made an ordinary task feel easier.' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({
      excerpt: 'You made an ordinary task feel easier.',
      won: true,
    }))
  })

  it('requires selecting a response before saving', () => {
    const onComplete = vi.fn()
    const Gratitude = duelRegistry['gratitude-duel'].start
    render(<Gratitude disabled={false} onComplete={onComplete} promptSeed="night-one" round={1} />)
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    fireEvent.click(screen.getByRole('radio', { name: 'You noticed a small detail that mattered to me.' }))
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled()
    expect(onComplete).not.toHaveBeenCalled()
  })
})
