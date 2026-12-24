import {
  collection,
  deleteField,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore'

import { momentId, momentPayload } from './milestoneService.js'
import { FLOWER_DAYS_TO_BLOOM, FLOWER_SPECIES } from '../../flower/flowerSpecies.js'
import { createConnectFourState, getConnectFourMovePlayer, getConnectFourPlayerTokenIds, getConnectFourTokenPreferences, isConnectFourTokenUnlocked, placeConnectFourPiece } from '../session/connectFour.js'

export const BASE_THEME_CARDS = [
  { art: '/assets/themes/tabletop-cozy-night-in.webp', id: 'cozy', label: 'Cozy' },
  { art: '/assets/themes/tabletop-secret-garden.webp', id: 'garden', label: 'Garden' },
  { art: '/assets/themes/tabletop-seaside-date.webp', id: 'beach', label: 'Seaside' },
  { art: '/assets/themes/tabletop-city-date-night.webp', id: 'city', label: 'City' },
  { art: '/assets/themes/tabletop-holiday-sparkle.webp', id: 'holiday', label: 'Holiday' },
]

export const UNLOCKABLE_THEMES = [
  {
    art: '/assets/themes/unlock-starlit-rooftop.webp',
    blurb: 'String lights, skyline hum, just the two of you above it all.',
    cost: 60,
    id: 'starlit-rooftop',
    label: 'Rooftop',
  },
  {
    art: '/assets/themes/unlock-autumn-embers.webp',
    blurb: 'Crackling leaves and cider-warm light.',
    cost: 120,
    id: 'autumn-embers',
    label: 'Autumn',
  },
  {
    art: '/assets/themes/unlock-cherry-blossom.webp',
    blurb: 'A soft storm of petals over the board.',
    cost: 200,
    id: 'cherry-blossom',
    label: 'Blossom',
  },
  {
    art: '/assets/themes/unlock-aurora-veil.webp',
    blurb: 'The sky itself leans in to watch you play.',
    cost: 320,
    id: 'aurora-veil',
    label: 'Aurora',
  },
]

export const TROPHIES = [
  { detail: 'Closed out your very first game night.', id: 'first-night', label: 'First Night' },
  { detail: 'Ten nights together and counting.', id: 'ten-nights', label: 'Ten Nights' },
  { detail: 'Twenty-five nights of play.', id: 'twentyfive-nights', label: '25 Nights' },
  { detail: 'Fifty nights. That is devotion.', id: 'fifty-nights', label: '50 Nights' },
  { detail: 'A 7-night streak, together.', id: 'streak-7', label: 'Week of Us' },
  { detail: 'A 30-night streak, together.', id: 'streak-30', label: 'Month of Us' },
  { detail: 'Shared a duel victory.', id: 'duel-champions', label: 'Duel Champions' },
  { detail: 'Matched on a sealed prediction.', id: 'mind-reader', label: 'Mind Reader' },
  { detail: 'Pocketed 3 keepsakes in one night.', id: 'keepsake-keeper', label: 'Keepsake Keeper' },
  { detail: 'Unlocked a tabletop theme.', id: 'theme-collector', label: 'Table Stylist' },
  { detail: 'Fulfilled a pinky swear.', id: 'koupon-giver', label: 'Promise Keeper' },
  { detail: 'Finished a full-length night.', id: 'marathon', label: 'Marathoners' },
  { detail: 'Matched on a sealed desire card.', id: 'mutual-yes', label: 'Mutual Yes' },
]

export const TROPHY_IDS = TROPHIES.map((trophy) => trophy.id)

const LEGACY_KOUPON_LABELS = {
  'Movie night, your pick': 'Your movie pick',
  'Dessert of your choice': 'Anything you want',
  'Control the playlist': 'Your playlist',
  'Stargazing date': 'Stargazing',
  'Cook something new': 'Fine dining for two',
  'Letter to each other': 'Letters',
  'Day trip, your call': 'Day trip',
  'Slow morning together': 'Slow morning',
  'Make them a playlist': 'Make a playlist',
  'Morning coffee run': 'Coffee run',
}

export function resolveKouponLabel(label) {
  return Object.hasOwn(LEGACY_KOUPON_LABELS, label) ? LEGACY_KOUPON_LABELS[label] : label
}

export const KOUPON_DECK = [
  { detail: '', label: 'Breakfast in bed' },
  { detail: '', label: 'Your movie pick' },
  { detail: '', label: 'Shoulder rub' },
  { detail: '', label: 'Phone-free walk' },
  { detail: '', label: 'Anything you want' },
  { detail: '', label: 'Your playlist' },
  { detail: '', label: 'Sleep-in pass' },
  { detail: '', label: 'Stargazing' },
  { detail: '', label: 'Fine dining for two' },
  { detail: '', label: 'Surprise date' },
  { detail: '', label: 'Letters' },
  { detail: '', label: 'Day trip' },
  { detail: '', label: 'Takeout surprise' },
  { detail: '', label: 'Slow morning' },
  { detail: '', label: 'Make a playlist' },
  { detail: '', label: 'Framed photo' },
  { detail: '', label: 'Chore takeover' },
  { detail: '', label: 'Coffee run' },
]

export const COMPANION_STAGES = [
  { heartsNeeded: 0, label: 'Egg' },
  { heartsNeeded: 50, label: 'Hatchling' },
  { heartsNeeded: 150, label: 'Baby' },
  { heartsNeeded: 300, label: 'Adult' },
]

export const COMPANION_STAGE_EMOJI = ['🥚', '🐣', '✨', '🌟']

// Our Bloom is grown by daily check-ins. It only
// grows on days both partners water it — one partner watering alone marks
// the day but never grows it.
export const FLOWER_STAGES = [
  { growthNeeded: 0, label: 'A tiny seed' },
  { growthNeeded: 1, label: 'Sprout' },
  { growthNeeded: 3, label: 'Bud' },
  { growthNeeded: 6, label: 'In bloom' },
]

export function buildDefaultFlower() {
  return { collected: [], growth: 0, speciesIndex: 0, stage: 0, wateredBy: [], wateredDate: null }
}

export function resolveFlower(progress) {
  return { ...buildDefaultFlower(), ...progress?.flower }
}

export function activeFlowerSpecies(flower) {
  return FLOWER_SPECIES[flower.speciesIndex] || null
}

export function flowerStageForGrowth(growth) {
  let stage = 0
  FLOWER_STAGES.forEach((entry, index) => {
    if (growth >= entry.growthNeeded) {
      stage = index
    }
  })
  return stage
}

/**
 * Pure daily-watering reducer. A new day resets who watered; watering twice
 * yourself is a no-op; the second distinct partner's watering grows the
 * flower one step. Old progress docs without a flower start from a seed.
 */
export function applyWater(progress, { dateStr, uid }) {
  const flower = resolveFlower(progress)
  if (!activeFlowerSpecies(flower)) {
    return { events: [{ type: 'garden-complete' }], progress: { ...progress, flower } }
  }
  if (flower.stage >= 3) {
    return { events: [{ type: 'flower-ready-to-pick' }], progress: { ...progress, flower } }
  }
  if (flower.wateredDate !== dateStr) {
    flower.wateredDate = dateStr
    flower.wateredBy = []
  }
  const wateredBy = [...(flower.wateredBy || [])]
  if (wateredBy.includes(uid)) {
    return { events: [{ type: 'already-watered' }], progress: { ...progress, flower } }
  }
  wateredBy.push(uid)
  flower.wateredBy = wateredBy
  let grew = false
  if (wateredBy.length >= 2) {
    flower.growth = Math.min(FLOWER_DAYS_TO_BLOOM, (flower.growth || 0) + 1)
    flower.stage = flowerStageForGrowth(flower.growth)
    grew = true
  }
  return { events: [{ grew, type: 'flower-watered' }], progress: { ...progress, flower } }
}

export function collectBloom(progress) {
  const flower = resolveFlower(progress)
  const species = activeFlowerSpecies(flower)
  if (!species) {
    return { events: [{ type: 'garden-complete' }], progress: { ...progress, flower } }
  }
  if (flower.stage < 3) {
    return { events: [{ type: 'flower-not-ready' }], progress: { ...progress, flower } }
  }
  flower.collected = [...flower.collected, species.id]
  flower.speciesIndex += 1
  flower.growth = 0
  flower.stage = 0
  // Keep today's waterers so a newly revealed seed cannot be watered twice.
  return {
    events: [{ type: 'flower-picked', speciesId: species.id }],
    progress: { ...progress, flower },
  }
}

// Our Bridge is one shared build made of sections. Each section needs a
// plank from one partner and a rope from the other, added whenever each
// checks in — no shared session. A section completes only when both pieces
// are in, and the same partner can never supply both.
export const BRIDGE_SECTIONS = 6
export const BRIDGE_HEARTS = 10

export function buildDefaultBridge() {
  return { bridgesBuilt: 0, completed: 0, plankBy: null, ropeBy: null }
}

export function resolveBridge(progress) {
  return { ...buildDefaultBridge(), ...progress?.bridge }
}

/**
 * Pure bridge reducer. Adding a piece that is already in, or adding the
 * second piece yourself, is a no-op — the section honestly waits for the
 * other partner. Completing the last section banks a pinky swear and
 * hearts, then a fresh bridge starts.
 */
export function applyBridgePiece(progress, { piece, random = Math.random, uid }) {
  const bridge = resolveBridge(progress)
  if (piece !== 'plank' && piece !== 'rope') {
    return { events: [{ type: 'bridge-unknown-piece' }], progress: { ...progress, bridge } }
  }
  const mineKey = piece === 'plank' ? 'plankBy' : 'ropeBy'
  const otherKey = piece === 'plank' ? 'ropeBy' : 'plankBy'
  if (bridge[mineKey]) {
    return { events: [{ type: 'bridge-piece-in' }], progress: { ...progress, bridge } }
  }
  if (bridge[otherKey] === uid) {
    return { events: [{ type: 'bridge-waiting-partner' }], progress: { ...progress, bridge } }
  }
  bridge[mineKey] = uid
  if (!bridge[otherKey]) {
    return { events: [{ piece, type: 'bridge-piece-added' }], progress: { ...progress, bridge } }
  }
  bridge.completed += 1
  bridge.plankBy = null
  bridge.ropeBy = null
  if (bridge.completed < BRIDGE_SECTIONS) {
    return {
      events: [{ completed: bridge.completed, type: 'bridge-section-complete' }],
      progress: { ...progress, bridge },
    }
  }
  bridge.completed = 0
  bridge.bridgesBuilt += 1
  const next = {
    ...progress,
    bridge,
    companion: { ...progress.companion },
    koupons: [...(progress.koupons || [])],
    lifetimeHearts: (progress.lifetimeHearts || 0) + BRIDGE_HEARTS,
  }
  next.companion.heartsFed = (next.companion.heartsFed || 0) + BRIDGE_HEARTS
  next.companion.stage = companionStageForHearts(next.companion.heartsFed)
  const pick = next.koupons.length < 20 ? pickKouponForGrant(next, random) : null
  let granted = null
  if (pick) {
    granted = buildKouponRecord(pick, random)
    next.koupons = [...next.koupons, granted]
  }
  return {
    events: [{ bridgesBuilt: bridge.bridgesBuilt, granted, hearts: BRIDGE_HEARTS, type: 'bridge-complete' }],
    progress: next,
  }
}

export const NUDGE_COOLDOWN_MS = 12 * 60 * 60 * 1000

export const MILESTONE_NIGHTS = [1, 10, 25, 50, 100]

export function buildDefaultProgress(coupleId) {
  return {
    anniversary: null,
    companion: { heartsFed: 0, name: 'Bud', stage: 0 },
    connectFourTokenPreferences: {},
    coupleId,
    createdAt: serverTimestamp(),
    flower: buildDefaultFlower(),
    freezeTokens: 1,
    heartsSpent: 0,
    koupons: [],
    lastBankedSessionId: null,
    lifetimeHearts: 0,
    lifetimeNights: 0,
    nudge: null,
    // Absent = auto: the board rotates its look each round. Any theme id pins
    // the whole night to that look. The key is omitted (not null) because the
    // security rules only accept a bounded string when it is present.
    streakCount: 0,
    streakLastDate: null,
    trophies: [],
    unlockedThemes: [],
    updatedAt: serverTimestamp(),
  }
}

export function spendableHearts(progress) {
  if (!progress) {
    return 0
  }

  return Math.max(0, (progress.lifetimeHearts || 0) - (progress.heartsSpent || 0))
}

export function companionStageForHearts(heartsFed) {
  let stage = 0
  COMPANION_STAGES.forEach((entry, index) => {
    if (heartsFed >= entry.heartsNeeded) {
      stage = index
    }
  })
  return stage
}

export function previousDateStr(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() - 1)
  return date.toISOString().slice(0, 10)
}

export function localDateStr(now = new Date()) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function awardTrophy(progress, events, trophyId) {
  if (!TROPHY_IDS.includes(trophyId)) {
    return
  }

  if (!progress.trophies.includes(trophyId)) {
    progress.trophies = [...progress.trophies, trophyId]
    events.push({ trophyId, type: 'trophy' })
  }
}

/**
 * Pure night-completion reducer. Returns the next progress doc plus the
 * events (trophies, milestones, freeze usage) the UI should celebrate.
 */
export function applyNightComplete(progress, { dateStr, heartsEarned = 0, stats = {} }) {
  const next = {
    ...progress,
    companion: { ...progress.companion },
    koupons: [...(progress.koupons || [])],
    trophies: [...(progress.trophies || [])],
    unlockedThemes: [...(progress.unlockedThemes || [])],
  }
  const events = []
  const earned = Math.max(0, Math.round(heartsEarned) || 0)

  next.lifetimeHearts = (next.lifetimeHearts || 0) + earned
  next.lifetimeNights = (next.lifetimeNights || 0) + 1
  next.companion.heartsFed = (next.companion.heartsFed || 0) + earned
  next.companion.stage = companionStageForHearts(next.companion.heartsFed)

  if (next.streakLastDate !== dateStr) {
    if (next.streakLastDate && previousDateStr(dateStr) === next.streakLastDate) {
      next.streakCount = (next.streakCount || 0) + 1
    } else if ((next.freezeTokens || 0) > 0 && next.streakLastDate) {
      next.freezeTokens -= 1
      next.streakCount = (next.streakCount || 0) + 1
      events.push({ streakCount: next.streakCount, type: 'freeze-used' })
    } else {
      next.streakCount = 1
    }
    next.streakLastDate = dateStr

    if (next.streakCount > 0 && next.streakCount % 7 === 0 && next.freezeTokens < 5) {
      next.freezeTokens += 1
      events.push({ type: 'freeze-earned' })
    }
  }

  if (MILESTONE_NIGHTS.includes(next.lifetimeNights)) {
    events.push({ nights: next.lifetimeNights, type: 'milestone' })
  }

  if (next.lifetimeNights >= 1) awardTrophy(next, events, 'first-night')
  if (next.lifetimeNights >= 10) awardTrophy(next, events, 'ten-nights')
  if (next.lifetimeNights >= 25) awardTrophy(next, events, 'twentyfive-nights')
  if (next.lifetimeNights >= 50) awardTrophy(next, events, 'fifty-nights')
  if (next.streakCount >= 7) awardTrophy(next, events, 'streak-7')
  if (next.streakCount >= 30) awardTrophy(next, events, 'streak-30')
  if (stats.sharedDuelWins > 0) awardTrophy(next, events, 'duel-champions')
  if (stats.sealedMatches > 0) awardTrophy(next, events, 'mind-reader')
  if (stats.keepsakes >= 3) awardTrophy(next, events, 'keepsake-keeper')
  if (stats.preset === 'long') awardTrophy(next, events, 'marathon')
  if (stats.mutualYesMatches > 0) awardTrophy(next, events, 'mutual-yes')

  return { events, progress: next }
}

export function pickKouponForGrant(progress, random = Math.random) {
  const activeLabels = new Set(
    (progress.koupons || []).filter((k) => k.status === 'active').map((k) => resolveKouponLabel(k.label)),
  )
  const available = KOUPON_DECK.filter((entry) => !activeLabels.has(entry.label))
  if (available.length === 0) {
    return null
  }

  return available[Math.floor(random() * available.length)]
}

export function buildKouponRecord(entry, random = Math.random) {
  const stamp = Math.floor(random() * 1e9).toString(36)
  return {
    createdAt: Timestamp.now(),
    detail: entry.detail || '',
    fulfilledAt: null,
    id: `koupon-${Date.now().toString(36)}-${stamp}`,
    label: entry.label,
    redeemedAt: null,
    status: 'active',
  }
}

export async function ensureCoupleProgress(db, coupleId) {
  const ref = doc(db, 'coupleProgress', coupleId)
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    if (snapshot.exists()) return { id: ref.id, ...snapshot.data() }
    const payload = buildDefaultProgress(coupleId)
    transaction.set(ref, payload)
    return { id: ref.id, ...payload }
  })
}

export function subscribeToCoupleProgress(db, coupleId, onNext, onError) {
  return onSnapshot(
    doc(db, 'coupleProgress', coupleId),
    (snapshot) => {
      onNext(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null)
    },
    onError,
  )
}

export async function dropConnectFourMove(db, coupleId, playerUid, moveId, column, tokenId) {
  await ensureCoupleProgress(db, coupleId)
  const ref = doc(db, 'coupleProgress', coupleId)
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    const coupleSnapshot = await transaction.get(doc(db, 'couples', coupleId))
    const current = snapshot.exists()
      ? { id: snapshot.id, ...snapshot.data() }
      : { ...buildDefaultProgress(coupleId), id: coupleId }
    const coupleData = coupleSnapshot.exists() ? coupleSnapshot.data() : null
    const orderedPlayers = Array.isArray(coupleData?.playerIds) && coupleData.playerIds.length === 2 ? [...coupleData.playerIds] : []
    if (!orderedPlayers.includes(playerUid)) throw new Error('You are not part of this game.')
    if (!isConnectFourTokenUnlocked(tokenId, current.lifetimeNights)) throw new Error('That token has not been unlocked yet.')
    let state = current.connectFour
    if (!state || state.playerUids?.length !== 2) {
      state = createConnectFourState(orderedPlayers, getConnectFourMovePlayer(current, orderedPlayers))
    } else if (state.playerUids.some((uid, index) => uid !== orderedPlayers[index])) {
      throw new Error('This board belongs to a different pair of players.')
    }
    if (state.winnerUid || state.moveCount >= 42) throw new Error('This match is complete. Start another match to play again.')
    if (state.lastMove?.sessionId === moveId) throw new Error('This move has already been played.')
    const moveUid = getConnectFourMovePlayer(current, orderedPlayers, state)
    if (moveUid !== playerUid) throw new Error('It’s your partner’s turn.')
    const playerIndex = orderedPlayers.indexOf(playerUid)
    const lockedToken = getConnectFourPlayerTokenIds(state)[playerIndex]
    const selectedToken = lockedToken || getConnectFourTokenPreferences(current, orderedPlayers)[playerUid]
    if (tokenId && tokenId !== selectedToken) throw new Error('Your Connect Four token is set in your profile.')
    if (!isConnectFourTokenUnlocked(selectedToken, current.lifetimeNights)) throw new Error('That token has not been unlocked yet.')
    const { state: nextState, result } = placeConnectFourPiece(state, { column, playerUid, sessionId: moveId, tokenId: selectedToken })
    const payload = { connectFour: nextState, coupleId, createdAt: current.createdAt || serverTimestamp(), updatedAt: serverTimestamp() }
    if (snapshot.exists()) transaction.update(ref, payload)
    else {
      const createPayload = { ...current, ...payload }
      delete createPayload.id
      transaction.set(ref, createPayload)
    }
    return { state: nextState, result }
  })
}

export async function selectConnectFourTokenPreference(db, coupleId, playerUid, tokenId) {
  await ensureCoupleProgress(db, coupleId)
  const ref = doc(db, 'coupleProgress', coupleId)
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    const coupleSnapshot = await transaction.get(doc(db, 'couples', coupleId))
    const current = snapshot.exists()
      ? { id: snapshot.id, ...snapshot.data() }
      : { ...buildDefaultProgress(coupleId), id: coupleId }
    const playerUids = coupleSnapshot.exists() ? coupleSnapshot.data().playerIds || [] : []
    if (playerUids.length !== 2 || !playerUids.includes(playerUid)) throw new Error('You are not part of this game.')
    if (!isConnectFourTokenUnlocked(tokenId, current.lifetimeNights)) throw new Error('That token has not been unlocked yet.')
    const activeMatch = current.connectFour
    if (activeMatch?.moveCount > 0 && !activeMatch.winnerUid && activeMatch.moveCount < 42) {
      throw new Error('Finish this match before changing your token.')
    }
    const preferences = getConnectFourTokenPreferences(current, playerUids)
    const partnerUid = playerUids.find((uid) => uid !== playerUid)
    if (preferences[partnerUid] === tokenId) throw new Error('You both chose that token. Ask your person to choose another one, or pick a different token.')
    const connectFourTokenPreferences = { ...preferences, [playerUid]: tokenId }
    const payload = { connectFourTokenPreferences, updatedAt: serverTimestamp() }
    if (snapshot.exists()) transaction.update(ref, payload)
    else {
      const createPayload = { ...current, ...payload }
      delete createPayload.id
      transaction.set(ref, createPayload)
    }
    return connectFourTokenPreferences
  })
}

export async function startNewConnectFourMatch(db, coupleId, playerUid) {
  await ensureCoupleProgress(db, coupleId)
  const ref = doc(db, 'coupleProgress', coupleId)
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    const coupleSnapshot = await transaction.get(doc(db, 'couples', coupleId))
    if (!snapshot.exists()) throw new Error('The shared game progress is still loading.')
    const current = { id: snapshot.id, ...snapshot.data() }
    const orderedPlayers = coupleSnapshot.exists() ? coupleSnapshot.data().playerIds || [] : []
    if (!orderedPlayers.includes(playerUid) || orderedPlayers.length !== 2) throw new Error('You are not part of this game.')
    const previous = current.connectFour
    if (!previous?.winnerUid && previous?.moveCount < 42) {
      if (previous?.moveCount === 0) return previous
      throw new Error('Finish the current match before starting another.')
    }
    const previousStarter = previous?.starterUid || orderedPlayers[0]
    const starterUid = previousStarter === orderedPlayers[0] ? orderedPlayers[1] : orderedPlayers[0]
    const connectFour = createConnectFourState(orderedPlayers, starterUid)
    transaction.update(ref, { connectFour, updatedAt: serverTimestamp() })
    return connectFour
  })
}

async function transactProgress(db, coupleId, mutate) {
  await ensureCoupleProgress(db, coupleId)
  const ref = doc(db, 'coupleProgress', coupleId)

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    const current = snapshot.exists()
      ? { id: snapshot.id, ...snapshot.data() }
      : { ...buildDefaultProgress(coupleId), id: coupleId }

    const { events = [], progress: next, deletedFields = [], ...rest } = mutate(current) || {}
    const existed = snapshot.exists()

    const payload = {
      ...next,
      coupleId,
      createdAt: current.createdAt || serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
    delete payload.id
    for (const field of deletedFields) {
      payload[field] = deleteField()
    }

    if (existed) {
      transaction.update(ref, payload)
    } else {
      transaction.set(ref, payload)
    }

    return { events, progress: { id: coupleId, ...payload }, ...rest }
  })
}

export async function recordNightComplete(
  db,
  coupleId,
  { buildEntries = () => [], dateStr, heartsEarned, sessionId, stats, players = [] },
) {
  await ensureCoupleProgress(db, coupleId)
  const progressRef = doc(db, 'coupleProgress', coupleId)

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(progressRef)
    const current = snapshot.exists()
      ? { id: snapshot.id, ...snapshot.data() }
      : { ...buildDefaultProgress(coupleId), id: coupleId }

    // Idempotency: a retried or second-phone finale for the same session is a
    // no-op, so a night can never be banked twice.
    if (sessionId && current.lastBankedSessionId === sessionId) {
      return { alreadyRecorded: true, events: [], progress: current }
    }

    const { events = [], progress: next } =
      applyNightComplete(current, { dateStr, heartsEarned, stats }) || {}

    const payload = {
      ...next,
      coupleId,
      createdAt: current.createdAt || serverTimestamp(),
      lastBankedSessionId: sessionId || null,
      updatedAt: serverTimestamp(),
    }
    delete payload.id

    if (snapshot.exists()) {
      transaction.update(progressRef, payload)
    } else {
      transaction.set(progressRef, payload)
    }

    if (players.length === 2) {
      for (const event of events.filter((item) => item.type === 'milestone')) {
        transaction.set(doc(db, 'pairingMoments', momentId(coupleId, 'night', event.nights)), momentPayload({ id: coupleId, players }, 'night', event.nights))
      }
    }

    // Milestone and trophy journal entries ride in the same transaction, with
    // deterministic ids, so a retry can never duplicate them.
    if (sessionId) {
      const entries = (buildEntries(events) || []).filter(Boolean)
      entries.forEach((entry, index) => {
        transaction.set(
          doc(collection(db, 'journalEntries'), `${sessionId}-progress-${index}`),
          {
            ...entry,
            createdAt: serverTimestamp(),
            sessionId,
          },
        )
      })
    }

    return {
      alreadyRecorded: false,
      events,
      progress: { id: coupleId, ...payload },
    }
  })
}

export async function unlockThemeWithHearts(db, coupleId, themeId) {
  const theme = UNLOCKABLE_THEMES.find((entry) => entry.id === themeId)

  if (!theme) {
    throw new Error('That theme is not unlockable.')
  }

  const { events, progress } = await transactProgress(db, coupleId, (current) => {
    const next = {
      ...current,
      trophies: [...(current.trophies || [])],
      unlockedThemes: [...(current.unlockedThemes || [])],
    }
    const localEvents = []

    if (next.unlockedThemes.includes(themeId)) {
      return { events: localEvents, progress: next }
    }

    if (spendableHearts(next) < theme.cost) {
      throw new Error(`You need ${theme.cost} hearts to unlock ${theme.label}.`)
    }

    next.heartsSpent = (next.heartsSpent || 0) + theme.cost
    next.unlockedThemes = [...next.unlockedThemes, themeId]
    next.selectedTheme = themeId
    awardTrophy(next, localEvents, 'theme-collector')

    return { events: localEvents, progress: next }
  })

  return { events, progress }
}

export async function selectTheme(db, coupleId, themeId) {
  // null = auto: the board rotates its look each round. The field is deleted
  // (not nulled) because the security rules only accept a bounded string.
  if (themeId !== null) {
    const allIds = [
      ...BASE_THEME_CARDS.map((entry) => entry.id),
      ...UNLOCKABLE_THEMES.map((entry) => entry.id),
    ]

    if (!allIds.includes(themeId)) {
      throw new Error('Unknown theme.')
    }
  }

  const { progress } = await transactProgress(db, coupleId, (current) => {
    if (
      UNLOCKABLE_THEMES.some((entry) => entry.id === themeId) &&
      !(current.unlockedThemes || []).includes(themeId)
    ) {
      throw new Error('Unlock that theme with hearts first.')
    }

    if (themeId === null) {
      return { deletedFields: ['selectedTheme'], events: [], progress: { ...current } }
    }

    return { events: [], progress: { ...current, selectedTheme: themeId } }
  })

  return progress
}

export async function grantKoupon(db, coupleId, random = Math.random) {
  const { granted, progress } = await transactProgress(db, coupleId, (current) => {
    const pick = pickKouponForGrant(current, random)

    if (!pick) {
      return { events: [], granted: null, progress: current }
    }

    const record = buildKouponRecord(pick, random)

    return {
      events: [{ koupon: pick.label, type: 'koupon-granted' }],
      granted: record,
      progress: {
        ...current,
        koupons: [...(current.koupons || []), record],
      },
    }
  })

  return { granted, progress }
}

export async function redeemKoupon(db, coupleId, kouponId) {
  const { progress, redeemed } = await transactProgress(db, coupleId, (current) => {
    let redeemed = false
    const koupons = (current.koupons || []).map((koupon) => {
      if (koupon.id === kouponId && koupon.status === 'active') {
        redeemed = true
        return { ...koupon, redeemedAt: Timestamp.now(), status: 'redeemed' }
      }
      return koupon
    })

    return { events: [], progress: { ...current, koupons }, redeemed }
  })

  return { progress, redeemed }
}

export async function fulfillKoupon(db, coupleId, kouponId) {
  const { events, progress } = await transactProgress(db, coupleId, (current) => {
    let fulfilled = false
    const koupons = (current.koupons || []).map((koupon) => {
      if (koupon.id === kouponId && koupon.status === 'redeemed') {
        fulfilled = true
        return { ...koupon, fulfilledAt: Timestamp.now(), status: 'fulfilled' }
      }

      return koupon
    })

    const next = {
      ...current,
      koupons,
      lifetimeHearts: (current.lifetimeHearts || 0) + (fulfilled ? 4 : 0),
      trophies: [...(current.trophies || [])],
    }
    const localEvents = []

    if (fulfilled) {
      next.companion = { ...next.companion }
      next.companion.heartsFed = (next.companion.heartsFed || 0) + 4
      next.companion.stage = companionStageForHearts(next.companion.heartsFed)
      awardTrophy(next, localEvents, 'koupon-giver')
    }

    return { events: localEvents, progress: next }
  })

  return { events, progress }
}

export async function waterFlower(db, coupleId, { dateStr, uid }) {
  const { events, progress } = await transactProgress(db, coupleId, (current) => {
    const { events: localEvents, progress: next } = applyWater(current, { dateStr, uid })
    return { events: localEvents, progress: next }
  })

  return { events, progress }
}

export async function pickFlower(db, coupleId) {
  const { events, progress } = await transactProgress(db, coupleId, collectBloom)
  return { events, progress }
}

export async function addBridgePiece(db, coupleId, { piece, uid }) {
  const { events, progress } = await transactProgress(db, coupleId, (current) => {
    const { events: localEvents, progress: next } = applyBridgePiece(current, { piece, uid })
    return { events: localEvents, progress: next }
  })

  return { events, progress }
}

export async function renameCompanion(db, coupleId, name) {
  const trimmed = name.trim().slice(0, 40)

  if (!trimmed) {
    throw new Error('Give your companion a name first.')
  }

  const { progress } = await transactProgress(db, coupleId, (current) => ({
    events: [],
    progress: {
      ...current,
      companion: { ...current.companion, name: trimmed },
    },
  }))

  return progress
}

export async function setAnniversary(db, coupleId, dateStr) {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dateStr)) {
    throw new Error('Use a YYYY-MM-DD date.')
  }

  const { progress } = await transactProgress(db, coupleId, (current) => ({
    events: [],
    progress: { ...current, anniversary: dateStr },
  }))

  return progress
}

export async function sendNudge(db, coupleId, { byName, byUid }) {
  await ensureCoupleProgress(db, coupleId)
  const ref = doc(db, 'coupleProgress', coupleId)

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)
    const current = snapshot.exists()
      ? { id: snapshot.id, ...snapshot.data() }
      : { ...buildDefaultProgress(coupleId), id: coupleId }

    // Cooldown keeps the nudge a love tap, not a nag.
    const lastAt = current.nudge?.at?.toDate?.()?.getTime?.()
    if (lastAt && Date.now() - lastAt < NUDGE_COOLDOWN_MS) {
      return { retryAfterMs: NUDGE_COOLDOWN_MS - (Date.now() - lastAt), sent: false }
    }

    const payload = {
      ...current,
      coupleId,
      createdAt: current.createdAt || serverTimestamp(),
      nudge: {
        at: serverTimestamp(),
        byName: byName.trim().slice(0, 60),
        byUid,
      },
      updatedAt: serverTimestamp(),
    }
    delete payload.id

    if (snapshot.exists()) {
      transaction.update(ref, payload)
    } else {
      transaction.set(ref, payload)
    }

    return { retryAfterMs: 0, sent: true }
  })
}

export async function clearNudge(db, coupleId) {
  const ref = doc(db, 'coupleProgress', coupleId)

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)

    if (!snapshot.exists()) {
      return
    }

    transaction.update(ref, { nudge: null, updatedAt: serverTimestamp() })
  })
}

export function nextAnniversaryCountdown(anniversary, now = new Date()) {
  if (!anniversary) {
    return null
  }

  const [, month, day] = anniversary.split('-').map(Number)
  const thisYear = new Date(now.getFullYear(), month - 1, day)
  const target = thisYear < now
    ? new Date(now.getFullYear() + 1, month - 1, day)
    : thisYear
  const days = Math.round((target - now) / 86400000)

  return { days, label: target.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }) }
}

function isoOrNull(value) {
  try {
    const time = value?.toDate?.()?.getTime?.()
    return typeof time === 'number' ? new Date(time).toISOString() : null
  } catch {
    return null
  }
}

function sanitizeExportValue(value) {
  if (value === null || value === undefined) {
    return value
  }

  if (typeof value?.toDate === 'function') {
    return isoOrNull(value)
  }

  if (Array.isArray(value)) {
    return value.map(sanitizeExportValue)
  }

  if (typeof value === 'object') {
    // Firestore internals (server-timestamp sentinels, etc.) are class
    // instances — only plain objects survive the export.
    const proto = Object.getPrototypeOf(value)
    if (proto !== Object.prototype && proto !== null) {
      return null
    }

    const out = {}
    for (const [key, item] of Object.entries(value)) {
      out[key] = sanitizeExportValue(item)
    }
    return out
  }

  return value
}

function sanitizeJournalEntryForExport(entry) {
  return {
    createdAt: isoOrNull(entry.createdAt),
    id: entry.id || null,
    payload: sanitizeExportValue(entry.payload),
    sessionId: entry.sessionId || null,
    summary: entry.summary ?? null,
    text: entry.text ?? null,
    title: entry.title ?? null,
    type: entry.type || null,
    vibe: entry.vibe || null,
  }
}

/**
 * Trust feature: the couple's whole story as one JSON file — every journal
 * entry plus the shared progression record. Reads are participant-scoped in
 * the security rules, so this only ever returns your own couple's data.
 */
export async function fetchCoupleJournalExport(db, coupleId, { limitCount = 2000 } = {}) {
  const snapshot = await getDocs(
    query(
      collection(db, 'journalEntries'),
      where('coupleId', '==', coupleId),
      limit(limitCount),
    ),
  )

  const entries = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
  entries.sort((a, b) => {
    const aTime = a.createdAt?.toDate?.()?.getTime?.() || 0
    const bTime = b.createdAt?.toDate?.()?.getTime?.() || 0
    return bTime - aTime
  })

  return entries.map(sanitizeJournalEntryForExport)
}
