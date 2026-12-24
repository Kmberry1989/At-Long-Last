import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { duelRegistry } from './duelRegistry.jsx'

describe('Letterpress', () => {
  afterEach(cleanup)

  it('requires four words and submits them for the independent reveal', () => {
    const onComplete = vi.fn()
    const Letterpress = duelRegistry['letterpress-one-word'].start
    render(<Letterpress disabled={false} onComplete={onComplete} promptSeed="night-one" round={1} />)

    for (const word of ['we', 'make', 'room', 'for']) fireEvent.click(screen.getByRole('button', { name: word }))
    expect(screen.getByRole('button', { name: 'Lock words' })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Lock words' }))
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({
      excerpt: 'we make room for',
      won: true,
    }))
  })

  it('locks the selection at four words and keeps a fifth word disabled', () => {
    const onComplete = vi.fn()
    const Letterpress = duelRegistry['letterpress-one-word'].start
    render(<Letterpress disabled={false} onComplete={onComplete} promptSeed="night-one" round={1} />)

    for (const word of ['we', 'make', 'room', 'for']) fireEvent.click(screen.getByRole('button', { name: word }))
    expect(screen.getByRole('button', { name: 'bright' })).toBeDisabled()
    expect(screen.getByText('4/4')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Lock words' })).toBeEnabled()
    expect(onComplete).not.toHaveBeenCalled()
  })
})
