import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({ couple: null, firebase: null }))
vi.mock('../features/couple/CoupleProvider.jsx', () => ({ useCouple: () => state.couple }))
vi.mock('../features/couple/FirebaseAppContext.jsx', () => ({ useFirebaseApp: () => state.firebase }))
vi.mock('../audio/AudioProvider.jsx', () => ({ useAudio: () => ({ playAction: vi.fn(), playSuccess: vi.fn() }) }))
vi.mock('./YearInReview.jsx', () => ({ YearInReview: () => null }))

import { BridgeCard, ProgressHub } from './ProgressHub.jsx'

beforeEach(() => {
  state.couple = {
    addBridgePiece: vi.fn(async () => ({ events: [{ piece: 'rope', type: 'bridge-piece-added' }] })),
    couple: {
      id: 'pair-1',
      playerIds: ['a', 'b'],
      players: [{ uid: 'a', displayName: 'Alex' }, { uid: 'b', displayName: 'Blair' }],
    },
    progress: {
      bridge: { bridgesBuilt: 0, completed: 2, plankBy: 'b', ropeBy: null },
      selectedTheme: 'cozy',
      unlockedThemes: [],
      koupons: [],
      trophies: [],
      lifetimeNights: 0,
      lifetimeHearts: 0,
      streakCount: 0,
    },
    unlockTheme: vi.fn(),
    setAnniversary: vi.fn(),
  }
  state.firebase = { db: null, enabled: false, userId: 'a' }
})
afterEach(() => cleanup())

describe('Our Bridge card', () => {
  it('shows progress and lets the waiting partner add the missing piece', async () => {
    render(<BridgeCard />)
    expect(screen.getByRole('heading', { name: 'Our Bridge' })).toBeVisible()
    expect(screen.getByText('2/6 sections')).toBeVisible()
    expect(screen.getByText('Blair added the plank')).toBeVisible()
    expect(screen.getByRole('button', { name: '✓ Plank' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Add rope' }))
    await waitFor(() => expect(state.couple.addBridgePiece).toHaveBeenCalledWith('rope'))
    expect(await screen.findByText('Your rope is in. It waits for Blair.')).toBeVisible()
  })

  it('honestly waits when your piece is already in', () => {
    state.couple.progress.bridge = { bridgesBuilt: 1, completed: 0, plankBy: 'a', ropeBy: null }
    render(<BridgeCard />)
    expect(screen.getByText('Waiting on Blair')).toBeVisible()
    expect(screen.getByText('1 built together')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Add rope' })).toBeDisabled()
  })
})

describe('Collection links to canonical Vault views', () => {
  it('opens Pinkies directly from the Collection promises section', () => {
    const onOpenVaultTab = vi.fn()
    render(<ProgressHub onOpenVaultTab={onOpenVaultTab} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open Pinkies ledger' }))
    expect(onOpenVaultTab).toHaveBeenCalledWith('pinkieswears')
    expect(screen.queryByRole('button', { name: 'Redeem' })).not.toBeInTheDocument()
  })

  it('opens the shared recap in Vault', () => {
    const onOpenVaultTab = vi.fn()
    render(<ProgressHub onOpenVaultTab={onOpenVaultTab} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open our recap' }))
    expect(onOpenVaultTab).toHaveBeenCalledWith('recap')
  })
})
