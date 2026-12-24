# At Long Last — Player Game Flow Manual

*Current-flow reference, checked against the paired lobby and session presets.*

## What a night is

At Long Last is a two-player, shared-heart board night with an individual lap prize. The shared hearts belong to the couple’s night; they are not either player’s health. Each player moves their own piece and resolves its landing. Once the required landing and shared prompt are complete, the board turn advances automatically. Shared comparisons gather at the end.

## Before the first roll

1. Sign in with Google or email. On the hosted site, a sign-in screen should appear. **Preview / Local play** is an offline fallback and does not sync between devices.
2. Invite your person by the email they use to sign in. They accept the invitation inside the game. Both accounts must be paired before beginning a shared night. The separate permanent **Commit** step is optional for play.
3. From the paired lobby, choose a shared pace: **Quick** (4 rounds, about 10 minutes), **Date night** (6 rounds, about 25 minutes), or **Stay awhile** (8 rounds, about 40 minutes). The room owner chooses for both players; the other partner can see the selected pace.
4. Both players need to agree on a board look before the night begins. Use **Pick a board theme** in the paired lobby to vote for a base theme or **Surprise us**. Your person votes separately, and both votes must match. Existing couples with a saved shared theme keep that prior agreement. The full gallery and unlockable themes remain under **Our Story → Keep → Collection → Themes**.
5. From the paired lobby, choose **Begin our night**. If a saved night is already active, choose **Continue our night** to resume it.
6. Each player records and sends a short voice note for the opening Kiss Courier. Recording pauses the music. Once a note is sent, tap **Begin our night** on that screen to enter the board. Each can send a note independently; the saved first-turn coin decides who rolls first.

The paired lobby’s **Explore activities** link and **Our Story → Explore** open the activity and prompt library. Browsing previews activities, prompts, and mini-games without starting a night or changing its saved state or random selection.

## The night, in order

```mermaid
flowchart TD
    A[Sign in and pair] --> B[Choose pace and agree on theme]
    B --> C[Begin selected night]
    C --> D[Each player sends an opening voice note]
    D --> E[Portrait coin toss chooses who rolls first]
    E --> F[Active player rolls]
    F --> G[Piece moves by the sum of two dice]
    G --> H[Resolve the board landing]
    H --> I[Coin flips and draws this roll's Trash or Treasure card]
    I --> J[Reveal and move with the card]
    J --> K[Finish any shared prompt; turn advances automatically]
    K --> L{Both completed the selected number of rounds?}
    L -->|No| F
    L -->|Yes| M[Finish any remaining night actions]
    M --> N[Complete shared comparisons and reveals]
    N --> O[Each catches the partner's opening kiss]
    O --> P[Open tonight's reveals and count the hearts]
    P --> Q[Finale, individual prize, and scrapbook]
```

## When and how the dice are rolled

- **The board turn alternates automatically.** Finish the landing, resolve its Trash or Treasure moment, and complete any shared activity attached to that roll. Your partner’s roll becomes available when the required work is complete; there is no separate pass control.
- **Either player may be chosen to start.** A portrait coin appears at the first board visit. Tap it to reveal the saved starting player, then Continue. Only that player can make the first roll.
- There is no Vibe dial or tone ballot at night start. New nights go from the opening kiss to the board and first-turn coin.
- Tap or swipe directly on the dice. The camera rises to the dice, then pans back down toward the board as they tumble out of the tray. The gesture changes the visual throw and its strength; it does not choose the result. Keyboard Enter/Space also works on desktop.
- The app waits about **620 ms** before choosing two random six-sided values. The 3D dice then tumble for about **2 seconds**, and the piece hops one space at a time, with a short sound on each step.
- **The two dice are added together for the main move.** For example, a 2 and a 5 move the piece seven spaces. Double ones move two spaces; they do not cause another roll.
- Each player has one roll in each round: four in Quick, six in Date night, or eight in Stay awhile. The active board turn passes from one partner to the other after the current landing is resolved.

## What happens after a roll

Every roll creates two things: a landing on the 20-space board and one randomly drawn **Trash or Treasure moment**. The moment card is shown after the main piece movement.

### 1. Resolve the board landing

The landing is chosen by the destination space. Current effects are:

| Space | What it does |
| --- | --- |
| Heart | Adds 2 shared hearts. |
| Oops / snag | Removes 2 shared hearts. A Midnight Snack keepsake or unused tender momentum can cushion this. This is a change to the shared heart total, not player health. |
| Duel | Adds 1 shared heart to that round’s showdown reward. |
| Connection | Creates a mood-weighted activity or prompt for the player who landed. Complete your part and save it. |
| Mystery Card | Reveals a keepsake. Tap the card to collect it; collecting costs no hearts. Keepsakes may grant a one-use perk. |

Heart, Oops, and Duel effects apply from the main landing. Connection activities and keepsakes have a follow-up action. The roll’s moment card is a separate step and must also be resolved before you roll again.

### 2. Resolve the moment card

- After the piece lands, the game flips the coin and draws a card automatically. The Trash or Treasure result is random and equally likely; the matching pile supplies a card from that category. Each deck currently has 18 moments: 12 base cards and 6 Expanded Edition cards.
- The **lower** die determines card movement: a value from 1 to 6 spaces. Treasure moves your piece forward that many spaces; Trash moves it backward.
- Tap **Continue** to apply it. The card changes board/race progress; it does not add or remove hearts and does not trigger another board-space reward or a second card draw.
- The sum of the dice controls the main landing; the lower die controls only this separate card movement.

If your landing also created a Connection activity or a Mystery Card, finish that too. The next player’s roll becomes available automatically after the required landing and shared prompt are complete.

## The shared comparisons

One shared mini-game is selected for each round when the first player rolls that round. It is not opened as a gate before the two personal turns. Once both players have taken all rolls for the selected pace, the shared mini-games appear for each player to submit their side. The final reveal waits until the board landings, moment cards, and both sides of every shared mini-game are resolved.

The current rotation contains these thirteen mini-games:

- **Wavelength:** answer five multiple-choice questions and guess your person’s answers; compare the choices at the end.
- **Kiss Courier:** play the short send-and-catch kiss animation. This is separate from the recorded voice notes sent at the start of the night.
- **Keepsake Sketch:** draw the selected prompt.
- **Postcard Sketch:** draw a tiny postcard from a place you would like to visit together.
- **Tiny World:** each player draws a detail from the same little-world prompt.
- **Repair Sketch:** draw a gesture, object, or place that helps you reconnect.
- **Portrait Panic:** send three drawing cues, then draw from the cues your person sent.
- **Letterpress:** add words to a shared sentence starter; the sentences are compared at the end.
- **Gratitude Duel:** each person responds to an appreciation prompt.
- **Star Map:** privately rank sentimental values, then compare rankings.
- **Quiet Moment:** choose a short breath, grounding, or muscle-release exercise.
- **Love in the Blanks:** choose words for a short story; each player's version is revealed later.
- **Our Next Line:** add eight words to a story or song seed; both versions are woven together at reveal.

Selection uses built-in activity weighting and avoids repeating a mini-game until it has used the available pool, then begins another pass. Players do not set a tone mix. Each player can submit their own response at their pace. A few sealed or paired interactions have a reveal step; the game makes those explicit. A partner may need to finish their response before that particular comparison can resolve, but other completed work stays saved. The former Vibe dial and Art Flash are not in the current flow; historical session records remain readable.

## The opening kiss and the final catch

These are the recorded voice notes, not the Kiss Courier mini-game animation:

1. At the beginning, each player records and sends one voice note (up to eight seconds).
2. After all rolls and comparisons are finished, each player opens **Catch their kiss** and catches the other player’s note.
3. The night can open its final reveals once both notes have been caught by the recipient.

## Finale, hearts, and the individual prize

After the required actions and catches are complete, tap **Open tonight’s reveals**. The game resolves the saved activities and comparisons, writes the scrapbook entries, and animates the shared-heart total into the finale.

From the finale or a saved scrapbook night, **Replay this night** pairs the two board routes by round, including each dice total and landing, above the scrapbook moments saved that night. New finale entries carry a compact route snapshot so the board journey is available in later scrapbook replays.

The individual prize is based on board progress, not response speed or timestamps:

- First to complete a lap (20 cumulative spaces, including moment-card movement) earns the **First Lap Laurel**.
- If neither player completes a lap, the player furthest along earns the **Wayfinder Ribbon**.
- If both first cross in the same roll number, the night’s starting-player order breaks the tie.

The finale shows the shared hearts, keepsakes, saved moments, and individual prize. From there, open the Scrapbook, share the keepsake capsule, or start another night.

## Optional trade

The Trade control can be used during the board night. Offer one keepsake you own. Your person chooses one of their own keepsakes to return when accepting. Both players need a keepsake to complete the exchange; the recipient can pass, and the sender can cancel a pending offer. Trading does not use a roll.

## Our Story and Keep

Open **Our Story** from the paired lobby to reach **Scrapbook**, **Explore**, and **Keep**. Explore is a read-only activity and prompt library. Keep contains two destinations:

- **Collection** holds themes, shared progress, Our Bloom, trophies, anniversary tools, and data export. Its promises and recap links open the corresponding full views in Vault.
- **Vault** holds shared stars, time capsules, the Pinkies promise ledger, and the year recap. Closing Vault returns you to Collection if you opened it from there.

The same saved promise and recap data remain available in Vault; Collection links directly to those views.

## Quick answers

**Do I wait for my person before rolling?** The next roll becomes available when the current landing, its moment, and any attached shared activity are complete. Turns alternate automatically. Shared comparison answers can be submitted separately.

**What do the dice numbers mean?** Add both dice for the main move. Use the lower die for the separate Trash/Treasure card movement.

**Why did I get another card after landing?** Every roll draws one Trash or Treasure moment. A Mystery Card board space can also award a separate keepsake.

**Are hearts health?** No. The heart total is shared by the couple. Board Oops spaces can subtract from that shared total; Trash moment cards move a piece backward instead.

**Why does the app show Preview / Local play?** That mode is meant for offline/demo use and does not sync accounts. If it appears on the hosted site, the production Firebase build configuration is missing; use the sign-in screen for shared play.

## Implementation notes for future updates

- This guide describes the active alternating-turn night in `IndependentNight`; older saved session paths remain available for compatibility.
- The paired lobby lets the room owner choose Quick, Date night, or Stay awhile for both players; Quick is the initial selection.
- The couple-wide theme can be selected from the paired lobby or from **Our Story → Keep → Collection → Themes**. Each player votes; the night starts after both votes match.
- Session state and each player’s night steps are saved to Firestore in shared play. A browser refresh can reopen the active session; unsent text and a sealed Wavelength reveal commitment may remain specific to the original tab/device.
- Some older names and screens remain in the code for archived or historical sessions. The activity browser marks items outside the current rotation and does not change what gameplay selects.
