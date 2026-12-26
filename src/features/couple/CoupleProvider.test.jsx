/* @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const mockState = vi.hoisted(() => ({
  firebaseContext: null,
  listeners: [],
  waiting: false,
}))

vi.mock('./FirebaseAppContext.jsx', () => ({
  useFirebaseApp: () => mockState.firebaseContext,
}))

vi.mock('firebase/firestore', () => ({
  doc: (...parts) => ({ path: parts.slice(1).join('/') }),
  onSnapshot: (reference, next) => {
    const listener = {
      reference,
      unsubscribe: vi.fn(),
    }
    mockState.listeners.push(listener)

    if (reference.path === 'playerCouples/u1') {
      next({
        data: () => ({ coupleId: 'couple-1' }),
        exists: () => true,
      })
    }

    if (reference.path === 'couples/couple-1') {
      next({
        data: () => ({
          playerIds: mockState.waiting ? ['u1'] : ['u1', 'u2'],
          players: [
            { displayName: 'Kyle', uid: 'u1' },
            { displayName: 'Rochelle', uid: 'u2' },
          ].slice(0, mockState.waiting ? 1 : 2),
          status: mockState.waiting ? 'waiting' : 'paired',
        }),
        exists: () => true,
        id: 'couple-1',
      })
    }

    return () => listener.unsubscribe()
  },
}))

vi.mock('./coupleService.js', () => ({
  clearPlayerCoupleLink: vi.fn(),
  createCoupleDocument: vi.fn(),
  joinPublicLobby: vi.fn(),
  joinCoupleByInviteCode: vi.fn(),
  leaveCoupleDocument: vi.fn(),
  sendLobbyMessage: vi.fn(),
  subscribeToLobbyMessages: vi.fn(() => vi.fn()),
  subscribeToPublicLobbies: vi.fn(() => vi.fn()),
  updateCoupleSessionPreset: vi.fn(),
}))

vi.mock('./pairingService.js', async (original) => ({ ...await original(), unpairAccounts: vi.fn() }))
vi.mock('./emailInvitationService.js', async (original) => ({
  ...await original(),
  acceptEmailInvitation: vi.fn(),
  subscribeToEmailInvitations: (_, email, next) => {
    next([{ id: 'incoming', senderName: 'Alex', senderEmail: 'alex@example.test' }])
    return vi.fn()
  },
  subscribeToSentInvitation: (_, id, next) => {
    next({ id, status: 'pending', recipientEmail: 'alex@example.test' })
    return vi.fn()
  },
}))
vi.mock('../session/SessionProvider.jsx', () => ({ useSession: () => ({}) }))
vi.mock('../../audio/AudioProvider.jsx', () => ({ useAudio: () => ({ setStage: vi.fn() }) }))
import { LobbyScreen } from '../../components/LobbyScreen.jsx'
import { unpairAccounts } from './pairingService.js'
import { acceptEmailInvitation } from './emailInvitationService.js'
import { CoupleProvider, useCouple } from './CoupleProvider.jsx'

function Probe() {
  const { couple } = useCouple()
  return <div data-testid="couple-id">{couple?.id || 'none'}</div>
}

describe('CoupleProvider', () => {
  afterEach(() => {
    cleanup()
    mockState.waiting = false
    mockState.firebaseContext = null
    mockState.listeners = []
  })

  it('does not cancel the waiting room before an unavailable invitation fails', async () => {
    mockState.waiting = true
    mockState.firebaseContext = {
      db: {}, enabled: true, ready: true, isSignedIn: true, userId: 'u1',
      user: { uid: 'u1', email: 'kyle@example.test', emailVerified: true },
    }
    acceptEmailInvitation.mockRejectedValueOnce(new Error('Invitation unavailable'))
    render(<CoupleProvider><LobbyScreen /></CoupleProvider>)
    await screen.findByText('Waiting for your person')
    fireEvent.click(screen.getByRole('button', { name: 'Accept invitation' }))
    await screen.findByText('Invitation unavailable')
    expect(screen.getByText('Waiting for your person')).toBeVisible()
    expect(unpairAccounts).not.toHaveBeenCalled()
  })

  it('tears down room listeners and clears the old couple when auth signs out', async () => {
    const signedIn = {
      db: {},
      enabled: true,
      origin: 'http://localhost:5173',
      profile: null,
      ready: true,
      user: { uid: 'u1' },
      userId: 'u1',
    }
    mockState.firebaseContext = signedIn
    const { rerender } = render(
      <CoupleProvider>
        <Probe />
      </CoupleProvider>,
    )

    await waitFor(() => expect(screen.getByTestId('couple-id')).toHaveTextContent('couple-1'))
    const listenersBeforeSignOut = [...mockState.listeners]

    mockState.firebaseContext = {
      ...signedIn,
      user: null,
      userId: null,
    }
    rerender(
      <CoupleProvider>
        <Probe />
      </CoupleProvider>,
    )

    expect(screen.getByTestId('couple-id')).toHaveTextContent('none')
    expect(listenersBeforeSignOut.every((listener) => listener.unsubscribe.mock.calls.length === 1)).toBe(true)
  })
})
