# At Long Last

Live app: https://at-long-last.netlify.app

A remote two-player board game for couples: shared nights, prompts, cooperative activities, duels, and a scrapbook that grows with your relationship. Built with Vite, React, Three.js, Firebase Authentication, and Firestore.

For the current player-facing sequence—including when to roll, what each die does, and how end-of-night comparisons work—see the [Player Game Flow Manual](docs/PLAYER_GAME_FLOW_MANUAL.md).

## Connect once, come home together

Sign in with Google or email/password, verify your email if needed, then enter your person’s sign-in email. They see a private invitation inside the game when they sign in with that verified address. They can accept or decline; the sender can cancel a pending invitation. **No codes or invitation links are shown. No invitation email is sent by an external email-delivery service.** The waiting screen explains that your person needs to open the game and sign in.

Accepting saves the connection for both accounts and celebrates your shared beginning. Later visits open your shared home; **New night** starts a session and **Continue** resumes the same session on either device. An invitation connects your accounts; the separate mutual **Commit** confirmations make it permanent. If both people have sent invitations, accepting one cancels the recipient’s outgoing invitation first.

**Commit** requires a verified email and explicit permanent confirmation from each person. After both consent, their normalized email addresses are locked to this pair. The client offers no unpair, reset, or replacement partner, and Firestore rules reject those operations, including a new account attempting to reuse a locked email. Before mutual commitment, either person may cancel the connection; its history remains archived. This is an application guarantee enforced by the deployed rules, not a claim that database administrators cannot modify their database. The lock applies to the recorded email addresses; it cannot identify a person using a different address.

Connection, commitment, the first completed night, and **10, 25, 50, and 100 completed nights** receive dated scrapbook entries. Each has a full-screen animated celebration with selected player pieces and an original piano/celeste/string cue. First-night and later milestone music have separate arrangements. Sound follows the audio setting and browser playback permission; **Sound on**, **Mute sound**, and **Continue** remain available throughout. Reduced-motion preferences remove the animation. Per-player receipts prevent acknowledged celebrations from replaying on every visit. The relationship prologue appears at the start of the scrapbook. Existing history and custom names are retained; old milestones are not assigned invented dates.

## Commands

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
npm run test:rules
```

`test:rules` starts a Firestore emulator. If an emulator already runs on port 8080, use:

```bash
FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 npx vitest run --config vite.rules.config.js
```

For isolated two-account local testing, set `VITE_USE_FIREBASE_EMULATORS=true` and use a demo Firebase project with Auth on port 9099 and Firestore on port 8080. Never use production accounts for permanent-commitment tests.

## Firebase setup and data

Copy `.env.local.example` to `.env.local` and supply the Firebase web-app values:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_APP_ID=at-long-last
```

Enable Google and email/password authentication and configure authorized domains. Realtime play requires a Firestore database, `firestore.rules`, and `firestore.indexes.json`. The existing production project already has a database; configuring a web app alone does not deploy the rules.

The main collections are `profiles`, `couples`, `playerCouples`, `coupleInvites` (legacy compatibility), `emailInvitations`, `sessions`, `activities`, and `journalEntries`. Permanent email reservations live in `pairingLocks`; relationship events live in `pairingMoments`; acknowledgment receipts live under each profile's `celebrationReceipts`. Email invitations are restricted to their sender and the verified recipient; there is no public account directory. Couple history, moments, and receipts remain restricted to their participants/owner. Commitment consent, email locks, and its moment are saved atomically. Night milestones are banked with lifetime progress, once per completed session.

Without Firebase configuration the app supports **local preview** for UI/gameplay checks. Preview does not create a real connection or permanent email lock.

## Activity and prompt library

Browse activities, every registered prompt variant, and mini-games from **Explore activities** in the paired lobby or **Our Story → Explore**. The in-app library reads from the current registries, distinguishes items in the night rotation from reference or legacy entries, and never changes an active or saved night.

The detailed inventory below is a **historical October 29, 2026 snapshot**, not a current count. For the current source-backed inventory, see the [Game Content Catalog](docs/GAME_CONTENT_CATALOG.md), generated on December 24, 2026 with `node scripts/generate-game-content-catalog.mjs`.

“Possibilities” below means authored prompts, puzzles, rhythms, or scenarios actually connected to a registered activity. Responses, photos, drawings, timing, bid sequences, and replay order create additional variation. Those are not presented as a finite authored content count. A shared question can appear in more than one activity, so adding bank sizes does not count globally unique questions. Presets and board routing change which entries appear during a night, not these bank sizes.

### Cooperative and sealed activities — 13

| Activity | Implemented content | Additional response possibilities |
| --- | --- | --- |
| Mind Meld | 56 questions | 4 choices each; 16 ordered answer pairs per question, **896** question/answer-pair configurations |
| The Prediction Box | 58 questions | 4 choices; 16 answer/prediction pairs per question, **928** configurations for a fixed pair of roles |
| The Vault | 20 prompts | Written responses are open-ended |
| Same Wavelength | 58 prompts | Two sealed written answers; open-ended |
| Mutual Yes | 20 prompts | Yes / Maybe / Not right now; 9 response pairs each, **180** configurations; individual non-mutual choices remain concealed |
| Vibe Check | 20 scales | Each person selects an integer from 0–100: 10,201 ordered pairs per scale, **204,020** prompt/pair configurations |
| Tempo Tap | 8 rhythm patterns | Real-time tap timing varies |
| Word Weaver | 6 letter trays | **141** accepted tray/word entries, **130** unique words across trays; submission combinations/order vary |
| Dual-Axis Maze | 2 mazes | Shared movement paths and timing vary |
| Blind Canvas | 22 prompts | Drawings are open-ended |
| Harmonic Lock | 8 target rounds | Two integer controls from 0–100: 10,201 ordered control pairs each, **81,608** round/pair configurations |
| Bluff Bidding | 25 topics | Bids and written answers vary |
| Photo Flashback | 20 prompts | Photos and captions are open-ended |

Word Weaver's tray dictionary sizes are **Hearts 28**, **Related 16**, **Ocean 14**, **Listen 35**, **Smiles 20**, and **Garden 28**. Repeated words in different trays account for the difference between 141 tray/word entries and 130 distinct words.

### Prompt, ritual, and journal activities — 63

These entries accept open-ended responses. The count is the original authored prompt plus the additional variants used by `pickActivityPrompt`. **All 63 entries have 12 prompts each: 756 authored prompts total, up from 213 (543 additions).** The original prompts remain available. New prompts vary the situation, perspective, memory, or creative constraint while keeping each activity's identity and existing two-turn response flow. Saved prompt history favors unseen material and then the least recently encountered prompt. Existing in-progress cards keep their saved question.

| Activity | Authored prompts |
| --- | ---: |
| Comfort Menu | 12 |
| Small Mercies | 12 |
| Weather Report | 12 |
| Receipts | 12 |
| Future Artifact | 12 |
| Postcard From Next Year | 12 |
| Translation | 12 |
| Map Pin | 12 |
| Director's Commentary | 12 |
| House Rules | 12 |
| Growth Ring | 12 |
| Anchor Memory | 12 |
| Unsent Draft | 12 |
| Gratitude Snapshot | 12 |
| Shared Seed | 12 |
| Cursed Date | 12 |
| Yelp Review | 12 |
| Build-A-Cult | 12 |
| Lore Drop | 12 |
| Two Truths and a Dream | 12 |
| Alternate Universe Job | 12 |
| Apocalypse Role | 12 |
| Pet Peeve Love Letter | 12 |
| Conspiracy: Us | 12 |
| Wikipedia: Us | 12 |
| Theme Song | 12 |
| Bad Advice | 12 |
| Villain Origin | 12 |
| Nudge Wars | 12 |
| Sound Capsule | 12 |
| Replay | 12 |
| Wanted List | 12 |
| Slow Morning | 12 |
| Confidence Fit | 12 |
| Whisper Line | 12 |
| Scent Memory | 12 |
| How I Like To Be Held | 12 |
| That Look | 12 |
| Flirt Resume | 12 |
| What I Miss Today | 12 |
| Date That Never Ends | 12 |
| Secret Admiration | 12 |
| After Hours | 12 |
| Landing Lights | 12 |
| Rewind | 12 |
| Rose, Thorn, Seed | 12 |
| Ordinary Treasure | 12 |
| Invisible Backpack | 12 |
| Gentle Signal | 12 |
| Five-Minute Tradition | 12 |
| Museum of Us | 12 |
| Wrong Answers Only | 12 |
| Couple Mascot | 12 |
| Tiny Shark Tank | 12 |
| Plot Twist | 12 |
| Soundtrack Shuffle | 12 |
| Emoji Forecast | 12 |
| Closer Than Words | 12 |
| Date Trailer | 12 |
| Favorite Detail | 12 |
| Green Light Tonight | 12 |
| Chemistry Recipe | 12 |
| Doorstep Scene | 12 |

### Duels — 16

| Duel | Implemented possibilities |
| --- | --- |
| Star Map | Rank 5 of 12 sentimental values; compare at night reveal |
| Heartbeat Hold | Legacy hold scenario; replaced by Quiet Moment |
| Letterpress | 24 sentence starters; each player contributes 4 words |
| Quiet Moment | 3 calming choices: breath, grounding, muscle release |
| Gratitude Duel | 24 appreciation prompts; one private response each |
| Keepsake Sketch | One matched prompt per night; 60 scene prompts plus 18 gentle portrait prompts |
| Portrait Panic | Each player sends 3 cues, then draws from the cues received |
| Wavelength Slider (Archived) | Scale prompts merged into Wavelength; legacy sessions preserved |
| Emoji Court | 1 writing prompt; text/emoji vary |
| Reaction Heart | 1 reaction scenario, 2 possible target symbols (heart/spark); delay and reaction timing vary |
| Kiss Courier | 1 hold scenario; timing varies |
| Fever Dream Date | 1 writing prompt; text varies |
| Trailer Voice | Archived; its voice prompt is folded into Kiss Courier |
| Temperature Check | Archived; its closeness scale prompt is merged into Wavelength |
| Slow Draw | Archived as a separate game; its portrait prompts are in Keepsake Sketch |
| Wavelength | 65 multiple-choice prompts and 11 scale prompts; each match mixes 4 choice prompts and 1 scale prompt |

The active new-night pool contains Wavelength, Kiss Courier, Keepsake Sketch, Letterpress, Gratitude Duel, Star Map, Quiet Moment, and Portrait Panic. Portrait Panic exchanges three drawing cues independently before each player draws from the cues received. Heartflash, standalone Wavelength Slider, and standalone Temperature Check are hidden; their scale prompts now appear inside Wavelength. Wavelength always mixes four multiple-choice questions and one 1–10 scale question. Scale guesses within one point count as close matches.

Counts are derived from the registered entries in `src/features/session/activityRegistry.jsx` and `duelRegistry.jsx`, the definitions in `contentPackData.js`, and the active banks in `expandedPromptData.js`, `activityPromptExpansion.js`, `connectionGameData.js`, `sealedActivityData.js`, `waveTwoGameData.js`, `waveThreeGameData.js`, `waveFourGameData.js`, and `wavelengthDuelData.js`. Definition descriptions, unused fallback components, collection items, and proposed activities are not counted as extra games.

## Project layout

- `src/features/couple`: authentication, durable invitation/pairing, permanent consent locks, progress and milestones.
- `src/features/session`: board/session state, activity and duel registries, prompt banks, realtime actions.
- `src/components`: shared home, scrapbook, collection, gameplay screens, and cinematic celebrations.
- `src/audio`: music engines and original celebration arrangements.
- `src/board`: Three.js board scene.
- `public/assets`: board, interface, audio, and player assets.

## Verification boundaries

Local automated checks cover UI/provider logic and Firestore authorization, including simultaneous session creation, email verification, immutable commitments, archived history, and idempotent milestone banking. Isolated two-account browser checks exercise joining once, both consents, shared night creation/resume, scrapbook entries, ceremony receipts, and narrow-screen layouts. Milestone visual checks may use emulator fixtures; they are separate from rule tests of actual night banking. Browser-engine and offline audio rendering checks do not substitute for physical iPhone/iPad playback or a complete real-world night. Deploy both the application and its matching rules before treating this feature as live.

Connection-feature verification baseline: **237 UI/logic tests and 31 Firestore rule tests passed**, with lint and production build passing. Chromium and WebKit each completed the two-account flow on desktop and phone-sized viewports. WebKit logged canceled Firestore emulator stream requests during navigation; a separate stability check found no idle-page errors and successfully reopened the saved session. Physical iPhone/iPad audio and production deployment remain unverified.

Prompt expansion verification: **239 UI/logic tests passed**, with lint and production build passing. Registry tests reach all 756 prompts before repeating, retain history across saved nights, and preserve completed prompt/answer payloads. Browser component checks exercise new prompts through both response turns at desktop and 390px widths; no database or rules changes are needed for this expansion.

Email-invitation onboarding replaces the former link/code menus. Firebase sessions refresh their identity token on restoration so deleted sign-in accounts return to sign-in rather than recreating a stale profile. The owner explicitly authorized a one-time reset of all existing Firebase game data and sign-in accounts while implementing this flow. That administrative reset is separate from the irreversible in-game Commit controls.

Email onboarding verification: **242 UI/logic tests and 38 Firestore rule tests passed**, with lint/build passing. Two-account emulator checks cover invitation discovery by verified email, decline, cancel, accept, both permanent consents, celebration receipts, scrapbook, and shared-session resume. Login streaks are available inside Collection rather than above the invitation controls.
