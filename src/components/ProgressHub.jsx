import { BrandText } from './BrandIcon.jsx'
import { Suspense, lazy, useEffect, useState } from 'react'
import { useAudio } from '../audio/AudioProvider.jsx'
import { useCouple } from '../features/couple/CoupleProvider.jsx'
import { useFirebaseApp } from '../features/couple/FirebaseAppContext.jsx'
import {
  BASE_THEME_CARDS,
  BRIDGE_SECTIONS,
  FLOWER_STAGES,
  NUDGE_COOLDOWN_MS,
  TROPHIES,
  UNLOCKABLE_THEMES,
  fetchCoupleJournalExport,
  localDateStr,
  nextAnniversaryCountdown,
  activeFlowerSpecies,
  resolveBridge,
  resolveFlower,
  spendableHearts,
} from '../features/couple/progressService.js'
import { getFlowerSpecies } from '../flower/flowerSpecies.js'
import { saveThemeVote, subscribePieceStyles } from '../features/couple/portraitService.js'

const FlowerScene = lazy(() => import('../flower/FlowerScene.jsx').then((module) => ({ default: module.FlowerScene })))

function timeAgo(timestamp) {
  if (!timestamp?.toDate) {
    return ''
  }

  const seconds = Math.max(1, Math.floor((Date.now() - timestamp.toDate().getTime()) / 1000))

  if (seconds < 60) {
    return 'just now'
  }

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) {
    return `${minutes}m ago`
  }

  const hours = Math.floor(minutes / 60)
  if (hours < 24) {
    return `${hours}h ago`
  }

  return `${Math.floor(hours / 24)}d ago`
}

function StreakRow() {
  const { clearNudge, progress, sendNudge } = useCouple()
  const { userId } = useFirebaseApp()
  const [nudging, setNudging] = useState(false)
  const [nudgeNote, setNudgeNote] = useState('')
  const nudge = progress?.nudge
  const incomingNudge = nudge && nudge.byUid !== userId
  const myLastNudgeAt = !incomingNudge && nudge?.at?.toDate?.()?.getTime?.()
  const coolingDown = Boolean(myLastNudgeAt && Date.now() - myLastNudgeAt < NUDGE_COOLDOWN_MS)

  async function handleNudge() {
    if (nudging || coolingDown) {
      return
    }
    setNudging(true)
    setNudgeNote('')
    try {
      const result = await sendNudge()
      if (result && result.sent === false) {
        const hours = Math.max(1, Math.ceil((result.retryAfterMs || 0) / 3600000))
        setNudgeNote(`Try again in ~${hours}h.`)
      }
    } finally {
      setNudging(false)
    }
  }

  return (
    <div className="progress-row streak-row">
      <div className="streak-flame" aria-label={`${progress?.streakCount || 0} night streak`}>
        <span aria-hidden="true"><BrandText text={"🔥"} /></span>
        <strong>{progress?.streakCount || 0}</strong>
      </div>
      {(progress?.freezeTokens || 0) > 0 && (
        <span className="freeze-chip"><BrandText text={"❄️ "} />{progress.freezeTokens}
        </span>
      )}
      <div className="nudge-zone">
        {incomingNudge ? (
          <div className="nudge-incoming-row">
            <p className="nudge-incoming">
              <strong>{nudge.byName}</strong> nudged you {timeAgo(nudge.at)}
            </p>
            <button className="secondary-link" onClick={clearNudge} type="button">
              Dismiss
            </button>
          </div>
        ) : (
          <>
            <button
              className="secondary-btn"
              disabled={coolingDown || nudging}
              onClick={handleNudge}
              type="button"
            >
              <BrandText text={coolingDown ? 'Nudged ✓' : nudging ? 'Sending…' : 'Nudge 💌'} />
            </button>
            {nudgeNote && <p className="support-copy">{nudgeNote}</p>}
          </>
        )}
      </div>
    </div>
  )
}

function HeartsRow() {
  const { progress } = useCouple()
  const spendable = spendableHearts(progress)

  return (
    <div className="progress-row hearts-row">
      <div className="love-tank-mini" aria-label={`${spendable} hearts to spend`}>
        <span aria-hidden="true"><BrandText text={"💗"} /></span>
        <strong>{spendable}</strong>
      </div>
      <span className="lifetime-chip">{progress?.lifetimeNights || 0} nights together</span>
    </div>
  )
}

function ThemePicker({ locked = false }) {
  const { couple, progress, unlockTheme } = useCouple()
  const { db, enabled, userId } = useFirebaseApp()
  const [unlockingId, setUnlockingId] = useState(null)
  const [votingId, setVotingId] = useState(null)
  const [profiles, setProfiles] = useState({})
  const [profilesLoaded, setProfilesLoaded] = useState(false)
  const [voteError, setVoteError] = useState('')
  const spendable = spendableHearts(progress)
  const unlocked = progress?.unlockedThemes || []
  const playerIds = couple?.playerIds || []
  const partnerUid = playerIds.find(uid => uid !== userId)
  const legacyVote = progress?.selectedTheme || null
  const hasExplicitVote = playerIds.some(uid => profiles[uid]?.themeVote)
  const myVote = profiles[userId]?.themeVote || (!hasExplicitVote ? legacyVote : null)
  const partnerVote = profiles[partnerUid]?.themeVote || (!hasExplicitVote ? legacyVote : null)
  const agreement = Boolean(myVote && partnerVote && myVote === partnerVote)
  const themeLabel = id => id === 'auto' ? 'Surprise us' : [...BASE_THEME_CARDS, ...UNLOCKABLE_THEMES].find(theme => theme.id === id)?.label || id

  useEffect(() => {
    if (!db || !enabled || !couple?.id) {
      setProfilesLoaded(true)
      return undefined
    }
    setProfilesLoaded(false)
    return subscribePieceStyles(db, couple.id, next => {
      setProfiles(next)
      setProfilesLoaded(true)
    }, () => setProfilesLoaded(true))
  }, [couple?.id, db, enabled])

  async function handleVote(themeId) {
    if (locked || votingId || !userId) return
    setVotingId(themeId)
    setVoteError('')
    try {
      if (db && enabled && couple?.id && partnerUid) {
        await saveThemeVote(db, couple.id, userId, partnerUid, themeId)
      } else {
        setProfiles(current => ({ ...current, [userId]: { ...current[userId], themeVote: themeId } }))
      }
    } catch (error) {
      setVoteError(error.message || 'Could not save your vote.')
    } finally {
      setVotingId(null)
    }
  }

  async function handleUnlock(theme) {
    setUnlockingId(theme.id)
    try {
      await unlockTheme(theme.id)
    } finally {
      setUnlockingId(null)
    }
  }

  return (
    <div className="progress-section">
      <h3>Themes</h3>
      <p className="theme-vote-status" role="status" aria-live="polite">
        {locked ? 'Theme locked for this night' : !profilesLoaded ? 'Loading votes…' : agreement ? `Together: ${themeLabel(myVote)}` : myVote ? `Your person: ${partnerVote ? themeLabel(partnerVote) : 'choosing'}` : partnerVote ? `Your person chose ${themeLabel(partnerVote)}` : 'Choose the same theme together'}
      </p>

      <div className="theme-grid">
        <button
          className={`theme-card${myVote === 'auto' ? ' selected' : ''}`}
          aria-pressed={myVote === 'auto'}
          disabled={locked || votingId !== null}
          onClick={() => handleVote('auto')}
          type="button"
        >
          <img alt="" className="theme-art" loading="lazy" src="/assets/themes/surprise-theme-question-mark.webp" />
          <span className="theme-name">Surprise us</span>

          {myVote === 'auto' && <span className="theme-check"><BrandText text={"✓"} /></span>}
        </button>
        {BASE_THEME_CARDS.map((theme) => (
          <button
            className={`theme-card${myVote === theme.id ? ' selected' : ''}`}
            key={theme.id}
            aria-pressed={myVote === theme.id}
            disabled={locked || votingId !== null}
            onClick={() => handleVote(theme.id)}
            type="button"
          >
            <img alt="" className="theme-art" loading="lazy" src={theme.art} />
            <span className="theme-name">{theme.label}</span>
            {myVote === theme.id && <span className="theme-check"><BrandText text={"✓"} /></span>}
          </button>
        ))}
        {UNLOCKABLE_THEMES.map((theme) => {
          const isUnlocked = unlocked.includes(theme.id)
          const affordable = spendable >= theme.cost

          return (
            <div
              className={`theme-card unlockable${myVote === theme.id ? ' selected' : ''}${isUnlocked ? '' : ' locked'}`}
              key={theme.id}
            >
              <img alt="" className="theme-art" loading="lazy" src={theme.art} />
              <span className="theme-name">{theme.label}</span>

              {isUnlocked ? (
                <button
                  className="secondary-btn"
                  aria-label={myVote === theme.id ? `Your vote: ${theme.label}` : `Vote for ${theme.label}`}
                  aria-pressed={myVote === theme.id}
                  disabled={locked || votingId !== null}
                  onClick={() => handleVote(theme.id)}
                  type="button"
                >
                  <BrandText text={votingId === theme.id ? '…' : myVote === theme.id ? '✓' : 'Vote'} />
                </button>
              ) : (
                <button
                  className="primary-btn"
                  disabled={!affordable || unlockingId === theme.id}
                  onClick={() => handleUnlock(theme)}
                  type="button"
                >
                  <BrandText text={unlockingId === theme.id ? 'Unlocking…' : `Unlock · 💗${theme.cost}`} />
                </button>
              )}
            </div>
          )
        })}
      </div>
      {voteError && <p className="error-copy" role="alert">{voteError}</p>}
    </div>
  )
}

function FlowerCard() {
  const { couple, pickFlower, progress, waterFlower } = useCouple()
  const { userId } = useFirebaseApp()
  const { playAction, playSuccess } = useAudio()
  const [watering, setWatering] = useState(false)
  const [picking, setPicking] = useState(false)
  const [note, setNote] = useState('')
  const [revealedId, setRevealedId] = useState(null)
  const flower = resolveFlower(progress)
  const activeSpecies = activeFlowerSpecies(flower)
  const stage = FLOWER_STAGES[flower.stage] || FLOWER_STAGES[0]
  const nextStage = FLOWER_STAGES[flower.stage + 1]
  const iWatered = (flower.wateredBy || []).includes(userId)
  const partnerWatered = (flower.wateredBy || []).some((waterer) => waterer !== userId)
  const partnerName =
    couple?.players?.find((player) => player.uid !== userId)?.displayName || 'Your partner'
  const waitingOnPartnerNote = 'Watered. It grows once your partner waters today too.'
  const bothWateredNote = 'You both watered today — it grew a little.'
  const visibleNote = note === waitingOnPartnerNote && iWatered && partnerWatered ? bothWateredNote : note

  async function handleWater() {
    if (watering || iWatered) {
      return
    }
    setWatering(true)
    setNote('')
    try {
      playAction?.()
      const result = await waterFlower()
      const event = result?.events?.find((entry) => entry.type === 'flower-watered')
      if (event?.grew) {
        playSuccess?.()
        setNote(bothWateredNote)
      } else {
        setNote(waitingOnPartnerNote)
      }
    } finally {
      setWatering(false)
    }
  }

  async function handlePick() {
    if (picking || flower.stage < 3) return
    setPicking(true)
    try {
      playAction?.()
      const result = await pickFlower()
      const picked = result?.events?.find((entry) => entry.type === 'flower-picked')
      if (picked) {
        setRevealedId(picked.speciesId)
        setNote('')
        playSuccess?.()
      }
    } finally {
      setPicking(false)
    }
  }

  return (
    <div className="progress-section">
      <h3>Our Bloom</h3>
      <div className="companion-card">
        {activeSpecies ? (
          <Suspense fallback={<div className="flower-scene" aria-hidden="true" />}>
            <FlowerScene onPick={flower.stage === 3 ? handlePick : undefined} speciesId={activeSpecies.id} stage={flower.stage} wateredCount={flower.wateredBy?.length || 0} />
          </Suspense>
        ) : <div className="flower-scene flower-complete" aria-hidden="true"><BrandText text={"✦"} /></div>}
        <div className="flower-card-copy">
          <strong>{activeSpecies ? `${stage.label} · mystery flower` : 'Our garden is in bloom'}</strong>
          <span className="companion-stage">
            {activeSpecies && (flower.stage === 3
              ? 'Fully grown. Pick it to discover what you grew.'
              : <>{iWatered ? 'You watered today' : 'You have not watered today'}
                {partnerWatered ? ` · ${partnerName} watered today` : ` · Waiting on ${partnerName}`}</>)}
          </span>
          {activeSpecies && nextStage ? (
            <span className="companion-progress">
              {flower.growth}/{nextStage.growthNeeded} days both watered to {nextStage.label}
            </span>
          ) : null}
        </div>
        {activeSpecies && (flower.stage === 3
          ? <button className="primary-btn alt" disabled={picking} onClick={handlePick} type="button">{picking ? 'Picking…' : 'Pick the bloom'}</button>
          : <button className="primary-btn alt" disabled={iWatered || watering} onClick={handleWater} type="button"><BrandText text={iWatered ? '✓ Watered' : watering ? 'Watering…' : 'Water 💧'} /></button>)}
      </div>
      {visibleNote && <p className="support-copy">{visibleNote}</p>}
      {revealedId && <div className="flower-reveal" role="status"><strong>You grew a {getFlowerSpecies(revealedId).name} together.</strong><span>It’s now part of your collection.</span><button aria-label="Dismiss flower reveal" onClick={() => setRevealedId(null)} type="button"><BrandText text={"×"} /></button></div>}
      {flower.collected.length > 0 && <div className="flower-collection"><h4>Our collection · {flower.collected.length}</h4><div className="flower-collection-grid">{flower.collected.map((speciesId) => <div className="flower-collection-item" key={speciesId}><Suspense fallback={<div className="flower-scene compact" aria-hidden="true" />}><FlowerScene compact revealName speciesId={speciesId} stage={3} /></Suspense><span>{getFlowerSpecies(speciesId).name}</span></div>)}</div></div>}
      {activeSpecies && <p className="support-copy">It grows only on days you both water it. Its name stays a mystery until you pick it.</p>}
    </div>
  )
}

function BridgeArt({ bridge }) {
  const width = 300
  const shore = 34
  const span = (width - shore * 2) / BRIDGE_SECTIONS
  const deckY = 62
  return (
    <svg aria-hidden="true" className="bridge-art" viewBox={`0 0 ${width} 96`}>
      <path d={`M0 96 L0 ${deckY + 6} Q ${shore / 2} ${deckY - 8} ${shore} ${deckY + 6} L ${shore} 96 Z`} fill="#b7d3a8" />
      <path d={`M${width} 96 L${width} ${deckY + 6} Q ${width - shore / 2} ${deckY - 8} ${width - shore} ${deckY + 6} L ${width - shore} 96 Z`} fill="#b7d3a8" />
      <path d={`M${shore} 88 Q ${width / 2} 76 ${width - shore} 88 L ${width - shore} 96 L ${shore} 96 Z`} fill="#a8cfe0" opacity="0.7" />
      {Array.from({ length: BRIDGE_SECTIONS }, (_, index) => {
        const x = shore + index * span
        const done = index < bridge.completed
        const current = index === bridge.completed
        const plankIn = done || (current && bridge.plankBy)
        const ropeIn = done || (current && bridge.ropeBy)
        return (
          <g key={index}>
            <line stroke={ropeIn ? '#8a6a45' : '#cbb9a6'} strokeDasharray={ropeIn ? undefined : '3 4'} strokeWidth="2.5" x1={x + 2} x2={x + span - 2} y1={deckY - 16} y2={deckY - 16} />
            <line stroke={ropeIn ? '#8a6a45' : '#cbb9a6'} strokeDasharray={ropeIn ? undefined : '3 4'} strokeWidth="2" x1={x + span / 2} x2={x + span / 2} y1={deckY - 16} y2={deckY} />
            <rect fill={plankIn ? '#a9713f' : 'none'} height="7" rx="2" stroke={plankIn ? '#7d4f27' : '#cbb9a6'} strokeDasharray={plankIn ? undefined : '3 4'} width={span - 4} x={x + 2} y={deckY} />
          </g>
        )
      })}
    </svg>
  )
}

export function BridgeCard() {
  const { addBridgePiece, couple, progress } = useCouple()
  const { userId } = useFirebaseApp()
  const { playAction, playSuccess } = useAudio()
  const [adding, setAdding] = useState(null)
  const [note, setNote] = useState('')
  const bridge = resolveBridge(progress)
  const iContributed = bridge.plankBy === userId || bridge.ropeBy === userId
  const partnerName =
    couple?.players?.find((player) => player.uid !== userId)?.displayName || 'Your partner'

  async function handleAdd(piece) {
    if (adding || iContributed) return
    setAdding(piece)
    setNote('')
    try {
      playAction?.()
      const result = await addBridgePiece(piece)
      const event = result?.events?.[0]
      if (event?.type === 'bridge-complete') {
        playSuccess?.()
        setNote(event.granted
          ? `Bridge built together. A pinky swear — ${resolveKouponLabel(event.granted.label)} — is in your wallet.`
          : 'Bridge built together.')
      } else if (event?.type === 'bridge-section-complete') {
        playSuccess?.()
        setNote('Section complete. The bridge grows.')
      } else if (event?.type === 'bridge-piece-added') {
        setNote(`Your ${piece} is in. It waits for ${partnerName}.`)
      }
    } finally {
      setAdding(null)
    }
  }

  return (
    <div className="progress-section">
      <h3>Our Bridge</h3>
      <div className="bridge-card">
        <BridgeArt bridge={bridge} />
        <div className="bridge-copy">
          <strong>{bridge.completed}/{BRIDGE_SECTIONS} sections</strong>
          <span>
            {iContributed
              ? `Waiting on ${partnerName}`
              : bridge.plankBy
                ? `${partnerName} added the plank`
                : bridge.ropeBy
                  ? `${partnerName} added the rope`
                  : 'A plank from one of you, a rope from the other'}
          </span>
          {bridge.bridgesBuilt > 0 && <span>{bridge.bridgesBuilt} built together</span>}
        </div>
        <div className="bridge-buttons">
          <button className="primary-btn alt" disabled={Boolean(bridge.plankBy) || iContributed || adding !== null} onClick={() => handleAdd('plank')} type="button">
            {bridge.plankBy ? '✓ Plank' : adding === 'plank' ? 'Adding…' : 'Add plank'}
          </button>
          <button className="primary-btn alt" disabled={Boolean(bridge.ropeBy) || iContributed || adding !== null} onClick={() => handleAdd('rope')} type="button">
            {bridge.ropeBy ? '✓ Rope' : adding === 'rope' ? 'Adding…' : 'Add rope'}
          </button>
        </div>
      </div>
      {note && <p className="support-copy" role="status">{note}</p>}
    </div>
  )
}

function TrophyCase() {
  const { progress } = useCouple()
  const earned = new Set(progress?.trophies || [])

  return (
    <div className="progress-section">
      <div className="trophy-grid">
        {TROPHIES.map((trophy) => {
          const hasIt = earned.has(trophy.id)

          return (
            <div className={`trophy${hasIt ? ' earned' : ' locked'}`} key={trophy.id}>
              <span aria-hidden="true"><BrandText text={hasIt ? '🏆' : '🔒'} /></span>
              <strong>{trophy.label}</strong>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AnniversaryRow() {
  const { progress, setAnniversary } = useCouple()
  const [editing, setEditing] = useState(false)
  const [date, setDate] = useState(progress?.anniversary || '')
  const countdown = nextAnniversaryCountdown(progress?.anniversary)

  async function save() {
    if (date) {
      await setAnniversary(date)
    }
    setEditing(false)
  }

  return (
    <div className="progress-section">
      <h3>Anniversary</h3>
      {countdown && (
        <p className="support-copy"><BrandText text={"💍 "} /><strong>{countdown.days} days</strong> · {countdown.label}
        </p>
      )}
      {!editing ? (
        <button className="secondary-link" onClick={() => setEditing(true)} type="button">
          {progress?.anniversary ? 'Edit' : 'Set date'}
        </button>
      ) : (
        <div className="inline-editor">
          <input
            className="text-input"
            onChange={(event) => setDate(event.target.value)}
            aria-label="Anniversary date"
            type="date"
            value={date}
          />
          <div className="button-row">
            <button className="primary-btn alt" disabled={!date} onClick={save} type="button">
              Save
            </button>
            <button className="secondary-link" onClick={() => setEditing(false)} type="button">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ExportSection() {
  const { couple, progress } = useCouple()
  const { db } = useFirebaseApp()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  async function handleExport() {
    if (busy || !db || !couple?.id) {
      return
    }

    setBusy(true)
    setDone(false)

    try {
      const journalEntries = await fetchCoupleJournalExport(db, couple.id)
      const companion = progress?.companion || {}
      const flower = progress?.flower || {}
      const payload = {
        app: 'at-long-last',
        couple: { id: couple.id },
        exportedAt: new Date().toISOString(),
        journalEntries,
        progress: {
          anniversary: progress?.anniversary || null,
          companion: {
            heartsFed: companion.heartsFed || 0,
            name: companion.name || null,
            stage: companion.stage || 0,
          },
          flower: {
            collected: flower.collected || [],
            growth: flower.growth || 0,
            speciesIndex: flower.speciesIndex || 0,
            stage: flower.stage || 0,
            wateredBy: flower.wateredBy || [],
            wateredDate: flower.wateredDate || null,
          },
          freezeTokens: progress?.freezeTokens || 0,
          heartsSpent: progress?.heartsSpent || 0,
          lifetimeHearts: progress?.lifetimeHearts || 0,
          lifetimeNights: progress?.lifetimeNights || 0,
          selectedTheme: progress?.selectedTheme || null,
          streakCount: progress?.streakCount || 0,
          trophies: progress?.trophies || [],
          unlockedThemes: progress?.unlockedThemes || [],
        },
      }

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `at-long-last-memories-${localDateStr()}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
      setDone(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="progress-section">
      <h3>Your data</h3>
      <p className="support-copy">
        Download your data (JSON)
      </p>
      <button
        className="secondary-btn"
        aria-label={done ? "Downloaded" : undefined}
        disabled={busy}
        onClick={handleExport}
        type="button"
      >
        <BrandText text={busy ? 'Gathering…' : done ? '✓' : 'Download'} />
      </button>
    </div>
  )
}

export function ProgressHub({ themeLocked = false, onOpenVaultTab }) {
  const { progress } = useCouple()

  if (!progress) {
    return null
  }

  return (
    <div className="progress-hub">
      <nav aria-label="Collection sections" className="collection-jump-nav">
        <a href="#collection-theme">Themes</a>
        <a href="#collection-growth">Shared progress</a>
        <a href="#collection-promises">Promises &amp; milestones</a>
        <a href="#collection-data">Your data</a>
      </nav>
      <section aria-labelledby="collection-theme-heading" className="collection-group" id="collection-theme">
        <h2 id="collection-theme-heading">Personalize your night</h2>
        <ThemePicker locked={themeLocked} />
      </section>
      <section aria-labelledby="collection-growth-heading" className="collection-group" id="collection-growth">
        <h2 id="collection-growth-heading">Grow together</h2>
        <StreakRow />
        <HeartsRow />
        <FlowerCard />
        <BridgeCard />
        <TrophyCase />
      </section>
      <section aria-labelledby="collection-promises-heading" className="collection-group" id="collection-promises">
        <h2 id="collection-promises-heading">Promises &amp; milestones</h2>
        <div className="progress-section collection-vault-link">
          <h3>Promises</h3>
          <p className="support-copy">View, use, and mark promises kept in one shared ledger.</p>
          <button className="secondary-btn" onClick={() => onOpenVaultTab?.('pinkieswears')} type="button">Open Pinkies ledger</button>
        </div>
        <AnniversaryRow />
        <div className="progress-section collection-vault-link">
          <h3>Your year in review</h3>
          <p className="support-copy">See your shared story stats and shareable recap in the Vault.</p>
          <button className="secondary-btn" onClick={() => onOpenVaultTab?.('recap')} type="button">Open our recap</button>
        </div>
      </section>
      <section aria-labelledby="collection-data-heading" className="collection-group" id="collection-data">
        <h2 id="collection-data-heading">Your data</h2>
        <ExportSection />
      </section>
    </div>
  )
}
