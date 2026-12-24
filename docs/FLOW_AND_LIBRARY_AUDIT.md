# At Long Last — Flow and Library Audit

**Scope:** Read-only review of the player journey, authored activity/prompt content, and saved Scrapbook/Collection experience.  
**Repository state reviewed:** `main` at `1ce9136` (`Render sealed prompt-bank entries as text and check activity catalog`), with a clean working tree before this report.  
**Audience:** Couples using the shared game, primarily on phones, plus returning players revisiting saved nights.

## Executive summary

At Long Last has a rich end-to-end night and substantial authored content, but “library” is not one clear product destination today. The activity and prompt catalog is in source and documentation; players encounter content through random board selection. Saved material is split between the Scrapbook, Collection, and Vault, with overlapping keepsakes, promises, relationship milestones, and recaps. The same Scrapbook also has two browsing implementations: a filtered, night-scoped drawer during play and an unfiltered timeline under Our Story.

The recommended direction is an additive information-architecture redesign: give players one clear place to **Explore** activities and prompts and one clear place to **Keep** their shared history, with explicit subsections for Scrapbook, collections, and relationship progress. Keep browsing separate from live-night selection and preserve the current random night rotation. Retain all existing records, IDs, account/pairing behavior, and gameplay mechanics.

## Follow-up implementation status

- Added a read-only **Explore** library, reachable from the paired lobby and **Our Story → Explore**. It searches all registered activity prompt variants and mini-game instructions; filters by format, vibe, and night-rotation status; and reads from the live registries without creating sessions or writing to Firestore. The current source contains 90 activity definitions and 21 registered mini-games, of which 13 are in the new-night rotation.
- Updated the player manual to describe the current 4/6/8-round pace choices, theme agreement, active-night resume, Explore entry points, and the 13 mini-games in the selectable registry. Marked README counts as a historical snapshot and regenerated the complete game catalog from source.
- The active-night drawer and Our Story Scrapbook now share the same night-scope and filter logic; Our Story also offers completed-night selection and replay. Their surrounding summaries remain context-specific. No Firestore schema, account, session, journal, or content IDs were changed.
- Grouped the Our Story destination list into **Scrapbook**, **Explore**, and **Keep**; Collection and Vault remain intact as subsections and their original content routes remain available.
- Added a compact board-theme vote picker directly to paired-night setup. Players can vote for a base theme or “Surprise us” without leaving the lobby; both votes must still agree before a new night starts. Collection keeps its full gallery and unlockable themes.
- Added jump links and headings to Collection for themes, shared progress, promises/milestones, and data export. Every existing Collection feature stays visible in the page.
- Made Vault the single management home for pinkie promises and the full year recap. Collection keeps the promises-and-milestones section and anniversary tools, with direct links into Vault’s Pinkies and Recap tabs. Existing promise and recap data remain available, and opening either tab returns the player to Collection when they entered from there.
- Removed the now-unused Collection recap presenter and its CSS after redirecting recap access to Vault; the shared recap-data builder remains in use and keeps its existing unit coverage.
- Added focused tests for Explore registry counts, later prompt-variant search, rotation filtering, filter reset, and the new Keep navigation path.

## Current journey and information architecture

1. **Sign in or preview.** The lobby provides Google/email authentication, local preview when Firebase is unavailable, and account controls.
2. **Pair.** Players verify email as needed, invite or accept inside the app, and may separately make the permanent mutual Commit. The player manual describes Commit as optional for play.
3. **Prepare a night.** The paired lobby offers a shared pace choice (`Quick`, `Date night`, `Stay awhile`), direct board-theme voting, and a start action. Both players must agree on the same theme before a new night starts; the full theme gallery and unlock actions remain in **Our Story → Keep → Collection**.
4. **Play and resume.** A new night opens with individual voice notes and a first-player coin, then alternating board turns. Landings create activities/keepsakes, each roll draws a Trash/Treasure moment, and paired mini-games are completed before the finale. Saved active sessions can be continued.
5. **Reveal and keep.** Each partner catches the other’s opening note, opens the finale, and sees the shared outcome. They can open the Scrapbook, replay a saved night, or start another.
6. **Browse persistent material.** **Our Story** contains Scrapbook, Explore, and Keep. Keep links to Collection and Vault. Collection includes themes, streak/hearts, Our Bloom, trophies, anniversary, and JSON export; its promise and recap sections link directly to their full Vault views. Vault has Stars, Capsules, Pinkies, and Recap. Both Scrapbook entry points provide night scope, filters, and replay of the selected saved night.
7. **Explore authored content.** Explore searches all registered activity prompt variants and mini-game instructions and filters by format, vibe, and rotation status. Gameplay still selects from the existing active registries; browsing does not affect a current or saved night.

## Findings and recommendations

| Priority | Finding | Evidence | Recommendation |
| --- | --- | --- | --- |
| Addressed | Saved memories had multiple labels and separate browsing controls. | The active-night drawer and `OurStoryScreens` use different surrounding layouts; the drawer includes summary counts and the Our Story screen includes relationship story moments. | Unified the **Scrapbook** name and shared night-scope/filter logic and replay behavior. Kept each context’s useful summary and entry point. |
| Addressed | Required theme agreement used to send players into the broad Collection destination. | The lobby previously routed missing or mismatched votes to Collection, where `ProgressHub` places `ThemePicker` among unrelated progress and export sections. | Added a compact lobby picker for base themes and “Surprise us.” The lobby status reports loading, agreement, mismatch, and partner waiting states; unlockable themes and the full gallery remain in Collection. |
| Addressed | The authored content library was unavailable to players. | Activities are randomly selected from active registries; prompt data is in `contentPackData` and feature banks. | Added optional, read-only Explore with search, format/vibe/rotation filters, and previews. It does not create a session or change the current-night rotation. |
| Addressed | Collection and Vault used to duplicate promise management and recap entry points, while Collection remained a long mixed-purpose stack. | Collection and Vault both presented pinkie promise actions and year recap content. | Collection remains the home for themes, growth, anniversary, and export. Vault is the single home for promise management and the full recap; Collection links straight to those Vault tabs and preserves return navigation. Added a **Keep** destination and Collection jump links. |
| Addressed | Current player guidance and catalog documents disagreed about what the app offers. | `PairingHome` exposes three pace options and `sessionPresets.js` defaults to Quick. The player manual previously described a Long-only night. README activity counts describe an October snapshot; the activity catalog had a December 5 snapshot; `GAME_CONTENT_CATALOG.md` said it was generated November 6. | Updated the manual, marked older README counts as a historical snapshot, and regenerated the complete catalog from source on December 24, 2026. Keep archived entries clearly marked rather than removing their definitions. |
| Addressed | Navigation language distinguished features inconsistently. | The earlier destination labels mixed “Memories,” “Activities,” “Collection,” and “Vault” without showing their relationship. | Standardized the top-level destinations as Scrapbook, Explore, and Keep; gave Collection and Vault separate descriptions; aligned Collection jump links and changed the export heading to “Your data.” Existing route names remain available as secondary destinations. |

## Recommended redesign path

### 1. Keep gameplay and data behavior intact

- Preserve sign-in, invitations, optional mutual commitment, active-night resume, alternating turns, random content selection, privacy rules, reveal timing, and replay behavior.
- Do not replace the random activity/duel rotation with browse-and-pick behavior. Explore is for preview and discovery; current gameplay continues to draw from the active registry.
- Keep current saved items, archived records, collection progress, and content IDs renderable. Introduce no reset or destructive migration.

### 2. Clarify the primary destinations

- **Play:** paired home, current night, pace, shared theme agreement, and resume/start actions.
- **Explore:** read-only activity and prompt catalog with search, filters, active/archive state, and short previews.
- **Keep:** one entry point for collections, milestones, promises, and progression. Keep JSON export easy to find; Scrapbook remains a direct Our Story destination.
- Retain “Our Story,” “Vault,” and old deep links as aliases or contextual labels during transition; do not strand existing content.

### 3. Deliver incrementally

1. Reconciled the player manual and regenerated the content catalog from current source registries.
2. Shared Scrapbook browsing controls are implemented without changing journal documents; consider consolidating visual presentation as a separate follow-up.
3. Grouped Collection and Vault under **Keep**, added Collection jump links, and centralized promise management and the full recap in Vault. Collection retains direct links to both relevant tabs and returns to the original Collection view when the player closes Vault.
4. Added the read-only player-facing Explore catalog from existing registry data. Browsing does not persist state to Firestore.
5. Review the new information architecture on phone and desktop before considering any broader visual redesign.

## Data preservation and safety constraints

- Firestore rules make `journalEntries` append-only (`create` and participant-scoped `read`; no update/delete) and disallow deletion of activity records. Couple progress is stored in `coupleProgress` and updated through explicit transactions.
- Journal export is participant-scoped and currently requests up to 2,000 entries; preserve the existing export and verify its completeness behavior before changing archive presentation.
- Keep activity, duel, prompt, theme, keepsake, and journal IDs stable. Historical sessions may reference archived activity definitions, so “archive” should affect discovery/selection, not renderability.
- Any proposed schema change, data migration, or destructive action is out of scope for this redesign and requires a separate backup, compatibility, and approval plan. No production data was read or modified for this audit.

## Evidence and validation boundaries

- Reviewed current route/composition code in `LobbyScreen`, `PairingHome`, `OurStoryScreens`, `ProgressHub`, `JournalDrawer`, and the activity/session registries; read the player flow manual, catalog docs, README, progress log, and playtest log.
- Inspected existing November 22, 2026 mobile captures for the paired lobby, theme picker, Scrapbook, and night replay. The playtest log records successful two-player paths at 390px and 1280px, plus 621 application tests and 63 Firestore rule tests at that time. These are historical artifacts, not a fresh run against this checkout.
- The original audit was source- and artifact-based; no current authenticated two-player walkthrough, live production account, or real device was used. On the implementation checkout, `npm run build` passes, `npm run lint` exits cleanly, and `git diff --check` is clean. Focused Explore, navigation, Scrapbook, finale, activity, duel, prompt-bank, and turn-flow tests pass; current lobby, Vault, board, and Collection-to-Vault link tests pass 49/49. The full unit suite passes all 697 tests across 191/191 files. No production data was accessed or changed.

### Acceptance criteria for a follow-on implementation

- A player can start or resume a night with the required theme agreement visible at setup, without navigating a long progress page.
- The same Scrapbook filters, night scope, saved entries, and replay remain available from all Scrapbook entry points.
- A player can browse active and archived activities/prompts without changing session data or exposing private answers.
- Existing journal history, completed-night replay, themes, flowers, trophies, promises, anniversary data, and export remain available after navigation changes.
- The primary destinations and actions are understandable at 390px and desktop widths, with keyboard and screen-reader labels retained.
