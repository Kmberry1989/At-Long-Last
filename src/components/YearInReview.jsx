import {
  FLOWER_STAGES,
  resolveFlower,
} from '../features/couple/progressService.js'

/**
 * "Recap" — the relationship Wrapped. Aggregates the couple's
 * journal entries and shared progression record into a warm stat recap.
 * Pure and unit-tested. Vault owns the interactive recap presentation.
 */
export function buildYearRecap(entries = [], progress = {}) {
  const now = new Date()
  const yearStart = new Date(now.getFullYear(), 0, 1)

  const dated = entries.filter((entry) => entry?.createdAt)
  const thisYear = dated.filter((entry) => new Date(entry.createdAt) >= yearStart)
  const sessionsThisYear = new Set(
    thisYear.map((entry) => entry.sessionId).filter(Boolean),
  ).size

  const duels = entries.filter((entry) => entry?.type === 'duel')
  const wavelengthScores = duels
    .map((entry) => entry?.payload?.wavelength?.matches)
    .filter((matches) => typeof matches === 'number')

  const vibeCounts = {}
  entries.forEach((entry) => {
    if (entry?.vibe) {
      vibeCounts[entry.vibe] = (vibeCounts[entry.vibe] || 0) + 1
    }
  })
  const topVibe =
    Object.entries(vibeCounts).sort((left, right) => right[1] - left[1])[0]?.[0] || null

  const koupons = progress.koupons || []
  const promisesFulfilled = koupons.filter((koupon) => koupon.status === 'fulfilled').length

  const flowerStage =
    FLOWER_STAGES[resolveFlower(progress).stage] || FLOWER_STAGES[0]

  return {
    bestWavelength:
      wavelengthScores.length > 0 ? Math.max(...wavelengthScores) : null,
    flowerStageLabel: flowerStage.label,
    duelsPlayed: duels.length,
    hearts: progress.lifetimeHearts || 0,
    nights: progress.lifetimeNights || 0,
    nightsThisYear: sessionsThisYear,
    promisesFulfilled,
    streak: progress.streakCount || 0,
    themesUnlocked: (progress.unlockedThemes || []).length,
    topVibe,
    trophies: (progress.trophies || []).length,
  }
}
