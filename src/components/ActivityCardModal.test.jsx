import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ActivityCardModal } from './ActivityCardModal.jsx'

const audioMocks = {
  playCardSeal: vi.fn(),
  playSuccess: vi.fn(),
}

vi.mock('../audio/AudioProvider.jsx', () => ({ useAudio: () => audioMocks }))

const definition = {
  description: 'Leave a tender beat together.',
  id: 'comfort-menu',
  intensity: 1,
  label: 'Comfort Menu',
  type: 'prompt',
  vibe: 'tender',
}
const players = [{ displayName: 'Kyle' }, { displayName: 'Morgan' }]
const activity = {
  id: 'act-123',
  ownerIndex: 0,
  type: 'comfort-menu',
  state: { prompt: 'What helps you unwind after a long day?', turnIndex: 0 },
}

describe('ActivityCardModal', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('shows the prompt and lets the answerer seal one private choice', () => {
    const onSubmit = vi.fn()
    render(<ActivityCardModal activity={activity} definition={definition} onSubmit={onSubmit} players={players} />)

    expect(screen.getByRole('heading', { name: 'Comfort Menu' })).toBeVisible()
    expect(screen.getByText('What helps you unwind after a long day?')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Something gentle and reassuring' }))

    expect(onSubmit).toHaveBeenCalledWith({ choiceId: 'tender' })
    expect(audioMocks.playCardSeal).toHaveBeenCalledOnce()
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('keeps the partner answer hidden until the answerer has chosen', () => {
    render(<ActivityCardModal activity={activity} definition={definition} playerIndex={1} players={players} />)

    expect(screen.getByRole('status')).toHaveTextContent('Kyle is choosing')
    expect(screen.queryByRole('radiogroup')).toBeNull()
    expect(screen.queryByText('What helps you unwind after a long day?')).toBeNull()
  })

  it('lets the partner make a private prediction after the answer is sealed', () => {
    const onSubmit = vi.fn()
    const waitingForPrediction = {
      ...activity,
      state: { ...activity.state, answerId: 'tender', turnIndex: 1 },
    }
    render(<ActivityCardModal activity={waitingForPrediction} definition={definition} onSubmit={onSubmit} playerIndex={1} players={players} />)

    expect(screen.getByText(/Predict the answer Kyle chose/)).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Something gentle and reassuring' }))
    expect(onSubmit).toHaveBeenCalledWith({ choiceId: 'tender' })
  })

  it('reveals the sealed answer and prediction together', () => {
    const onRevealComplete = vi.fn()
    const submitted = {
      ...activity,
      state: { ...activity.state, answerId: 'tender', predictionId: 'tender', turnIndex: -1 },
    }
    render(<ActivityCardModal activity={submitted} definition={definition} onRevealComplete={onRevealComplete} players={players} />)

    expect(screen.getByRole('heading', { name: 'Good guess' })).toBeVisible()
    expect(screen.getAllByText('Something gentle and reassuring')).toHaveLength(2)
    expect(screen.getByText(/correct prediction/)).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: /Keep This Memory & Return to Board/ }))
    expect(onRevealComplete).toHaveBeenCalledOnce()
    expect(audioMocks.playSuccess).toHaveBeenCalledOnce()
  })

  it('supports private matching choices and reveals both after submission', () => {
    const matching = {
      ...activity,
      state: {
        ...activity.state,
        answers: { 0: 'tender', 1: 'tender' },
        responseMode: 'match',
        turnIndex: -1,
      },
    }
    render(<ActivityCardModal activity={matching} definition={definition} players={players} />)

    expect(screen.getByRole('heading', { name: 'You chose the same answer' })).toBeVisible()
    expect(screen.getAllByText('Something gentle and reassuring')).toHaveLength(2)
    expect(screen.getByText(/hearts for matching/)).toBeVisible()
  })

  it('supports minimizing to a floating pill and returning to the moment', () => {
    const onToggleMinimize = vi.fn()
    const { rerender } = render(<ActivityCardModal activity={activity} definition={definition} onToggleMinimize={onToggleMinimize} players={players} />)

    fireEvent.click(screen.getByRole('button', { name: 'Peek at the board' }))
    expect(onToggleMinimize).toHaveBeenCalledOnce()
    rerender(<ActivityCardModal activity={activity} definition={definition} isMinimized onToggleMinimize={onToggleMinimize} players={players} />)
    fireEvent.click(screen.getByRole('button', { name: /Resume active moment/ }))
    expect(onToggleMinimize).toHaveBeenCalledTimes(2)
  })
})
