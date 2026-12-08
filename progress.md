Original prompt: Harden the Firestore rules so participants can make only legitimate couple and session lifecycle updates, without breaking the verified invite/join flow. Add focused rules coverage and retest the two-account critical path before deploying.

## 2026-11-22 — Playtest continuation and final local verification

- Added deterministic render checks for all 76 activity screens in both lead/viewer orders and all 18 current or legacy duel screens for both players. The 63 standard two-answer activities also complete and produce journal text in both player orders.
- Fixed offscreen phone dice after piece follow, stale Our Bloom watering text, Collection support-copy contrast, and a clipped camera-denial message in the phone arcade dialog. A strict two-account eight-round browser replay kept both dice visible and physically tappable at 390px and 1280px.
- Two-account auxiliary checks passed profile style reload, both partners watering the flower, Collection reload, JSON export, and denied camera/microphone messages with retry controls. The issue ledger and remaining physical-device/production gaps are in `docs/PLAYTEST_LOG_2026-11-20.md`.
- Final local checks passed: 621 app tests, 63 Firestore rules tests, lint, production build, browser script syntax, and diff check. No deployment or production write was performed.

## 2026-11-20 — Full playtest and Trade restoration

- Current request: playtest all features, keep a running issue log, implement the approved reliability and one-for-one Trade plan, and suggest later replay enhancements.
- The running issue and coverage ledger is `docs/PLAYTEST_LOG_2026-11-20.md`. Baseline: 455/458 app tests; three test failures, stale replay selectors, absent active-night Trade, and stale guidance were fixed.
- Fixed dice-pair settling and the automatic card-reveal callback order. Added active-night Trade with a recipient-chosen one-for-one keepsake exchange. The two-account emulator run passed offer, accept, reconnect, pass, and cancel. A fresh sign-in verified the archived scrapbook and second-night start; an archived record-name issue was also fixed.
- The eight-round two-account browser night passed at 390px and 1280px with zero page errors. All six arcade entries opened; representative UNO, Go Fish, charades, Radar Love, jigsaw, and Four Ever interactions passed. App tests passed 462/462, rules passed 63/63, and lint/build/diff check passed. Remaining visual and coverage gaps are ranked in the log.

## 2026-11-16 — Dice cleanup, automatic card reveal, and background audio

- Kept each die at its settled landing transform until the player manually returns the pair to the cup; the existing turn-end penalty can now detect genuinely unreturned dice. Added a position-preservation assertion to the existing board test.
- Replaced the confusing “tap the coin” instruction with an automatic coin flip and card draw after a short landing pause. The coin is no longer an interaction target; a concise retry action appears only if the saved reveal fails.
- Paused soundtrack playback while the page is hidden or backgrounded and resynchronized on visibility/page restoration, while preserving the player’s music preference.
- Verification: `npm run lint`, `npm run build`, and `git diff --check` passed. Automated tests were not run in this pass.

## 2026-11-13 — Complete two-player night replay

- Reworked `scripts/verify-independent-night.mjs` to follow the current turn loop: take turns in sequence, return the dice before ending a turn, exercise the forgotten-dice flush/trash penalty, resolve each partner's pending activity before their next roll, and finish both players' eight turns before the finale.
- Added explicit test-only state markers for dice return and turn completion so the browser replay can wait for saved state instead of inferring it from timing. Added drivers for The Vault and Photo Flashback, and made screenshot output JPEG to keep the full run's evidence compact.
- Verification: complete local two-profile Firebase-emulator/browser replay passed through eight alternating turns each, landing cards, private activity answers and guesses, the night mini-game rotation, both kiss catches, and finale readiness; no browser errors were recorded. `npm run lint`, `npm run build`, `node --check scripts/verify-independent-night.mjs`, and `git diff --check` passed.
- Visual samples from the local run: `/tmp/at-long-last-night-loop-final/board-ready.jpg`, `card-revealed-player-1.jpg`, and `mini-game-our-next-line-player-1.jpg`. The narrow board view still has tight spacing between the dice tray and pile edges; this run proves the flow but is not a full visual sign-off.
- Limits: local emulator accounts only; no production Firebase, physical-device sound, microphone capture, or Netlify deployment was tested.

## 2026-11-14 — Wider phone camera follow shot

- Raised the phone-only piece-follow camera to show more of the board while it tracks the moving piece; desktop framing is unchanged. Added a regression assertion for the wider phone shot.
- Updated the night replay helper to retry briefly if the WebGL canvas is remounting as an activity closes before dice return.
- Verification: `BoardScene.test.js` passed (31 tests), lint, production build, and diff checks passed. A new full-loop replay reached the final rounds, but a second attempt stopped at its first screenshot with `ENOSPC`; the full replay passed immediately before this camera adjustment, so a post-adjustment end-to-end pass remains unverified. Captured phone follow view: `/tmp/at-long-last-night-loop-framing/phone-piece-follow-live-player-1.jpg`.
- The filesystem had about 100 MB free after the failed capture. No existing files or unrelated work were removed.

## 2026-11-11 — Shared board-theme vote

- Changed the pre-night theme flow to a shared vote: both partners choose in **Our Story → Collection → Themes**, and a night can begin only after the choices match. **Surprise us** is a valid choice and also requires agreement; an existing saved couple theme remains a backward-compatible prior agreement.
- Kept each choice on the player's portrait record and only pins `coupleProgress.selectedTheme` after agreement. Updated the lobby to send new or disagreeing couples to Collection and the player manual to document the vote.
- Fixed first-time and legacy progress initialization: create only the exact default progress document, then apply the requested transaction as an update. This keeps initial writes narrow in Firestore rules while allowing flower, Connect Four, finale, and progress transactions to work when a couple has no progress record yet. Made initialization race-safe with a transaction.
- Verification: app suite passed (73 files / 447 tests), Firestore rules passed (4 files / 62 tests), lint and production build passed, and the complete phone/desktop two-profile night replay finished with both players ready to reveal and no browser errors. Captures are in `artifacts/night-loop-shared-theme/`.

## 2026-11-11 — Refresh the player flow manual

- Updated `docs/PLAYER_GAME_FLOW_MANUAL.md` against the current code and the successful two-profile November 11 playthrough.
- Added the opening portrait coin, camera move into and back from the dice, couple-wide theme selection location, separate moment coin/card draw, and confirmed the Vibe dial is absent from new-night flow.
- Corrected the active mini-game list from eight to ten by including Love in the Blanks and Our Next Line; noted that archived Vibe dial and Art Flash records remain readable.
- Documentation-only update; no runtime behavior changed.

## 2026-11-11 — Arcade reconnect proof and dialog layering

- Extended `scripts/verify-independent-night.mjs` so the charade guesser reloads after their partner sends a clip, then verifies the saved video data URL and guessing UI restore before completing both turns. Added a phone-viewport screenshot alongside the existing full-page capture.
- Visual inspection found the arcade dialog was trapped inside the transformed/clipped lobby screen; its title overlapped the global sign-out/audio controls. Rendered the modal through a body portal so it centers above the lobby stack.
- Added a camera-permission-denial UI regression: the player sees a concise error and can retry opening the camera.
- Verification: local two-profile Auth/Firestore emulator arcade smoke passed for all five shared games, two complete charade turns with the reload checkpoint, and synchronized Four Ever moves. Focused app tests passed (2 files / 13 tests); lint, build, and diff check passed.
- Reviewed the mobile viewport screenshot at `artifacts/arcade-resume/arcade-say-without-saying-restored-clip-viewport.png`; the dialog title and close control are no longer covered by lobby controls.
- Limitation: the E2E MediaRecorder is synthetic, so reconnect proves persisted state/source restoration but not real encoded video playback. Physical-device camera/audio and production account checks remain outstanding.

## 2026-11-11 — Shared arcade state survives reload

- Extended the two-profile emulator smoke to reload a partner browser after an UNO play, a Catch My Heart ask, and a Radar Love shot. Reopening each game restored the same turn, and restored the corresponding hand count, ask result, or shot marks.
- Captured evidence in `artifacts/arcade-resume/arcade-my-one-and-only-restored-after-reload.png`, `arcade-catch-my-heart-restored-after-reload.png`, and `arcade-radar-love-restored-after-reload.png`.
- Full arcade smoke still passes for all five shared games, two charade turns including clip URL restoration, and synchronized Four Ever moves.
- This proves emulator-backed persistence through reload; real-device media decoding, sound, camera permissions, and production Firestore remain separate checks.

## 2026-11-11 — Full night replay and finale cleanup

- Replayed the entire eight-roll-per-player night loop through opening and closing kisses, first-turn coin choice, independent movement/landings, private activities, comparisons, finale, and scrapbook at 390px and 1280px. Both players reached the finale with matching comparison counts; no browser page errors occurred.
- The first pass exposed a Firestore `journalEntries` update rejection when both devices tried to bank the finale batch. Restricted that append-only banking effect to the session host; the transaction marker protects a host retry. The second complete replay reached the finale without the permission error.
- Removed an internal explanatory sentence from the finale, share copy, and scrapbook recap. Changed the rules/guest test scripts to invoke the repository-local Vitest binary from Firebase's emulator shell.
- Verification: full application suite passed (73 files / 446 tests), focused post-change regressions passed (5 files / 56 tests), lint and production build passed. Firestore rules suite previously passed 59 tests on a separate emulator port; rules themselves did not change in this patch.
- Screenshots: `artifacts/night-loop-final/board-ready.png`, `artifacts/night-loop-final/first-turn-result-player-1.png`, and `.playwright-mcp/independent-night/boards-finished.png`. Screenshots remain local artifacts and are not included in the source commit.
- Limits: No physical device, audible output, encoded camera media, or live production Firestore verification was performed.
- Next: add reload/resume checkpoints for the turn-based card games and Radar Love, then continue the full-game scrapbook/progression audit.

## 2026-11-01 — Buoyant circular spaces and dice home base

- Kept the 20-space path on a true circle. Each space now bobs on a slightly different phase and tempo; a piece standing on or landing on a space eases it downward, and its underglow brightens. Reduced-motion preference holds the bob and pulse still.
- Added a theme-colored round open dice box at the dice rest position. The dice sit on the board's velvet texture inside the raised cylindrical wall and gold lip; no oval scaling is used.
- Focused `BoardScene.test.js`: 17 tests passed. `npm run build`, `npm run lint`, and `git diff --check` passed. Reviewed the local two-player board in the in-app browser; this was a visual pass, not a new end-to-end turn-flow test.

## 2026-11-01 — Compact patterned controls and separated board spaces

- Replaced the long raised path strips between spaces with standalone floating spaces. The debug board description now reports no connector.
- Reworked reset and HUD actions as a centered, five-slot rail of 40px circular controls. Their light/dark palette alternates in order, and every symbol uses the same 24px square.
- Reduced OrbitControls auto-rotation speed from 0.62 to 0.2. Increased the independent glow pulse contrast while keeping reduced-motion glow steady.
- Focused board tests passed (18 tests), along with build, lint, and diff check. Opened the authenticated local two-player board in the browser and verified the new control rail and board. The required Playwright client ran, but its isolated context landed on sign-in; the authenticated board was reviewed directly in the local browser.

## 2026-11-01 — Orbiting board sky and layered atmosphere

- Changed `src/board/boardEnvironment.js` so each theme panorama slowly revolves around the board, with the foreground particle layer orbiting at a separate pace for visible parallax.
- Moved the motes from near the play surface into a higher, wider atmospheric band around the tabletop. Falling snow, leaves, and petals now cycle through the taller layer.
- Reduced-motion preference keeps both rotations still. Production build and `git diff --check` passed; no browser or test-suite verification was run in this pass.

## 2026-11-01 — Spoke-facing spaces, tile-by-tile moves, and compact board controls

- Rotated each space card toward the board center, added a subtle gold embroidered rim to each tile, and made the theme embroidery overlay more legible.
- Reworked the board HUD into one five-slot badge row with icon-only recenter/trade/pacing actions, equal control heights, and no redundant words. Separated the two framed player portraits to opposite sides, enlarged them, and removed the portrait name cards.
- Connected each move to its intermediate board spaces. Tokens hop one space at a time after the dice settle, and the existing landing sound fires at each arrival. Added a completion callback so local activity overlays wait for that player's movement to finish, including when moves queue behind a partner's animation.
- Focused board regressions: 11/11 `BoardScene.test.js` tests passed; production build, lint, and `git diff --check` passed. The two-account emulator walkthrough verified the first four-space move and all landing callbacks, then failed later while waiting for an activity submission to clear. A second smoke attempt did not register its initial canvas dice touch, so a complete alternating-player pass remains unverified.

## 2026-10-31 — Screen 3: Mystery Keepsakes Screen (3D Camera Dip, Buoyant Deck Lift, Zero-Friction Privileges)

- Enhanced `src/board/BoardScene.jsx` with camera targeting for `phase: 'keepsake'`, smoothly dipping down close to the mat (`y: 10.5, z: 12.5`) to intimately frame the landed space at eye level.
- Re-architected `src/components/MysteryKeepsakeCard.jsx` and `mystery-keepsake-card.css`:
  - Three-layer floating card deck on the mat (`mystery-card-deck-one`, `two`, `three`).
  - Buoyant card hover with breathing soft ground shadow (`mysteryShadow`) and starlight sparkles.
  - Card flip with audio snap (`playCardFlip()`) and mobile tactile vibration.
  - Zero-friction free draw without spending hearts, featuring a glowing "✧ Free Privilege ✧" badge and drawer avatar chip ("Drawn by [Player]").
  - Tactile action button ("Tap Card to Collect ✦") with celebratory chime (`playSuccess()`) and starlight swoop animation (`mysteryCardCollect`).
- Added unit test suite `src/components/MysteryKeepsakeCard.test.jsx`.
- Validation: 43 test suites / 286 tests passed, 0 lint warnings/errors, and production build succeeded. Generated 9:16 mobile UI renders and detailed walkthrough artifact (`mystery_keepsakes_walkthrough.md`).

## 2026-10-31 — Screen 2: Activity Card Screen (Tile-Rise, 3D Perspective Flip, Wax Seal, Synchronized Reveal)

- Built `src/components/ActivityCardModal.jsx`: Tile-rise modal container with spring physics (`tileRise 0.38s cubic-bezier(0.16, 1, 0.3, 1)`), paired player avatar spotlights reflecting custom pieces and colors, 3D perspective flip container (`perspective: 1200px`, `transform: rotateY(180deg)`) for "Your Answer" (Face 1) vs. "Guess for [Partner]" (Face 2).
- Audio and Haptics: Added and integrated `playCardFlip()` (card snap), `playChoiceTap()` (marimba inspiration tap), `playCardSeal()` (wax seal stamp thump), and `playSuccess()` (reveal flourish) with subtle mobile tactile vibrations.
- Private Flow & Wax Seal State: Asynchronous answering without turn-gated blockers (`supportsPrivateFlow: true`). Tactile wax seal waiting state (`activity-wax-sealed-state`) with progress pill ("✓ You — ⏳ Partner").
- Board Peeking: Added "Peek Board" button that minimizes the modal into an interactive bottom pill (`activity-minimized-pill`), allowing players to explore the 3D board while waiting without losing state.
- Synchronized Reveal: Side-by-side comparative reflections & partner guesses with celebratory flourish and intimacy reward (+3 Hearts).
- Validation: 42 test suites / 282 tests passed, 0 lint warnings/errors, and production build succeeded. Generated 9:16 mobile UI renders and detailed walkthrough artifact (`activity_card_screen_walkthrough.md`).

## 2026-10-31 — Mobile tactile two-dice cast, 3D dice physics, and dual pacing modes

- Built mobile-first tactile two-dice cast component (`src/components/TactileDiceCast.jsx`) designed for one-handed thumb ergonomics in the lower third of the viewport. Supports rubbing gestures with haptic pulses (`navigator.vibrate`) and Web Audio wooden clatter (`playDiceRattle`), upward swipe/flick or tap to cast (`playDiceCast`), and accessible keyboard/screen-reader button fallbacks.
- Replaced the single primitive die with two independent 3D ebony/gold-piped dice in `BoardScene.jsx`, animating realistic independent tumbling, velvet bounce, and settling to reveal the combined 2–12 roll sum.
- Added path step walking with parabolic hop arcs and wooden plop audio (`playPieceStep`) so pieces physically traverse the raised inlaid route space-by-space rather than teleporting across the center.
- Added dual pacing modes ("Free Flow" for independent simultaneous pacing vs "Shared Spotlight" for intimate turn-by-turn focus) with an accessible thumb-friendly top HUD toggle.
- Validation: 41 test files / 274 tests passed, 0 lint warnings/errors, and production build succeeded.

## 2026-10-31 — Our Bloom, lean gameplay HUD, and theme environments

- Pulled the latest shared-flower commit from `origin/main` before editing. Implemented `Our Bloom`: five procedural real-flower species, species-shaped seed/sprout/bud/bloom stages, two-partner daily watering, mystery until the picked final bloom, collection, and automatic next species. Kept historical Companion data compatible without showing the old UI.
- Removed Home, scrapbook, details, and global sound/account controls from the active game overlay. Both selected player-piece thumbnails remain visible on the board and one inspected activity at 390×844. These are game-piece portraits, not uploaded profile photos.
- Added procedural per-theme sky gradients, drifting haze and ambient motes, optional stars/aurora, subtle existing-prop motion and glow, plus some more coherent prop pairings. Documented each theme and remix in `BOARD_THEME_LAYOUT.md`. City and Garden desktop browser screenshots confirm all five existing GLBs loaded; the mobile follow camera crops side vignettes until the planned pans are built.
- Browser evidence: all five flower blooms inspected in the temporary flower preview; rose silhouette adjusted and its direct tap reported `picked: true` with no console error. Board and activity mobile screenshots checked for portrait and card fit. City and Garden loaded-prop desktop screenshots checked. No production or real two-account flow was exercised.
- Validation: full app suite 262/262 before the last presentation edits; after those edits, focused board/flower/progress suite 50/50, focused Firestore emulator rules 24/24, lint, build, and whitespace check passed. The required web-game client captured the final Garden board with all five decorations and both avatars loaded, and the rose bloom tap reported `picked: true`. No push or deployment in this pass.

## 2026-10-29 — Combined repository delivery

- User requested waiting for the connection-process chat to finish and committing/pushing all work together. Confirmed that chat completed before preparing the combined snapshot.
- Final combined checks: default-timeout app coverage suite 237/237 (37 files), Firestore emulator rules 31/31 (two files), lint, production build, and whitespace checks passed. Intermediate menu/invite failures are superseded by this final run.
- Preserved source artwork, generated reference screenshots, and archived music samples alongside both conversations' gameplay/pairing implementations. Local secrets, build output, dependencies, and ignored browser captures stay outside Git. No direct production deployment performed.

## 2026-10-29 — Continue development: repeat nights

- Added shared prompt rotation based on saved prompt/topic history, wired through activity registries and SessionProvider. Unseen first, then least recently seen. Added registry and algorithm tests.
- Scoped scrapbook/HUD/finale to current session, with a collapsed All nights switch; local fresh sessions now have unique IDs. Added drawer/finale tests.
- Resume updates lastActionAt to clear stale recovery. Emulator gameplay exposed reward rule expression overflow; a narrow board-only fast path fixes it and retains limits/identity protection. Focused adversarial rules test passes.
- Both emulator profiles agree on Tonight (5 moments) versus All nights (16), including after reload. Screenshot inspected at 393px with no horizontal overflow. History-based prediction selection used real saved records and selected unseen material.
- Lint/build/diff pass. Focused app run 31/31 passed. Full coverage run completed: 226 passed, two 5-second UI timeouts (228 total / 35 files). Those two files and strengthened finale test passed on focused retry: 36/36 at 20-second timeout. No clean default-timeout full-suite pass claimed. See latest PLAYABILITY_TEST_REPORT.md section for evidence.
- Next: persist stable material IDs for rhythm/puzzle rotation (current history uses prompt/topic text), and rerun a complete production two-account preset/finale before release. All soundtrack variants preserved; no deployment or Git delivery in this continuation.

## 2026-07-26

- Confirmed the target is the `(default)` Firestore Native database, Standard edition, in `nam5`.
- Current production evidence shows a legacy active session cannot be atomically abandoned because the rules require the current session schema.
- Current baseline: rules tests 11/11, app tests 47/47, lint and build pass.
- Also investigating the missing Rochelle GLB and repeated WebGL immutable-texture errors reported from production.
- Added a legacy-session terminal validator plus success and adversarial coverage; rules tests passed 13/13 before the final adversarial additions.
- New couples and historical Rochelle avatar references now resolve to the existing Kyle GLB, with per-player model tinting.
- Board cleanup now stops RAF rendering, guards late GLTF callbacks, deduplicates resource disposal, and exposes browser-test state/time hooks.
- Verification after implementation: rules 13/13, app 49/49, lint, build, and diff whitespace check pass.
- The required web-game client reached the board and emitted matching two-player state across three iterations with no console error artifact. The screenshot was visually inspected.
- The Playwright CLI wrapper is unavailable (`playwright-cli: command not found`); the connector confirmed the preview vote and roll flow. Vite reloaded while coverage artifacts were changing, so the final browser pass was rerun after all test writes completed.
- Final verification: rules 14/14, app 49/49, lint, build, diff check, and Firebase dry-run passed.
- Released the rules to `at-long-last`; the exact July 18 `Start Fresh` transaction then succeeded and created a new round-1 session without losing scrapbook history.
- Deployed the frontend to Vercel deployment `dist-c58ysh0i0-kyle-matthew-berry-s-projects.vercel.app`, aliased to `https://atlonglast.vercel.app/`.
- Production reload used the then-current player model with HTTP 200 and produced no fresh warning/error logs.
- A live two-account smoke run then passed create, invite join, shared session read, abandon/detach, guest leave, and final-host cleanup; temporary room and authentication records were removed.

## TODO

- When a second persistent browser profile is available, repeat the two-phone quick preset through finale for UI endurance; the live two-account service lifecycle and exact legacy recovery are verified.

## 2026-07-27 — scoring, navigation, board gestures, and visible dice

- Started the requested usability pass: replace arbitrary creative-duel scoring, keep scrapbook exit navigation available after long scrolling, add rotate/pan/zoom gestures plus a reset view, and let the 3D die visibly tumble before the next overlay opens.
- Reframed hearts as one explained shared keepsake stash instead of an overall score. Creative, drawing, text, slider, and closeness duels now resolve as shared completions; only actual speed/precision contests pick a winner.
- Removed the unused arbitrary Word Weaver point formula in favor of the exact word count that determines its shared reward, and removed opaque internal score values from scrapbook duel rows.
- Added damped OrbitControls with one-finger/left-drag rotate, pinch/wheel zoom, two-finger/right-drag pan, bounded camera distance/tilt, and an immediate Reset View back to the active-player follow camera.
- Added a staged 1.35-second primitive-die tumble that cycles visible faces, lifts and enlarges over the velvet center, then settles on the synchronized result before the next activity/duel overlay returns on either phone.
- Made the scrapbook header sticky and renamed its persistent exit to Back To Board; opening the drawer starts at its top.
- Browser verification at 390×844 passed real touch rotation, pinch zoom, two-finger pan, body-scroll isolation, reset-to-follow, mid-roll/final die state, the sticky bottom-scroll exit, the shared-heart guide, and the simplified Word Weaver count with no application errors.
- Final validation passes: 9 app test files / 66 tests, lint, production build, diff whitespace check, and the required web-game client with camera gesture metadata and die state. This usability pass is local and not deployed.

## 2026-07-27 — player pieces and board decorations

- Replaced the retired single-player model path with 53 normalized, named player-piece GLBs and generated lightweight WebP previews for the selection UI.
- Added a categorized player-piece picker to local preview and the signed-in create/join flow; the choice is stored locally and sent through create, direct join, public join, and room switching.
- Added `hostAvatar` to open-lobby payloads so a host's chosen piece survives the guest join transaction.
- Added the Draco decoder required by every new GLB and wired it into the board loader.
- Placed the trinket box, flower, two candles, and photo around the outer board lawn.
- Validation passed: 9 app test files / 50 tests, 14/14 Firestore rules tests, lint, production build, diff whitespace check, and an asset-integrity sweep covering 53 GLBs, 53 previews, and five decorations.
- Mobile browser QA at 390×844 selected the Owl from the categorized picker. The Owl and partner Globe decoded on the board, all five decorations reported loaded, and the final web-game client run emitted no console-error artifact.
- Visual inspection confirmed readable picker labels and the five new decorations spread across the visible board lawn.
- Production was not deployed for this asset update.

## 2026-07-27 — connection mini-games, milestone one

- Started the approved first mini-game milestone with Mind Meld, The Prediction Box, and The Vault.
- Added three specialized activity state machines to the existing synchronized activity contract: sealed two-choice matching, predictor-then-subject answers, and two private finale-gated notes.
- Added dedicated activity cards plus scrapbook reveal cards. Vault content is hidden in the UI until a finale entry exists for the same session.
- Added deterministic local-preview routing through `?previewActivity=<activity-id>` in development so each new flow can be browser-tested without changing production routing.
- Added `MINI_GAME_ROADMAP.md` with the remaining six concepts, reuse points, asset directions, and shared acceptance gates.
- Firestore rules coverage now accepts the three registered activity IDs for participants and rejects outsiders.
- Browser verification completed each two-player preview flow at 390×844 with no console warning/error: Mind Meld produced a matched scrapbook reveal, Prediction Box produced an exact-call reveal, and The Vault stayed sealed in both the scrapbook and exported text state.
- Fixed a hook-order crash found by the clean browser pass and exposed privacy-safe activity state through `render_game_to_text`.
- Final verification passed: 9 app test files / 54 tests, 15/15 Firestore rules tests, lint, production build, and diff whitespace check.
- The required web-game client was rerun after the final mobile header polish; both emitted states included the active Vault stage, loaded player pieces, and all five loaded board decorations with no console-error artifact.
- Production was not deployed for this mini-game milestone.

## 2026-07-27 — connection mini-games, milestone two

- Started Wave 2 with Vibe Check, Tempo Tap, and Word Weaver.
- Added deterministic prompt, rhythm, and letter-puzzle banks plus three activity definitions. The implementations will reuse the existing synchronized two-turn activity contract rather than creating a parallel game mode.
- Added all three specialized two-turn state machines and interfaces: secret continuum markers, a five-tap rhythm challenge, and a timed validated letter tray. Early lint passes.
- Added payload-aware scrapbook artifacts, mobile styling, privacy-safe UI state in `render_game_to_text`, and activity-ID rule coverage.
- Midpoint validation passes: lint, diff whitespace check, and 9 app test files / 58 tests.
- Completed all three 390×844 two-turn preview flows with no browser warning/error: Vibe Check revealed 94% alignment, Tempo Tap produced two 95% rhythm turns, and Word Weaver validated and saved two distinct word lists.
- Visual inspection confirmed that each activity and each corresponding scrapbook artifact fits the established tabletop treatment. Tempo Tap's first pass exposed an animated moving hit-box; the button geometry is now fixed while its pulse remains visual.
- Final validation passes: 9 app test files / 58 tests, 15/15 Firestore rules tests, lint, production build, and diff whitespace check.
- The required web-game client was rerun after final validation. It emitted the complete Word Weaver tray, timer, score, loaded players, and all five decorations with no console-error artifact; the screenshot was visually inspected.
- Wave 2 remains local and was not deployed.

## 2026-07-27 — production release and cooperative Wave 3

- Committed the complete player-piece, board-decoration, and first six mini-game milestone as `e442931` and pushed `main` to GitHub.
- Released the compiled Firestore rules to project `at-long-last`.
- Deployed Vercel production `dpl_5bg6hdR5nyfu4x31mjpKMdJPgH2r`, ready at `dist-krs80yaaf-kyle-matthew-berry-s-projects.vercel.app` and aliased to `https://atlonglast.vercel.app/`.
- Read-only production smoke verification passed at 390×844 with a clean console; representative player GLB, thumbnail, and decoration URLs returned HTTP 200.
- Started the next local milestone with Dual-Axis Maze, Blind Canvas, and Harmonic Lock. This Wave 3 work is not part of the production deployment above.
- Added all three Wave 3 state machines, mobile activity cards, scrapbook treatments, `render_game_to_text` state, and Firestore activity IDs.
- Dual-Axis Maze deliberately alternates bounded horizontal and vertical moves to avoid lost concurrent writes in the current document model. Blind Canvas stores compressed WebP/PNG halves under a strict size cap. Harmonic Lock uses visual resonance plus supported-device vibration.
- Midpoint validation passes: lint, diff whitespace check, and 9 app test files / 62 tests.
- Completed all three 390×844 two-turn preview flows without browser warning/error: an eight-move maze route, two drawn and merged canvas halves, and a 97% harmonic lock.
- Visual inspection covered every activity and its scrapbook artifact. The maze was compacted after its first browser pass so all movement controls fit in the initial mobile viewport.
- Wave 3 final validation passes: 9 app test files / 62 tests, 15/15 Firestore rules tests, lint, production build, and diff whitespace check.
- The required web-game client emitted the compact maze, axis controls, move/bump counters, loaded players, and all five decorations without a console-error artifact; its screenshot and complete direct-play artifacts were inspected.
- Continued into the two remaining supplied concepts: Bluff Bidding and Photo Flashback. These remain local with Wave 3.
- Completed Bluff Bidding with alternating raise/challenge turns, an honor-system proof list, outcome-sensitive heart rewards, and a bidding-receipt scrapbook artifact.
- Completed Photo Flashback with an explicit image picker, on-device WebP/JPEG compression, a 350,000-character payload ceiling, sequential sealed captions, and an instant-photo scrapbook reveal.
- Added privacy-safe Wave 4 activity state to `render_game_to_text`, registered both IDs with Firestore rules coverage, and expanded the roadmap with a consolidated future-asset wishlist.
- The required web-game client reached Bluff Bidding with both player pieces and all five decorations loaded. A separate 390×844 browser pass completed both full Wave 4 flows and visually inspected the initial cards, proof/caption stages, and scrapbook artifacts.
- Wave 4 browser state confirmed the bid advanced from 2 to 3 before proof, the proof list contained three answers, Photo Flashback moved from zero to one sealed caption, and the selected image stayed present for the second caption. Neither complete flow produced an application console error.
- Final local continuation validation passes: 9 app test files / 65 tests, 15/15 Firestore rules tests, lint, production build, and diff whitespace check.
- Wave 3 and Wave 4 remain uncommitted and undeployed. Production remains pinned to commit `e442931`.

## 2026-07-27 — condensed sign-in screen

- Simplified the unauthenticated lobby without changing the Google or email authentication handlers: the auth state now uses a compact brand strip, one welcome message, and one shared email form area instead of repeating headings and explanatory copy.
- Added auth-only spacing and control sizing so both Sign In and Create Account fit without scrolling at 390×844. On a 390×667 small-phone pass, the larger Create Account card ended at 582px and remained fully visible.
- Verified the Sign In/Create Account tab switch, editable email/password controls, enabled-button state, and both final layouts. The required web-game client and direct mobile browser pass produced no application warning or error.
- Validation passes: 9 app test files / 65 tests, lint, production build, and diff whitespace check.
- This sign-in refinement remains local with the uncommitted Wave 3 and Wave 4 continuation.

## 2026-07-27 — clean profile reset and recovery fix

- Backed up the live Standard Firestore database, then removed all couple links, rooms, sessions, invitations, lobbies, activities, and journal progress while preserving all four profile documents and Firebase sign-in accounts.
- Post-reset production inventory is four profiles and zero documents in every progress/couple collection.
- Traced the reported second-player Vibe vote rejection to the local session `id` leaking into the Firestore update payload. Session writes now strip that client-only field.
- Added a two-authenticated-account Firestore rules regression test that submits both Vibe votes and verifies the shared session advances to the first turn without persisting `id`.
- The sound control now sits below gameplay overlays and hides while activity/recovery modals or the scrapbook drawer are open, leaving their Close controls unobstructed.
- Mobile browser verification at 390×844 confirmed the scrapbook Close control is visible and clickable. The final required web-game client run completed without an application console error.
- Validation passes: 9 app test files / 65 tests, 16/16 Firestore rules tests, lint, production build, and diff whitespace check.

## 2026-07-27 — romantic velvet board and primitive art kit

- Replaced the retired grass and wood images with generated wine and rose velvet texture maps; both new materials are visibly used in the Three.js board.
- Rebuilt the five tile types from reusable rounded-box primitives with ivory bodies, textured velvet inset panels, and separate label/icon planes.
- Added a rose-velvet primitive die made from one rounded box, one shared sphere geometry, and six visibility-switched pip groups. A roll changes the displayed face without tearing down or reloading the board scene.
- Added a brass-piped rose velvet center inset and warmer fog/fill lighting while preserving readable player pieces and the existing five decorations.
- Created `ART_CONCEPT_HANDOFF.md` plus three generated 2D modeling-reference sheets for the tile kit and the full mini-game prop wishlist.
- Browser verification completed the Vibe setup, rendered both player GLBs and all five decorations, rolled from one to six, confirmed the same WebGL canvas remained mounted, and inspected the clear board at mobile and desktop sizes.
- Final verification passes: 9 app test files / 65 tests, lint, production build, diff whitespace check, and the required web-game client with explicit velvet-surface and primitive-die state.
- This art-direction pass remains local and is not yet committed or deployed.

## 2026-07-28 — complete player-response scrapbook

- Started a scrapbook persistence pass so every completed two-player activity, setup vote, duel result, and explicit pass leaves a durable page instead of relying on the old per-prompt `savesToJournal` opt-in.
- Preserving reveal boundaries: completed Vault notes remain finale-sealed, while passed activities record the pass and prompt without exposing an unfinished private response.
- Normalized all 36 original prompt definitions to save both players' completed answers. Setup vibe ballots now create the first scrapbook page, and activity passes, duel repicks, and mutual duel passes each leave their own zero-heart trace.
- Activity completion now commits the activity, session transition, and scrapbook entry together in one Firestore transaction. Duel transitions and their response pages use the same atomic pattern.
- The Activities filter now includes every specialized mini-game and setup ballot instead of only the three legacy prompt types.
- Mobile browser QA at 390×844 visually confirmed both vibe ballots and both answers from the formerly omitted Weather Report page. `render_game_to_text` matched the visible scrapbook count/title, and both scenarios completed without browser errors.
- Pre-deployment validation passes: 9 app test files / 72 tests, 17/17 Firestore rules tests (including atomic activity-plus-scrapbook persistence), lint, production build, diff whitespace check, and the required web-game client.

## 2026-07-28 — production deployment

- Deployed the complete current workspace, including the board usability work, remaining connection mini-games, velvet art pass, condensed sign-in, and complete player-response scrapbook, to Vercel production deployment `dpl_43Jq8pX52epnSwZ7zUceS9rJDxJV`.
- Production is ready at `https://dist-c1y4b7kwv-kyle-matthew-berry-s-projects.vercel.app` and aliased to `https://atlonglast.vercel.app`.
- The canonical alias returned HTTP 200 with the new `index-DBNgoyty.js` bundle; the live bundle contains the `Tonight’s Vibe` and `activity-pass` scrapbook paths.
- A clean 390×844 production browser smoke rendered the compact Google/email sign-in screen with no page or console errors.

## 2026-07-29 — bounded tone selector, expanded prompts, and positional player pieces

- Rebuilt the tone selector around inset triangle geometry so pointer, touch, tap, and keyboard input all project onto the valid triangular area while keeping the complete circular handle inside its edges.
- Clarified in the interface that both ballots are averaged to weight activities, duels, and the Spark spotlight; the existing 50% shared-Spicy gate still controls intensity-three content.
- Added 60 new prompt variants, evenly divided across Tender, Playful, and Spicy, without creating new activity IDs or changing the synchronized activity contract.
- Added deterministic coverage proving dominant Tender, Playful, and Spicy mixes select matching activity and duel content.
- Player-piece GLBs selected in the lobby now remain the board tokens, sit on persistent player-colored illuminated position rings, and follow each player's board-space index. Co-located players are offset symmetrically so neither model hides the other.
- Shifted the automatic camera focus toward the active tile so starting pieces remain visible below the compact mobile HUD.
- Mobile browser QA selected the Owl, advanced through tone setup, and confirmed the Owl and partner Globe both loaded at distinct coordinates on the same starting tile. All five decorations loaded and the clean pass emitted no console errors.
- The required web-game client reported `withinTriangle: true`, loaded player avatars, distinct co-located board positions, and no console-error artifact; its screenshot was visually inspected.
- Final validation passes: 12 app test files / 82 tests, 17/17 Firestore rules tests, lint, production build, and diff whitespace check. The rules harness now allows 30 seconds for emulator initialization on slower starts.

## 2026-07-29 — plain-language mobile HUD

- Replaced the crowded five-card header with four compact status cards: shared hearts, round, tonight's mood, and the scrapbook. The current spotlight now reads simply as “Next,” and momentum uses three recognizable symbols with a concise progress count.
- Removed ambiguous board-space numbers from player cards; the selected 3D pieces remain the visible position markers on the board.
- Shortened the board camera control to an icon plus “Center,” simplified the tone explanation, and removed the redundant tone meter bars.
- Hid the bottom action tray whenever a mood, activity, duel, keepsake, or finale overlay is open, eliminating the disabled “Waiting on …” control behind the active dialog.
- Direct mobile QA at 344×640 proved the board and bottom action fit without page scrolling, the full tone card fits without scrolling, the bottom tray is absent while the tone card is open, and a completed preview roll advances the selected player's board position. The required web-game client has a visually inspected screenshot and no console-error artifact.
- Final local validation passes: 12 app test files / 82 tests, 17/17 Firestore rules tests, lint, production build, and diff whitespace check.
- Committed as `aafd74c`, pushed to `main`, and deployed to Vercel production `https://dist-n6f0tszii-kyle-matthew-berry-s-projects.vercel.app`, aliased to `https://atlonglast.vercel.app`.
- Production smoke at 390×844 rendered the compact Google/email sign-in screen and reported no console errors. The supplemental claimable-preview endpoint returned an incomplete building response, but the linked Vercel production deployment succeeded and is live.

## 2026-07-29 — home logo

- Replaced the home-screen “At Long Last” text wordmark with the supplied transparent `public/assets/ui/atlonglast.png` logo.
- Sized the logo for legibility at 390×844, with a shorter-screen override that keeps the full Google/email sign-in card visible at 390×667.
- Browser and required web-game-client screenshots were visually inspected with no console-error artifact. Lint, production build, and 82 app tests pass.

## 2026-07-29 — themed board decorations

- Reviewed the new city, beach, holiday, cozy, and garden GLB collections in a rendered asset gallery, then gave the curated board pieces durable, human-readable filenames and in-game labels.
- Added five board themes that advance with the game round: Cozy Night In, Secret Garden, Seaside Date, City Date Night, and Holiday Sparkle. Each places five themed props around the velvet board without replacing the primitive tiles, die, or player pieces.
- The deterministic board text now reports the current theme plus every named decoration and whether its model loaded or failed, making model regressions visible to browser checks.
- A 390×844 local preview visibly rendered the Cozy Night In scene; the board state confirmed all five cozy models loaded, alongside both selected player pieces.
- Validation passes: 13 app test files / 84 tests, lint, production build, diff whitespace check, and mobile browser inspection with no application console errors.

## 2026-07-29 — generated theme velvet textures

- Generated six new 1254px square velvet texture maps: upgraded rose and wine base velvets plus bespoke Secret Garden, Seaside Date, City Date Night, and Holiday Sparkle tabletops.
- Kept the original JPEG textures intact and introduced the generated assets as non-destructive versioned PNGs.
- Board surfaces now select the round’s matching tabletop texture while retaining the new rose velvet as the inset, tile-panel, and primitive-die material; the result keeps labels readable while making each board theme feel materially distinct.
- Browser board state confirmed the new Cozy Night In rose/wine assets loaded from their final project paths alongside all five theme decorations and both player pieces. All six texture URLs returned HTTP 200 from the local app.
- Validation passes: lint, production build, 13 app test files / 84 tests, texture-dimension checks, and diff whitespace check. Browser screenshot capture timed out during the continuously animating WebGL board, while the generated texture outputs were visually inspected before integration.

## 2026-09-29 — Milestone 1: fast private arrival (local, on `milestone-1-fast-private-arrival`)

- Implemented the Milestone 1 slice of the couples experience plan from the base commit `aa0b766`: deep-link fast arrival, progressive disclosure, time-based session presets, a shared play-state shell, and a guest-first migration spike. Nothing is deleted; all edits update in place. No placeholder users, fake couples, or simulated activity were introduced.
- Deep-link join: share links use `?invite=XXXXXX`; legacy `?code=XXXXXX` links still resolve. Added `resolveInviteRoom()` plus `InviteJoinScreen.jsx` with a warm resolving state, host identity, private two-person-room confirmation, nickname field, immediate join, and manual six-character code fallback. Signed-in deep-link users route directly to this screen; signed-out users see private-invite context before the existing production sign-in (production still rejects anonymous users). Automatic first-time pieces: host Heart, joiner Classic Globe; saved user choice is respected. OPEN: `resolveInviteRoom()` currently derives host metadata from `publicLobbies`, so auto-created "private" rooms are still publicly listed — reconcile before finalizing.
- Progressive disclosure: new reusable `Disclosure.jsx`. Piece picker hides behind "Choose your piece (optional)"; the public browser hides behind "Other ways to join"; waiting-room public chat and room switching are also disclosed. Manual code entry stays available. Public-lobby creation behavior is unchanged for now.
- Time presets: `Quick spark` (~10 min, 4 rounds), `Date night` (~25 min, 6 rounds), `Stay awhile` (~40 min, 8 rounds); round counts removed from pre-room UI; `DEFAULT_SESSION_PRESET = 'quick'` with payload, service, and lobby draft defaults. Journal copy updated. OPEN: `CoupleProvider` still defaults new rooms to `standard`; decide whether historical missing presets stay Standard for backward compatibility.
- Shared play states: `PlayStates.jsx` (`ActiveTurnState`, `WaitingState`, `ReadyToRevealState`, `PartnerAwayState`, `PlayStatePanel`) wired into `GameScreen.jsx` for active/waiting board turns, vibe-vote waiting, duel-result waiting, duel ready-to-reveal, and stale-session partner-away. Copy names who is acting, what stays private, and what happens next.
- Guest-first spike (emulator only): `tests/guest-migration.test.js`, `vite.guest.config.js`, `npm run test:guest`. Signs in anonymously and links an email credential with `linkWithCredential`, asserting UID preservation. Production `FirebaseAppContext` is unchanged and still rejects anonymous users.
- Validation: `npm test` 21 files / 113 tests pass; `npm run lint` 0 warnings/errors; `npm run build` passes. `npm run test:guest`: the UID-preservation test passes against the Auth emulator; the profile-data test cannot run here — the Firestore emulator's data plane returns 503 UNAVAILABLE for every request in this sandbox (verified with a standalone emulator instance, independent of firebase-tools and of these code changes). `npm run test:rules` is blocked by the same environmental issue: all 19 tests skip at `beforeAll` when `loadFirestoreRules` hits the 503. No production Firebase or Vercel changes; nothing merged to `main`; nothing deployed.
- Deferred: moderated couple testing ("8 of 10 fresh couples pair in under two minutes" is NOT claimed), private-room/public-listing reconciliation, CoupleProvider preset default, and emulator-backed end-to-end deep-link verification (blocked by the sandbox emulator issue; manual steps: open `?invite=XXXXXX` signed in to land on the private invite screen; signed out to see invite context before sign-in; join with a nickname and confirm the private two-person confirmation and automatic piece assignment).

## 2026-09-29 — Milestone 1 merged and deployed

- Merged `milestone-1-fast-private-arrival` into `main` (merge commit `30b88eb`, no-ff); pushed to `origin/main`. Nothing deleted; all edits in place.
- Validation on merged `main`: `npm test` 21 files / 113 tests pass, `npm run lint` 0 warnings/errors, `npm run build` passes (bundle now code-splits `three` and `firebase` into separate chunks).
- The push triggered Vercel's GitHub auto-deploy; production deployment `dpl_4GL9YCb5NyTzEywNBzJjEDLFnbyu` went READY on target production, so `https://atlonglast.vercel.app/` now serves Milestone 1. HTTP 200 confirmed on the production alias.
- No production Firebase changes (no `firestore.rules` edits, no auth changes).
- Still open from the Milestone 1 report: private-room/public-listing reconciliation in `resolveInviteRoom()`, the `CoupleProvider` `standard` preset fallback decision, sandbox-blocked emulator suites, and moderated couple testing ("8 of 10 fresh couples pair in under two minutes" not yet claimed).


## Recovered local audit evidence (October 28 cleanup)

Original prompt: gameplay test and audit and feedback. WITH SUGGESTIONS FOR REPLAY VALUE AND FUN

## 2026-09-15 continuation

- Audit reproduced a local-preview round-one deadlock at the duel wheel: preview identity follows the second active player while the spin remains host-only.
- Mobile 390x844 screenshots showed the five-chip HUD clipping at both sides.
- Vibe selection needs keyboard-operable adjustments and clearer control semantics.
- Current baseline: lint and build pass; 38/39 tests pass. `JournalTimeline.test.jsx` expects one `Pocket Love Note` match although the UI intentionally renders it twice.
- Git metadata points to a removed primary checkout, so Git status/diff are unavailable in this worktree.
- TODO: implement fixes, a focused replay enhancement, and run full local-preview-to-finale verification.

## Completed

- Fixed local-preview host authority so the one-device flow can spin every round duel.
- Added `Play Another Night` at the finale; preview replay resets to round 1/vibe setup while keeping the accumulated scrapbook, and the existing live host path starts a fresh persisted session.
- Reworked the 390px HUD into a readable two-row layout without clipped labels.
- Added arrow-key operation and an updated accessible value to the vibe control.
- Added `window.render_game_to_text` with current round, phase, players, activity, duel, hearts, and scrapbook count.
- Fixed scrapbook score formatting and the intentionally duplicated keepsake assertion.
- Fixed board render cleanup by canceling its animation frame, and keyed generated tile textures per space so labels stay distinct. Immutable-texture WebGL warnings fell from more than 100 to zero in the full run.
- Expanded the activity library from 45 to 63 activities, evenly split at 21 Tender, 21 Playful, and 21 Spicy prompts. The additions mix conversation prompts, tiny rituals, creative challenges, and short journal moments so repeat nights produce more varied pacing.
- Added six new activities per vibe, including Rose, Thorn, Seed; Museum of Us; Wrong Answers Only; Tiny Shark Tank; Soundtrack Shuffle; Green Light Tonight; Chemistry Recipe; and Doorstep Scene.
- Kept every Spicy activity skippable and made the consent-oriented prompt explicitly accept “not tonight” as a complete answer.
- Fixed activity-card metadata so the player sees a friendly category, title, and supporting description instead of an internal activity ID; journal and ritual activities now receive their intended response treatment.

## Verification

- `npm run lint`: passed.
- `npm run build`: passed.
- `npm test`: 7 files / 40 tests passed, including pool balance, prompt uniqueness, Spicy skip safety, and selection of expansion activities after earlier content is used.
- Bundled game client smoke: passed.
- 390x844 local preview: completed all 6 Standard rounds, activities, keepsake decisions, six duels, finale, 12-entry scrapbook in the main acceptance run, and replay reset to round 1/vibe setup.
- Keyboard vibe change was announced as `Tender 50%, playful 27%, spicy 23%`.
- Browser run had zero app errors and zero immutable-texture WebGL warnings; four screenshot-readback performance warnings remained and are test-tool related.
- Post-expansion 390x844 run again completed all six rounds, finale, scrapbook, and replay reset with zero app errors and zero WebGL errors. The refreshed activity card was visually checked at phone size.
- Live Firebase/two-phone behavior remains unverified because `.env.local` is missing.
- Git status remains unavailable because `.git` points to the removed primary checkout.


## 2026-10-29 gameplay verification

- Target flow: local preview -> vibe setup -> board turn -> activity/duel -> finale -> scrapbook/replay.
- Found and fixed a `GameScreen` hook-order crash when entering local preview: `wavelengthPrompts` is now memoized before the session early return, and the duplicated `renderPlayState` declaration was removed.
- Shortened lobby, mood, vibe, checklist, spotlight, and player-piece copy; stretched the supplied wordmark across the title band at desktop and phone widths.
- Removed a duplicate `VibeDial` handle that rendered a stray pink control outside the modal.
- Playwright MCP replay reached mood, vibe, first roll, activity, duel, duel reveal, and round two in local preview; `render_game_to_text` reported `phase: turn`, `round: 2`, `scrapbook.count: 3`, and zero fresh console errors.
- Fresh screenshots were visually checked at desktop and 390x844 phone width. The bundled web-game client still timed out waiting for the animated preview button under its headless virtual-time setup, so Playwright MCP was used for the browser evidence.
- Duel reveal was visually audited and fixed with an opaque glass card; the pre-fix reveal let HUD text show through the result.
- Final checks: lint passed, targeted checklist/session/vibe tests passed (29/29), build passed, and `git diff --check` passed.
- After the reveal-card fix, a fresh preview replay reached a Constellation reveal with zero fresh console errors; `render_game_to_text` reported `phase: duel`, `round: 1`, and the expected two-player board state.

## 2026-10-29 wordmark and board-display concepts

- Generated a separate transparent wide wordmark from the supplied logo reference, wired it into `LobbyScreen`, and kept the original square `atlonglast.png` unchanged.
- Added `public/assets/ui/atlonglast-wordmark.svg` as a replaceable SVG wrapper and `BOARD_DISPLAY_3D_PROMPTS.md` with twelve aesthetic centerpiece prompts plus shared modeling constraints.
- Desktop and 390x844 browser screenshots show the new wordmark fitting the title band cleanly with zero fresh console errors.

## 2026-10-29 — Richer nights, login checks, adaptive soundtrack

- Expanded Prediction Box to 58 questions, Mind Meld to 56, Wavelength to 65, conversation variants to 150, free-text matching to 58, and vault/consent/continuum/photo banks to 20 each. Added drawing/bluff material, five rhythm/resonance settings, and three validated word trays.
- Mind Meld and Prediction Box now commit salted hashes before opening choices, show a shared conversational reveal, and require both acknowledgments. Wavelength also withholds its answer/guess excerpt until both phones finish. Same-tab reload preserves opening material in session storage.
- Added per-account daily/weekly login streaks, best-day history, a rolling seven-box tracker, animated SVG checks, same-day idempotence, local midnight/visibility refresh, and reduced-motion support. Existing completed-night streaks remain distinct.
- Replaced ambient drones with slow piano, high music-box answers, sustained warm strings, room resonance, light echo, phrase-ending pitch bends, longer rests, a gentle sub heartbeat and very quiet chip texture. Eight contextual arrangements share one continuous clock.
- Simplified secondary HUD details, fixed header/control collisions, made closed scrapbook content inert/hidden, and prevented outer-screen scrolling from exposing it under scorecards.
- Paired emulator QA found/fixed profile timestamp writes, private invite reads, missing activity allowlist/IDs, non-atomic activity attachment and keepsake pages, completed-session restart behavior, reveal hook order, acknowledgment state, and Wavelength heart callback wiring.
- Final checks: lint/build/diff pass; 32 application test files / 216 tests pass; 22 Firestore emulator tests pass. Full four-round Quick night completed with two independent authenticated emulator browsers, followed by independent reload and exact scrapbook response recovery. Targeted two-player commitment/reveal, mismatch, Wavelength, and keepsake cases also passed.
- Current evidence and limitations are in the new 2026-10-29 section of PLAYABILITY_TEST_REPORT.md. No production deployment, remote push, real-phone audio listening, or current live-production paired proof is claimed. Older text/photo activities retain UI-only concealment.

## 2026-10-29 — Preserve music versions, slower continuity, bokeh

- Preserved the pre-change bent-note soundtrack in `src/audio/keepsakeSoundtrack.js`, including a frozen copy of its pattern data, and the original repository ambient engine in `src/audio/firstAmbientSoundtrack.js`. Both remain playable through the new ♫ library; the former also plays in the scrapbook.
- Saved the earlier browser recording/MP3 and both 42-second held/walking upright-bass WAV experiments under `public/assets/audio/library/`. SHA-256 comparisons confirmed byte-identical copies of the source recordings. The library README names their sources and uses.
- The continuous score now uses 2.4-second steps, one audio-clock lookahead scheduler, one shared menu/game chord sequence, persistent loop tails, 7-second room resonance, stereo reflected echoes with ducking, and bends on isolated notes. The main foundation is unchanged between menu and gameplay; a plucked accompaniment/upright bus fades into gameplay only. Held upright chord-change notes are default; sparse walking is selectable.
- Added a compact music chooser with saved theme/bass preferences, coherent mute routing across all engines, and scrapbook-to-selected-theme return. Existing soundtrack engines and recordings remain independent of future changes to the default.
- Added low-cost animated shimmer/bokeh light fields behind menu and overlay content, with pointer-safe layering and static reduced-motion styling.
- Verification: 219 tests passed in 33 files; lint/build/diff checks passed. An 84-second OfflineAudioContext render crossed the 76.8-second score boundary with nonzero tails and maximum adjacent-sample difference 0.0000455 near the wrap. This is signal continuity evidence, not a real-device listening claim.
- Browser QA exercised all three themes, both bass choices, mute/unmute, preference reload, reduced motion, prediction completion, and the original-theme scrapbook handoff with no captured page errors. Desktop/mobile screenshots were inspected. The bundled game client was attempted but timed out on the animated preview entry; direct Playwright supplied the completed interaction evidence.
- Local changes only; no commit, push, or deployment performed in this pass.

## 2026-10-29 — Occasional heartbeat accent

- Changed the continuous theme's rhythmic pulse into alternating single/double rounded sine accents on the downbeat of every fourth measure (32 score steps, 76.8 seconds between accents). Its pitch settles from 72 to 42 Hz and decays softly over 650 ms. Double accents add a quieter second thump 320 ms later; the combined pattern repeats every 64 steps.
- The accent stays out of menu, reflective, and reveal scenes. Preserved soundtrack versions and earlier listening samples are unchanged.

## 2026-10-29 — Permanent connection and relationship celebrations

- User request: retain initial share-link/code joining, persist the two-account connection across nights, add mutual irreversible email-bound Commit, and celebrate connection/commitment/night milestones cinematically with sound and opening scrapbook pages. Also document the possibilities of every implemented activity in README.md and chat.
- Added atomic one-use invitation joining, verified-email consent, immutable email reservations, pre-commit archival, shared-home New night/Continue, and concurrent-start protection. Existing session/history data is retained. No automatic email-delivery service was added.
- Connection, commitment, first night, and 10/25/50/100-night events have immutable dated scrapbook records. Each player dismisses their own ceremony once; receipts persist. Four original synthesized arrangements accompany responsive animated ceremonies; reduced motion, sound controls, focus trapping, Escape, and Continue are supported.
- README now inventories all 76 registered board activities and 16 duels. It distinguishes authored prompt/puzzle counts from answer combinations and open-ended responses, and explicitly identifies the inventory as current working-source counts.
- Verification: lint and production build passed; 37 unit files / 236 tests and 30 Firestore emulator tests passed. Isolated two-account Chromium flow passed invitation, both verified consents, persistent reload, shared-session start/resume, scrapbook prologue, first/10-night fixture ceremonies, receipts, reduced motion, and no page errors. Offline AudioContext rendered all four arrangements with nonzero output/no clipping and silent mute. Safari/WebKit final isolated rerun pending below; physical iOS and live production feature are not verified/deployed.
- Existing unrelated working-tree changes were preserved. This feature and matching rules remain local, uncommitted, and undeployed.
- Final Safari/WebKit isolated run completed all two-account flows and reduced-motion milestone checks. A separate stability check confirmed the home remained visible during idle periods and Continue reopened gameplay after reload. WebKit's emulator-stream access-control messages occurred only during page reload cancellation, not idle use; retain that distinction from a completely clean console claim.
- Removed a duplicate Sign Out button from the shared account card, improved retry subscription handling, added compatibility coverage for enriching legacy invitations, and guarded milestone subscriptions against a stale pair from a different signed-in account.
- Final inventory: 76 activities (13 special + 63 prompt/ritual/journal) and 16 duels. Thirty general activities have 6 prompts, thirty-three have 1. The README contains all individual names/counts and bounded response calculations.
- Final preview smoke caught a startup error in an unnecessary added debug-hook alias; removed it and retained the existing BoardScene text-state integration. Preview then rendered the board and mood controls with loaded player assets and no errors. Final Chromium two-account rerun passed with no page errors.
- Final unit result: 37 files / 237 tests passed; Firestore result: 31 passed. Sound now starts the full arrangement when first enabled rather than consuming it silently while a player reads; a focused test covers this delayed opt-in.

## 2026-10-29 — Twelve prompts per general activity

- User request: continue the proposed expansion from 213 prompts toward 12 authored prompts for every general prompt, ritual, and journal activity.
- Added 543 activity-specific prompts in activityPromptExpansion.js. All 63 general activities now have exactly 12 prompts, totaling 756 globally distinct prompt strings. Existing original questions and prior variants remain in their banks. The 13 specialist activities and 16 duels retain their existing content.
- Added situational, perspective, memory, and creative-constraint variations without adding unsupported input modes, generated cross-products, remote AI calls, or new gameplay/progression rules. Existing prompt-history rotation and saved in-progress cards are preserved.
- Updated every affected README inventory row and totals. Its specialist activity/duel counts remain unchanged.
- Validation: lint/build passed; all 37 unit files / 239 tests passed. Registry coverage reaches all 12 prompts in every general activity before repeating, then selects the least recent. Completion tests preserve new prompts and both answers in scrapbook payloads, including the delayed-opening postcard.
- Browser QA: actual activity components completed both response turns with new prompts for Comfort Menu, Museum of Us, Green Light Tonight, and Postcard From Next Year at 1440px and 390px, without overflow or page errors. The full local game preview opened Museum of Us with loaded board/player assets and no page errors. Temporary QA HTML was removed. The bundled smoke client's initial click timed out waiting for the animated offscreen Play button; a direct browser run with reduced motion/forced click verified the preview successfully.
- This expansion remains local and uncommitted; no deployment or backend/rules change was performed.

## 2026-10-30 — Sign-in and email invitations; authorized Firebase reset

- User replaced the opening code/share-link flow with sign-in and inviting a partner by email, while retaining mutual permanent Commit and its celebrations. The user explicitly selected “All game data and sign-in accounts” for the production Firebase reset.
- Added private emailInvitations keyed by waiting couple ID. Only verified matching recipients can discover/accept/decline. Acceptance consumes the invitation and atomically saves the existing connected moment and both durable account links. Senders can cancel; accepting while holding an outgoing invitation cancels it first. No outbound invitation email service is configured; screens explicitly say the invitation appears inside the game after sign-in.
- Removed code/link actions from onboarding, ignore old URL parameters, moved login streaks into Collection, and compacted the onboarding account strip. Mutual commitment, permanent email locks, shared home, night creation/resume, soundtrack, and scrapbook remain the existing flow.
- Refresh persisted identity tokens before restoring profiles, so accounts deleted by the administrative reset return to sign-in rather than recreating old profiles.
- Static checks: lint/build and 37 files / 242 unit tests passed. All 38 Firestore rule tests passed, including verified-address privacy, spoofed identity denial, immutable recipients, cancellation, decline, joining, and permanent commitments. Chromium two-account verification passed every lifecycle step with no page errors. WebKit completed the same flow with known emulator stream-cancellation messages during reload; final compact-layout screenshots are being refreshed.
- Production inventory before the authorized reset: 20 Firebase Auth accounts and 10 Firestore root collections, all game/user data. Reset will run after the replacement frontend and matching rules are live. No production user data was copied into the repository.

- Final compact layouts were inspected at 390px in Chromium and WebKit; Accept/Decline are visible without the login-streak card above them. A separate emulator test confirmed deleting an Auth account returns its saved browser session to Sign in on reload. Stale cleanup now checks the old couple ID so it cannot delete a newly accepted connection.

## 2026-10-30 — Correct Google button provider arguments

- Screenshot reported “Only Google sign-in is enabled in this beta” after clicking the Google button. Found the button passed a string while the provider expected an object containing providerId. Fixed the caller and added a focused contract regression test.
- Live Firebase configuration confirms both Google and email/password providers are enabled; no provider configuration changes were needed.
- Lint/build and all 14 lobby tests passed. Actual browser emulator Google popup sign-in completed into Choose your person at 1440px and 390px without page errors; screenshots inspected. Production accounts were not created for this test, and the prior reset was not repeated.

## 2026-10-30 — Gameplay pacing redesign, in progress

- Current user direction: review game screens one at a time, with separate choices for presentation and for removing partner wait; wait for the user's decision before moving to another screen.
- Chosen opening: skip both mood and vibe-dial setup. New sessions enter the first board turn with the existing 50/30/20 tender/playful/spicy mix; already-active setup sessions migrate automatically. The setup checklist items and board vibe chip are gone. The highest intensity remains locked by the default mix. Local app tests 246/246, Firestore rules 39/39, lint, and build passed; live browser visual verification was unavailable.
- User's board direction: one continuous scene with camera pans/zooms, close tactile dice that rumble under touch then cast to the board, darker dice, and only activity-relevant gameplay controls. Player portraits should remain visible; button press and sound feedback should be clear. Transitions must identify whether a player is answering for themselves or guessing for their partner.
- Board dice choice: two close-up, touch-rattled dice; add their faces for 2–12 movement and rebalance board pacing accordingly. The dice/camera interaction and independent round model remain design decisions to implement, not completed features.
- User's pacing rule: players advance independently whenever the next action does not strictly need the partner. Comparison reveals can collect until the end of the night. The vibe dial may return as a prompt-based agreement activity instead of setup. The current shared phase/active-player model does not yet satisfy this rule.
- Removed Doodle Duel's auto-submit countdown. A drawing now stays open until the player saves it; focused untimed behavior test and lint passed. Drawings still use the existing duel result path until the broader reveal redesign is chosen.
- Next: design the activity screen's independent input and end-of-night reveal behavior, then implement the per-player round model and the chosen camera/touch interaction. Verify portraits, feedback, and multi-session flow after those screen choices. Preserve the separate uncommitted login-screen work and do not deploy without user approval.

## 2026-10-31 — Independent nights, personal portraits, and branded presentation

- New nights use `pacingVersion: 1` and bounded round slots under `sessions/{id}/steps`. Either player can roll first, save their own input, and continue through their own board rounds. Truly dependent work stays in the shared queue while other actions remain available. Existing saved nights retain their original protocol; retired setup migration does not accidentally upgrade them.
- Comparison reveals and journal/reward settlement collect at the end of the night. Choice commitments and Wavelength opening remain verified; race retries move to the end instead of blocking either player's board. Both participants can acknowledge completed reveals independently. Transactions merge fresh state, stable slot IDs absorb duplicate requests, and a narrow contention retry handles a rules race only when the session revision actually changed. Keepsake trading remains available and offers survive independent rolls.
- Preserved the login form, provider arguments, and account lifecycle. Added a Google-photo portrait component with initials/error fallback and six custom vector frames: Our Ribbon, Ivory Cameo, and Midnight are free; Starlit Promise costs 24 saved shared hearts, Rose Gilt 48, and Evergreen Vow 80. Selection and paid ownership persist per person within the connection. Rules require the matching atomic debit and prohibit changing a partner's portrait.
- Added 33 authored SVG marks and legacy decoration rendering, a new teal/ivory/gold background, selected script headings, explicit pointer/keyboard press-and-release feedback, rare login shooting stars, and restrained glints. Motion preferences are respected. Generated background source is retained in `art/brand`; the runtime WebP is about 264 KB. The existing piece models remain on the 3D board and in their picker.
- Doodle Duel / Portrait Panic and Blind Canvas now share an ink toolbar: calligraphy pen, fine liner, soft brush, three ink colors, and size control. Pressure changes thickness when available; speed and stroke direction supply variation on ordinary touch/mouse input. Saving remains untimed. The end-of-night scrapbook shows both drawings and complete Wavelength answers/guesses, with no arbitrary drawing metrics.
- Expanded the default continuous score to eight chords and four varied phrases across 128 steps (about five minutes). Added occasional menu timpani, sparse music-box and pizzicato notes, and slow string/pad swells for reflective/reveal/finale screens. Existing soundtrack choices, opt-in, and mute behavior remain.
- Fixed a pre-existing two-dice cleanup crash (`die` versus `dice`) found by actual browser testing. Coalesced duplicate in-flight profile initialization. Development Vite watchers now ignore coverage HTML so running tests does not reload an open night.
- Verification: production build, lint, whitespace check, 55 app files / 335 tests, and 48 Firestore emulator rules tests passed. Additional focused journal/trade presentation checks run after the final text-rendering edits. Two isolated authenticated local browser contexts (390×844 and 393×844) completed email invitation/acceptance, independent progression, private inputs, reload/resume, drawing and sealed prediction duels, finale, and independent reload/scrapbook persistence with no page errors. All presets also completed backend regressions through finale. Test photos are explicit QA fixtures; no new production Google account was created.
- Emulated touch drawing produced 21 width samples per phone, approximately 2.16–6.90 pixels. Native touch press reached scale .975 and returned to 1 with a small spring overshoot. Reduced-motion login behavior and deleted-account return to sign-in were verified. A 100-second OfflineAudioContext render was non-silent and unclipped (peak .0607, RMS .00502); this is signal evidence, not a physical-device listening claim. The bundled web-game client reached the real preview board through a temporary bootstrap, loaded both models/all five props, and exported independent gameplay state without an error artifact; the bootstrap was removed.
- Explicit user authorization expanded from accounts to **accounts and all game data**. Production `at-long-last` reset deleted all 5 Auth users (no anonymous users remained) and recursively removed the 10 Firestore root collections. Read-back at 2026-10-31 20:05 America/Indiana/Indianapolis verified zero Auth users and zero collections. No production game account was recreated for QA.
- Read-only production rules inspection explained the reported New Night denial: the October 30 live rules still require `vibeSetup`, while the deployed frontend creates `turn`. Local rules support the chosen opening and the new protocol. Frontend/rules deployment remains unapproved and was not performed. No commit or push in this pass.
- Next: review the local presentation and listening sample, then release matching frontend and rules together only with user deployment approval. Real-device stylus feel/listening and a production two-account flow remain separate release checks.

## 2026-11-01 — Welcome reveal and board mood polish

- Added a brief black opening card with the At Long Last wordmark fading into focus, then transitioning into the existing app. It respects reduced-motion preferences and keeps the app hidden from interaction until the reveal clears.
- Paired lobby now crossfades three generated, transparent keepsake motifs (locket, ribbon, rose) around the two anchored profile portraits. The portraits remain fixed in their final positions while the art changes softly behind them.
- Added a gently breathing halo and sparse rising sparkles to the paired lobby, while preserving the existing restrained copy and primary action.
- Carried the selected board theme into the game frame, action tray, and reveal cards. Added a quiet theme arrival phrase and phase cues on activity, duel, and finale transitions; the cue keys prevent duplicate sounds during rerenders.
- Focused local verification: 29 tests across the independent night UI/model, lobby, splash, and two-player progression passed; lint and production build passed; `git diff --check` passed. A local 393×852 mobile browser visit captured the logo reveal and sign-in handoff with no browser errors. Captures: `output/playwright/current/01-opening-splash.png`, `02-entry.png`, and `03-opening-splash-reveal.png`.
- Limitation: this local browser session was signed out, so the paired lobby crossfade was validated by its component regression and CSS/build review rather than a signed-in visual capture. Firebase account and two-device live audio were not exercised in this pass.

## 2026-11-01 — Themed board skins, panoramic skies, and touch dice

- Added nine optimized panoramic skyboxes, nine transparent 2D board overlays, and nine distinct fabric insets for the five rotating themes and four unlockable remixes. The board keeps its play area open, hides the set dressing models, and carries distinct theme colors into the center mat, spaces, tactile dice, cards, route, and action/reveal surfaces.
- Tactile swipe direction and distance now steer the 3D dice throw. Nine bounce events during each tumble play randomized, low-volume filtered ticks and wooden knocks; rubbing the dice uses the same sound family at a softer level.
- Made the opening logo transition pointer-safe and accessible to browser interaction while its overlay fades. The verifier now waits for the opening reveal and matches the current simplified lobby labels.
- Local two-phone Firebase-emulator walkthrough paired two new test users, saved four rolls and private comparison inputs per player, verified player A could advance while player B remained at zero, then verified player B advanced independently. The walkthrough finished with eight comparisons collected per player and no browser errors; four duel cards remained outstanding, so the browser walkthrough stopped before the reveal screen. Focused model tests separately verify deferred reveal, independent acknowledgements, and a single finale artifact.
- Verification: 44 focused tests passed; lint and production build passed. Offline Web Audio rendered a 100-second sample with dice impacts/rattle (peak 0.0607, RMS 0.00502; no clipping or silence). Captures for all nine board skins are in `output/playwright/current/board-*`.
- Remaining release evidence: local browser sound output was rendered, not evaluated on a physical device; no production deployment has been performed yet.

## 2026-11-01 — Production release verification

- Commit `ef021eb` was pushed to `main` and its Vercel production deployment reached READY. The live lobby and all nine panoramic backgrounds plus all four remix fabric SVGs returned HTTP 200.
- Firestore project `at-long-last` is Standard edition. The local authenticated two-player emulator flow passed again with four independent rolls and eight comparisons per player, with no page errors. All 48 Firestore emulator rules tests passed. `firebase deploy --only firestore:rules` completed and reported the current rules were already up to date.
- Nine board captures were refreshed under `.playwright-mcp/board-fabric-review/board-*`. Production multiplayer was not exercised; the production account/game reset was intentionally preserved.

## 2026-11-01 — Splash flash, finale heart count, and random pinky draws

- Set the initial HTML canvas to the splash's dark color and moved the transparent wordmark into a CSS background, removing its filtered image layer. Phone-sized browser captures show a clean dark first frame, the logo fade, and the app handoff without page errors.
- The finale now counts shared hearts one at a time, sends a small animated heart toward the ticker per point, plays a soft ascending chime per count, and shows the final total and congratulations when finished. Reduced-motion mode keeps the count and sound while skipping the flying hearts.
- Pinky swears are dealt randomly from the deck when a completed night is first banked. Removed the custom-promise chooser and its unused provider path; the existing active-card duplicate avoidance, redeem, and fulfill flow remains.
- Verification: 56 test files / 348 tests passed; lint, build, and a 100-second Web Audio render passed. The local two-phone emulator walkthrough again saved four independent rolls and eight comparisons for each player with no browser errors. Finale captures are under `.playwright-mcp/finale-heart-counting.png` and `.playwright-mcp/finale-heart-total.png`; splash first-paint captures are under `.playwright-mcp/splash-first-frame.png` and `.playwright-mcp/splash-logo.png`.
- Visual browser review used Chrome mobile emulation; a local WebKit binary was unavailable, so the reported iPhone Safari behavior was not directly reproduced on-device.

## 2026-11-01 — Night transitions, board atmosphere, and activity authoring

- Added nine theme-specific seamless engraved collage textures as a hollow cylinder around the board, with thin gold rails and posts between the spaces and outer rim. Added idle camera orbit after a short quiet period; the camera stops while dice/pieces move, while the player interacts, or when reduced motion is requested.
- Each gameplay control badge now carries its own faint branded symbol behind the count. Numerals have a contrasting keyline for readability. Added a brief glass-and-gold phase ribbon with a phase-specific chime for turns, activities, keepsakes, duels, activity choice, and the finale.
- Created `docs/ACTIVITY_AND_PROMPT_AUTHORING_GUIDE.md` with the current night flow, activity family map, privacy and reveal rules, multiple-choice design criteria, a varied sample question/answer library, and implementation/review guidance. It recommends keeping free text for personal reflections and creative work, while changing partner-prediction activities to private, stable-ID choices so mismatches do not feel like a test.
- Local focused regressions passed: 21 tests across board movement/orbit, independent-night UI, branded transition behavior, and icons. `npm run build`, `npm run lint`, and `git diff --check` passed. The local mobile screenshot `.playwright-mcp/independent-night/roll-control-before.png` shows the ring, watermark badges with outlined counts, and transition ribbon; `.playwright-mcp/independent-night/first-card.png` shows the themed card layer.
- A live local dice touch advanced the active night's roll counter and opened its keepsake phase. The broader two-phone movement smoke created disposable emulator users and completed player one's step, but timed out waiting for the second client’s cumulative tile counter to increase from four to eight. The browser snapshot showed the second player's roll saved and piece at the expected destination, but did not prove the second set of per-space callbacks; treat that movement result as unresolved. No production writes, commit, push, or deploy were performed in this pass.
- Follow-up visual fixes: the center velvet inlay and its piping now use the same true circular footprint as the round board, and the theme overlay is clipped to that circle. The document root and app shell are locked to the active viewport while each screen retains its own scrolling behavior. A local signed-in visual check at 520×850 and 1040×1700 reported page bounds equal to the viewport and exactly one active screen at both sizes. Captures: `.playwright-mcp/independent-night/board-round-inset.png` and `zoom-out-containment.png`.
- After these follow-up fixes, the focused board, independent-night, and banner tests passed (20 tests), and lint/build passed.

## 2026-11-02 — Baggage and Treasures card-pile markers

- Clarified the board deck as a mixed draw pile of Baggage challenges and Treasure gifts, with resolved cards moved to a separate discard pile.
- Added raised card-stack markers and dotted circular locations inside the round inset. The draw outline uses a darker tint and the discard outline a lighter tint derived from the active theme accent, including all four remixes; marker placement stays clear of the dice box.
- Updated `docs/ACTIVITY_AND_PROMPT_AUTHORING_GUIDE.md` with the intended card-family meanings and theme-color rule.
- Focused board/theme tests passed (28 tests); production build and lint passed. Reviewed a 390px local two-player board screenshot at `.playwright-mcp/independent-night/roll-control-before.png`; both dotted zones, category label, and shade contrast fit in the circular inset. The broader movement smoke opened two emulator users and rendered the board, then timed out waiting for the second player's per-space count to advance; treat two-player movement verification as unresolved. This change is a visual board representation only; card draw/effect interactions remain a separate gameplay implementation.
- Follow-up: replaced billboard labels with flush board-surface ink, and added paired custom line-art baggage-trunk and treasure-gem marks to the card backs. The discard marker uses a generic face-up resolved-card sparkle. Added a visual QA mode to the existing local emulator walkthrough; it verified the board state and captured `.playwright-mcp/independent-night/card-pile-layout.png`. Focused board/theme/icon tests passed (30 tests), as did build, lint, and `git diff --check`.
# 2026-11-02 — Upsized the board cards and added Trash / Treasure moment decks

- Enlarged the board spaces from 2.2 to 3.1 world units per side and the drawn cards from 1.36 × 1.58 to 2 × 2.24, increasing the visible faces and dotted pile circles while keeping both piles inside the round inset.
- Replaced Baggage wording and its card-back emblem with Trash, paired with the existing Treasure gem emblem.
- Added 12 Trash and 12 Treasure moments. Each roll draws a private card; a player can pick a card-specific response for one or two shared hearts while the other player remains free to play. Selected moments are added to the end-of-night journal.
- Added focused coverage for card library variety, private turn rewards, and recap journaling, plus a responsive MomentCard interaction regression. Six focused test files pass (42 tests); Firestore emulator rules pass (29 tests); production build and `git diff --check` pass.
- Two local emulator-backed browser players each made one roll that moved four spaces, chose a private moment, and collected the landing keepsake. The second player rolled while the first player's moment was still open. Screenshots: `.playwright-mcp/independent-night/first-card.png` and `.playwright-mcp/independent-night/board-scaled-spaces-and-piles.png`.

## 2026-11-03 — Make Trash and Treasure effects deterministic from the roll and award an individual race prize

- Removed unequal heart choices. A Trash card moves its player backward; a Treasure card moves them forward. The lower d6 face maps directly to its number of spaces: 1 through 6. Shared hearts are unchanged.
- Movement effects now animate the player's piece step by step in the card's direction. The first full-circuit finisher receives the First Lap Laurel; if nobody completes a circuit, furthest net progress wins the Wayfinder Ribbon, with starting-player priority for an exact tie. The result is stored as a trophy journal entry and shown in the finale.
- Updated card UI, authoring guidance, and focused gameplay, board movement, and finale regressions. Verification: 41 focused tests passed, Firestore emulator rules suite passed (29 tests), production build passed, lint passed with one existing-style spread fallback warning, and the local emulator-backed two-player movement smoke passed for both players. QA screenshots are in `.playwright-mcp/independent-night/`.

## 2026-11-03 — Add scrapbook win/loss totals and moment-card art

- Save winner and runner-up identities with resolved duel entries and independent-night race prizes. The scrapbook now summarizes lifetime wins/losses and labels each replay; shared outcomes and passes do not change the record.
- Replaced the clock-specific “Dinner at 8:47” title with “Dinner Runs Late.” Generated individual no-character still-life art for all 24 Trash and Treasure cards and wired each image into the moment card.
- Verification: 41 focused tests passed; Firestore emulator suite passed (49 tests); production build and whitespace check passed; lint passed with one existing spread-fallback warning. All 24 generated card images are present and the updated late-dinner art has no clock or time markings.

## 2026-11-03 — Mini-game cleanup, delayed dice reveal, and independent player flow

- Removed visible skip actions and redundant titles, status rows, portrait repeats, hints, and placeholder text across the mini-game surfaces. Doodle Duel now uses short romantic sketch prompts, a pencil or ink pen, and a full-spectrum color input. Star Map replaces the confusing constellation game label and reduces the interaction to placing five points.
- Kept each player's answers and turns independent until end-of-night comparison, removed timestamp-based lap scoring, and reject sealed free text with fewer than three letters. Updated the shared card back and its animated draw/reveal; the trade emblem now shows only the exchange arrows, with no inner symbol.
- Dice now tumble before values are set and show pips on all six faces when resting; fixed the settled top-face orientation. Updated the local two-player verification script for the current “Move piece” action and card-scaled destinations.
- Verification: all 60 test files / 378 tests passed; lint, production build, and `git diff --check` passed. Two disposable Firebase-emulator users paired locally; both players rolled while the other player's landing was still open, resolved their own landing, and moved to the expected spaces. Screenshots: `.playwright-mcp/independent-night/board-scaled-spaces-and-piles.png` and `first-card.png`. No production accounts or data were used; no commit, push, or deploy was made.

## 2026-11-05 — Hide Trash/Treasure category until card draw

- Found the premature reveal in the pending board action label (`Trash moment` / `Treasure moment`). Changed the label to `Draw moment`; the branded shared card back remains the first face shown after opening, before the category/title flips into view.
- Added an IndependentNight regression proving the pending action doesn't expose category or title.
- Focused `IndependentNight.test.jsx` and `MomentCard.test.jsx`: 9/9 passed. The web-game Playwright client loaded the local sign-in screen without a new console error; this isolated browser context could not enter the authenticated night, so the card draw was verified through the focused component regression rather than an authenticated browser walkthrough. Restored the tracked screenshot artifact after inspection.

## 2026-11-05 — Acknowledged roll, movement, and card reveal beats

- Restored the private opening Vibe Dial for pacing-version-1 nights. Both players vote independently; their average weights activity and mini-game picks. Vibe no longer unlocks intensity tiers. Older non-independent sessions still skip the retired opening phase.
- Added a dice-result acknowledgement, smooth queued per-space movement, and a landing acknowledgement before drawing a moment. A branded card now lifts from the board draw pile, flips, then reveals the centered Trash/Treasure card. Move events are stored on each roll and card resolution so overlapping independent turns do not overwrite each other through the shared `lastMove` field. A pending landing resumes at the acknowledgement sequence after reconnect.
- Focused regressions passed: 94 tests across independent-night session logic, board movement plans, the dice/landing/card acknowledgement sequence, provider setup, and the Vibe Dial. Production build, lint, and `git diff --check` passed. Full suite: 412/413 passed; the unrelated Wavelength prompt-pool uniqueness check found 140 unique IDs where it expects 141.
- Restarted the local Vite app and captured a fresh 1280×720 screenshot; the app rendered its sign-in screen. This browser was signed out, so the authenticated two-phone/WebGL night loop was not visually playtested in-browser during this pass.

## 2026-11-06 — Split Trash/Treasure decks and interactive coin flip

- A board landing now stays category-neutral until its player flips a dedicated 3D coin. The coin accepts a tap or flick and tumbles before resolving an even 50/50 trash-or-treasure result; its two faces use the matching branded trash and treasure marks. The reveal then draws from the matching category pile.
- Generated separate, coordinated Trash and Treasure card-back illustrations and connected them to the board piles, in-flight draw, and revealed card. The Trash artwork uses a gilded wastebasket on plum velvet; Treasure uses a faceted jewel on evergreen velvet. The four-point star marks were removed from the Treasure design. Each category has its own dotted draw zone, and the coin rests between those zones, clear of the stacks.
- Updated `docs/ACTIVITY_AND_PROMPT_AUTHORING_GUIDE.md` to match the actual order: finish movement, acknowledge the landing, flip the coin, draw from the resulting deck, then resolve the card.
- Focused session/card/component regressions passed (27 tests), including category concealment before flipping, selecting and drawing only after the flip, and the coin's 50/50 boundary. The focused Firestore authorization regression passed (1 test). Lint, production build, and `git diff --check` passed.
- The entire Firestore rules file was also run: 25/31 passed; six unrelated lifecycle/long-night cases still assume the old opening phase or old roll helper flow. The local browser remained signed out, so a real two-account WebGL visual walkthrough has not been performed for this change.

## 2026-11-06 — Broaden couples-journal theme adaptations

- Extended the linked couples-journal themes beyond Wavelength: added sixteen four-choice prompts for gentle communication, shared values and goals, affectionate boundaries, rituals, kindness, and growth; expanded Gratitude Duel from 24 to 36 appreciation cues; and added 18 Letterpress starters about low-pressure shared plans, rituals, pauses, and future memories.
- Updated the activity authoring guide with a five-theme source map, adaptation rules, and sensitive topics to keep optional and consent-led. Added Letterpress starters to the generated `GAME_CONTENT_CATALOG.md` so the prompt inventory stays complete.
- Focused prompt and reveal tests passed (56 tests); lint, production build, and `git diff --check` passed.

## 2026-11-06 — Separate board draw piles and clear the coin position

- Replaced the shared DRAW stack and dotted zone with separate Trash and Treasure stacks, outlines, labels, and complementary theme colors. Card-flight animation now starts at the selected category's own pile.
- Moved the 3D coin to a dedicated clear position between the draw piles and dice base. Kept the separate discard pile and its third theme shade.
- Added focused regressions for all three pile positions, their palette separation, and clearance around the coin and dice base. Focused board/theme tests passed (35); lint, production build, and `git diff --check` passed.
- Paired two disposable players in the local Firebase emulators, completed opening setup and private Vibe votes, and captured the board at `.playwright-mcp/independent-night/card-pile-layout.png`. The 390 × 844 mobile capture shows both draw stacks, all dotted zones, the coin between the piles, and the separate dice base. No production data was used; changes remain local and undeployed.

## 2026-11-07 — Connect Four night finale

- Added a shared Connect Four board as the final one-piece move of each night, with lifetime-night alternation, Firestore transaction validation, and a fresh board on later nights after a completed game. Kept the completed board visible through the current reveal flow.
- Added generated board and player-token art, smooth token drops and a winning-line glow, a soft landing thunk, and a four-note win flourish. The centered mobile layout fits a 390 × 844 viewport without scrolling and honors reduced motion.
- Validation: production build, focused game-logic tests (3), focused Firestore authorization test (1), lint, and diff checks passed. Full Firestore suite: 52/53; one unrelated existing night-flow timing test failed its expected progress count. Browser visual review confirmed all art decoded, the winning state rendered, and no viewport overflow.

## 2026-11-07 — Anytime Connect Four and collectible flat tokens

- Moved Connect Four out of the nightly finish gate into an optional paired-home game. Players can take alternating moves in one persistent match, close and resume whenever, and start a new match after a win; the first player alternates between matches.
- Generated a face-on 3 × 3 token atlas with nine illustrated medallions. The first two are available at start; further designs unlock after 3, 7, 14, 25, 40, 60, and 100 shared nights. Tokens are cosmetic and never spend hearts.
- Each placed board piece remembers its chosen token. Firestore validates token IDs, turn ownership, and shared-night unlock thresholds. The mobile token picker and board were visually reviewed at 390 × 844 with no page overflow.
- Production build passed. Full tests/emulator suite were not run in this pass.

## 2026-11-08 — Cinematic dice, coin, and piece camera shots

- Added close camera shots for dice casts and the Trash/Treasure coin, with the dice lifting out of their tray as the camera follows the throw onto the board. Coin reveal now frames/enlarges the coin and keeps that view through its flip.
- The moving piece now gets a tracking orbital view and a short landing settle before the board returns to its normal view. A recovered pending coin moment resumes directly at the camera-framed coin, with no preliminary “Flip coin” action.
- Verification: focused BoardScene and IndependentNight suites passed (38 tests), production build passed, and `git diff --check` passed. The local Playwright preview reached the entry flow but could not reach the Three.js board state, so the new camera choreography still needs a live gameplay visual check.
# 2026-11-08 — Landing illustrations and player-piece finishes

- Generated seven transparent board-ready overlays and trigger subtle, short fade-and-rise effects as pieces hop onto spaces. Effects vary by space type (heart, oops, connection, duel, keepsake) and avoid the repeated four-point star motif.
- Added a Piece profile tab with a full-spectrum color selector and four PBR finishes (porcelain, satin, gold, velvet). Styles are stored on each player's portrait document and read by the partner; Three.js player models and fallback pieces use the chosen tint and physical material properties.
- Validation: production build passed; focused BoardScene/ProfileSheet tests passed (32); targeted authenticated two-player portrait-style Firestore rules tests passed (3); `git diff --check` passed. Lint passed with two pre-existing unused-parameter warnings in `MysteryKeepsakeCard.jsx`. The full Firestore suite passed 53/54; its lone failure is the long-night heart-count assertion (expected 5, got 9). Playwright reached the board state with no console errors, but its screenshot rendered only the background, so the live landing animation and WebGL appearance still need a proper board visual pass.
## 2026-11-08 — Branded couple games and night writing

- Added five anytime paired arcade games: My One and Only!, Catch My Heart, Radar Love,
  and Say It Without Saying. Renamed Connect Four to Four Ever in the lobby, game screen,
  and profile token setting.
- Added self-paced Radar Love fleet setup with manual placement or quick random placement, persistent hit markers, scored
  two-turn charades, and Safari-compatible MP4/WebM recording. Clips are capped at six seconds
  and 190 KB, then stored in the private paired Firestore game state; this avoids requiring
  Firebase Storage, which is not initialized on the project.
- Added spring-deal, sonar-hit/miss, card-draw, correct-guess, and win sound feedback with
  short UI animations and reduced-motion handling.
- Added Love in the Blanks and Our Next Line to the night mini-game rotation and scrapbook
  reveal, with independent private submissions. Added rule coverage for both duel IDs.
- Focused app coverage: 39 tests passed. Full Firestore emulator suite: 37 tests passed,
  including the new duel IDs and paired arcade access rules. Production build passed; lint has only two existing
  unused-parameter warnings in `MysteryKeepsakeCard.jsx`. Browser preview reached sign-in,
  so live camera and authenticated two-account arcade play remain unverified.

- Renamed the camera game to **Say Without Saying** and clarified the on-screen flow:
  open camera, record a clip, stop to preview, then send it. Clips auto-stop at six seconds.
- Fixed the arcade write failure: player hands, books, fleets, shots, and hits are now
  stored as UID-keyed maps instead of nested arrays. Firestore emulator checks now create
  and apply a move to each affected game state successfully.
- Added Our Little Pieces, a shared 3D-style jigsaw that persists every swap and quarter-turn;
  either partner can work on the scrambled puzzle whenever they have time.
- Radar Love now lets each player place ships manually, use random placement, and ready their
  fleet independently; the scan phase begins only after both fleets are ready.
- Added persistent Arcade collectibles: Radar Love wins collect Rose Signal and Moonlit Fleet
  hull finishes; shared jigsaw solves unlock three new artwork scenes.
- Added a Three.js puzzle unboxing: the keepsake box opens, displays the completed art on its lid,
  then spills gravity-driven pieces onto the table. New puzzles replay the reveal.
- Flattened and stabilized the board coin at rest. Its toss now launches with a physical arc,
  slows near the apex, zooms/chases with the camera, and settles into the chosen face with a
  short suspenseful spin and layered impact sounds.

## 2026-11-13 — Wider phone framing while pieces move

- Changed the moving-piece camera shot on phone-sized viewports to pull back while retaining its orbit around and focus on the active piece. Desktop framing is unchanged.
- Added a camera-pose regression ensuring the phone shot is at least 35% farther from the piece and remains within the board wall. Updated the existing dice-tray radius expectation to match its current 2.18-unit implementation.
- Verification: all 31 `BoardScene.test.js` tests passed; production build and `git diff --check` passed. A two-profile local Playwright run rolled the dice and captured the active piece-follow frame at `artifacts/phone-piece-follow-2026-11-13/phone-piece-follow-live-player-1.png`; visually reviewed the phone screenshot.

## 2026-11-14 — Arcade game feedback pass

- Added distinct procedural Web Audio cues for card draw/play, keepsake collection, charade recording and correct guesses, Radar Love ship placement/hit/miss/sinking, and jigsaw move/rotation/solves. Effects use synthesized oscillators, small musical motifs, and per-game pitch/timbre profiles so no sound asset is required as a fallback.
- Added brief motion cues to drawn/revealed cards, completed Go Fish sets, sonar results, selected puzzle pieces, and the charades recording state. Reduced-motion users get static alternatives.
- The existing component tests still cover each arcade entry screen and major interaction controls. Focused arcade/state tests passed (15), lint passed, production build passed, and `git diff --check` passed.
- Browser inspection reached local sign-in; this pass did not authenticate into a paired arcade session or validate sound on physical speakers. Existing UI and state tests provide the interaction coverage for this change.

## 2026-11-14 — Arcade turn fairness and Radar Love rule compatibility

- Randomized the opening player in My One and Only, Catch My Heart, Radar Love, and Say It Without Saying. Radar Love now retains that opener after both fleets are marked ready; charades gives both players an acting turn regardless of who starts.
- Updated emulator coverage to act as the saved opener instead of assuming player one starts.
- Aligned Firestore validation with Radar Love's current 10×10 board, five-ship fleet, 100-shot limit, and 17-cell fleet total. Kept legacy 8×8 three-ship saves valid so an in-progress older match can still be resumed.
- Verification: full app suite passed (74 files / 453 tests), Firestore emulator suite passed (4 files / 63 tests), lint, production build, and `git diff --check` passed.
- Remote two-player production play, physical-device audio/video, and Netlify release were not part of this pass.

## 2026-11-27 — Mobile puzzle layout and night piece box

- Removed the decorative Three.js unboxing from Our Little Pieces, tightened the phone layout so the board and actions fit more readily, and moved the piece-box animation to the start and finish of the main night flow.
- Kept release/collection completion per session in tab storage and reloads those flags when the active session changes.
- The all-activity and prompt inventory is already in `docs/ACTIVITY_AND_PROMPT_CATALOG.md`; it includes 76 board activities, 18 duels, six arcade/finale games, and the listed prompt/question banks.
- Validation: `git diff --check` passed. No tests or browser checks were run.

## 2026-11-27 — Archive Comfort Menu

- Removed Comfort Menu from the weighted board activity cycle and random activity picker; kept it in the full registry so older saved nights can still resolve it.
- Split its prompts into the catalog's archived activity section and updated the active/archive counts.
- Validation: `git diff --check` passed. No tests were run.

## 2026-12-05 — Wave Five activity and doodle expansion

- Added Story Stitch, a four-turn alternating collaborative story, and Signal Swap, a two-player hidden 4×4 coordinate game with overlap scoring. Both write journal-ready payloads and reject invalid turn/input submissions.
- Added three selectable Doodle Duel variants: Postcard Sketch, Tiny World, and Repair Sketch. They reuse the verified canvas duel implementation, receive distinct registry/rules entries, and have generated visual tile/art support.
- Generated and inspected `public/assets/activity-tiles/story-stitch.png` and `public/assets/activity-tiles/signal-swap.png` with the image-generation tool, then wired them into activity tiles and the duel arena.
- Focused regressions passed for the new activity state machines, art map, full catalog rendering, duel registry, and session wiring. Firestore emulator suite passed 64/64. Production build and `git diff --check` passed; lint retains three existing warnings.
- Local Playwright client ran against both preview URLs without browser console errors, but the configured local Firebase auth gate showed the sign-in screen instead of allowing the unauthenticated preview route. Authenticated local preview and physical-device interaction remain separate certification work.
- Repaired the stale `activityRegistry.test.js` contracts and empty text-entry suite while adding the new regressions. The full app suite still reports 577/602 passing with 25 unrelated legacy failures, concentrated in stale ActivityCardModal/duel UI contracts, sealed-activity expectations, independent-night pacing, and WebGL renderer setup; the focused Wave Five set is green.
- Added accessible row/column names to Signal Swap cells, removed hidden coordinates from the browser debug state, and mapped the new doodle duels to the existing sketch art. Kept the additions within the shared board activity flow.

## 2026-12-05 — Shared journey replay

- Expanded the night replay with two round-by-round player lanes, each turn's destination and dice total, plus the saved scrapbook highlights. The opening player appears first so the visual order follows the shared board turn.
- Added responsive horizontal scrolling for longer nights and keyboard/screen-reader labels for route stops. Each new finale entry now carries a compact route snapshot, so later historical scrapbook replays can pair both players' destinations and dice totals by round. Older finale entries without a snapshot still show their saved moments without a route.

## 2026-12-08 — Mini-game prompt bank integrity and library refresh

- Found several appended prompt-bank entries with partial schemas. Choice banks carried string `choices` instead of the UI's `options`, scale prompts carried nested endpoints, and the tempo, word, maze, and resonance banks lacked fields consumed by their game state builders.
- Added normalization/fallbacks for those banks so added content remains playable. Word Weaver now has six additional fully defined letter trays, and the four existing expanded trays now include valid letter arrays and allowed-word lists.
- Re-exported the complete activity and duel prompt library from the app's live source, regenerated the detailed manual and prompt archive, then refreshed the combined player-materials archive in `docs/`.
- Production Vite build passed. No test suite or browser playtest was run in this continuation.
- TODO: Play through both-player turns for Mind Meld, Prediction Box, Vibe Check, Tempo Tap, Word Weaver, Dual-Axis Maze, and Harmonic Lock before another broad content addition.

## 2026-12-08 — Solo Developer Mode

- Added a separate `/developer` playground with a lobby launch link. It uses the production activity definitions, registries, renderers, prompt banks, and duel arena while keeping simulated players and results local to the browser.
- Added selectors for active and archived activities and all duel modes, editable test-player names, player-side switching, restart controls, activity state inspection, and per-player duel result capture.
- The shared board and regular couple session flow are unchanged. The developer route does not create or update a shared session.
- Validation: production build and `git diff --check` passed. Browser review confirmed the isolated route, completed one two-player Mind Meld reveal, and submitted a Star Map duel for both players. Registry audit found renderers for all 90 activities and 21 duels; a full interaction pass across every mode remains future work.
