import { PlayerPortrait } from './PlayerPortrait.jsx'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useCouple } from '../features/couple/CoupleProvider.jsx'
import { useFirebaseApp } from '../features/couple/FirebaseAppContext.jsx'
import { useSession } from '../features/session/SessionProvider.jsx'
import { hasCommitted } from '../features/couple/pairingService.js'
import { Disclosure } from './Disclosure.jsx'
import { PlayerPiecePicker } from './PlayerPiecePicker.jsx'
import { ProfileSheet } from './ProfileSheet.jsx'
import { OurStoryScreens } from './OurStoryScreens.jsx'
import { BrandIcon } from './BrandIcon.jsx'
import { normalizePartnerEmail, validPartnerEmail } from '../features/couple/emailInvitationService.js'
import { ConnectFourFinale } from './ConnectFourFinale.jsx'
import { CoupleArcade } from './CoupleArcade.jsx'
import { createConnectFourState, getConnectFourMovePlayer, getConnectFourTokenPreferences, placeConnectFourPiece } from '../features/session/connectFour.js'
import { dropConnectFourMove, selectConnectFourTokenPreference, startNewConnectFourMatch, subscribeToCoupleProgress } from '../features/couple/progressService.js'
import { useAudio } from '../audio/AudioProvider.jsx'
import { arcadeStage } from '../audio/arcadeThemes.js'
import { savePieceStyle, saveThemeVote, subscribePieceStyles } from '../features/couple/portraitService.js'
import { activeFlowerSpecies, BASE_THEME_CARDS, localDateStr, resolveFlower } from '../features/couple/progressService.js'
import { getSessionPreset, SESSION_PRESET_OPTIONS } from '../features/session/sessionPresets.js'
import './PairingHome.css'

export function PairingHome({ avatar, onAvatarChange }) {
  const { couple, inviteByEmail, acceptInvitation, declineInvitation, incomingInvitations = [], sentInvitation, invitationsLoading, invitationError, commitPairing, unpair, loading, error, profile, progress: coupleProgress, updateSessionPreset } = useCouple()
  const { user, db, enabled, authWorking, verifyEmail, refreshEmailVerification } = useFirebaseApp()
  const { session, gameOpen, readyToPlay, error: sessionError, beginNight, openGame, closeGame, working: sessionWorking, journalEntries = [] } = useSession()
  const audio = useAudio()
  const name = profile?.displayName || user?.displayName || 'Player'
  const displayedError = error === 'Missing or insufficient permissions.'
    ? 'Shared progress could not sync. Refresh the page to reconnect.'
    : error
  const [partnerEmail, setPartnerEmail] = useState('')
  const [confirmUnpair, setConfirmUnpair] = useState(false)
  const [confirmCommit, setConfirmCommit] = useState(false)
  const [acceptPermanent, setAcceptPermanent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [noticeError, setNoticeError] = useState(false)
  const [profileSheetOpen, setProfileSheetOpen] = useState(false)
  const [profileInitialTab, setProfileInitialTab] = useState('frames')
  const [pieceStyles, setPieceStyles] = useState({})
  const [themeVotesLoaded, setThemeVotesLoaded] = useState(false)
  const [themePickerOpen, setThemePickerOpen] = useState(false)
  const [themeVoteSaving, setThemeVoteSaving] = useState(false)
  const [themeVoteError, setThemeVoteError] = useState('')
  const [storyScreen, setStoryScreen] = useState('')
  const [connectFourOpen, setConnectFourOpen] = useState(false)
  const [connectFourPreview, setConnectFourPreview] = useState(null)
  const [connectFourLiveState, setConnectFourLiveState] = useState(null)
  const [connectFourBusy, setConnectFourBusy] = useState(false)
  const [connectFourError, setConnectFourError] = useState('')
  const [connectFourTokenPreview, setConnectFourTokenPreview] = useState({})
  const [arcadeOpen, setArcadeOpen] = useState(false)
  const [presetSaving, setPresetSaving] = useState(false)
  const profileButtonRef = useRef(null)
  const partner = couple?.players?.find((player) => player.uid !== user?.uid)
  const ownPlayer = couple?.players?.find((player) => player.uid === user?.uid)
  const ownPieceStyle = {
    pieceColor: pieceStyles[user?.uid]?.pieceColor || ownPlayer?.color || '#ff7a97',
    pieceMaterial: pieceStyles[user?.uid]?.pieceMaterial || 'porcelain',
    pieceTexture: pieceStyles[user?.uid]?.pieceTexture || 'smooth',
  }
  const paired = couple?.playerIds?.length === 2
  const selectedPreset = getSessionPreset(couple?.sessionPreset)
  const isRoomOwner = couple?.playerIds?.[0] === user?.uid
  const committed = hasCommitted(couple)
  const ownCommitment = couple?.commitments?.includes(user?.uid)
  const hasCurrentNight = Boolean(couple?.activeSessionId && (!session || session.status === 'active'))
  const disabled = busy || loading || authWorking || sessionWorking
  const connectFourPlayers = (couple?.playerIds || []).map((uid) => couple.players?.find((player) => player.uid === uid) || { uid, displayName: uid === user?.uid ? name : partner?.displayName || 'Your person' })
  const persistedConnectFour = connectFourOpen ? connectFourLiveState || coupleProgress?.connectFour : coupleProgress?.connectFour
  const connectFourState = connectFourPreview && (!persistedConnectFour || connectFourPreview.moveCount > persistedConnectFour.moveCount)
    ? connectFourPreview
    : persistedConnectFour || connectFourPreview || createConnectFourState(connectFourPlayers.map((player) => player.uid))
  const connectFourTokenPreferences = getConnectFourTokenPreferences({ ...coupleProgress, connectFourTokenPreferences: { ...coupleProgress?.connectFourTokenPreferences, ...connectFourTokenPreview } }, couple?.playerIds || [])
  const selectedConnectFourToken = connectFourTokenPreferences[user?.uid]
  const partnerConnectFourToken = connectFourTokenPreferences[partner?.uid]
  const connectFourMatchActive = connectFourState.moveCount > 0 && !connectFourState.winnerUid && connectFourState.moveCount < 42
  const fourEverYourTurn = Boolean(
    user?.uid && connectFourState?.moveCount > 0 && !connectFourState.winnerUid && connectFourState.moveCount < 42 &&
    connectFourState.lastMove?.playerUid && connectFourState.lastMove.playerUid !== user.uid &&
    getConnectFourMovePlayer({ lifetimeNights: coupleProgress?.lifetimeNights || 0 }, connectFourPlayers.map(player => player.uid), connectFourState) === user.uid
  )
  const hasThemeVote = (couple?.playerIds || []).some(uid => pieceStyles[uid]?.themeVote)
  const currentThemeVote = pieceStyles[user?.uid]?.themeVote || (!hasThemeVote ? coupleProgress?.selectedTheme || null : null)
  const partnerThemeVote = pieceStyles[partner?.uid]?.themeVote || (!hasThemeVote ? coupleProgress?.selectedTheme || null : null)
  const themeAgreed = Boolean(currentThemeVote && currentThemeVote === partnerThemeVote)
  let themeSetupStatus = 'Choose one board theme together before you begin.'
  if (!enabled) themeSetupStatus = 'Local preview does not sync shared theme votes.'
  else if (!themeVotesLoaded) themeSetupStatus = 'Checking your shared theme…'
  else if (themeAgreed) themeSetupStatus = 'Theme agreed. Your night is ready to begin.'
  else if (currentThemeVote && partnerThemeVote) themeSetupStatus = 'Your theme choices differ. Choose the same one to begin.'
  else if (currentThemeVote) themeSetupStatus = 'Your vote is saved. Waiting for your person to choose.'
  else if (partnerThemeVote) themeSetupStatus = 'Your person voted. Choose the same theme to begin.'
  const bloomFlower = coupleProgress ? resolveFlower(coupleProgress) : null
  const bloomWateredToday = bloomFlower?.wateredDate === localDateStr() ? bloomFlower.wateredBy || [] : []
  const showBloomWaterNudge = Boolean(
    paired && user?.uid && bloomFlower && activeFlowerSpecies(bloomFlower) && bloomFlower.stage < 3
    && !bloomWateredToday.includes(user.uid),
  )
  const partnerWateredBloomToday = bloomWateredToday.some(uid => uid !== user?.uid)

  useEffect(() => {
    if (!db || !couple?.id || !paired) {
      setThemeVotesLoaded(true)
      return undefined
    }
    setThemeVotesLoaded(false)
    return subscribePieceStyles(db, couple.id, next => {
      setPieceStyles(next)
      setThemeVotesLoaded(true)
    }, () => setThemeVotesLoaded(true))
  }, [db, couple?.id, paired])

  useEffect(() => {
    if (!connectFourOpen || !db || !enabled || !couple?.id) return undefined
    setConnectFourLiveState(null)
    return subscribeToCoupleProgress(db, couple.id, (progress) => {
      const state = progress?.connectFour || null
      setConnectFourLiveState(state)
      if (state) setConnectFourPreview((current) => current && current.moveCount > state.moveCount ? current : null)
    }, (nextError) => setConnectFourError(nextError.message || 'Could not sync Four Ever.'))
  }, [connectFourOpen, couple?.id, db, enabled])

  useEffect(() => {
    if (!connectFourOpen || arcadeOpen) return undefined
    audio?.setStage?.(arcadeStage('four-ever'))
    return () => audio?.setStage?.('menu')
  }, [audio, arcadeOpen, connectFourOpen])

  async function updatePieceStyle(style) {
    if (db && enabled && couple?.id && user?.uid) await savePieceStyle(db, couple.id, user.uid, style)
    else setPieceStyles(current => ({ ...current, [user?.uid || 'preview-you']: { pieceColor: style.color, pieceMaterial: style.material, pieceTexture: style.texture || 'smooth' } }))
  }

  useEffect(() => { setConfirmUnpair(false); setConfirmCommit(false); setAcceptPermanent(false); setNotice('') }, [couple?.id])
  useEffect(() => {
    const url = new URL(window.location.href)
    if (url.searchParams.has('invite') || url.searchParams.has('code')) {
      url.searchParams.delete('invite'); url.searchParams.delete('code')
      window.history.replaceState({}, '', url)
    }
  }, [])

  async function act(callback) {
    if (disabled) return
    setBusy(true); setNotice(''); setNoticeError(false)
    try { await callback() }
    catch (nextError) { setNoticeError(true); setNotice(nextError.code === 'permission-denied' ? 'This invitation changed or your sign-in expired. Refresh and try again.' : nextError.message || 'Please try again.') }
    finally { setBusy(false) }
  }

  function beginOrChooseTheme() {
    if (enabled && (!themeVotesLoaded || !themeAgreed)) {
      setThemePickerOpen(true)
      return
    }
    act(() => beginNight(selectedPreset.id))
  }

  async function voteForTheme(themeId) {
    if (!user?.uid || themeVoteSaving || hasCurrentNight) return
    setThemeVoteSaving(true)
    setThemeVoteError('')
    try {
      if (enabled && db && couple?.id && partner?.uid) {
        await saveThemeVote(db, couple.id, user.uid, partner.uid, themeId)
      } else {
        setPieceStyles(current => ({ ...current, [user.uid]: { ...current[user.uid], themeVote: themeId } }))
      }
    } catch (nextError) {
      setThemeVoteError(nextError.message || 'Could not save your theme vote.')
    } finally {
      setThemeVoteSaving(false)
    }
  }

  async function chooseSessionPreset(presetId) {
    if (!isRoomOwner || presetSaving || disabled || presetId === selectedPreset.id) return
    setPresetSaving(true)
    try {
      await updateSessionPreset(presetId)
    } finally {
      setPresetSaving(false)
    }
  }

  async function dropConnectFour(column, tokenId) {
    if (connectFourBusy || !user?.uid || !couple?.id) return
    setConnectFourBusy(true); setConnectFourError('')
    let moveId = ''
    try {
      moveId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
      const optimistic = placeConnectFourPiece(connectFourState, { column, playerUid: user.uid, sessionId: moveId, tokenId }).state
      setConnectFourPreview(optimistic)
      if (enabled) {
        const result = await dropConnectFourMove(db, couple.id, user.uid, moveId, column, tokenId)
        setConnectFourPreview(result.state)
      }
    } catch (nextError) {
      setConnectFourPreview(current => current?.lastMove?.sessionId === moveId ? null : current)
      audio?.playError?.()
      setConnectFourError(nextError.message || 'Could not place that token.')
    }
    finally { setConnectFourBusy(false) }
  }

  async function newConnectFourMatch() {
    if (connectFourBusy || !user?.uid || !couple?.id) return
    setConnectFourBusy(true); setConnectFourError('')
    try {
      if (enabled) await startNewConnectFourMatch(db, couple.id, user.uid)
      else {
        const previousStarter = connectFourState.starterUid || connectFourPlayers[0]?.uid
        setConnectFourPreview(createConnectFourState(connectFourPlayers.map((player) => player.uid), connectFourPlayers.find((player) => player.uid !== previousStarter)?.uid))
      }
    } catch (nextError) { audio?.playError?.(); setConnectFourError(nextError.message || 'Could not start another match.') }
    finally { setConnectFourBusy(false) }
  }

  async function selectPlayerConnectFourToken(tokenId) {
    if (!couple?.id || !user?.uid) return
    if (connectFourMatchActive) throw new Error('Finish this match before changing your token.')
    if (enabled) await selectConnectFourTokenPreference(db, couple.id, user.uid, tokenId)
    else {
      if (partnerConnectFourToken === tokenId) throw new Error('You both chose that token. Pick a different one.')
      setConnectFourTokenPreview((previous) => ({ ...previous, [user.uid]: tokenId }))
    }
  }

  const connectFourLanding = useCallback((winnerUid) => {
    if (winnerUid) audio?.playConnectFourWin?.()
    else audio?.playConnectFourDrop?.()
  }, [audio?.playConnectFourDrop, audio?.playConnectFourWin])

  function piecePicker() {
    return <Disclosure label="Your piece"><PlayerPiecePicker disabled={disabled} value={avatar} onChange={onAvatarChange} /></Disclosure>
  }

  const closeProfileSheet = useCallback(() => {
    setProfileSheetOpen(false)
    requestAnimationFrame(() => profileButtonRef.current?.focus())
  }, [])

  return (
    <>
      {paired ? <div className="couple-portrait-stage">
        <div aria-hidden="true" className="couple-atmosphere">
          <span className="couple-glint glint-one" />
          <span className="couple-glint glint-two" />
          <span className="couple-glint glint-three" />
          <span className="couple-glint glint-four" />
          <span className="couple-glint glint-five" />
        </div>
        <button ref={profileButtonRef} aria-haspopup="dialog" aria-label="Edit profile portrait" className="couple-portrait-button own" onClick={() => setProfileSheetOpen(true)} type="button">
          <PlayerPortrait label={`${name} portrait`} player={{ uid: user?.uid, displayName: name }} photoURL={user?.photoURL} />
        </button>
        <div className="couple-portrait-button partner" aria-hidden="true">
          <PlayerPortrait label={`${partner?.displayName || 'Your person'} portrait`} player={partner || { uid: 'partner', displayName: 'Your person' }} />
        </div>
      </div> : <div className="account-strip account-compact">
        <div className="account-profile">
          <PlayerPortrait player={{ uid: user?.uid, displayName: name }} photoURL={user?.photoURL} />
          <div className="account-copy"><strong>{name}</strong>{user?.email && <p>{user.email}</p>}</div>
        </div>
      </div>}

      {loading && !couple ? <p role="status">Loading your connection…</p> : gameOpen && paired && !readyToPlay ? <div className="game-loading-state">
        <h2>{sessionError ? 'Game unavailable' : 'Loading game…'}</h2>
        <p role={sessionError ? 'alert' : 'status'}>{sessionError ? 'Your saved game could not be opened.' : 'Connecting to your game.'}</p>
        <button className="ghost-btn" onClick={closeGame} type="button">Home</button>
      </div> : !paired ? <>
        {!user?.emailVerified ? <div className="email-onboarding">
          <h2>Verify your email</h2>
          <p>Confirm <strong>{user?.email}</strong> before inviting or accepting your person.</p>
          <button className="primary-btn" disabled={disabled} onClick={() => act(async () => { await verifyEmail(); setNotice('Verification email sent. Open it, then come back here.') })} type="button">Send verification email</button>
          <button className="ghost-btn" disabled={disabled} onClick={() => act(async () => { const verified = await refreshEmailVerification(); setNotice(verified ? 'Email verified' : 'Open the verification email, then try again.') })} type="button">I’ve verified my email</button>
        </div> : <>
          {invitationsLoading && <p role="status">Checking invitations…</p>}
          {incomingInvitations.map((invitation) => <section className="email-invitation" aria-label={`Invitation from ${invitation.senderName}`} key={invitation.id}>
            <p className="eyebrow">You’re invited</p>
            <h2>{invitation.senderName} chose you</h2>
            <p className="email-address">{invitation.senderEmail}</p>
            <p>Share your game. Commit becomes permanent only after you both confirm.</p>
            {couple && <p>Accepting replaces your pending invitation.</p>}
            <button className="primary-btn" disabled={disabled} onClick={() => act(() => acceptInvitation(invitation.id, avatar))} type="button">Accept invitation</button>
            <button className="ghost-btn" disabled={disabled} onClick={() => act(() => declineInvitation(invitation.id))} type="button">Decline</button>
          </section>)}
          {sentInvitation ? <section className="email-onboarding" aria-label="Your invitation">
            <p className="eyebrow">{sentInvitation.status === 'declined' ? 'Invitation declined' : 'Invitation sent'}</p>
            <h2>{sentInvitation.status === 'declined' ? 'They declined your invitation' : 'Waiting for your person'}</h2>
            <p className="email-address">{sentInvitation.recipientEmail}</p>
            <p>{sentInvitation.status === 'declined' ? 'Cancel this invitation to choose another email.' : 'They’ll see your invitation when they sign in to At Long Last with this email. Tell them to open the game and sign in.'}</p>
            <p className="support-copy">Invitations appear inside the game; no invitation email is sent.</p>
          </section> : incomingInvitations.length ? null : <form className="email-onboarding" aria-label="Invite your person" onSubmit={(event) => { event.preventDefault(); act(() => inviteByEmail(partnerEmail, avatar)) }}>
            <h2>Choose your person</h2>
            <p>Invite them using the email they sign in with.</p>
            <label htmlFor="partner-email">Your person’s email</label>
            <input id="partner-email" className="text-input" autoComplete="off" autoCapitalize="none" spellCheck={false} type="email" required maxLength={254} placeholder="name@example.com" value={partnerEmail} onChange={(event) => setPartnerEmail(event.target.value)} />
            <button className="primary-btn" disabled={disabled || !validPartnerEmail(normalizePartnerEmail(partnerEmail)) || normalizePartnerEmail(partnerEmail) === normalizePartnerEmail(user?.email)} type="submit">Invite your person</button>
            <p className="support-copy">Already invited? They can sign in with that email.</p>
          </form>}
          {piecePicker()}
          {invitationError && <p role="alert" className="error-copy">{invitationError}</p>}
        </>}
      </> : <>
        <div className="pairing-title"><h2>You &amp; {partner?.displayName || 'your person'}</h2></div>
        <button className="lobby-piece-style-button" onClick={() => { setProfileInitialTab('piece'); setProfileSheetOpen(true) }} type="button">Decorate your playing piece</button>
        {showBloomWaterNudge && <section aria-label="Our Bloom needs watering" className="bloom-water-nudge">
          <div><strong>Our Bloom is ready for water</strong><span>{partnerWateredBloomToday ? `${partner?.displayName || 'Your person'} watered today. Add yours so it can grow.` : 'Water it today; it grows when you both water.'}</span></div>
          <button className="bloom-water-nudge-button" onClick={() => setStoryScreen('collection')} type="button">Water Our Bloom</button>
        </section>}
        {!committed && <div className="pairing-commit">
          <h3>Commit</h3>
          <p className="support-copy">{ownCommitment ? 'Your commitment is saved; only your person needs to confirm.' : 'Each person confirms once. Your confirmation is not saved yet.'}</p>
          {ownCommitment ? <p role="status">Your commitment is saved. You don’t need to commit again; {partner?.displayName || 'your person'} still needs to confirm.</p> : !user?.emailVerified ? <>
            <p>Verify {user?.email} before committing.</p>
            <button className="ghost-btn" disabled={disabled} onClick={() => act(async () => { await verifyEmail(); setNotice('Verification email sent') })} type="button">Verify email</button>
            <button className="ghost-btn" disabled={disabled} onClick={() => act(async () => { const verified = await refreshEmailVerification(); setNotice(verified ? 'Email verified' : 'Open the verification link in your email, then check again.') })} type="button">Check verification</button>
          </> : confirmCommit ? <form className="commit-confirm" aria-label="Permanent commitment" onSubmit={(event) => { event.preventDefault(); if (acceptPermanent) act(async () => { await commitPairing(); setConfirmCommit(false) }) }}>
            <strong>Commit to {partner?.displayName || 'your person'}?</strong>
            <p>You’ll both confirm this permanent commitment. It can’t be undone.</p>
            <label><input type="checkbox" checked={acceptPermanent} onChange={(event) => setAcceptPermanent(event.target.checked)} required />I understand this is permanent.</label>
            <button className="primary-btn" disabled={!acceptPermanent || disabled} type="submit">Commit forever</button>
            <button className="ghost-btn" onClick={() => { setConfirmCommit(false); setAcceptPermanent(false) }} type="button">Not yet</button>
          </form> : <button className="primary-btn" disabled={disabled} onClick={() => setConfirmCommit(true)} type="button">Commit</button>}
        </div>}
        {!hasCurrentNight && <section aria-label="Choose your night length" className="session-preset-chooser">
          <div className="session-preset-heading">
            <div><p className="eyebrow">Tonight's pace</p><h3>How much room do you have?</h3></div>
            <span className="session-preset-current">{selectedPreset.minutesLabel}</span>
          </div>
          <p className="support-copy">{isRoomOwner ? 'Choose a pace for both of you. You can change it until the night begins.' : `${partner?.displayName || 'Your person'} is choosing the pace for both of you.`}</p>
          <div aria-label="Night length" className="session-preset-options" role="radiogroup">
            {SESSION_PRESET_OPTIONS.map((preset) => <button aria-checked={selectedPreset.id === preset.id} className={`session-preset-option${selectedPreset.id === preset.id ? ' selected' : ''}`} disabled={!isRoomOwner || disabled || presetSaving} key={preset.id} onClick={() => chooseSessionPreset(preset.id)} role="radio" type="button">
              <span className="session-preset-option-top"><strong>{preset.label}</strong><span>{preset.minutesLabel}</span></span>
              <span>{preset.description}</span>
            </button>)}
          </div>
        </section>}
        {hasCurrentNight ? <button className="primary-btn night-start-button" disabled={disabled} onClick={openGame} type="button"><BrandIcon name="moon" /><span>Continue our night</span></button> : <button className="primary-btn night-start-button" disabled={disabled} onClick={beginOrChooseTheme} type="button"><BrandIcon name="moon" /><span>{themeAgreed ? 'Begin our night' : 'Choose a theme together'}</span></button>}
        {!hasCurrentNight && <p className="night-theme-status" role="status" aria-live="polite">{themeSetupStatus}</p>}
        {!hasCurrentNight && <details className="night-theme-quick-picker" open={themePickerOpen}>
          <summary>Pick a board theme</summary>
          <div aria-label="Board theme" className="night-theme-quick-options" role="radiogroup">
            {[{ id: 'auto', label: 'Surprise us' }, ...BASE_THEME_CARDS].map(theme => {
              const selected = currentThemeVote === theme.id
              return <button aria-checked={selected} className={`night-theme-quick-option${selected ? ' selected' : ''}`} disabled={disabled || themeVoteSaving} key={theme.id} onClick={() => voteForTheme(theme.id)} role="radio" type="button">
                <span>{theme.label}</span>{selected && <span aria-label="Your vote" className="night-theme-quick-check">✓</span>}
              </button>
            })}
          </div>
          {themeVoteError && <p className="error-copy" role="alert">{themeVoteError}</p>}
          <p className="night-theme-quick-note">Your person votes separately. You both need to choose the same theme before the night starts. Unlock extra themes in Collection.</p>
        </details>}
        <div className="lobby-game-links">
          <button className="activity-library-lobby-link" onClick={() => setStoryScreen('explore')} type="button"><BrandIcon name="book" /><span>Explore activities</span></button>
          <button aria-label="Open Our Arcade" className="secondary-link couple-arcade-lobby-link" onClick={() => { audio?.playArcadeSfx?.('four-ever', 'open'); setArcadeOpen(true) }} type="button"><img alt="" src="/assets/arcade/icons/our-arcade.png" /></button>
        </div>
        {sessionError && !gameOpen && <p className="error-copy" role="alert">{hasCurrentNight ? 'Saved game unavailable. Try Continue again.' : 'Couldn’t start. Try again.'}</p>}
          <button aria-label="Our Story" className="story-open-button" onClick={() => setStoryScreen('chooser')} type="button"><BrandIcon name="more" /></button>
      </>}

      {couple && !committed && <div className="pairing-unpair">
        {confirmUnpair ? <>
          <p>Disconnect {paired ? 'both accounts' : 'this invitation'}? Saved games and memories will be kept.</p>
          <div className="button-row"><button className="ghost-btn" disabled={disabled} onClick={() => act(unpair)} type="button">{paired ? 'Confirm disconnect' : 'Confirm cancel'}</button><button className="ghost-btn" disabled={disabled} onClick={() => setConfirmUnpair(false)} type="button">Cancel</button></div>
        </> : <button className="ghost-btn" disabled={disabled} onClick={() => setConfirmUnpair(true)} type="button">{paired ? 'Cancel connection' : 'Cancel invite'}</button>}
      </div>}
      {(notice || (!gameOpen && displayedError)) && <p className={noticeError || (!notice && displayedError) ? 'error-copy' : 'support-copy'} role={noticeError || (!notice && displayedError) ? 'alert' : 'status'}>{notice || displayedError}</p>}
      {profileSheetOpen && paired && <ProfileSheet streak={profile?.loginStreak} initialTab={profileInitialTab} pieceStyle={{ color: ownPieceStyle.pieceColor, material: ownPieceStyle.pieceMaterial, texture: ownPieceStyle.pieceTexture }} onSavePieceStyle={updatePieceStyle} selectedToken={selectedConnectFourToken} partnerToken={partnerConnectFourToken} lifetimeNights={coupleProgress?.lifetimeNights || 0} tokenLocked={connectFourMatchActive} onSelectToken={selectPlayerConnectFourToken} onClose={closeProfileSheet} />}
      {storyScreen && <OurStoryScreens initialScreen={storyScreen} entries={journalEntries} players={couple?.players || []} themeLocked={hasCurrentNight} onClose={() => setStoryScreen('')} />}
      {connectFourOpen && connectFourPlayers.length === 2 && <ConnectFourFinale state={connectFourState} players={connectFourPlayers} playerUid={user?.uid} lifetimeNights={coupleProgress?.lifetimeNights || 0} tokenPreferences={connectFourTokenPreferences} disabled={connectFourBusy} error={connectFourError} onDrop={dropConnectFour} onClose={() => { audio?.playArcadeSfx?.('four-ever', 'tap'); setConnectFourOpen(false) }} onNewGame={() => { audio?.playArcadeSfx?.('four-ever', 'new-match'); return newConnectFourMatch() }} onLand={connectFourLanding} />}
      {arcadeOpen && paired && <CoupleArcade db={db} enabled={enabled} coupleId={couple.id} players={connectFourPlayers} currentUid={user?.uid} fourEverDisabled={connectFourBusy} fourEverYourTurn={fourEverYourTurn} onOpenFourEver={() => { audio?.playArcadeSfx?.('four-ever', 'open'); setArcadeOpen(false); setConnectFourError(''); setConnectFourOpen(true) }} onClose={() => setArcadeOpen(false)} />}
    </>
  )
}
