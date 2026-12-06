import { buildFinalSummary } from './sessionLogic.js'
import { MOOD_OPTIONS } from './sessionLogic.js'
import {
  WAVELENGTH_DUEL_ID,
  getWavelengthOptionLabel,
  getWavelengthPromptsForSession,
  scoreWavelengthDuel,
  wavelengthVerdict,
} from './wavelengthDuelData.js'
import { TROPHIES } from '../couple/progressService.js'
import { compareStarMapRankings, decodeStarMapRanking } from './starMapData.js'
import { getLetterpressPrompt, getLetterpressWords, weaveLetterpressWords } from './letterpressData.js'
import { getGratitudePrompt } from './gratitudeData.js'
import { PORTRAIT_GUIDE_CUES } from './portraitPanic.js'

export function getScrapbookMomentCount(entries = []) {
  return entries.filter((entry) => entry?.type !== 'finale').length
}

function getFirstImageDataUrl(results = {}) {
  return Object.values(results).find((result) => result?.dataUrl)?.dataUrl ?? null
}

export function buildActivityJournalEntry({ coupleId, result, sessionId }) {
  if (!result) {
    return null
  }

  return {
    coupleId,
    openAt: result.openAt ?? null,
    payload: result.payload,
    sessionId,
    summary: result.summary,
    text: result.text ?? result.summary,
    title: result.title,
    type: result.type,
    vibe: result.vibe,
  }
}

export function buildSkippedActivityJournalEntry({
  activity,
  coupleId,
  sessionId,
  usedPocketLoveNote = false,
}) {
  if (!activity) {
    return null
  }

  return {
    coupleId,
    payload: {
      originalType: activity.type,
      prompt: activity.state?.prompt || null,
      skipped: true,
    },
    sessionId,
    summary: usedPocketLoveNote
      ? `${activity.label} got passed, and Pocket Love Note kept a tiny trace of it.`
      : `${activity.label} was passed this time.`,
    text: activity.state?.prompt
      ? `Passed on: ${activity.state.prompt}`
      : 'Passed this time.',
    title: usedPocketLoveNote
      ? `${activity.label} (Saved Anyway)`
      : `${activity.label} (Passed)`,
    type: 'activity-pass',
    vibe: activity.vibe,
  }
}

function formatVibeVote(vote = {}) {
  return [
    `Tender ${Math.round((vote.tender || 0) * 100)}%`,
    `Playful ${Math.round((vote.playful || 0) * 100)}%`,
    `Spicy ${Math.round((vote.spicy || 0) * 100)}%`,
  ].join(' · ')
}

export function buildVibeSetupJournalEntry({
  coupleId,
  moodVotes,
  players,
  sessionId,
  vibeVotes,
  vibeWeights,
}) {
  if (!players?.length || !vibeVotes || !vibeWeights) {
    return null
  }

  const leadingVibe = Object.entries(vibeWeights)
    .sort(([, left], [, right]) => right - left)[0]?.[0] || 'tender'
  const moodLabels = (players || [])
    .map((player) => {
      const moodId = moodVotes?.[player.uid]
      const option = MOOD_OPTIONS.find((entry) => entry.id === moodId)
      return option ? `${option.emoji} ${option.label}` : null
    })
    .filter(Boolean)
  const text = players
    .map((player) => `${player.displayName}: ${formatVibeVote(vibeVotes[player.uid])}`)
    .join('\n')

  return {
    coupleId,
    payload: {
      moods: moodVotes || {},
      players: players.map((player) => ({
        displayName: player.displayName,
        uid: player.uid,
      })),
      vibeVotes,
      vibeWeights,
    },
    sessionId,
    summary: moodLabels.length
      ? `You arrived feeling ${moodLabels.join(' + ')} and set the tone for this night.`
      : 'You both set the tone for this night.',
    text,
    title: 'Tonight’s Vibe',
    type: 'vibe-setup',
    vibe: leadingVibe,
  }
}

export function buildDuelJournalEntry({
  coupleId,
  duel,
  duelResults,
  heartBonus,
  outcome,
  players,
  session,
  sessionId,
}) {
  if (!duel || !outcome) {
    return null
  }

  const imageDataUrl = getFirstImageDataUrl(duelResults)
  const highlights = Object.entries(duelResults)
    .map(([uid, result]) => {
      const player = players.find((entry) => entry.uid === uid)
      return `${player?.displayName ?? 'Player'}: ${result.highlight}`
    })
    .join('\n')

  const isWavelength =
    duel.id === WAVELENGTH_DUEL_ID &&
    (outcome.status === 'shared' || outcome.status === 'resolved')
  const wavelengthPrompts = isWavelength ? getWavelengthPromptsForSession(session) : null
  const wavelength = isWavelength
    ? scoreWavelengthDuel(
        duelResults?.[players[0]?.uid],
        duelResults?.[players[1]?.uid],
        wavelengthPrompts,
      )
    : null
  const isStarMap = duel.id === 'constellation-home'
  const starMapRankings = isStarMap
    ? players.map((player) => decodeStarMapRanking(duelResults?.[player.uid]?.excerpt))
    : []
  const starMapMatches = isStarMap
    ? compareStarMapRankings(starMapRankings[0] || [], starMapRankings[1] || [])
    : null
  const isLetterpress = duel.id === 'letterpress-one-word'
  const letterpressSentence = isLetterpress
    ? weaveLetterpressWords(
        getLetterpressWords(duelResults?.[players[0]?.uid]?.excerpt),
        getLetterpressWords(duelResults?.[players[1]?.uid]?.excerpt),
      )
    : ''
  const isOurNextLine = duel.id === 'our-next-line'
  const nextLineWords = isOurNextLine
    ? players.map(player => String(duelResults?.[player.uid]?.excerpt || '').trim().split(/\s+/).filter(Boolean).slice(0, 8))
    : []
  const nextLineText = isOurNextLine && nextLineWords.length === 2
    ? weaveLetterpressWords(nextLineWords[0], nextLineWords[1])
    : null
  const isLoveInTheBlanks = duel.id === 'love-in-the-blanks'
  const isGratitude = duel.id === 'gratitude-duel'
  const gratitudePrompt = isGratitude
    ? getGratitudePrompt(duel.prompts, session?.id || '', session?.round || 1)
    : ''

  let summary
  let awardedHeartBonus = heartBonus
  if (outcome.status === 'shared') {
    summary = wavelength
      ? `Wavelength: ${wavelength.matches}/${wavelength.total} on the same wavelength — ${wavelengthVerdict(wavelength.matches).toLowerCase()} You banked ${heartBonus} shared hearts.`
      : isStarMap
        ? `You ranked ${starMapMatches}/5 values in the same order and banked ${heartBonus} shared hearts.`
        : isLetterpress
          ? `You wove a sentence together and banked ${heartBonus} shared hearts.`
          : isOurNextLine
            ? `You wrote a new line together and banked ${heartBonus} shared hearts.`
          : isLoveInTheBlanks
            ? `You made two little stories and banked ${heartBonus} shared hearts.`
          : isGratitude
            ? `You shared an appreciation and banked ${heartBonus} shared hearts.`
        : `You both landed ${duel.label} and banked ${heartBonus} shared hearts.`
  } else if (outcome.status === 'noContest') {
    summary = `You both passed ${duel.label}. No hearts were added, but the choice was saved.`
    awardedHeartBonus = 0
  } else if (outcome.status === 'repick') {
    summary = `${duel.label} was passed, so you picked another duel.`
    awardedHeartBonus = 0
  } else {
    const winner = players[outcome.winnerIndex]
    summary = `${winner?.displayName || 'One player'} won ${duel.label} and banked ${heartBonus} shared hearts.`
  }

  const wavelengthText = wavelength
    ? [
        `${wavelength.matches}/${wavelength.total} on the same wavelength. ${wavelengthVerdict(wavelength.matches)}`,
        ...wavelength.rows.map((row, index) => {
          const nameOne = players[0]?.displayName ?? 'Player 1'
          const nameTwo = players[1]?.displayName ?? 'Player 2'
          const oneMark = row.oneHit ? '✓' : '✗'
          const twoMark = row.twoHit ? '✓' : '✗'
          return [
            `${index + 1}. ${row.prompt.text}`,
            `   ${nameOne} said “${getWavelengthOptionLabel(index, row.oneAnswer, wavelengthPrompts)}”, guessed “${getWavelengthOptionLabel(index, row.oneGuess, wavelengthPrompts)}” ${oneMark}`,
            `   ${nameTwo} said “${getWavelengthOptionLabel(index, row.twoAnswer, wavelengthPrompts)}”, guessed “${getWavelengthOptionLabel(index, row.twoGuess, wavelengthPrompts)}” ${twoMark}`,
          ].join('\n')
        }),
      ].join('\n')
    : null
  const starMapText = isStarMap && starMapRankings.length === 2 && starMapRankings.every((ranking) => ranking.length === 5)
    ? [
        `${players[0]?.displayName ?? 'Player 1'} and ${players[1]?.displayName ?? 'Player 2'} ranked these values:`,
        ...Array.from({ length: 5 }, (_, index) => {
          const first = starMapRankings[0][index].label
          const second = starMapRankings[1][index].label
          return `${index + 1}. ${first}${first === second ? ' · same' : ` · ${second}`}`
        }),
      ].join('\n')
    : null
  const letterpressText = isLetterpress && letterpressSentence
    ? `${getLetterpressPrompt(session?.id || '', session?.round || 1)}\n\n${letterpressSentence}`
    : null
  const ourNextLineText = nextLineText
    ? `Our Next Line\n\n${nextLineText}`
    : null
  const loveInTheBlanksText = isLoveInTheBlanks
    ? players.map(player => {
        try {
          const story = JSON.parse(duelResults?.[player.uid]?.excerpt || '{}')
          return `${player.displayName ?? 'Player'} — ${story.title || 'Your little story'}\n${story.text || ''}`
        } catch {
          return `${player.displayName ?? 'Player'}: ${duelResults?.[player.uid]?.excerpt || ''}`
        }
      }).join('\n\n')
    : null
  const gratitudeText = isGratitude
    ? [
        gratitudePrompt,
        ...players.map((player) => `${player.displayName ?? 'Player'}: ${duelResults?.[player.uid]?.excerpt || ''}`),
      ].join('\n\n')
    : null
  const isPortraitPanic = duel.id === 'portrait-panic-directed'
  const portraitPanicText = isPortraitPanic
    ? players.map((player) => {
        const labels = (duelResults?.[player.uid]?.guidedBy || [])
          .map((id) => PORTRAIT_GUIDE_CUES.find((cue) => cue.id === id)?.label)
          .filter(Boolean)
        return `${player.displayName ?? 'Player'} drew from: ${labels.join(', ') || 'partner cues'}`
      }).join('\n')
    : null

  return {
    coupleId,
    payload: {
      duelId: duel.id,
      heartBonus: awardedHeartBonus,
      imageDataUrl,
      outcomeStatus: outcome.status,
      results: duelResults,
      ...(outcome.status === 'resolved' && Number.isInteger(outcome.winnerIndex) && players.length === 2
        ? {
            winnerUid: players[outcome.winnerIndex]?.uid || null,
            winnerName: players[outcome.winnerIndex]?.displayName || `Player ${outcome.winnerIndex + 1}`,
            loserUid: players[1 - outcome.winnerIndex]?.uid || null,
            loserName: players[1 - outcome.winnerIndex]?.displayName || `Player ${2 - outcome.winnerIndex}`,
          }
        : {}),
      ...(wavelength ? { wavelength: { matches: wavelength.matches, total: wavelength.total } } : {}),
      ...(starMapMatches !== null ? { starMap: { sameRankCount: starMapMatches, total: 5 } } : {}),
      ...(isLetterpress && letterpressSentence ? { letterpress: { sentence: letterpressSentence } } : {}),
      ...(isGratitude ? { gratitude: { prompt: gratitudePrompt } } : {}),
    },
    sessionId,
    summary,
    text: wavelengthText || starMapText || letterpressText || ourNextLineText || loveInTheBlanksText || gratitudeText || portraitPanicText || highlights || summary,
    title: duel.label,
    type: 'duel',
    vibe: duel.vibe,
  }
}

export function summarizeScrapbookRecord(entries = [], players = []) {
  const record = new Map()
  const names = new Map()
  for (const player of players) {
    if (player.uid && player.displayName) names.set(player.uid, player.displayName)
  }
  for (const entry of entries) {
    const payload = entry?.payload
    for (const player of Array.isArray(payload?.players) ? payload.players : []) {
      if (player.uid && player.displayName) names.set(player.uid, player.displayName)
    }
    if (entry?.type !== 'duel' || payload?.outcomeStatus !== 'resolved') continue
    if (payload.winnerUid && payload.winnerName) names.set(payload.winnerUid, payload.winnerName)
    if (payload.loserUid && payload.loserName) names.set(payload.loserUid, payload.loserName)
  }
  for (const entry of entries) {
    const payload = entry?.payload
    const isDuelWin = entry?.type === 'duel' && payload?.outcomeStatus === 'resolved'
    const isNightRace = entry?.type === 'trophy' && ['lap', 'progress'].includes(payload?.method)
    if (!isDuelWin && !isNightRace) continue
    for (const [field, result] of [['winner', 'wins'], ['loser', 'losses']]) {
      const uid = payload[`${field}Uid`]
      if (!uid) continue
      const stats = record.get(uid) || { uid, name: payload[`${field}Name`] || names.get(uid) || 'Player', wins: 0, losses: 0 }
      if (payload[`${field}Name`]) stats.name = payload[`${field}Name`]
      stats[result] += 1
      record.set(uid, stats)
    }
  }
  return [...record.values()]
}

export function buildMilestoneJournalEntry({ coupleId, nights, sessionId }) {
  return {
    coupleId,
    payload: { nights },
    sessionId,
    summary: `Night ${nights} together.`,
    text: `Night ${nights} of game nights together. Same team, new memories.`,
    title: `Night ${nights} Together`,
    type: 'milestone',
    vibe: 'tender',
  }
}

export function buildAnniversaryJournalEntry({ bonusHearts, coupleId, sessionId }) {
  return {
    coupleId,
    payload: { bonusHearts },
    sessionId,
    summary: 'Anniversary night.',
    text: `You played on your anniversary — ${bonusHearts} bonus hearts, with love.`,
    title: 'Anniversary Night 💍',
    type: 'milestone',
    vibe: 'tender',
  }
}

export function buildPromiseGrantedJournalEntry({ coupleId, detail, label, sessionId }) {
  return {
    coupleId,
    payload: { detail: detail || '', label },
    sessionId,
    summary: `A new pinky swear: ${label}.`,
    text: `The deck dealt a new pinky swear: ${label}${detail ? ` — ${detail}` : ''} It is waiting in your pinky swear wallet.`,
    title: 'A New Pinky Swear 💌',
    type: 'journal',
    vibe: 'tender',
  }
}

export function buildFreezeUsedJournalEntry({ coupleId, sessionId, streakCount }) {
  const streakLabel = streakCount > 0 ? `${streakCount}-night` : 'date-night'
  return {
    coupleId,
    payload: { streakCount: streakCount || 0 },
    sessionId,
    summary: 'A freeze token kept your streak warm.',
    text: `Life got in the way and a freeze token kept your ${streakLabel} streak warm — no guilt, that is what it is for. Welcome-back ritual: each share one high and one low from the days you missed. Two minutes, no fixing, just listening.`,
    title: 'Streak Kept Warm ❄️',
    type: 'milestone',
    vibe: 'tender',
  }
}

export function buildFreezeEarnedJournalEntry({ coupleId, sessionId }) {
  return {
    coupleId,
    payload: {},
    sessionId,
    summary: 'You earned a freeze token.',
    text: 'Seven nights together earned you a freeze token. It will quietly protect your streak the next time life gets busy.',
    title: 'Freeze Token Earned ❄️',
    type: 'milestone',
    vibe: 'tender',
  }
}

export function buildTrophyJournalEntry({ coupleId, sessionId, trophyId }) {
  const trophy = TROPHIES.find((entry) => entry.id === trophyId)

  if (!trophy) {
    return null
  }

  return {
    coupleId,
    payload: { trophyId },
    sessionId,
    summary: trophy.detail,
    text: `Trophy earned: ${trophy.label}. ${trophy.detail}`,
    title: `🏆 ${trophy.label}`,
    type: 'trophy',
    vibe: 'playful',
  }
}

export function buildProgressJournalEntries({ coupleId, events, sessionId }) {
  return (events || [])
    .map((event) => {
      if (event.type === 'milestone') {
        return buildMilestoneJournalEntry({ coupleId, nights: event.nights, sessionId })
      }

      if (event.type === 'trophy') {
        return buildTrophyJournalEntry({ coupleId, sessionId, trophyId: event.trophyId })
      }

      if (event.type === 'freeze-used') {
        return buildFreezeUsedJournalEntry({
          coupleId,
          sessionId,
          streakCount: event.streakCount,
        })
      }

      if (event.type === 'freeze-earned') {
        return buildFreezeEarnedJournalEntry({ coupleId, sessionId })
      }

      return null
    })
    .filter(Boolean)
}

export function buildFinaleJournalEntry({ coupleId, journalEntries, session, sessionId, boardRoute }) {
  const summary = buildFinalSummary(session, journalEntries)
  if (typeof boardRoute === 'string') summary.boardRoute = boardRoute
  return {
    coupleId,
    payload: summary,
    sessionId,
    summary: summary.vibes,
    text: `${summary.presetLabel}, ${summary.keepsakeCount} keepsakes, ${summary.journalCount} journal beats, ${summary.hearts} hearts left, ${summary.completedGoalCount}/${summary.goalCount} goals hit, ${summary.completedSpotlightCount} spotlights cleared, ${summary.momentumUnlockedCount} momentum bonuses armed.`,
    title: 'Night Closed Out',
    type: 'finale',
    vibe: session.vibeWeights?.spicy >= 0.5 ? 'spicy' : session.vibeWeights?.playful >= 0.34 ? 'playful' : 'tender',
  }
}
