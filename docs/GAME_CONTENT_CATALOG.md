# At Long Last — Game Content Catalog

Generated from the current game data on 2026-12-24.

This is the complete catalog of authored, data-driven game content and player-facing choice pools: prompts, drawing ideas, Pinky Swear promises, activities, duels, board themes, keepsakes, progression rewards, and visual selections. It includes the stable IDs and the stored copy/options so each entry can be traced back to its source.

It does not list transient runtime variables (such as a player’s current position), account data, or freeform answers entered by players. Those values are created or supplied while the game runs and are not a finite authored catalog.

Regenerate after changing these data tables with `node scripts/generate-game-content-catalog.mjs`.

## Contents
1. [Activities and duels](#activities-and-duels)
2. [Night questions and vault prompts](#night-questions-and-vault-prompts)
3. [Connection games](#connection-games)
4. [Sealed activities](#sealed-activities)
5. [Wave two prompts and puzzles](#wave-two-prompts-and-puzzles)
6. [Wave three prompts and layouts](#wave-three-prompts-and-layouts)
7. [Wave four prompts](#wave-four-prompts)
8. [Expanded and themed prompt pools](#expanded-and-themed-prompt-pools)
9. [Authored activity prompt variations](#authored-activity-prompt-variations)
10. [Original and expanded activity prompts](#original-and-expanded-activity-prompts)
11. [Wavelength duel](#wavelength-duel)
12. [Letterpress shared sentence starters](#letterpress-shared-sentence-starters)
13. [Board spaces and keepsakes](#board-spaces-and-keepsakes)
14. [Night setup and vibe choices](#night-setup-and-vibe-choices)
15. [Board themes and scene decorations](#board-themes-and-scene-decorations)
16. [Player pieces and visual styles](#player-pieces-and-visual-styles)
17. [Portrait frames](#portrait-frames)
18. [Pinky Swear promise draw deck and progression](#pinky-swear-promise-draw-deck-and-progression)
19. [Our Bloom flower collection](#our-bloom-flower-collection)

## Activities and duels

Source: `src/features/session/contentPackData.js`.

### `activityDefinitions` (90 entries)

```json
[
  {
    "id": "comfort-menu",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Comfort Menu",
    "prompt": "When I'm overwhelmed, what actually helps is...",
    "description": "Build your personal comfort cheat sheet for each other.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "support",
      "needs",
      "cozy"
    ],
    "label": "Comfort Menu",
    "prompts": [
      "When I'm overstimulated by noise, people, or screens, the most helpful reset is…",
      "What does comfort look like when you're sick — not sad, just physically wiped out?",
      "If I could only remember one sentence from your comfort menu on a bad day, what should it be?",
      "Design a comfort menu for *us* as a team on a day when we're both running on empty."
    ],
    "design": {
      "title": "Comfort Menu",
      "whatItDoes": "Turns “support me” from mind-reading into a usable menu. Couples fail at comfort not from lack of care but from guessing wrong — offering advice when the partner wanted company, or company when they wanted space. This activity externalizes preferences *before* a crisis.",
      "whyPromptsWork": "They move from crisis (“overwhelmed,” “go quiet”) → low-energy logistics (“three-item menu,” “ten-minute reset”) → anticipation (“difficult morning,” “waiting for news,” “plans fall through”). Each prompt forces a verb: say / do / bring. That verb is the gift.",
      "playWhen": "Early in a night, or after a hard week. Pair with Gentle Signal — Comfort Menu is *what* helps, Gentle Signal is *how* to ask for it.",
      "makeItLand": "Answer with one concrete thing, not a philosophy. “Bring tea, sit nearby, don't ask questions” beats “just be there.” **Watch out:** Don't debate each other's menus. If one partner wants space and the other wants closeness, both menus are true.",
      "watchOut": "Don't debate each other's menus. If one partner wants space and the other wants closeness, both menus are true.",
      "twist": "Each partner writes the *other's* comfort menu from memory, then compares. The gaps are the real conversation."
    }
  },
  {
    "id": "small-mercies",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Small Mercies",
    "prompt": "Name one tiny thing I did this week you appreciated that I probably thought you did not notice.",
    "description": "Catch the invisible kindness.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "gratitude",
      "noticing"
    ],
    "label": "Small Mercies",
    "prompts": [
      "What is a tiny thing I did today that made your day 2% easier?",
      "Which of my boring, invisible tasks do you secretly appreciate?",
      "Name a kindness I offered that I didn't even realize was kind.",
      "What small mercy do you want to offer *yourself* this week, and how can I help?"
    ],
    "design": {
      "title": "Small Mercies",
      "whatItDoes": "Attention training. It fights negativity bias by forcing the brain to scan the week for tiny kindnesses that would otherwise evaporate. The key is “probably thought you did not notice” — it rewards *unseen* labor.",
      "whyPromptsWork": "Every prompt is small, recent, and specific. “This week,” “lately,” “this month.” No grand lifetime praise. The last two prompts widen the lens — differences that helped, kindness to others — so it doesn't become transactional scorekeeping.",
      "playWhen": "When things feel fine but flat. Pair with Gratitude Snapshot — Mercies is spoken, Snapshot is photographed.",
      "makeItLand": "Name the action, not the trait. “You remembered I had that call and texted after” > “You're thoughtful.” **Watch out:** Don't turn it into “you never…” This is not a correction tool.",
      "watchOut": "Don't turn it into “you never…” This is not a correction tool.",
      "twist": "After sharing, each partner writes the mercy on a slip (or in chat) to keep. The physical receipt makes it last."
    }
  },
  {
    "id": "weather-report",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Weather Report",
    "prompt": "My internal weather today is sunny, foggy, stormy, or clear because...",
    "description": "No fixing, just reporting.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "check-in",
      "emotional"
    ],
    "label": "Weather Report",
    "prompts": [
      "If your weather had a wind speed today, what is pushing you around?",
      "What is one small thing that would be like sun breaking through for an hour?",
      "Describe our *shared* weather today — are we in the same system or different ones?",
      "What forecast do you want for us tomorrow, even if today was overcast?"
    ],
    "design": {
      "title": "Weather Report",
      "whatItDoes": "Externalizes inner state via metaphor so you can disclose without diagnosing. “I'm stormy” is easier and safer than “I'm angry at work and also at you and I don't know why.” The “no fixing, just reporting” rule is the whole mechanic.",
      "whyPromptsWork": "They stay in the metaphor — season, temperature, sky, umbrella, forecast, advisory. That distance makes honesty possible. Later prompts add care without fixing: “sit beside a cloud,” “shelter us,” “gentle change of pace.”",
      "playWhen": "As an opener, especially when one partner is quiet. Pair with Rose, Thorn, Seed for a fuller check-in — Weather is *how I feel*, Rose/Thorn/Seed is *what happened*.",
      "makeItLand": "Mirror, don't solve. “Stormy with a chance of clearing” → “Got it, stormy. I'm here.” **Watch out:** Don't translate the metaphor back into a problem to solve.",
      "watchOut": "Don't translate the metaphor back into a problem to solve.",
      "twist": "Each partner gives their own weather, then gives a forecast *for the other*. Compare — did you read each other right?"
    }
  },
  {
    "id": "receipts",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Receipts",
    "prompt": "Find the oldest photo of us on your phone. What do you remember about that day that the photo does not show?",
    "description": "Race to find it, then story swap.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "memory",
      "photo"
    ],
    "label": "Receipts",
    "prompts": [
      "Find a photo where we both look tired but happy. What were we tired *from*?",
      "Find the most boring photo that still makes you smile. Why is it still on your phone?",
      "Find a photo you took *for* me but never sent. What stopped you?",
      "Choose a photo from before we met that explains something about you now."
    ],
    "design": {
      "title": "Receipts",
      "whatItDoes": "Uses photos as memory anchors, then forces co-narration. The race to find a photo is play; the story swap is intimacy. Photos bypass “what did we do?” and get to “what did it *mean*?”",
      "whyPromptsWork": "Every prompt asks for what the photo *doesn't* show — sound, off-camera story, background detail, what happened on the way there. That gap is where the real memory lives. “Nearly deleted” and “ordinary day” prompts are the strongest — they sacralize the unremarkable.",
      "playWhen": "Long-distance or after time apart. Pair with Photo Flashback — Receipts is race + story, Flashback is dual captions.",
      "makeItLand": "Let the photo-finder tell first. Don't correct their version — add yours. **Watch out:** Skip photos tied to a painful memory unless both partners want to go there.",
      "watchOut": "Skip photos tied to a painful memory unless both partners want to go there.",
      "twist": "Each partner picks a photo *of the other* for the tiny museum, writes the exhibit card, then reveals."
    }
  },
  {
    "id": "future-artifact",
    "vibe": "tender",
    "type": "journal",
    "intensity": 2,
    "title": "Future Artifact",
    "prompt": "If someone found a box of our stuff 50 years from now, what 3 things should be in it?",
    "description": "Build your legacy box.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "future",
      "legacy"
    ],
    "label": "Future Artifact",
    "prompts": [
      "What object from *this week* deserves to go in the box, even though it seems too small?",
      "If future-us opened the box on a hard day, which object should be on top?",
      "Design an artifact for a milestone we haven't named yet — what would it celebrate?",
      "What object would you *remove* from the box because we've outgrown what it meant?"
    ],
    "design": {
      "title": "Future Artifact",
      "whatItDoes": "Materializes values. Choosing 3 objects for a box 50 years from now forces you to say what this relationship *is* — not in abstract values, but in things. Objects are easier to be honest about than feelings.",
      "whyPromptsWork": "They alternate scales — 50 years, 1 year, next adventure, a shelf, a receipt, a drawer. “Prove we were a good team” and “worn-out object to repair” are the emotional core: they frame love as maintenance, not just magic.",
      "playWhen": "Anniversary-adjacent, or when planning a next chapter. Pair with Museum of Us — Future Artifact looks forward, Museum looks back.",
      "makeItLand": "Describe the object *and* why it matters. A mug is not a mug if it was the first morning mug. **Watch out:** Don't make it a shopping list. “Make rather than buy” is there to keep it handmade.",
      "watchOut": "Don't make it a shopping list. “Make rather than buy” is there to keep it handmade.",
      "twist": "Each partner picks one worn-out object (real or metaphorical) and describes how they'd repair it together."
    }
  },
  {
    "id": "postcard-next-year",
    "vibe": "tender",
    "type": "journal",
    "intensity": 2,
    "title": "Postcard From Next Year",
    "prompt": "Write a 2-sentence note your future selves will open in 12 months. Start with \"Remember when we...\"",
    "description": "Saves to journalEntries with open date +12 months.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "future",
      "time-capsule"
    ],
    "label": "Postcard From Next Year",
    "prompts": [
      "Write a postcard from a version of us who handled a hard thing well. What did we learn?",
      "Leave future-us one permission slip: what are we allowed to stop doing?",
      "What ordinary Tuesday do you hope still exists in a year?",
      "Write a 2-sentence toast for the *ordinary* version of us a year from now, not the milestone version."
    ],
    "design": {
      "title": "Postcard From Next Year",
      "whatItDoes": "Creates delayed intimacy. Writing to future selves is low-risk because the audience is *us later*, not a judge now. The +12 month open date turns a small note into a ritual.",
      "whyPromptsWork": "The 2-sentence constraint is the mechanic — brevity forces choice. Prompts cycle through memory (“Remember when we…”), hope, learning, pace, and pleasure. “Gentle reminder about taking life at our own pace” is the game's thesis in one line.",
      "playWhen": "End of a night, or start of a season. Pair with Growth Ring — Postcard writes forward, Growth Ring reads backward.",
      "makeItLand": "Write it *together* out loud, then seal it. Reading it aloud makes it a promise, not homework. **Watch out:** Don't make predictions that become pressure. Keep it to hopes, not contracts.",
      "watchOut": "Don't make predictions that become pressure. Keep it to hopes, not contracts.",
      "twist": "When you open last year's postcard, each partner writes a 2-sentence reply: “You were right about…” / “You didn't know yet that…”"
    }
  },
  {
    "id": "translation",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Translation",
    "prompt": "How I say I love you without saying it is...",
    "description": "Decode your love language actions.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "love-language"
    ],
    "label": "Translation",
    "prompts": [
      "How do you say “I'm proud of you” without using those words?",
      "What does “I need a minute” mean in your language — 5 minutes, an hour, or just a breath?",
      "Translate this for me: when I say “whatever you want,” what am I actually hoping you'll do?",
      "What is one phrase of mine you wish I would retire because it lands wrong?"
    ],
    "design": {
      "title": "Translation",
      "whatItDoes": "Decodes implicit communication. Every couple has a private dialect — “I need company” might sound like “I'm fine.” This activity makes the dialect explicit so you don't have to decode under stress.",
      "whyPromptsWork": "They are all translations: “How I say I love you without saying it is…”, “When I ask for a quiet evening, I'm really hoping for…” The prompts name the gap between words and meaning and invite a glossary.",
      "playWhen": "After a misunderstanding, or when one partner says “you should just know.” Pair with Gentle Signal — Translation is the dictionary, Signal is the phrasebook.",
      "makeItLand": "Offer your own translation first. “When I go quiet, I mean…” is more useful than “You never…” **Watch out:** Don't use this to litigate past misreads. It's for future clarity.",
      "watchOut": "Don't use this to litigate past misreads. It's for future clarity.",
      "twist": "For the next 10 minutes, one partner narrates their inner translation out loud: “When I said X, I meant Y.”"
    }
  },
  {
    "id": "map-pin-wish",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "title": "Map Pin",
    "prompt": "Drop a pin where you wish you were together right now. The other guesses why.",
    "description": "Uses map placeholder or text description.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "longing",
      "future-date"
    ],
    "label": "Map Pin",
    "prompts": [
      "Drop a pin where you'd go if you had one hour, no phone, and each other.",
      "Place a pin for a place that *only* makes sense to us — no tourist would go there.",
      "Where would you put a pin for “the place we argue best and repair fastest”?",
      "Choose a pin for a place you want to *return* to, but as different people than last time."
    ],
    "design": {
      "title": "Map Pin",
      "whatItDoes": "Maps desire spatially. “Where would you go?” is easier than “What do you want?” Places carry memory, fantasy, and values without needing to name them. Guessing *why* is the intimacy move.",
      "whyPromptsWork": "They move from wish → hometown tour → tiny walk → childhood place → picnic → sunrise → ordinary-become-special. The “halfway between dream destinations” prompt is negotiation disguised as geography.",
      "playWhen": "When planning feels heavy. Pair with Date That Never Ends (Spicy) — Map Pin is the pin, Date That Never Ends is the itinerary.",
      "makeItLand": "Describe what you'd *see* from the blanket, not just the city name. Sensory detail makes a pin feel real. **Watch out:** Don't turn it into a real trip plan with budget and logistics. Keep it wishful.",
      "watchOut": "Don't turn it into a real trip plan with budget and logistics. Keep it wishful.",
      "twist": "One partner describes a place with 3 clues, the other has to guess the city before the reveal."
    }
  },
  {
    "id": "director-commentary",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Director's Commentary",
    "prompt": "Describe the day we met like it is a movie trailer.",
    "description": "Dramatic retelling.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "story",
      "origin"
    ],
    "label": "Director's Commentary",
    "prompts": [
      "Give the blooper reel from our week a title and one scene that must stay in.",
      "If our relationship had a soundtrack cue for “they finally get it,” when would it play?",
      "Describe the scene where we *almost* missed each other. What saved it?",
      "What would the director's commentary say about a moment we thought was boring at the time?"
    ],
    "design": {
      "title": "Director's Commentary",
      "whatItDoes": "Re-authors shared history as story. Telling “the day we met like a movie trailer” lets you choose what mattered, what was funny, and what the camera lingers on. Narrative control is agency.",
      "whyPromptsWork": "Film language gives you distance and drama at once — trailer, slow-motion, deleted scene, costume designer, opening shot. “Narrate our first errand as if it secretly changed the whole film” turns the ordinary into the pivotal.",
      "playWhen": "When you want laughter + meaning without heaviness. Pair with Lore Drop — Director's is film, Lore is myth.",
      "makeItLand": "Commit to the bit. Do the trailer voice. The silliness is what lets the sincere line land. **Watch out:** Don't let one partner's version erase the other's. Add a second commentary track.",
      "watchOut": "Don't let one partner's version erase the other's. Add a second commentary track.",
      "twist": "Tell the same memory twice — once as a rom-com, once as a thriller. Which version is truer?"
    }
  },
  {
    "id": "house-rules",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "House Rules",
    "prompt": "Invent one ridiculous rule for our future house together.",
    "description": "World building for two.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "future",
      "playful-tender"
    ],
    "label": "House Rules",
    "prompts": [
      "Invent a house rule for what happens when one of us is grumpy and the other is not.",
      "What is the official policy for the “good” snack that is secretly for both of us?",
      "Write a house rule for phones at the table that we'd actually keep.",
      "Our house has a room that doesn't exist yet. What is its one rule?"
    ],
    "design": {
      "title": "House Rules",
      "whatItDoes": "World-builds for two. Inventing ridiculous rules (“blanket constitution”) is a safe way to negotiate real preferences — who gets the blanket, how Sundays work, what counts as a celebration — without a serious talk.",
      "whyPromptsWork": "Absurdity lowers stakes. A rule about the last snack or emergency treats is really about fairness, generosity, and ritual. “Guests would find baffling but we would understand” is in-group identity in one prompt.",
      "playWhen": "Moving in, cohabiting, or just dreaming. Pair with Five-Minute Tradition — House Rules are the laws, Traditions are the rituals.",
      "makeItLand": "Write the rule down. A house rule that stays spoken evaporates. **Watch out:** Don't smuggle a real complaint into a joke rule. If it's real, say it real later.",
      "watchOut": "Don't smuggle a real complaint into a joke rule. If it's real, say it real later.",
      "twist": "After inventing 3 rules, each partner can veto one and amend one. The amended rule becomes canon."
    }
  },
  {
    "id": "growth-ring",
    "vibe": "tender",
    "type": "journal",
    "intensity": 2,
    "title": "Growth Ring",
    "prompt": "What is something hard from 6 months ago that feels lighter now because we handled it together?",
    "description": "Notice growth.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "growth",
      "resilience"
    ],
    "label": "Growth Ring",
    "prompts": [
      "What is something we used to argue about that we now handle with a shorthand?",
      "Name a small habit we built that future-us will thank us for.",
      "What would earlier-us be surprised to learn we can do now?",
      "Which growth are you proudest of that no one outside us would notice?"
    ],
    "design": {
      "title": "Growth Ring",
      "whatItDoes": "Creates longitudinal perspective. Couples forget progress because they live inside it. “Hard from 6 months ago that feels lighter now” makes growth visible without toxic positivity.",
      "whyPromptsWork": "They are comparative, not absolute — better than *we used to*, not perfect. “Mistake that taught us something without becoming our whole story” and “difference understood with more kindness” are repair narratives.",
      "playWhen": "After a hard patch, or at a season change. Pair with Future Artifact — Growth Ring is what we survived, Artifact is what we keep.",
      "makeItLand": "Be specific about the *before* and *after*. “We used to shut down, now we pause and return” is growth. “We've grown” is not. **Watch out:** Don't use growth to minimize a current hurt. Growth and still-hurting can both be true.",
      "watchOut": "Don't use growth to minimize a current hurt. Growth and still-hurting can both be true.",
      "twist": "Draw concentric rings — one per chapter — and label each ring with one thing you learned. The center is now."
    }
  },
  {
    "id": "anchor-memory",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 2,
    "title": "Anchor Memory",
    "prompt": "What is a memory of us you go to when you need to feel grounded?",
    "description": "Share your anchor.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "memory",
      "grounding"
    ],
    "label": "Anchor Memory",
    "prompts": [
      "What is an anchor memory that is only 10 seconds long but still steadies you?",
      "Describe an anchor memory from *this month* — not years ago — that already feels safe.",
      "What anchor memory would you lend me on a day when I need one?",
      "If we could bottle one anchor memory as a scent or sound, which one?"
    ],
    "design": {
      "title": "Anchor Memory",
      "whatItDoes": "Co-regulation via memory. Replaying a safe memory slowly — sounds, smells, where each person sat — can calm the nervous system. It's not nostalgia; it's a portable safe room.",
      "whyPromptsWork": "Sensory prompts (“only sounds and smells,” “where each sat”) slow the telling down. Slowness is the regulation. “We didn't have a plan but still felt okay” is the core anchor: safety without control.",
      "playWhen": "Anxious, overstimulated, or before sleep. Pair with Quiet Moment duel — Anchor is memory, Quiet Moment is breath.",
      "makeItLand": "Tell it in present tense, slowly. “We are sitting…” not “We were sitting…” **Watch out:** Don't pick an anchor tied to a person/place that is now painful. Choose one that still feels safe.",
      "watchOut": "Don't pick an anchor tied to a person/place that is now painful. Choose one that still feels safe.",
      "twist": "Each partner tells the *other's* anchor memory as best they remember it. The corrections are tender."
    }
  },
  {
    "id": "unsent-draft",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 2,
    "title": "Unsent Draft",
    "prompt": "What text did you almost send me this week and delete?",
    "description": "Say the quiet part.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "vulnerability"
    ],
    "label": "Unsent Draft",
    "prompts": [
      "What is a draft you wrote in your head while falling asleep last night?",
      "Share a draft that is just an emoji + 3 words. What did it mean?",
      "What is a message you *did* send that you wish you'd worded more gently?",
      "Write the draft you'd send if you knew I'd reply “tell me more.”"
    ],
    "design": {
      "title": "Unsent Draft",
      "whatItDoes": "Lowers the threshold for disclosure. The unsent text is the most honest text — it was written without performance. Giving it a home says: imperfect, unpolished messages count.",
      "whyPromptsWork": "“Almost sent and deleted,” “thought about giving but didn't find the moment,” “if you didn't have to phrase it perfectly” — all remove the perfection filter. The prompts are small (a compliment, a funny observation, a queue text) so the risk is small.",
      "playWhen": "When communication feels formal or careful. Pair with Whisper Line — Unsent is the draft, Whisper is the delivery.",
      "makeItLand": "Read it as written, typos and all. Don't polish it in the retelling. **Watch out:** Don't use this to deliver a delayed criticism. Keep it to the tender/funny/inviting drafts.",
      "watchOut": "Don't use this to deliver a delayed criticism. Keep it to the tender/funny/inviting drafts.",
      "twist": "After sharing, actually send one unsent draft (or a cleaned-up version) before the night ends."
    }
  },
  {
    "id": "gratitude-snapshot",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "title": "Gratitude Snapshot",
    "prompt": "Both take a photo of your current view and caption it \"this is where I love you from today\".",
    "description": "Async photo ritual.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "photo",
      "gratitude"
    ],
    "label": "Gratitude Snapshot",
    "prompts": [
      "Photograph the thing you're about to do next and caption it with why it made you think of me.",
      "Show me the view you wish I could see *right now*, not a beautiful view — your real one.",
      "Photograph something you touched today that reminded you of us.",
      "Take a photo of an empty chair and tell me who should be in it."
    ],
    "design": {
      "title": "Gratitude Snapshot",
      "whatItDoes": "Present-moment attention, photographed. “Take a photo of your current view and caption it ‘this is where I love you from today’” turns a mundane view into a love letter. Async-friendly for distance.",
      "whyPromptsWork": "They force you to look around — light, color, empty space, unnoticed corner — and connect it to your partner. “Before-and-after picture of a day your partner made better” is gratitude with a time-lapse.",
      "playWhen": "Apart, or in different rooms. Pair with Small Mercies — Snapshot is visual, Mercies is verbal.",
      "makeItLand": "Actually take the photo. Don't just describe it. The photo is the ritual. **Watch out:** Don't curate for Instagram. The blurry, boring photo is more honest.",
      "watchOut": "Don't curate for Instagram. The blurry, boring photo is more honest.",
      "twist": "Each partner captions the *other's* photo. Whose caption is more accurate?"
    }
  },
  {
    "id": "shared-seed",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "title": "Shared Seed",
    "prompt": "A plant on the board grows only if you both water it today. Water it?",
    "description": "Daily co-care ritual. No death, just droop.",
    "durationSec": 30,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "daily",
      "co-care"
    ],
    "label": "Shared Seed",
    "prompts": [
      "What is one seed we planted that is already sprouting, even if it's tiny?",
      "Name our plant. What does it need this week — more sun, more water, or just to be left alone?",
      "What would our garden look like if we only grew things that make us laugh?",
      "Design a seed for a habit we want to grow *for someone else*, not just us."
    ],
    "design": {
      "title": "Shared Seed",
      "whatItDoes": "Co-care without shame. The plant grows only if *both* water it. “No death, just droop” is the design ethic: missing a day doesn't punish you, it just asks you to return. That's habit design for real couples.",
      "whyPromptsWork": "Gardening metaphors make patience speakable — watering, naming, harvesting, sign beside the seed. “What is already growing that we forget to notice?” reframes progress as existing, not missing.",
      "playWhen": "Daily, as a tiny check-in. Pair with Landing Lights — Seed is daytime care, Landing is nighttime arrival.",
      "makeItLand": "Water it *together* in the app, then say one sentence about the intention. The tap + sentence is the ritual. **Watch out:** Don't weaponize droop. “You forgot to water” defeats the point.",
      "watchOut": "Don't weaponize droop. “You forgot to water” defeats the point.",
      "twist": "On a day the plant droops, each partner names one thing that drooped for them too, and one small watering they need."
    }
  },
  {
    "id": "cursed-date-12",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Cursed Date",
    "prompt": "You have $12 and a gas station. Plan our best date possible.",
    "description": "Forced creativity.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "funny",
      "creativity"
    ],
    "label": "Cursed Date",
    "prompts": [
      "Plan a date using only things you can carry in one tote bag.",
      "You have $5, a library card, and a sunset. Plan the date.",
      "Plan a date where every activity must start with the same letter.",
      "Our date is in a waiting room. Make it the best waiting room date ever."
    ],
    "design": {
      "title": "Cursed Date",
      "whatItDoes": "Forced creativity under constraint. $12 + a gas station should be a terrible date. The constraint forces invention, and invention is funny — and funny is how you learn how your partner thinks.",
      "whyPromptsWork": "Every prompt is a constraint: money, time, weather, color, place, objects. “Elegant anniversary using only clearance shelf items” is the thesis: love is not the budget, it's the inventiveness. The laundromat / garden center / bench prompts all force you to make a bad setting good.",
      "playWhen": "When you need laughter fast. Pair with Tiny Shark Tank — Cursed Date is the date, Shark Tank is the pitch.",
      "makeItLand": "Commit to details. Price the gas-station date. Name the snacks. **Watch out:** Don't let it become “we can't afford a real date.” The joke is that the cursed date *is* the real date.",
      "watchOut": "Don't let it become “we can't afford a real date.” The joke is that the cursed date *is* the real date.",
      "twist": "Pick one cursed-date idea and actually do a 20-minute version of it this week."
    }
  },
  {
    "id": "yelp-review",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Yelp Review",
    "prompt": "Write a 5-star Yelp review for your partner as if they are a restaurant.",
    "description": "Overly specific praise.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "funny",
      "compliment"
    ],
    "label": "Yelp Review",
    "prompts": [
      "Write a 5-star review for your partner as a weather system.",
      "Review our couch as a vacation destination.",
      "Give our group chat a Yelp review (if we had one).",
      "Write a 1-star review for a tiny annoyance that you secretly love."
    ],
    "design": {
      "title": "Yelp Review",
      "whatItDoes": "Overly specific praise. A 5-star review forces you to be concrete — “breakfast service,” “one wonderfully specific amenity” — and specificity is what makes praise feel true. It's also safe: you're praising a “restaurant,” not performing a compliment.",
      "whyPromptsWork": "The restaurant / hotel / tour guide / moving company metaphors give you a structure for praise: rating, detail, recommendation. “Review our ability to choose something to watch” turns a tiny friction into a joke and a compliment at once.",
      "playWhen": "Light, early-night energy. Pair with Flirt Resume (Spicy) — Yelp is praise as review, Flirt Resume is praise as application.",
      "makeItLand": "Use the review voice: “5 stars, would return, the blanket service was…” **Watch out:** Don't slip into a real complaint review. Keep it glowing.",
      "watchOut": "Don't slip into a real complaint review. Keep it glowing.",
      "twist": "After the review, the “owner” (your partner) writes a reply: “Thank you for visiting, we…”"
    }
  },
  {
    "id": "build-a-cult",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Build-A-Cult",
    "prompt": "Invent a cult based on our weirdest shared habit. What is the uniform? The motto?",
    "description": "Lore building.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "lore",
      "funny"
    ],
    "label": "Build-A-Cult",
    "prompts": [
      "What is our cult's official snack, and what happens if someone eats the last one?",
      "Invent a cult holiday that we celebrate with no explanation to outsiders.",
      "What is the cult's secret password, and when do we use it?",
      "Design a cult merit badge for a tiny achievement (e.g. “Chose dinner without a 20-minute debate”)."
    ],
    "design": {
      "title": "Build-A-Cult",
      "whatItDoes": "Lore-building for two. A cult/society/club of exactly two is in-group identity at its silliest — uniform, motto, greeting, hat. Belonging doesn't have to be serious to be real.",
      "whyPromptsWork": "Every prompt asks for *artifacts* of belonging: uniform, motto, handshake, crest, beverage, vow, festival. You learn what your partner finds sacred by what they make silly.",
      "playWhen": "When you want inside jokes, fast. Pair with Couple Mascot — Cult is the society, Mascot is the creature.",
      "makeItLand": "Actually invent the handshake or greeting and do it. **Watch out:** Keep it clearly unserious — “very unserious society” is in the prompts for a reason.",
      "watchOut": "Keep it clearly unserious — “very unserious society” is in the prompts for a reason.",
      "twist": "Invent a 10-second initiation for new members (there are no new members, it's just you two)."
    }
  },
  {
    "id": "lore-drop",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Lore Drop",
    "prompt": "What is the official origin story of our dumbest inside joke? Make it epic.",
    "description": "Canonize the joke.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "inside-joke",
      "story"
    ],
    "label": "Lore Drop",
    "prompts": [
      "What is the origin story of our most-used emoji or phrase?",
      "Tell the legend of the time we *almost* had a perfect plan.",
      "Invent a prophecy about a future version of us that we haven't met yet.",
      "What ancient artifact in our home holds our most powerful lore?"
    ],
    "design": {
      "title": "Lore Drop",
      "whatItDoes": "Canonizes the joke. Taking a dumb inside joke and giving it an epic origin story says: our jokes matter. Our history is worth mythologizing. It's how couples build a shared mythology.",
      "whyPromptsWork": "“Ancient prophecy,” “historian from 1000 years in the future,” “secret mythology behind an everyday object” — all reframe the ordinary as legendary. The missing-socks legend and snack-as-tradition prompts are the purest form.",
      "playWhen": "After Build-A-Cult, or when retelling old jokes. Pair with Director's Commentary — Lore is myth, Director's is film.",
      "makeItLand": "Go epic. The more serious the delivery, the funnier and more tender it is. **Watch out:** Don't explain the joke. Mythologize it.",
      "watchOut": "Don't explain the joke. Mythologize it.",
      "twist": "Keep a running “Lore” note. Each Lore Drop adds one entry. Reread it on anniversaries."
    }
  },
  {
    "id": "two-truths-one-dream",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Two Truths and a Dream",
    "prompt": "Two true memories, one dream memory you wish we had. Partner guesses the dream.",
    "description": "Twist on classic game.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "game",
      "memory"
    ],
    "label": "Two Truths and a Dream",
    "prompts": [
      "Two true things about our first month, one dream detail you wish had happened.",
      "Two real compliments, one dream compliment you wish I'd give you.",
      "Two true fears, one dream superpower that would fix them.",
      "Two places we've been, one place we *will* go — guess which is the promise."
    ],
    "design": {
      "title": "Two Truths and a Dream",
      "whatItDoes": "Disclosure disguised as a guessing game. Two true memories + one dream memory lets you reveal a wish (“I wish we had…”) without admitting it's a wish. The guess is the safe way to ask: *did you catch what I want?*",
      "whyPromptsWork": "Every prompt is a pair of truths + a dream — future plans, talents, childhood favorites, ideal days, gifts, places. The dream is always the most revealing line, because it's what you *want* to be true.",
      "playWhen": "When you want to learn desires without direct asking. Pair with Plot Twist — both are memory + fake, but Two Truths is wish, Plot Twist is story.",
      "makeItLand": "Make the dream *plausible*. If it's obviously fake, there's no game. **Watch out:** Don't make the dream a complaint (“I wish you would…”). Keep it to shared dreams.",
      "watchOut": "Don't make the dream a complaint (“I wish you would…”). Keep it to shared dreams.",
      "twist": "If your partner guesses the dream, you have to plan one tiny step toward it this week."
    }
  },
  {
    "id": "alternate-job",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Alternate Universe Job",
    "prompt": "In another life, I think you would be an amazing... because...",
    "description": "See them differently.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "imagination"
    ],
    "label": "Alternate Universe Job",
    "prompts": [
      "What job would your partner have in a cozy video game about our lives?",
      "Give your partner a job at a lighthouse, a bakery, and a time-travel agency. Which fits best?",
      "What would your partner's business card say in a world where kindness is currency?",
      "Assign your partner a job they would *hate* but be hilariously good at."
    ],
    "design": {
      "title": "Alternate Universe Job",
      "whatItDoes": "Lets you see your partner fresh. Casting them as a dragon-school teacher or museum curator for escaped exhibits forces you to name their real strengths in a new costume. It's admiration via imagination.",
      "whyPromptsWork": "Specific jobs — spaceship, hotel for mythical creatures, tiny shop, radio station — each reveal a different strength: care, competence, humor, creativity. “Award only your partner could win” is direct praise in a costume.",
      "playWhen": "When you want to compliment without sounding formal. Pair with Wikipedia: Us — Job is casting, Wikipedia is legacy.",
      "makeItLand": "Defend the appointment. “You'd be amazing because…” is the required sentence. **Watch out:** Don't cast your partner in a job that's a dig. Keep it admiring.",
      "watchOut": "Don't cast your partner in a job that's a dig. Keep it admiring.",
      "twist": "Each partner takes the job the other assigned them for the next 5 minutes and acts it out."
    }
  },
  {
    "id": "apocalypse-role",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Apocalypse Role",
    "prompt": "Zombie apocalypse. What is my job in our duo and what is yours? No, you cannot both be the chef.",
    "description": "Assign survival roles.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "funny",
      "role"
    ],
    "label": "Apocalypse Role",
    "prompts": [
      "The internet is out for a month. Who is in charge of entertainment, and who is in charge of snacks?",
      "We're stuck in an elevator with a stranger. Who talks, who comforts, who finds the snacks?",
      "Our town is overrun by very polite ghosts. Divide the jobs.",
      "We have to run a tiny shop during a snowstorm. Who does what?"
    ],
    "design": {
      "title": "Apocalypse Role",
      "whatItDoes": "Assigns survival roles to reveal values under stress. Who negotiates, who serves snacks, who organizes, who starts the book club — those are real roles, in a silly apocalypse costume.",
      "whyPromptsWork": "The “you cannot both be the chef” rule forces negotiation. Puppies, snowed-in library, dramatic cats, abandoned cinema — each scenario tests a different skill: logistics, morale, care, humor.",
      "playWhen": "Playful, low-stakes. Pair with Villain Origin — Apocalypse is survival, Villain is power.",
      "makeItLand": "Assign *both* a useful and a deeply unnecessary role. The unnecessary one is the joke. **Watch out:** Don't make it about real disaster anxiety. Keep it absurd.",
      "watchOut": "Don't make it about real disaster anxiety. Keep it absurd.",
      "twist": "Swap roles halfway through. Can you do your partner's apocalypse job?"
    }
  },
  {
    "id": "pet-peeve-love-letter",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 2,
    "title": "Pet Peeve Love Letter",
    "prompt": "Write a love letter to my most annoying cute habit.",
    "description": "Roast with love.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "roast",
      "affection"
    ],
    "label": "Pet Peeve Love Letter",
    "prompts": [
      "Write a love letter to the way we *both* leave things unfinished.",
      "Give our most recurring tiny debate a trophy and a ceremony.",
      "Turn a habit of yours that annoys *you* into a luxury feature.",
      "Write a thank-you note to a pet peeve that taught us something."
    ],
    "design": {
      "title": "Pet Peeve Love Letter",
      "whatItDoes": "Roasts with love. It takes a tiny friction — a habit, a mess, a recurring debate — and reframes it as a feature, a ceremony, a luxury brochure. The reframe says: even the annoying parts are *ours*.",
      "whyPromptsWork": "The prompts are all reframes: love letter to an annoying habit, product description for a quirk, royal ceremony for a messy routine, lifetime achievement award for a harmless habit. “Apology to an object caught in the middle” is the most Tender version — it acknowledges that even objects get caught in our stuff.",
      "playWhen": "When a tiny annoyance is becoming a big story. Pair with Bad Advice — Peeve Letter is loving reframe, Bad Advice is absurd reframe.",
      "makeItLand": "Pick a *harmless* peeve. Not a real hurt. **Watch out:** Don't pick a peeve your partner is sensitive about. If it lands wrong, stop and switch to a compliment.",
      "watchOut": "Don't pick a peeve your partner is sensitive about. If it lands wrong, stop and switch to a compliment.",
      "twist": "After the letters, each partner can retire one peeve — “I forgive this one, forever.”"
    }
  },
  {
    "id": "conspiracy-us",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Conspiracy: Us",
    "prompt": "What is our wildest conspiracy theory that is actually true? Like \"we were meant to meet because...\"",
    "description": "Romantic conspiracies.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "romantic-funny"
    ],
    "label": "Conspiracy: Us",
    "prompts": [
      "Prove that our first meeting was arranged by a very specific animal, object, or weather event.",
      "What conspiracy connects our best three ordinary evenings?",
      "Our houseplants are spies. What are they reporting, and to whom?",
      "Invent a conspiracy about why we always pick the same side of the couch."
    ],
    "design": {
      "title": "Conspiracy: Us",
      "whatItDoes": "Romantic conspiracies. It takes coincidence — matching snack cravings, a travel delay, a favorite song — and treats it as evidence of a plot. Pattern-finding is intimacy: *we were meant to meet*.",
      "whyPromptsWork": "“Terrible logic,” “romantic pigeons,” “detective board,” “coded message from future-us” — all invite you to build a case for fate. The least believable explanation is the most romantic one.",
      "playWhen": "Dreamy, late-night. Pair with Wikipedia: Us — Conspiracy is fate, Wikipedia is history.",
      "makeItLand": "Use “evidence.” List three unrelated details and connect them. **Watch out:** Keep it to harmless conspiracies. No real-world conspiracies.",
      "watchOut": "Keep it to harmless conspiracies. No real-world conspiracies.",
      "twist": "Draw a quick “board” (on paper or in chat) with string connecting 3 clues. The sillier the string, the better."
    }
  },
  {
    "id": "wikipedia-us",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Wikipedia: Us",
    "prompt": "Write the intro paragraph to our Wikipedia page.",
    "description": "Legacy but funny.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "legacy",
      "funny"
    ],
    "label": "Wikipedia: Us",
    "prompts": [
      "Write the “Controversies” section (harmless only — e.g. “The Great Blanket Debate of 2024”).",
      "What would our Wikipedia page say in the “See Also” section?",
      "Write a one-sentence “Legacy” for a couple who only existed for one perfect weekend.",
      "Invent a fake citation for a fact only we know is true."
    ],
    "design": {
      "title": "Wikipedia: Us",
      "whatItDoes": "Legacy but funny. Writing your Wikipedia page forces you to decide what your story *is* — intro, chaotic era, legacy, cultural impact. It's history-writing for two, with jokes.",
      "whyPromptsWork": "Encyclopedia grammar — Early History, Legacy, Cultural Impact, References, Footnote — makes you step back and see the arc. “References: evidence we make a good team” is the emotional core: cite your proof.",
      "playWhen": "Reflective + playful. Pair with Museum of Us — Wikipedia is the entry, Museum is the exhibit.",
      "makeItLand": "Write it in Wikipedia voice: neutral, serious, footnoted. The deadpan is the joke. **Watch out:** Don't make the “chaotic era” a real painful chapter unless both want to.",
      "watchOut": "Don't make the “chaotic era” a real painful chapter unless both want to.",
      "twist": "Each partner edits the other's Wikipedia entry. The edits must be *more* generous, not less."
    }
  },
  {
    "id": "theme-song",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Theme Song",
    "prompt": "What is our current theme song? Not our song, our sitcom theme song this week.",
    "description": "Quick music share.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "music"
    ],
    "label": "Theme Song",
    "prompts": [
      "What is our theme song for *today*, not for all time?",
      "Choose a theme song for our future selves in 10 years.",
      "What song would play if we were the villains in a movie?",
      "Pick a song that sounds like our *quiet* moments, not our loud ones."
    ],
    "design": {
      "title": "Theme Song",
      "whatItDoes": "Quick music share. A theme song is shorthand for a mood, a chapter, a version of us. Choosing it is low-effort disclosure: “This is how I feel about us this week, in a song.”",
      "whyPromptsWork": "Prompts are all situational — entering a room, grocery trip, breakfast, dinner debate, walk home, cooking show, small victory. Each situation needs a different song, so you learn how your partner hears the same week differently.",
      "playWhen": "Anytime, as a palette cleanser. Pair with Soundtrack Shuffle — Theme Song is one song, Shuffle is three.",
      "makeItLand": "Play 10 seconds of it if you can. Hearing it together is the point. **Watch out:** Don't judge taste. The “wrong” song is still the right answer.",
      "watchOut": "Don't judge taste. The “wrong” song is still the right answer.",
      "twist": "After choosing, each partner demonstrates the 5-second choreography for the entrance song."
    }
  },
  {
    "id": "bad-advice",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Bad Advice",
    "prompt": "Give me terrible advice for a problem I have this week. The worse the better.",
    "description": "Reverse support.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "funny",
      "support"
    ],
    "label": "Bad Advice",
    "prompts": [
      "Give terrible advice for falling asleep when you're both wide awake.",
      "What is the worst possible way to apologize for a tiny mistake?",
      "Advise a couple who can't agree on a movie using only snacks as arguments.",
      "Give terrible advice for keeping a secret surprise from your partner."
    ],
    "design": {
      "title": "Bad Advice",
      "whatItDoes": "Reverse support. Giving terrible advice for a real problem lets you laugh at the problem without minimizing it. The worse the advice, the clearer the *good* advice becomes by contrast.",
      "whyPromptsWork": "“Spectacularly unhelpful,” “obviously ridiculous,” “confused raccoon” — the prompts license absurdity. Choosing dinner, packing, morning-person-ness, plant-care — all real tiny frictions — become jokes.",
      "playWhen": "When a problem feels heavy and you need lightness first. Pair with Pet Peeve Love Letter — Bad Advice is absurd, Peeve Letter is loving.",
      "makeItLand": "Go all in on the terrible advice. The more committed, the funnier. **Watch out:** Don't give bad advice for a serious problem. Keep it to low-stakes problems.",
      "watchOut": "Don't give bad advice for a serious problem. Keep it to low-stakes problems.",
      "twist": "After the terrible advice, each partner gives *one* line of genuinely good advice. The contrast is the payoff."
    }
  },
  {
    "id": "villain-origin",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Villain Origin",
    "prompt": "What mundane event would turn me into a supervillain? Narrate my origin.",
    "description": "Dramatic backstory.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "funny",
      "story"
    ],
    "label": "Villain Origin",
    "prompts": [
      "What would our villain duo's theme song be, and what would it play during?",
      "Invent a villain whose power is making everyone take a nap.",
      "What is our villain lair's snack policy?",
      "Write the villain duo's breakup-and-makeup scene (they always make up)."
    ],
    "design": {
      "title": "Villain Origin",
      "whatItDoes": "Dramatic backstory. A mundane event turning you into a supervillain — disappointing sandwich, missing teaspoons — is power fantasy + domestic comedy. You get to be powerful *and* cozy.",
      "whyPromptsWork": "Villain grammar — lair, uniform, decree, getaway vehicle, weakness, apology after accidentally improving the town — all keep the villain *benevolent*. “Wholesome hobby our villains refuse to give up” is the Tender line: even villains have soft spots.",
      "playWhen": "Playful, imaginative. Pair with Apocalypse Role — Villain is power, Apocalypse is survival.",
      "makeItLand": "Design the lair with one domestic feature you won't compromise on. That's the joke and the truth. **Watch out:** Keep it benevolent. No real harm, no real villains.",
      "watchOut": "Keep it benevolent. No real harm, no real villains.",
      "twist": "Invent the hero who defeats you — and make them *also* kind. The hero is your partner in a different costume."
    }
  },
  {
    "id": "nudge-wars",
    "vibe": "playful",
    "type": "ritual",
    "intensity": 1,
    "title": "Nudge Wars",
    "prompt": "Leave a surprise on their board: rubber duck, disco ball, cactus, or love note?",
    "description": "Async board decoration ritual.",
    "durationSec": 20,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "ritual",
      "async"
    ],
    "label": "Nudge Wars",
    "prompts": [
      "Leave an imaginary tiny umbrella on my board for a rainy day. What does the note say?",
      "Design a nudge that is just a color + one word.",
      "Leave a pretend key on my board. What does it unlock?",
      "Invent a nudge for a day when I have *no* energy to play."
    ],
    "design": {
      "title": "Nudge Wars",
      "whatItDoes": "Async board decoration ritual. Leaving a rubber duck, disco ball, cactus, or love note on your partner's board is low-effort, high-signal care. It says: I was here, I thought of you, I left a trace.",
      "whyPromptsWork": "The prompts are all tiny surprises with a message — duck with encouragement, disco ball for a celebration, cactus with affection, clue for a tiny treasure. The board becomes a living space, not just a game board.",
      "playWhen": "Between sessions, or when apart. Pair with Sound Capsule — Nudge is visual, Sound is audio.",
      "makeItLand": "Leave the nudge *before* your partner's next roll, so they find it. **Watch out:** Don't make nudges a chore. One nudge is enough.",
      "watchOut": "Don't make nudges a chore. One nudge is enough.",
      "twist": "Each partner leaves a nudge. Whose nudge is more specific wins the round — but both stay on the board."
    }
  },
  {
    "id": "sound-capsule",
    "vibe": "playful",
    "type": "ritual",
    "intensity": 1,
    "title": "Sound Capsule",
    "prompt": "Leave a 7-second sound on this tile for your partner to find on their next roll.",
    "description": "Voice, laugh, weird noise.",
    "durationSec": 30,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "audio",
      "async"
    ],
    "label": "Sound Capsule",
    "prompts": [
      "Describe the sound of us cooking together — not music, just the kitchen.",
      "What 7-second sound would you leave for me on a morning when I'm already gone?",
      "Describe a sound from your childhood that you want me to hear.",
      "What would our “goodnight sound” be if we had one?"
    ],
    "design": {
      "title": "Sound Capsule",
      "whatItDoes": "Voice, laugh, weird noise as intimacy. A 7-second sound is more vulnerable than a text — it carries tone, breath, laughter. Leaving it on a tile is an audio gift.",
      "whyPromptsWork": "“Describe seven seconds,” “soundtrack to our shared laugh without music,” “seven-second audio postcard from a trip we haven't taken” — all force you to think in sound, not words. Sound is memory in a different channel.",
      "playWhen": "Apart, or when text feels flat. Pair with Nudge Wars — Sound is audio, Nudge is visual.",
      "makeItLand": "Actually record it if the game allows, or describe it so vividly your partner can hear it. **Watch out:** Don't make it a performance. A sigh, a laugh, a kitchen sound counts.",
      "watchOut": "Don't make it a performance. A sigh, a laugh, a kitchen sound counts.",
      "twist": "One partner describes a sound, the other guesses what it is. The guesses are the game."
    }
  },
  {
    "id": "replay-favorite-kiss",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Replay",
    "prompt": "My favorite kiss was not the most romantic one, it was the one when...",
    "description": "Memory that is intimate without being explicit.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "romantic",
      "memory"
    ],
    "label": "Replay",
    "prompts": [
      "Describe a kiss that was funny — we laughed before, during, or after.",
      "What is a kiss you *wish* you could replay, but the moment is gone?",
      "Describe a kiss from a version of us that no longer exists — what would you tell them?",
      "What would a replay of *today's* kiss look like if we filmed it in slow motion?"
    ],
    "design": {
      "title": "Replay",
      "whatItDoes": "Memory that is intimate without being explicit. Replaying a kiss via memory — what happened before/after, the place, the song, the weather — lets you savor without performing. It's nostalgia as intimacy.",
      "whyPromptsWork": "“Not the most romantic one, but the one when…”, “almost-kiss,” “goodbye that felt sweet,” “ordinary hello turned into unhurried reunion” — all reward *specific* kisses, not generic ones. The prompts ask for context (place, anticipation, song) because context is what makes a memory feel real.",
      "playWhen": "Tender + a little flirty. Pair with Rewind — Replay is kisses, Rewind is touches.",
      "makeItLand": "Tell it slowly, in present tense. Let the memory arrive. **Watch out:** Don't compare kisses. Each replay is its own moment.",
      "watchOut": "Don't compare kisses. Each replay is its own moment.",
      "twist": "After telling, your partner directs a 10-second “replay” (a look, a hand squeeze, a hug) — not a kiss, just the feeling."
    }
  },
  {
    "id": "wanted-list",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Wanted List",
    "prompt": "One non-physical thing you do that instantly makes me feel wanted is...",
    "description": "Focus on emotional desire.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "desire",
      "emotional"
    ],
    "label": "Wanted List",
    "prompts": [
      "What is a tiny thing I do that makes you feel like I *chose* you today?",
      "When do you feel most wanted — in a crowd, alone, or in between?",
      "What is a question I ask that makes you feel wanted?",
      "Describe a moment when you felt wanted *without* me saying anything."
    ],
    "design": {
      "title": "Wanted List",
      "whatItDoes": "Focuses on emotional desire. “One non-physical thing you do that makes me feel wanted” reframes desire as *being chosen*, not just being desired. Feeling wanted is about attention, not just attraction.",
      "whyPromptsWork": "Every prompt is non-physical: a sentence, an invitation, a welcome, a celebration, a detail remembered, room for interests. That constraint is the point — desire lives in attention.",
      "playWhen": "When you want to feel chosen without pressure. Pair with Secret Admiration — Wanted is feeling chosen, Admiration is noticing.",
      "makeItLand": "Name the sentence/action that made you feel wanted. Specificity is the compliment. **Watch out:** Don't turn it into “you don't make me feel wanted.” Keep it to what *does* work.",
      "watchOut": "Don't turn it into “you don't make me feel wanted.” Keep it to what *does* work.",
      "twist": "Write a one-line “wanted” note for your partner to find tomorrow: “You are wanted because…”"
    }
  },
  {
    "id": "slow-morning",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "title": "Slow Morning",
    "prompt": "Describe our ideal slow morning together, hour by hour, from waking up to getting coffee.",
    "description": "Cozy intimacy visualization.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "intimacy",
      "future"
    ],
    "label": "Slow Morning",
    "prompts": [
      "Design a slow morning for a day when one of us has to leave early.",
      "What would our slow morning look like if we had a pet, a kid, or a very loud neighbor?",
      "Describe a slow morning in a place we've never been — what do we eat, what do we see?",
      "What is one thing we'd *remove* from our mornings to make them slower?"
    ],
    "design": {
      "title": "Slow Morning",
      "whatItDoes": "Cozy intimacy visualization. Designing an ideal slow morning — hour by hour, from waking to coffee — is a shared fantasy that is also a plan. It's intimate because it's *ordinary*: no alarm, no rush, just us.",
      "whyPromptsWork": "Prompts move from hour-by-hour → 5 details → soundtrack/breakfast/view → two cities → unfamiliar place → quiet vs chat → winter morning → preparation tonight → postcard from 10 years from now. The range lets you imagine slow mornings in every context.",
      "playWhen": "Weekend planning, or when life feels rushed. Pair with Date That Never Ends — Slow Morning is morning, Date is all day.",
      "makeItLand": "Pick *one* detail to actually do tomorrow morning. A fantasy that becomes a plan is more intimate than a fantasy alone. **Watch out:** Don't make it a perfect morning. Imperfect is more real.",
      "watchOut": "Don't make it a perfect morning. Imperfect is more real.",
      "twist": "Pick one slow-morning detail and do it tomorrow. Report back."
    }
  },
  {
    "id": "confidence-fit",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Confidence Fit",
    "prompt": "What is an outfit you wear that makes YOU feel amazing? Describe it so I can picture you.",
    "description": "Celebrate confidence.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "confidence",
      "flirty"
    ],
    "label": "Confidence Fit",
    "prompts": [
      "What is an outfit you *used* to wear that made you feel amazing, and do you still have it?",
      "Describe the version of me who feels most like myself — what am I wearing?",
      "What is a tiny styling detail that instantly makes you feel more *you*?",
      "If we each picked a “confidence accessory” for the other, what would it be?"
    ],
    "design": {
      "title": "Confidence Fit",
      "whatItDoes": "Celebrates confidence. Describing an outfit that makes *you* feel amazing, or the version of your partner who walks in knowing they look incredible, is admiration that is about *self-perception*, not just appearance.",
      "whyPromptsWork": "“Describe it so I can picture you,” “color/texture/detail that brings out confidence,” “getting-ready ritual,” “accessory for the other” — all ask for *specific* confidence cues. The prompts stay on feeling, not body.",
      "playWhen": "Before a date, or when one partner needs a boost. Pair with Favorite Detail — Confidence is style, Detail is noticing.",
      "makeItLand": "Compliment the *feeling*, not just the look. “You look confident” > “You look hot.” **Watch out:** Don't critique. This is not a styling session.",
      "watchOut": "Don't critique. This is not a styling session.",
      "twist": "Each partner describes the other's confidence outfit. How close were you?"
    }
  },
  {
    "id": "whisper-line",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "title": "Whisper Line",
    "prompt": "If you could teleport next to me for 10 seconds right now, what would you whisper?",
    "description": "Short and sweet.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "flirty",
      "longing"
    ],
    "label": "Whisper Line",
    "prompts": [
      "What would you whisper if we were in a library and everyone was watching?",
      "Write a whisper that is just a question — one that makes me smile.",
      "What would you whisper to me on a very ordinary Tuesday to make it less ordinary?",
      "Leave a whisper for me to find when I wake up tomorrow."
    ],
    "design": {
      "title": "Whisper Line",
      "whatItDoes": "Short and sweet. A whisper is proximity — you have to be close to hear it. The 6-word / one-sentence constraint makes it intense: you have to choose *exactly* the right words.",
      "whyPromptsWork": "Teleport for 10 seconds, sentence before a crowded room goes quiet, 6-word blush note, coat-pocket note, strangers-at-a-party line, sneak-away line — all are *moments* of whispering, not just lines. The moment is the intimacy.",
      "playWhen": "Late-night, or when you want a spark without a big conversation. Pair with Unsent Draft — Whisper is delivery, Unsent is draft.",
      "makeItLand": "Actually whisper it if you're together. If you're apart, send it as a voice note. **Watch out:** Keep it sweet. Whisper is not the place for a hard conversation.",
      "watchOut": "Keep it sweet. Whisper is not the place for a hard conversation.",
      "twist": "Your partner has to reply in *fewer* words than you used. The compression is the game."
    }
  },
  {
    "id": "scent-memory",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Scent Memory",
    "prompt": "What scent instantly reminds you of me or us?",
    "description": "Sensory memory.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "sensory",
      "memory"
    ],
    "label": "Scent Memory",
    "prompts": [
      "What does *home* smell like to you, in 3 notes?",
      "If our relationship had a scent, what would it be called, and what would it smell like?",
      "What scent would you *remove* from our lives if you could?",
      "Describe the scent of a future memory we haven't made yet."
    ],
    "design": {
      "title": "Scent Memory",
      "whatItDoes": "Sensory memory. Scent is the sense most tied to memory — a smell can bring back a whole scene. Building a scent from 3 notes (warm, fresh, unexpected) is a way of bottling a memory.",
      "whyPromptsWork": "“Build the scent from 3 notes,” “candle named after our weekend,” “fragrance of the first chapter,” “scent-based postcard” — all treat scent as a *language* for memory. “Describe a place we love without naming it” forces you to use scent as the clue.",
      "playWhen": "Sensory, reflective. Pair with Anchor Memory — Scent is smell, Anchor is sight/sound.",
      "makeItLand": "Name the 3 notes. “Warm vanilla, fresh rain, unexpected coffee” is a scent. **Watch out:** Don't pick a scent tied to a painful memory unless both want to.",
      "watchOut": "Don't pick a scent tied to a painful memory unless both want to.",
      "twist": "Each partner guesses the other's scent memory. How close were you?"
    }
  },
  {
    "id": "favorite-way-held",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "title": "How I Like To Be Held",
    "prompt": "My favorite way to be held when I am tired vs when I am happy is...",
    "description": "Non-explicit touch preferences.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "touch",
      "comfort"
    ],
    "label": "How I Like To Be Held",
    "prompts": [
      "How do you like to be held when you're *not* sad, just tired?",
      "What is a touch that feels like “I'm proud of you” without words?",
      "How do you ask for closeness when you don't have words?",
      "What is a touch you'd like to *receive* more, and a touch you'd like to *give* more?"
    ],
    "design": {
      "title": "How I Like To Be Held",
      "whatItDoes": "Non-explicit touch preferences. “My favorite way to be held when tired vs happy” treats touch as *communication* — different holds mean different things. It's consent + preference, not just desire.",
      "whyPromptsWork": "Tired vs happy, courage vs celebration, welcome hug, grounded gesture, company without touch, hug as a question — all distinguish *kinds* of touch. “How could we make a hug feel like a question you are free to answer?” is consent design in one line.",
      "playWhen": "When touch feels routine or mismatched. Pair with Rewind — Held is preference, Rewind is memory.",
      "makeItLand": "Be specific: “Hand squeeze, shoulder lean, or cuddle position that says ‘stay here a minute’” — name it. **Watch out:** Don't use this to correct your partner's touch. Use it to *ask* for what you want.",
      "watchOut": "Don't use this to correct your partner's touch. Use it to *ask* for what you want.",
      "twist": "If you're together, demonstrate the hold. If apart, describe it so vividly your partner can feel it."
    }
  },
  {
    "id": "look-you-love",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "That Look",
    "prompt": "Describe a look on my face that you love and when you usually see it.",
    "description": "Noticing details.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "noticing",
      "romantic"
    ],
    "label": "That Look",
    "prompts": [
      "What look do I give when I'm about to say something I think is funny?",
      "Describe the look you make when you're trying not to cry (happy or sad).",
      "What does my face look like when I feel completely safe?",
      "If you could photograph one look of mine forever, which one?"
    ],
    "design": {
      "title": "That Look",
      "whatItDoes": "Noticing details. Describing “a look on my face that you love and when you usually see it” is micro-attention — you've *watched* your partner enough to know their expressions. Being watched with love is intimacy.",
      "whyPromptsWork": "“Expression right before they laugh for real,” “look when we share a thought nobody else caught,” “face when concentrating,” “look when a favorite meal arrives” — all are *micro-moments* that only someone who pays attention would notice.",
      "playWhen": "Tender, observant. Pair with Favorite Detail — Look is expression, Detail is habit.",
      "makeItLand": "Describe the look *and* when you see it. The context makes it real. **Watch out:** Don't describe a look your partner hates. Keep it to looks they love (or would love to know you love).",
      "watchOut": "Don't describe a look your partner hates. Keep it to looks they love (or would love to know you love).",
      "twist": "Try to make the look your partner described. Can you do it? Can they recognize it?"
    }
  },
  {
    "id": "flirt-resume",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "title": "Flirt Resume",
    "prompt": "What is your go-to move when you are trying to make me blush? Is it working right now?",
    "description": "Playful self-awareness.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "flirty",
      "playful-spicy"
    ],
    "label": "Flirt Resume",
    "prompts": [
      "What is one flirting skill you want to *learn* from your partner?",
      "Write a reference letter from our best date for your flirting.",
      "What would your flirt resume say under “Weaknesses” (harmless only)?",
      "Pitch yourself as a companion for a very boring errand that you will make fun."
    ],
    "design": {
      "title": "Flirt Resume",
      "whatItDoes": "Playful self-awareness. Writing a resume for “My Favorite Distraction” lets you talk about flirting *as* a skill — with qualifications, references, cover letters — which makes it safer to be direct about desire.",
      "whyPromptsWork": "Resume grammar — opening line, qualifications, reference, cover letter, strengths, personal statement — gives flirting a formal, funny structure. “Signature move as a professional skill” is the key: it lets you name your move without bragging.",
      "playWhen": "Flirty, playful. Pair with Yelp Review — Flirt Resume is application, Yelp is review.",
      "makeItLand": "Commit to the resume voice. Formal + flirty is the joke. **Watch out:** Keep it consensual and kind. Flirting is not teasing about insecurities.",
      "watchOut": "Keep it consensual and kind. Flirting is not teasing about insecurities.",
      "twist": "After the resumes, interview each other for the position: “Why should I hire you?”"
    }
  },
  {
    "id": "what-miss-today",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "title": "What I Miss Today",
    "prompt": "The specific thing I miss about being next to you today is...",
    "description": "Daily longing prompt.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "longing",
      "daily"
    ],
    "label": "What I Miss Today",
    "prompts": [
      "What is one thing you *didn't* miss today, and why is that okay?",
      "If you could have one 10-minute missing moment back, which one?",
      "What do you miss about *us* that you didn't know you'd miss?",
      "Describe a missing moment that is funny, not sad."
    ],
    "design": {
      "title": "What I Miss Today",
      "whatItDoes": "Daily longing prompt. “The specific thing I miss about being next to you today is…” makes longing *specific* and *daily*, not grand and abstract. It's for couples who are apart, or who feel apart even when together.",
      "whyPromptsWork": "“Ordinary sound,” “shared errand,” “ten minutes you'd choose,” “place you'd save for me,” “routine that feels different” — all are tiny, daily missing. The prompts don't ask for grand missing; they ask for *today's* missing.",
      "playWhen": "Apart, or after a busy day. Pair with Landing Lights — Miss is longing, Landing is arrival.",
      "makeItLand": "Name *today's* missing, not lifetime missing. Today is more tender. **Watch out:** Don't let it become sadness. Missing is also a sign of love.",
      "watchOut": "Don't let it become sadness. Missing is also a sign of love.",
      "twist": "Send a “miss” note tomorrow morning: “Today I already miss…”"
    }
  },
  {
    "id": "date-that-never-ends",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "title": "Date That Never Ends",
    "prompt": "Design a date that has no end time, no phones, no plans. Where does it start?",
    "description": "Fantasy date building.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "fantasy-date"
    ],
    "label": "Date That Never Ends",
    "prompts": [
      "Design a date that never ends but stays in *one* room. What happens there?",
      "What would make us decide to keep an ordinary afternoon going into the night?",
      "Imagine a date where we *only* do things we've never done before.",
      "Write the *middle* of a date that never ends — not the start, not the end, just the middle."
    ],
    "design": {
      "title": "Date That Never Ends",
      "whatItDoes": "Fantasy date building. A date with no end time, no phones, no plans is a fantasy of *timelessness* — the luxury is not the place, it's the lack of rushing. It's intimate because it imagines a world without constraints.",
      "whyPromptsWork": "“No schedule, first three turns,” “stay until truly ready to leave,” “forget to check time,” “guided by smells,” “no purchases, no appointments” — all remove a constraint. Removing constraints is what makes the fantasy feel free.",
      "playWhen": "Dreamy, planning. Pair with Map Pin — Date is itinerary, Pin is place.",
      "makeItLand": "Start with the first turn, not the destination. The journey is the date. **Watch out:** Don't plan a real date with logistics. Keep it fantasy.",
      "watchOut": "Don't plan a real date with logistics. Keep it fantasy.",
      "twist": "Pick one detail from your fantasy date and do a 30-minute version of it this week."
    }
  },
  {
    "id": "secret-admiration",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Secret Admiration",
    "prompt": "Something I find attractive about you that I have never said out loud is...",
    "description": "Low-pressure compliment.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "admiration"
    ],
    "label": "Secret Admiration",
    "prompts": [
      "What is something you admire about me that I *don't* admire about myself?",
      "Name a moment when you thought, “I chose the right person,” and you didn't say it.",
      "What do you admire about how I handle something *hard*?",
      "What is a small, unglamorous thing I do that you find attractive?"
    ],
    "design": {
      "title": "Secret Admiration",
      "whatItDoes": "Low-pressure compliment. “Something I find attractive about you that I have never said out loud” is a compliment with a *secret* — the secrecy makes it feel more honest, because you chose to tell it now.",
      "whyPromptsWork": "“Quality that became more attractive over time,” “ordinary moment when you looked beautiful,” “effort you wish I noticed,” “strength they underestimate,” “small act of courage” — all are admiration for *character*, not just appearance. The last prompt (“I hope you know how much I admire the way you…”) is the direct line.",
      "playWhen": "Tender, low-pressure. Pair with Wanted List — Admiration is noticing, Wanted is feeling chosen.",
      "makeItLand": "Say the thing you've *never* said. That's the prompt. **Watch out:** Don't make it a backhanded compliment. Keep it pure.",
      "watchOut": "Don't make it a backhanded compliment. Keep it pure.",
      "twist": "Write the admiration on a slip and keep it. Reread it on a hard day."
    }
  },
  {
    "id": "after-hours-tile",
    "vibe": "spicy",
    "type": "ritual",
    "intensity": 2,
    "title": "After Hours",
    "prompt": "This tile only glows after 9pm for both of you. Leave a photo of your eyes, your smile, or your hand right now.",
    "description": "Time-gated intimacy ritual.",
    "durationSec": 30,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "ritual",
      "time-gated",
      "photo"
    ],
    "label": "After Hours",
    "prompts": [
      "What is a thought you only have after 9pm?",
      "Describe the kind of quiet you'd want if we were the last two awake in the world.",
      "What would you tell me at midnight that you wouldn't tell me at noon?",
      "Design a 9pm ritual that is just one sentence + one photo."
    ],
    "design": {
      "title": "After Hours",
      "whatItDoes": "Time-gated intimacy ritual. The tile only glows after 9pm for both of you. The time gate creates privacy — night is a container for softer, slower, more honest talk. The photo of eyes/smile/hand is a tiny, safe intimacy.",
      "whyPromptsWork": "“Last two people awake in a sleepy house,” “last 10 minutes before sleep,” “late-evening light,” “midnight kitchen visit,” “quiet invitation to sit beside you” — all are *night* prompts. Night changes the tone: slower, quieter, more honest.",
      "playWhen": "After 9pm, obviously. Pair with Landing Lights — After Hours is late-night, Landing is end-of-day.",
      "makeItLand": "Actually wait until after 9pm. The gate is the ritual. **Watch out:** Don't use After Hours for a hard conversation. It's for softness.",
      "watchOut": "Don't use After Hours for a hard conversation. It's for softness.",
      "twist": "Leave an After Hours note for your partner to find in the morning. Night words, morning reading."
    }
  },
  {
    "id": "landing-lights",
    "vibe": "spicy",
    "type": "ritual",
    "intensity": 1,
    "title": "Landing Lights",
    "prompt": "End-of-day ritual: land on the home tile together. 3 nights in a row unlocks a love note.",
    "description": "Co-sleep ritual for remote couples.",
    "durationSec": 20,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "ritual",
      "nightly"
    ],
    "label": "Landing Lights",
    "prompts": [
      "What is one thing you want to *leave* outside the door tonight, and one thing you want to *bring* in?",
      "Design a landing ritual for a night when one of us is traveling.",
      "What would our home beacon say on a night when we're both exhausted?",
      "Write a goodnight message that is just 5 words."
    ],
    "design": {
      "title": "Landing Lights",
      "whatItDoes": "Co-sleep ritual for remote couples. “Land on the home tile together. 3 nights in a row unlocks a love note.” The landing is a transition — from day to night, from apart to together, from busy to soft. The streak rewards *returning*, not perfection.",
      "whyPromptsWork": "“Set down one thing from today,” “welcome that helps mind arrive,” “2-minute landing for no-energy evenings,” “home beacon,” “all-clear message,” “leave outside the door,” “goodnight ritual even when schedules don't match” — all are *arrival* prompts. Arrival is the intimacy.",
      "playWhen": "End of day, especially apart. Pair with Shared Seed — Landing is night arrival, Seed is day care.",
      "makeItLand": "Land *together* — same time, same tile. The togetherness is the ritual. **Watch out:** Don't punish a missed landing. The streak is a gift, not a test.",
      "watchOut": "Don't punish a missed landing. The streak is a gift, not a test.",
      "twist": "If you land 3 nights in a row, write the love note *together* — one sentence each."
    }
  },
  {
    "id": "rewind-touch",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "title": "Rewind",
    "prompt": "What is a tiny, non-sexual touch from us that lives rent-free in your head? Forehead kiss, hand squeeze, etc.",
    "description": "Celebrate small touch.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "touch",
      "memory"
    ],
    "label": "Rewind",
    "prompts": [
      "What is a touch you *wish* we had a ritual for, but we don't yet?",
      "Describe a touch that helped you feel brave.",
      "What is a touch you'd like to receive when you're *happy*, not just sad?",
      "If we had a “touch” for “I'm here, no words needed,” what would it be?"
    ],
    "design": {
      "title": "Rewind",
      "whatItDoes": "Celebrates small touch. A tiny, non-sexual touch — forehead kiss, hand squeeze, knee bump — that “lives rent-free in your head” is a memory of *safety*, not just affection. Replaying it is savoring.",
      "whyPromptsWork": "“Tiny touch that made a public moment feel private,” “habit you'd never want to lose,” “goodbye ritual,” “hand squeeze said enough,” “sitting close more comforting than words,” “quiet reunion at a station” — all are *small* touches with *big* meaning. The prompts insist: small is enough.",
      "playWhen": "Tender, touch-focused. Pair with Replay — Rewind is touch, Replay is kiss.",
      "makeItLand": "Describe the touch *and* what it meant. “Hand squeeze” + “I felt less alone” is the full memory. **Watch out:** Don't make it explicit. The power is in the *smallness*.",
      "watchOut": "Don't make it explicit. The power is in the *smallness*.",
      "twist": "If together, replay the touch. If apart, describe it so your partner can imagine it."
    }
  },
  {
    "id": "rose-thorn-seed",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Rose, Thorn, Seed",
    "prompt": "Share one bright spot, one hard spot, and one small thing you hope grows before we play again.",
    "description": "A compact check-in with somewhere hopeful to land.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "check-in",
      "hope",
      "growth"
    ],
    "label": "Rose, Thorn, Seed",
    "prompts": [
      "Rose: one thing you did for us. Thorn: one thing that felt heavy. Seed: one thing you want to try.",
      "What is our *shared* rose, thorn, and seed — not yours or mine, but ours?",
      "Give this *day* a rose, thorn, and seed in 9 words total.",
      "What seed from last time actually grew? Name it before planting a new one."
    ],
    "design": {
      "title": "Rose, Thorn, Seed",
      "whatItDoes": "Compact check-in with somewhere hopeful to land. Rose (bright) + Thorn (hard) + Seed (hope) prevents the check-in from becoming pure venting *or* pure positivity. The Seed forces a forward look.",
      "whyPromptsWork": "Every prompt keeps the same 3-part grammar but changes the nouns — win/worry/intention, warm/tangled/grow, celebrate/care/make time for. That repetition makes it easy to do when tired. You don't have to invent a format, just fill it.",
      "playWhen": "Nightly, or as a weekly review. Pair with Weather Report — Rose/Thorn/Seed is events, Weather is feelings.",
      "makeItLand": "One sentence each. Don't expand the Thorn into a full debrief unless both want to. **Watch out:** Don't fix the Thorn in the moment. Name it, then let the Seed be the next step.",
      "watchOut": "Don't fix the Thorn in the moment. Name it, then let the Seed be the next step.",
      "twist": "On a really hard day, skip Rose and Thorn. Just plant one Seed each. That's enough."
    }
  },
  {
    "id": "ordinary-treasure",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 1,
    "title": "Ordinary Treasure",
    "prompt": "Which completely ordinary moment with us would you freeze and keep exactly as it was?",
    "description": "Notice the quiet moments that became important.",
    "durationSec": 75,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "memory",
      "noticing",
      "everyday"
    ],
    "label": "Ordinary Treasure",
    "prompts": [
      "Which ordinary Tuesday from this month would you put in a treasure box?",
      "What is a treasured sound from our home that a stranger would ignore?",
      "Name a treasured *smell* from an ordinary day together.",
      "What ordinary treasure do you think *I* would pick? Were you right?"
    ],
    "design": {
      "title": "Ordinary Treasure",
      "whatItDoes": "Sacralizes the ordinary. It fights the bias that only milestones matter by asking: which meal, sound, route, 5-minute memory would you freeze? The treasure is not the event — it's the attention.",
      "whyPromptsWork": "“No special occasion,” “doing almost nothing together felt like exactly enough,” “ordinary object that carries more story than anyone would guess” — all reward noticing. The prompts are an argument: your life together is already full of treasure.",
      "playWhen": "When life feels boring or routine. Pair with Museum of Us — Treasure is the moment, Museum is the label.",
      "makeItLand": "Pick one moment and stay there. Don't list five. Depth > breadth. **Watch out:** Don't compare to “real” adventures. The ordinary *is* the point.",
      "watchOut": "Don't compare to “real” adventures. The ordinary *is* the point.",
      "twist": "Each partner hides a “treasure” (a note, a snack, a photo) in an ordinary place for the other to find tomorrow."
    }
  },
  {
    "id": "invisible-backpack",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 2,
    "title": "Invisible Backpack",
    "prompt": "What have you been carrying quietly lately, and what would make it feel one notch lighter?",
    "description": "Offer context and one practical form of care without trying to fix everything.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "support",
      "needs",
      "vulnerability"
    ],
    "label": "Invisible Backpack",
    "prompts": [
      "What is one thing in your backpack that you didn't choose to carry?",
      "If we could set down one backpack item together for a week, which one?",
      "What is a small, invisible task I do that you don't realize I carry?",
      "Describe what your backpack feels like today — heavy, lopsided, zipped shut, overflowing?"
    ],
    "design": {
      "title": "Invisible Backpack",
      "whatItDoes": "Makes mental load visible without demanding a fix. “What have you been carrying quietly?” invites context, not a to-do list. The care offered is *one notch lighter*, not “let me solve your life.”",
      "whyPromptsWork": "Backpack metaphors — carrying, shelf, checklist, weight, 10% less stretched — make invisible labor tangible. “Responsibility you'd like me to understand better without needing me to fix it” is the key distinction: understanding *is* the care.",
      "playWhen": "Busy, overwhelmed, or when one partner seems distant. Pair with Comfort Menu — Backpack names the load, Menu names the help.",
      "makeItLand": "Ask “Do you want company, help, or just to be heard?” before offering a solution. **Watch out:** Don't turn it into a competition over who carries more. Both backpacks are real.",
      "watchOut": "Don't turn it into a competition over who carries more. Both backpacks are real.",
      "twist": "Each partner picks one item to unpack out loud, and the other can only say: “Thank you for telling me. What would make it lighter?”"
    }
  },
  {
    "id": "gentle-signal",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "title": "Gentle Signal",
    "prompt": "Invent a tiny phrase or gesture that means \"I want to reconnect, but I do not have the perfect words yet.\"",
    "description": "Create a low-pressure repair signal for future moments.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "repair",
      "communication",
      "ritual"
    ],
    "label": "Gentle Signal",
    "prompts": [
      "Invent a signal for “I'm not upset with you, I'm just tired.”",
      "What signal means “I need a hug but I can't ask for one out loud”?",
      "Create a signal for “This conversation matters, can we finish it tomorrow?”",
      "What is a signal *I* use that you wish I'd explain better?"
    ],
    "design": {
      "title": "Gentle Signal",
      "whatItDoes": "Pre-negotiates repair language. The hardest moment to find words is *during* disconnection. Inventing a phrase/gesture *now* — “I want to reconnect but don't have perfect words” — gives you a tool for later.",
      "whyPromptsWork": "Every prompt is a signal for a hard moment: pause, overwhelm, need for company, return to unfinished conversation, yes/later/not today. The “yes, later, or not today” prompt is consent design: a check-in that allows a no.",
      "playWhen": "Calm, not mid-conflict. Pair with Invisible Backpack — Signal is the phrase, Backpack is the load.",
      "makeItLand": "Actually agree on one signal and use it this week. A signal you never use is just a nice idea. **Watch out:** Don't invent a signal that is actually a shutdown (“Leave me alone” with no return time). Signals need a return.",
      "watchOut": "Don't invent a signal that is actually a shutdown (“Leave me alone” with no return time). Signals need a return.",
      "twist": "Use your new signal once this week in a low-stakes moment, just to practice."
    }
  },
  {
    "id": "five-minute-tradition",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "title": "Five-Minute Tradition",
    "prompt": "Design a five-minute tradition we could actually repeat this week. Give it a name and one simple rule.",
    "description": "Turn affection into a tiny repeatable ritual.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "tradition",
      "co-care",
      "future"
    ],
    "label": "Five-Minute Tradition",
    "prompts": [
      "Design a 5-minute tradition for the moment we both walk in the door.",
      "Invent a tradition that is just a sentence we say to each other every night.",
      "What 5-minute tradition would our future selves thank us for starting now?",
      "Create a tradition that involves *doing nothing* together for 5 minutes."
    ],
    "design": {
      "title": "Five-Minute Tradition",
      "whatItDoes": "Turns affection into a repeatable ritual. Five minutes is small enough to actually do. Naming it + one rule makes it *yours* — a tradition is just a repeated moment with a name.",
      "whyPromptsWork": "They cover every context — reunion, chore, rainy day, message, Sunday, song, doorway, 1-minute version. The “smaller version for days when we have only one minute” prompt is habit-design wisdom: a tradition that can't shrink will die.",
      "playWhen": "When you want closeness but have no time. Pair with House Rules — Traditions are rituals, Rules are laws.",
      "makeItLand": "Pick *one* tradition and do it tomorrow. Don't design five and do none. **Watch out:** Don't make it a performance. If it feels like homework, shrink it.",
      "watchOut": "Don't make it a performance. If it feels like homework, shrink it.",
      "twist": "Try your new tradition for 3 days. On day 3, keep it, shrink it, or retire it — no guilt."
    }
  },
  {
    "id": "museum-of-us",
    "vibe": "tender",
    "type": "journal",
    "intensity": 2,
    "title": "Museum of Us",
    "prompt": "Choose one everyday object from our relationship and write its museum label: title, year, and why it mattered.",
    "description": "Give an ordinary artifact the importance it deserves.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "artifact",
      "memory",
      "story"
    ],
    "label": "Museum of Us",
    "prompts": [
      "What belongs in the museum's “We Almost Gave Up But Didn't” wing?",
      "Write a label for a *sound* in our museum — how would visitors hear it?",
      "Design an exhibit about a meal we shared that no one else would understand.",
      "What would the museum's closing exhibit be called, and what would it contain?"
    ],
    "design": {
      "title": "Museum of Us",
      "whatItDoes": "Gives an ordinary artifact the importance it deserves. Writing a museum label — title, year, why it mattered — forces you to argue for a moment's significance. Curating is meaning-making.",
      "whyPromptsWork": "Museum grammar — exhibit, audio guide, curator note, gift shop, visiting exhibition — makes the ordinary feel historic. “Room for plans that went wrong” and “object used until it nearly fell apart” honor imperfection and repair.",
      "playWhen": "Reflective nights. Pair with Future Artifact — Museum is past, Artifact is future.",
      "makeItLand": "Write the label as if a stranger will read it in 50 years. What would they need to know? **Watch out:** Don't only curate big moments. The museum's best room is the ordinary one.",
      "watchOut": "Don't only curate big moments. The museum's best room is the ordinary one.",
      "twist": "Each partner designs one gift-shop item that visitors would find puzzling but you would love. That's the real exhibit."
    }
  },
  {
    "id": "wrong-answers-only",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Wrong Answers Only",
    "prompt": "Why are we obviously the most suspicious couple in town? Give the least believable explanation possible.",
    "description": "Build a ridiculous shared alibi.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "improv",
      "funny",
      "story"
    ],
    "label": "Wrong Answers Only",
    "prompts": [
      "Why are we so good at *not* doing chores? Wrong answers only.",
      "What is our couple superpower? It must be completely useless.",
      "Why did we *really* meet? Wrong answers only, and it must involve an animal.",
      "What do we do when we say “we're going to bed early”? Wrong answers only."
    ],
    "design": {
      "title": "Wrong Answers Only",
      "whatItDoes": "Builds a ridiculous shared alibi. “Why do we take so long to choose dinner? Wrong answers only” licenses you to lie creatively together. Shared lying (about silly things) is bonding — you're co-conspirators.",
      "whyPromptsWork": "Every prompt is a real question with a banned correct answer. You have to be confidently wrong. “Least plausible scientific theory,” “spectacularly wrong,” “least useful superpower” — the worse the answer, the better the game.",
      "playWhen": "When you need silliness fast. Pair with Bad Advice — Wrong Answers is lying, Bad Advice is advising.",
      "makeItLand": "Answer with total confidence. The delivery is the joke. **Watch out:** Don't accidentally answer correctly. Wrong is the rule.",
      "watchOut": "Don't accidentally answer correctly. Wrong is the rule.",
      "twist": "After 3 wrong answers, one partner has to give the *real* answer in one sentence. The contrast is tender."
    }
  },
  {
    "id": "couple-mascot",
    "vibe": "playful",
    "type": "journal",
    "intensity": 1,
    "title": "Couple Mascot",
    "prompt": "Invent our official mascot. What creature is it, what is it wearing, and what chaotic advice does it give us?",
    "description": "Create a recurring character for your shared lore.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "lore",
      "character",
      "creativity"
    ],
    "label": "Couple Mascot",
    "prompts": [
      "What does our mascot do on a day when we're both tired?",
      "Design a mascot for our *arguments* — what does it look like, and what does it say?",
      "Our mascot is going on vacation. Where does it go, and what postcard does it send?",
      "What is our mascot's favorite snack, and why is it *our* snack?"
    ],
    "design": {
      "title": "Couple Mascot",
      "whatItDoes": "Creates a recurring character for your shared lore. A mascot externalizes your relationship — you can talk about “what would our mascot do?” instead of “what should we do?” It's a tiny, funny third member.",
      "whyPromptsWork": "Creature + outfit + chaotic advice + useless magical power + biography + rival + job application — the mascot gets a full life. That fullness makes it feel real enough to return to. “Advice from a mascot based on our best habit” is care in a costume.",
      "playWhen": "When you want continuity across nights. Pair with Build-A-Cult — Mascot is the creature, Cult is the society.",
      "makeItLand": "Give it a name and draw it (badly). A named mascot lives. **Watch out:** Don't let the mascot become a joke *about* one partner. It should represent *both*.",
      "watchOut": "Don't let the mascot become a joke *about* one partner. It should represent *both*.",
      "twist": "When you're stuck on a decision, ask: “What would [Mascot Name] say?” Answer in the mascot's voice."
    }
  },
  {
    "id": "tiny-shark-tank",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Tiny Shark Tank",
    "prompt": "Pitch one unnecessary invention that would improve our relationship by exactly 3%. Name it and sell it.",
    "description": "Make a one-minute pitch for a gloriously minor solution.",
    "durationSec": 75,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "improv",
      "invention",
      "funny"
    ],
    "label": "Tiny Shark Tank",
    "prompts": [
      "Pitch an invention that helps us remember each other's tiny preferences.",
      "Sell us a subscription box for “a better Tuesday.”",
      "Pitch a gadget that makes saying goodbye 3% less sad.",
      "Invent a product for couples who are both tired and both hungry."
    ],
    "design": {
      "title": "Tiny Shark Tank",
      "whatItDoes": "One-minute pitch for a gloriously minor solution. Pitching an unnecessary invention that improves your relationship by *exactly 3%* lets you name a tiny need (blanket disputes, dinner choosing, note-leaving) without making it a big talk.",
      "whyPromptsWork": "Pitch grammar — name it, sell it, name the flaw, convince your partner to invest — makes a small need feel like a big idea. “Why would exactly two people buy it?” is the key: the product is for *us*, not the world.",
      "playWhen": "Playful + a little practical. Pair with Cursed Date — Shark Tank is the pitch, Cursed Date is the date.",
      "makeItLand": "Pitch it like you're on TV. The performance is the point. **Watch out:** Don't pitch a real fix for a real problem as a joke. If it's real, say it real.",
      "watchOut": "Don't pitch a real fix for a real problem as a joke. If it's real, say it real.",
      "twist": "After the pitch, your partner has to “invest” — not money, but one action: “I'll try it this week.”"
    }
  },
  {
    "id": "plot-twist",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Plot Twist",
    "prompt": "Retell one real memory of us, but add one dramatic plot twist. Your partner has to identify the fake detail.",
    "description": "Turn shared history into a guessing game.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "game",
      "memory",
      "guessing"
    ],
    "label": "Plot Twist",
    "prompts": [
      "Retell our first meeting but change one *sound*. Can I spot it?",
      "Tell a real story but swap one person for a celebrity. Who did you swap?",
      "Retell a shared meal but change what we *ordered*. Can I guess?",
      "Give a memory a different *weather*. How does the story change?"
    ],
    "design": {
      "title": "Plot Twist",
      "whatItDoes": "Turns shared history into a guessing game. Retelling a real memory with one fake detail tests shared memory *and* storytelling. The fake detail is the play; the real memory is the tenderness.",
      "whyPromptsWork": "Every prompt is “real + one fake” — invented passenger, changed detail, absurdly expensive object, impossible coincidence, fake witness, different ending. Your partner has to listen closely to spot the lie, which means they have to listen closely to the memory.",
      "playWhen": "When you want to retell old stories with a twist. Pair with Two Truths and a Dream — Plot Twist is story + lie, Two Truths is truth + dream.",
      "makeItLand": "Make the fake *plausible*. If it's obviously fake, there's no game. **Watch out:** Don't fake a detail that changes the emotional truth of the memory.",
      "watchOut": "Don't fake a detail that changes the emotional truth of the memory.",
      "twist": "After your partner guesses (right or wrong), they retell the *same* memory with a different twist."
    }
  },
  {
    "id": "soundtrack-shuffle",
    "vibe": "playful",
    "type": "ritual",
    "intensity": 1,
    "title": "Soundtrack Shuffle",
    "prompt": "Choose three songs: our opening credits, tonight's montage, and the song playing over the bloopers.",
    "description": "Build a tiny soundtrack for this chapter.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "music",
      "ritual",
      "story"
    ],
    "label": "Soundtrack Shuffle",
    "prompts": [
      "Build a 3-song soundtrack for a day when we're both working from home.",
      "Pick a song for our morning, a song for our evening, and a song for our dreams.",
      "Make a playlist for a version of us in a different city.",
      "Choose a song that sounds like *you*, a song that sounds like *me*, and a song that sounds like *us*."
    ],
    "design": {
      "title": "Soundtrack Shuffle",
      "whatItDoes": "Builds a tiny soundtrack for this chapter. Choosing 3 songs — opening credits, montage, bloopers — is curation as care. You're saying: this is how I hear us right now.",
      "whyPromptsWork": "Three-song structure (past/present/future, getting ready/journey/ride home, rainy afternoon getting cozier) forces a narrative arc. Music carries emotion that words can't, so the playlist *is* the message.",
      "playWhen": "Anytime, especially in the car or while cooking. Pair with Theme Song — Shuffle is 3 songs, Theme is 1.",
      "makeItLand": "Actually make the playlist. Don't just name songs. **Watch out:** Don't judge taste. The playlist is a gift, not a test.",
      "watchOut": "Don't judge taste. The playlist is a gift, not a test.",
      "twist": "Play the 3 songs in order, no skipping. What does the sequence feel like?"
    }
  },
  {
    "id": "emoji-forecast",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "title": "Emoji Forecast",
    "prompt": "Describe our next week using exactly five emoji, then explain the weirdest one.",
    "description": "Make a tiny prediction and compare interpretations.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "emoji",
      "future",
      "quick"
    ],
    "label": "Emoji Forecast",
    "prompts": [
      "Describe our *last* week in 5 emoji, then decode the one I'd least expect.",
      "Give tomorrow a 5-emoji forecast with one emoji that is a *wish*.",
      "Describe our dream home in 5 emoji. No words.",
      "Send a 5-emoji forecast for a day when we *both* need cheering up."
    ],
    "design": {
      "title": "Emoji Forecast",
      "whatItDoes": "Tiny prediction + interpretation gap. Describing next week in exactly 5 emoji forces compression — you have to choose what matters. Explaining the weirdest one is where the meaning lives.",
      "whyPromptsWork": "5-emoji constraint is the mechanic. No words until your partner guesses. The guess reveals how well you read each other *in symbols*, not sentences. “Evening that starts badly and ends sweetly” is a tiny story arc in 5 symbols.",
      "playWhen": "Light, text-friendly. Pair with Translation — Emoji is symbols, Translation is words.",
      "makeItLand": "Don't explain until your partner guesses. The guess is the game. **Watch out:** Don't use emoji that are actually words (e.g. spelling it out). Keep it symbolic.",
      "watchOut": "Don't use emoji that are actually words (e.g. spelling it out). Keep it symbolic.",
      "twist": "Your partner has to reply *only* in emoji — 5 max — to your forecast."
    }
  },
  {
    "id": "closer-than-words",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Closer Than Words",
    "prompt": "What small thing makes you feel instantly closer to me: a look, a phrase, a touch, or something else?",
    "description": "Name an easy invitation to closeness.",
    "durationSec": 75,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "closeness",
      "noticing",
      "affection"
    ],
    "label": "Closer Than Words",
    "prompts": [
      "What is a closeness invitation that *only* works from you, not from anyone else?",
      "Describe a moment when we were close without touching or talking.",
      "What is a tiny thing I do that makes distance feel smaller, even when we're apart?",
      "If closeness had a sound, what would ours be?"
    ],
    "design": {
      "title": "Closer Than Words",
      "whatItDoes": "Names an easy invitation to closeness. “What small thing makes you feel instantly closer: a look, a phrase, a touch, or something else?” gives you a menu of *easy* closeness — you don't need a big gesture, just a small invitation.",
      "whyPromptsWork": "“Quiet company that feels understood,” “routine that makes distance feel less,” “gentle way to reconnect when distracted,” “minute together when neither has words,” “silence that felt comfortable” — all are *low-effort* closeness. The prompts say: closeness doesn't have to be hard.",
      "playWhen": "When you feel distant but don't know why. Pair with Gentle Signal — Closer is invitation, Signal is phrase.",
      "makeItLand": "Pick *one* small thing and do it tonight. **Watch out:** Don't make closeness a performance. Small is enough.",
      "watchOut": "Don't make closeness a performance. Small is enough.",
      "twist": "Try your partner's closeness invitation tonight. Did it work?"
    }
  },
  {
    "id": "date-trailer",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "title": "Date Trailer",
    "prompt": "Write the voice-over for a 20-second trailer teasing our next ideal date without revealing the ending.",
    "description": "Build anticipation with a cinematic invitation.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "date",
      "anticipation",
      "story"
    ],
    "label": "Date Trailer",
    "prompts": [
      "Write a trailer for a date that is just “us, a blanket, and a sunset.”",
      "Give our next date a movie poster tagline (one line).",
      "Write a trailer for a date that goes *wrong* in the best way.",
      "Tease a date using only sounds — no words about where or what."
    ],
    "design": {
      "title": "Date Trailer",
      "whatItDoes": "Builds anticipation with a cinematic invitation. Writing a 20-second trailer for your next ideal date — voice-over, title card, review quote — turns planning into *teasing*. Anticipation is a form of desire.",
      "whyPromptsWork": "Trailer grammar — voice-over, closing title card, review quote, wrong genre, spectacular promise that costs nothing, sequel — all make a date feel like a *film* you want to see. “Tease without naming location/food/activity” forces you to sell the *feeling*, not the plan.",
      "playWhen": "Planning a date, or when you want anticipation. Pair with Fever Dream Date duel — Trailer is tease, Fever is build.",
      "makeItLand": "Do the voice-over voice. The performance is the trailer. **Watch out:** Don't reveal the ending. The tease is the point.",
      "watchOut": "Don't reveal the ending. The tease is the point.",
      "twist": "Watch a real movie trailer together, then write yours in the same style."
    }
  },
  {
    "id": "favorite-detail",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Favorite Detail",
    "prompt": "Name one tiny detail about me you could recognize anywhere, and tell me why you notice it.",
    "description": "Trade specific, grounded admiration.",
    "durationSec": 75,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "admiration",
      "noticing",
      "romantic"
    ],
    "label": "Favorite Detail",
    "prompts": [
      "What is a detail about me that *I* don't notice but you do?",
      "Describe a detail about my *voice* that you could recognize anywhere.",
      "What is a tiny habit of mine that makes a room feel like *us*?",
      "If you had to describe me to a stranger using only 3 details, which 3?"
    ],
    "design": {
      "title": "Favorite Detail",
      "whatItDoes": "Trades specific, grounded admiration. “Name one tiny detail about me you could recognize anywhere” is *being known* in detail. It's not “you're beautiful” — it's “I know the way you speak, the way you move, the way you write.”",
      "whyPromptsWork": "Handwriting, messages, word choices, movement through a familiar place, concentrating face, first-overlooked-now-endearing detail, portrait detail — all are *tiny* details that only a close observer would notice. Specificity is the proof of attention.",
      "playWhen": "Tender, observant. Pair with That Look — Detail is habit, Look is expression.",
      "makeItLand": "Name the detail *and* why you notice it. **Watch out:** Don't pick a detail your partner is insecure about.",
      "watchOut": "Don't pick a detail your partner is insecure about.",
      "twist": "Each partner draws (or describes) a tiny portrait of the other using only the details they named."
    }
  },
  {
    "id": "green-light-tonight",
    "vibe": "spicy",
    "type": "ritual",
    "intensity": 2,
    "title": "Green Light Tonight",
    "prompt": "What kind of affection would feel especially welcome tonight? Offer one option, and \"not tonight\" is always a complete answer.",
    "description": "Make room for a clear, low-pressure invitation and an equally easy pass.",
    "durationSec": 90,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "consent",
      "affection",
      "communication"
    ],
    "label": "Green Light Tonight",
    "prompts": [
      "What kind of affection would feel welcome *tomorrow*, not tonight?",
      "If you could set a “green light” for a kind of care (not just affection), what would it be?",
      "What is a low-pressure invitation you *wish* I'd offer more?",
      "How do you want me to respond when you say “not tonight”?"
    ],
    "design": {
      "title": "Green Light Tonight",
      "whatItDoes": "Makes room for a clear, low-pressure invitation *and* an equally easy pass. “Not tonight is always a complete answer” is the design. When “no” is truly safe, “yes” becomes truly meaningful.",
      "whyPromptsWork": "Every prompt offers options *and* a pass: sweet message / flirting / quiet company / space / none; listened to / made to laugh / left to rest; playful / tender / change of subject. The prompts model consent as *choice*, not pressure. “What would help an invitation feel easy to accept or decline?” is meta-consent.",
      "playWhen": "When you want closeness but don't want pressure. Pair with Mutual Yes — Green Light is tonight's invitation, Mutual Yes is double-blind desire.",
      "makeItLand": "Offer *one* option, not five. One clear invitation is easier to answer than a menu. **Watch out:** Don't ask again after a pass. A pass is a complete answer.",
      "watchOut": "Don't ask again after a pass. A pass is a complete answer.",
      "twist": "Each partner writes a “green light” card for tonight (one option) and a “red light” card (one pass). Swap cards."
    }
  },
  {
    "id": "chemistry-recipe",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 1,
    "title": "Chemistry Recipe",
    "prompt": "Our chemistry is two parts ___, one part ___, plus a dangerous amount of ___. Fill in the recipe.",
    "description": "Describe your spark without taking it too seriously.",
    "durationSec": 60,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "chemistry",
      "funny",
      "flirty"
    ],
    "label": "Chemistry Recipe",
    "prompts": [
      "Write a recipe for a *bad* date between us (so we know what to avoid).",
      "What ingredient would you *remove* from our chemistry, and what would you *add*?",
      "Invent a cocktail named after our first date. What is in it?",
      "What is the “secret seasoning” in our laughter?"
    ],
    "design": {
      "title": "Chemistry Recipe",
      "whatItDoes": "Describes your spark without taking it too seriously. “Our chemistry is two parts ___, one part ___, plus a dangerous amount of ___” lets you talk about attraction *as* a recipe — playful, metaphorical, not clinical.",
      "whyPromptsWork": "Recipe grammar — ingredients, instructions, warning label, secret seasoning, drink named after chemistry — makes chemistry *mixable*. “What happens if you mix our two strongest qualities with one tiny shared flaw?” is the most honest prompt: chemistry includes flaws.",
      "playWhen": "Playful + flirty. Pair with Date Trailer — Recipe is chemistry, Trailer is date.",
      "makeItLand": "Fill in the blanks with *specific* ingredients, not generic ones. **Watch out:** Don't make the recipe a critique. Keep it playful.",
      "watchOut": "Don't make the recipe a critique. Keep it playful.",
      "twist": "Actually make the “drink” or “recipe” you invented (a real drink, a snack, a meal). Taste your chemistry."
    }
  },
  {
    "id": "doorstep-scene",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "title": "Doorstep Scene",
    "prompt": "Imagine we have not seen each other for a month. Write the first three lines of the scene when the door finally opens.",
    "description": "Capture anticipation and reunion without scripting beyond your comfort.",
    "durationSec": 120,
    "skippable": true,
    "savesToJournal": true,
    "tags": [
      "reunion",
      "longing",
      "story"
    ],
    "label": "Doorstep Scene",
    "prompts": [
      "Write a doorstep scene where the first thing we do is laugh.",
      "Imagine a reunion after *one* day apart, not a month. What changes?",
      "Write a doorstep scene in a place we've never been — what is familiar?",
      "What would the doorstep scene look like if we were both *exhausted*?"
    ],
    "design": {
      "title": "Doorstep Scene",
      "whatItDoes": "Captures anticipation and reunion without scripting beyond your comfort. Writing the first 3 lines of a reunion scene — door opens, station, airport, rainy evening — lets you imagine *arriving* together. Arrival is the fantasy.",
      "whyPromptsWork": "3-line constraint is the mechanic. You can't write a whole scene, just the *opening*. “First meaningful thing is a small gesture rather than a speech,” “too tired to tell whole story,” “everything goes wrong and we laugh” — all keep the reunion *human*, not perfect.",
      "playWhen": "Apart, or anticipating a reunion. Pair with What I Miss Today — Doorstep is arrival, Miss is longing.",
      "makeItLand": "Write only 3 lines. Don't go longer. The brevity is the intensity. **Watch out:** Don't script beyond your comfort. The prompt says it: “without scripting beyond your comfort.”",
      "watchOut": "Don't script beyond your comfort. The prompt says it: “without scripting beyond your comfort.”",
      "twist": "Read your 3 lines out loud, as if you're acting them. The performance is the reunion."
    }
  },
  {
    "description": "Choose secretly, then reveal whether your instincts landed together.",
    "durationSec": 45,
    "id": "mind-meld",
    "intensity": 1,
    "label": "Mind Meld",
    "prompt": "Which movie trope feels most like the two of you lately?",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "match",
      "prediction",
      "featured"
    ],
    "title": "Mind Meld",
    "type": "match",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Mind Meld",
      "whatItDoes": "Choose secretly, then reveal whether your instincts landed together. It's the lowest-stakes synchrony test: no right answer, just “did we pick the same?” The match (or mismatch) is a conversation starter, not a score.",
      "whyPromptsWork": "The 56-question bank is all *shared* choices — mascot, tiny luxury, rainy afternoon, dream home — so a match feels like “we're on the same wavelength” and a mismatch feels like “oh, I didn't know you liked that.” Both are useful.",
      "playWhen": "As a warm-up. Pair with Same Wavelength — Mind Meld is match, Same Wavelength is sealed comparison.",
      "makeItLand": "Don't defend your pick. Ask “Why did you pick that?” **Watch out:** Don't keep score across nights. One match is not compatibility.",
      "watchOut": "Don't keep score across nights. One match is not compatibility.",
      "twist": "Before revealing, each partner bets: “I think we matched / didn't match.” The bet is the fun."
    }
  },
  {
    "description": "One player predicts the answer before the other chooses honestly.",
    "durationSec": 60,
    "id": "prediction-box",
    "intensity": 1,
    "label": "The Prediction Box",
    "prompt": "Which surprise date would your partner choose first?",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "prediction",
      "asymmetric",
      "featured"
    ],
    "title": "The Prediction Box",
    "type": "prediction",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "The Prediction Box",
      "whatItDoes": "One player predicts the answer *before* the other chooses honestly. It's theory of mind as a game: do you know your partner well enough to predict them? The prediction is the compliment — “I pay attention to you.”",
      "whyPromptsWork": "The 58-question bank mixes new prediction prompts (“Which surprise date would your partner choose?”) with the Shared Bank. The first 8 are pure prediction — they ask about your partner, not you — which is the key difference from Mind Meld.",
      "playWhen": "When you want to feel known. Pair with Wavelength — Prediction is one-way, Wavelength is two-way.",
      "makeItLand": "Predict *before* your partner answers. The order matters. **Watch out:** Don't be hurt by a miss. A miss is information, not failure.",
      "watchOut": "Don't be hurt by a miss. A miss is information, not failure.",
      "twist": "If you miss, write down what you learned: “I thought you'd pick X, you picked Y because…”"
    }
  },
  {
    "description": "Seal two private notes now and open them together at the finale.",
    "durationSec": 75,
    "id": "the-vault",
    "intensity": 2,
    "label": "The Vault",
    "prompt": "Seal one compliment you want your partner to discover at the finale.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "time-capsule",
      "finale",
      "featured"
    ],
    "title": "The Vault",
    "type": "vault",
    "vibe": "tender",
    "prompts": [],
    "design": {
      "title": "The Vault",
      "whatItDoes": "Sealed anticipation. You write a compliment/wish now that your partner only discovers at the finale. The delay makes a small note feel bigger — you carried it with you all night.",
      "whyPromptsWork": "One prompt in the board version (“Seal one compliment…”) is enough because the *mechanic* is the content. The full Vault bank (20 + 16 additional) expands it: wishes, memories, thank-yous, promises small enough to keep.",
      "playWhen": "Early in a night so the finale payoff lands. Pair with Gratitude Duel — Vault is sealed for later, Duel is revealed tonight.",
      "makeItLand": "Be specific. “You made Tuesday easier by…” > “You're amazing.” **Watch out:** Don't seal a complaint or a test. The Vault is for tenderness.",
      "watchOut": "Don't seal a complaint or a test. The Vault is for tenderness.",
      "twist": "At the finale, after reading, each partner writes a one-line reply to seal for *next* time."
    }
  },
  {
    "description": "Place two secret markers on the same continuum and reveal the distance.",
    "durationSec": 50,
    "id": "vibe-check",
    "intensity": 1,
    "label": "Vibe Check",
    "prompt": "A perfect date needs…",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "slider",
      "sync",
      "featured"
    ],
    "title": "Vibe Check",
    "type": "vibe-sync",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Vibe Check",
      "whatItDoes": "Places two secret markers on the same continuum and reveals the distance. It's not “what do you want?” — it's “*where* on the spectrum do you want it?” That gradient is where real negotiation lives.",
      "whyPromptsWork": "20 slider prompts — money/splurge, surprise/mystery, cozy/adventurous, stillness/movement — all force you to locate yourself on a spectrum, not pick a side. The reveal shows distance, not disagreement.",
      "playWhen": "Deciding something together (date, weekend, gift). Pair with Wavelength — Vibe Check is spectrum, Wavelength is choice + scale.",
      "makeItLand": "Talk about the *distance*, not the position. “We're 2 apart on surprise” is more useful than “You want mystery.” **Watch out:** Don't average your positions. The goal is to understand the gap, not split it.",
      "watchOut": "Don't average your positions. The goal is to understand the gap, not split it.",
      "twist": "After revealing, design a plan that honors *both* ends of the spectrum, not the middle."
    }
  },
  {
    "description": "Tap a five-beat pulse, then compare how steadily you both held the rhythm.",
    "durationSec": 45,
    "id": "tempo-tap",
    "intensity": 1,
    "label": "Tempo Tap",
    "prompt": "Follow this pulse for five unhurried taps.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "rhythm",
      "timing",
      "featured"
    ],
    "title": "Tempo Tap",
    "type": "tempo",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Tempo Tap",
      "whatItDoes": "Embodied synchrony. Tap a five-beat pulse, compare how steadily you both held the rhythm. It's not about being musical — it's about *feeling* each other's timing. Bodies sync before words do.",
      "whyPromptsWork": "8 rounds (Porch Swing, Gentle Rain, Walking Home, Kitchen Waltz, Slow Heartbeat, Easy Pulse, Slow Dance, Bright Spark) vary the tempo and mood. The instruction is always the same — 5 unhurried taps — so the variation is in *you*, not the rules.",
      "playWhen": "When words feel tiring, or as a palette cleanser. Pair with Harmonic Lock — Tempo is rhythm, Harmonic is tone.",
      "makeItLand": "Close your eyes, breathe, tap slowly. Don't rush. **Watch out:** Don't compete on steadiness. There's no winner.",
      "watchOut": "Don't compete on steadiness. There's no winner.",
      "twist": "After tapping separately, try tapping *together* — one pulse, two hands. Can you stay together?"
    }
  },
  {
    "description": "Race the same letter tray and save the words only each of you found.",
    "durationSec": 75,
    "id": "word-weaver",
    "intensity": 1,
    "label": "Word Weaver",
    "prompt": "Weave as many words as you can from the same six letters.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "word",
      "timed",
      "featured"
    ],
    "title": "Word Weaver",
    "type": "word",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Word Weaver",
      "whatItDoes": "Parallel play under the same constraint. Same 6 letters, same tray, different words. You compare *what you found*, not who won. It's creativity without competition.",
      "whyPromptsWork": "6 trays (HEARTS, RELATD, OCEANLM, LISTEN, SMILES, GARDEN) are all love-adjacent anagrams. LISTEN contains SILENT, SMILES contains MILES — the trays are chosen for hidden words. “Save the words only each of you found” is the mechanic: uniqueness is the prize.",
      "playWhen": "Cozy, wordy. Pair with Love in the Blanks — Weaver is words from letters, Blanks is story from words.",
      "makeItLand": "Save the unique words. Those are the interesting ones. **Watch out:** Don't count words to win. Count unique words to celebrate.",
      "watchOut": "Don't count words to win. Count unique words to celebrate.",
      "twist": "Use your unique words to write a 2-sentence love note. The constraint makes it funnier and sweeter."
    }
  },
  {
    "description": "One player moves sideways and the other moves vertically through a shared maze.",
    "durationSec": 90,
    "id": "dual-axis-maze",
    "intensity": 1,
    "label": "Dual-Axis Maze",
    "prompt": "Guide the pearl from the garden gate to the moonlit table.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "maze",
      "communication",
      "featured"
    ],
    "title": "Dual-Axis Maze",
    "type": "maze",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Dual-Axis Maze",
      "whatItDoes": "Interdependence made literal. One player moves sideways, the other moves vertically. You *cannot* succeed alone. The maze forces you to communicate, trust, and move together.",
      "whyPromptsWork": "2 rounds (Garden Path: pearl from gate to moonlit table; Candle Route: flame through room without touching keepsakes) are both *care* missions — guiding something precious through a space. The goal is not speed, it's care.",
      "playWhen": "When you want cooperation, not conversation. Pair with Blind Canvas — Maze is movement, Canvas is drawing.",
      "makeItLand": "Talk out loud. “Left a little, up a little” is the game. **Watch out:** Don't blame your partner for a wrong turn. The maze is the opponent, not each other.",
      "watchOut": "Don't blame your partner for a wrong turn. The maze is the opponent, not each other.",
      "twist": "Try one maze with no talking — only taps. How do you communicate without words?"
    }
  },
  {
    "description": "Draw two unseen halves of one picture, then join them in the scrapbook.",
    "durationSec": 120,
    "id": "blind-canvas",
    "intensity": 1,
    "label": "Blind Canvas",
    "prompt": "Our dream breakfast café",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "drawing",
      "memory",
      "featured"
    ],
    "title": "Blind Canvas",
    "type": "canvas",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Blind Canvas",
      "whatItDoes": "Draw two unseen halves of one picture, then join them. You each draw half of “our dream breakfast café” without seeing the other's half. The join is the surprise — did you imagine the same café?",
      "whyPromptsWork": "22 prompts are all *shared* places/things — café, spaceship, pet home, treehouse, monster, moon garden, bakery, island, carnival, fortress, trophy, food truck, lighthouse, map, headquarters, robot, train, cabin, dream date, mascot, kingdom. Each prompt is a world you have to imagine *together*, separately.",
      "playWhen": "Creative, silly. Pair with Keepsake Sketch duel — Canvas is halves, Sketch is same prompt.",
      "makeItLand": "Don't peek. The seal is what makes the join surprising. **Watch out:** Don't judge drawing skill. Bad drawings are the point.",
      "watchOut": "Don't judge drawing skill. Bad drawings are the point.",
      "twist": "After joining, each partner adds one detail to the *other's* half. The picture becomes truly shared."
    }
  },
  {
    "description": "Follow the resonance separately and discover whether both dials found the lock.",
    "durationSec": 60,
    "id": "harmonic-lock",
    "intensity": 1,
    "label": "Harmonic Lock",
    "prompt": "Find the frequency where the two rings feel calmest.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "slider",
      "haptic",
      "featured"
    ],
    "title": "Harmonic Lock",
    "type": "harmonic",
    "vibe": "tender",
    "prompts": [],
    "design": {
      "title": "Harmonic Lock",
      "whatItDoes": "Non-verbal attunement. You each tune a dial separately, trying to find where “the two rings feel calmest.” There's no talking, no right answer — just listening for resonance together.",
      "whyPromptsWork": "One core prompt + 8 resonance rounds (Warm, Bright, Quiet, Porcelain, Moon Glass, Copper Light, Evening Hum, Little Lantern) — the variation is in the *sound/feel*, not the words. The game trusts the senses.",
      "playWhen": "When words feel tiring. Pair with Tempo Tap — Harmonic is tuning, Tempo is rhythm.",
      "makeItLand": "Close your eyes. Don't rush to match. Let the glow guide you. **Watch out:** Don't turn it into a performance test. There's no “wrong” frequency.",
      "watchOut": "Don't turn it into a performance test. There's no “wrong” frequency.",
      "twist": "After the lock, each partner hums the note they settled on. Do they match?"
    }
  },
  {
    "description": "Raise the promise or call the bluff, then see whether the bidder can prove it.",
    "durationSec": 90,
    "id": "bluff-bidding",
    "intensity": 1,
    "label": "Bluff Bidding",
    "prompt": "Things we would pack for a picnic",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "head-to-head",
      "bidding",
      "word",
      "featured"
    ],
    "title": "Bluff Bidding",
    "type": "bluff",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Bluff Bidding",
      "whatItDoes": "Raise the promise or call the bluff. You bid “I can name 7 things we'd pack for a picnic,” your partner can raise or call. The game is social risk — how confident are you, really?",
      "whyPromptsWork": "25 categories are all *shared* knowledge — picnic, free date, blanket fort, rainy afternoon, garden, road trip, spaceship jobs, museum objects, fictional couples. You have to know *us* to bid high. Bluffing is funny because the proof is immediate.",
      "playWhen": "Competitive but kind. Pair with Mind Meld — Bluff is bidding, Meld is matching.",
      "makeItLand": "Bid boldly. The bluff is the fun. **Watch out:** Don't bluff on a category you know nothing about — you'll have to prove it.",
      "watchOut": "Don't bluff on a category you know nothing about — you'll have to prove it.",
      "twist": "If you win the bid, you have to *prove* it in 30 seconds. No proof = your partner wins the round."
    }
  },
  {
    "description": "Choose one shared photo and write two captions without seeing the first.",
    "durationSec": 120,
    "id": "photo-flashback",
    "intensity": 2,
    "label": "Photo Flashback",
    "prompt": "Choose a photo that makes you laugh. What happened just before it?",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "memory",
      "photo",
      "caption",
      "featured"
    ],
    "title": "Photo Flashback",
    "type": "photo",
    "vibe": "tender",
    "prompts": [],
    "design": {
      "title": "Photo Flashback",
      "whatItDoes": "Dual perspective on the same photo. You each write two captions without seeing the first. The reveal shows that you can share a memory and remember it differently — and both versions are true.",
      "whyPromptsWork": "The board prompt (“Choose a photo that makes you laugh. What happened just before it?”) is a starter. The full bank of 20 asks for what the photo leaves out, what it would sound like, what song belongs under it — all ways of saying: a photo is not the memory.",
      "playWhen": "After Receipts, or when you have photos to share. Pair with Receipts — Receipts is race, Flashback is dual captions.",
      "makeItLand": "Don't show your caption first. The seal is what makes the comparison honest. **Watch out:** Don't correct each other's captions. Add yours.",
      "watchOut": "Don't correct each other's captions. Add yours.",
      "twist": "Write a caption *for your partner's* photo, then compare to what they wrote."
    }
  },
  {
    "description": "Take turns adding one line to a shared story; the finished scene belongs to both of you.",
    "durationSec": 120,
    "id": "story-stitch",
    "intensity": 1,
    "label": "Story Stitch",
    "prompt": "A late train leaves the station with one strange passenger and a very good reason to hurry.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "creative",
      "writing",
      "cooperative",
      "featured"
    ],
    "title": "Story Stitch",
    "type": "story",
    "vibe": "tender",
    "image": "/assets/activity-tiles/story-stitch.png"
  },
  {
    "description": "Place three hidden signals on a shared grid, then see where your paths met.",
    "durationSec": 75,
    "id": "signal-swap",
    "intensity": 1,
    "label": "Signal Swap",
    "prompt": "Place three lanterns to light a path your partner will want to follow.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "tactile",
      "grid",
      "cooperative",
      "featured"
    ],
    "title": "Signal Swap",
    "type": "signal",
    "vibe": "playful",
    "image": "/assets/activity-tiles/signal-swap.png"
  },
  {
    "description": "Answer the same question separately — sealed. Then reveal together and call it: did your minds meld?",
    "id": "same-wavelength",
    "intensity": 2,
    "label": "Same Wavelength",
    "savesToJournal": true,
    "skippable": true,
    "type": "prediction",
    "vibe": "playful",
    "prompts": [],
    "design": {
      "title": "Same Wavelength",
      "whatItDoes": "Answer the same question separately — sealed. Then reveal together and call it: did your minds meld? It's Mind Meld with *writing*, not just choosing. Writing forces more honesty than picking.",
      "whyPromptsWork": "The 58-prompt bank starts with 8 free-write prompts (“If we had a surprise free Saturday…”, “What snack is the other craving?”) then uses the Shared Bank. The free-write prompts are the most revealing — they ask for *your* words, not a choice.",
      "playWhen": "When you want deeper than a choice. Pair with Mind Meld — Same Wavelength is written, Mind Meld is chosen.",
      "makeItLand": "Write without overthinking. First thought is the honest one. **Watch out:** Don't write what you think your partner wants to read. Write what *you* think.",
      "watchOut": "Don't write what you think your partner wants to read. Write what *you* think.",
      "twist": "After revealing, you have to *call it* together: “Meld” or “No meld.” The call is a tiny ritual."
    }
  },
  {
    "description": "A double-blind desire card. Both answer sealed — only a mutual yes ever sees the light.",
    "id": "mutual-yes",
    "intensity": 3,
    "label": "Mutual Yes",
    "savesToJournal": true,
    "skippable": true,
    "type": "mutual-yes",
    "vibe": "spicy",
    "prompts": [],
    "design": {
      "title": "Mutual Yes",
      "whatItDoes": "A double-blind desire card. Both answer sealed — only a mutual yes ever sees the light. This is the gold standard for consent design: no one ever learns about a one-sided yes, so there's no rejection, no pressure, no awkwardness.",
      "whyPromptsWork": "The 20-card bank is all *low-pressure, high-care* desires — slow dance, breakfast in bed, phone-free evening, surprise date, sleeping in, recreating first date, candlelit bath, adventure, walk, song, dessert, quiet hour, café, picnic, dance, note, no-plan evening, playlist, photos, hug. None are explicit. All are invitations to closeness. The *mechanic* does the work; the cards just give you something to say yes to.",
      "playWhen": "When you want to propose something without risk. Pair with Green Light Tonight — Mutual Yes is double-blind, Green Light is tonight's invitation.",
      "makeItLand": "Answer honestly. A “no” is not a rejection of your partner — it's a “not this, not now.” **Watch out:** Don't try to guess your partner's answer from their face. The seal is the safety.",
      "watchOut": "Don't try to guess your partner's answer from their face. The seal is the safety.",
      "twist": "Keep a jar of Mutual Yes cards. Draw one at random each week. If it's a mutual yes, do it."
    }
  },
  {
    "id": "repair-kit",
    "title": "Repair Kit",
    "vibe": "tender",
    "type": "prompt",
    "intensity": 2,
    "description": "Gives couples a language for repair *before* they need it. Not “how to avoid fights” but “how do we come back?” The prompts are all about the *return* — the first sentence, the gesture, the pause, the apology — not the rupture.",
    "prompts": [
      "What is the first sentence you'd want to hear from me after a tense moment?",
      "What does a good apology sound like from me — not perfect, just good?",
      "How do you want me to act when I realize I was wrong, even if I'm embarrassed?",
      "What is a small gesture that tells you “I want to repair this” without words?",
      "How much time do you need after a hard moment before you're ready to talk?",
      "What is one thing I do during a hard moment that actually helps, even if I don't realize it?",
      "What would a “repair ritual” look like for us — 2 minutes, no fixing, just returning?",
      "How do you want me to check in the *next day* after a hard conversation?",
      "What is a phrase that helps you feel safe again, even if the problem isn't solved?",
      "What is one repair you remember that made us *closer*, not just back to normal?",
      "If we could have a “repair word” that means “pause, I want to try again,” what would it be?",
      "What is one thing you want us to *keep* doing when things get hard?"
    ],
    "design": {
      "title": "Repair Kit",
      "whatItDoes": "Gives couples a language for repair *before* they need it. Not “how to avoid fights” but “how do we come back?” The prompts are all about the *return* — the first sentence, the gesture, the pause, the apology — not the rupture.",
      "whyPromptsWork": "",
      "playWhen": "Calm, not mid-conflict. Pair with Gentle Signal — Repair Kit is the plan, Signal is the phrase.\n1. What is the first sentence you'd want to hear from me after a tense moment?\n2. What does a good apology sound like from me — not perfect, just good?\n3. How do you want me to act when I realize I was wrong, even if I'm embarrassed?\n4. What is a small gesture that tells you “I want to repair this” without words?\n5. How much time do you need after a hard moment before you're ready to talk?\n6. What is one thing I do during a hard moment that actually helps, even if I don't realize it?\n7. What would a “repair ritual” look like for us — 2 minutes, no fixing, just returning?\n8. How do you want me to check in the *next day* after a hard conversation?\n9. What is a phrase that helps you feel safe again, even if the problem isn't solved?\n10. What is one repair you remember that made us *closer*, not just back to normal?\n11. If we could have a “repair word” that means “pause, I want to try again,” what would it be?\n12. What is one thing you want us to *keep* doing when things get hard?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Repair Kit",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/repair-kit.webp"
  },
  {
    "id": "long-distance-window",
    "title": "Long-Distance Window",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "description": "For couples apart — or just in different rooms — it creates a shared window: same sky, same song, same photo, same minute. Distance is not fixed by grand gestures; it's fixed by tiny simultaneity.",
    "prompts": [
      "Look out your window right now. Describe what you see in 2 sentences, as if I'm there.",
      "Send a photo of the sky above you today. What does it make you think of?",
      "If we were looking at the same moon tonight, what would you want to say?",
      "Share a song you're listening to right now. What does it make you miss?",
      "What is one thing in your current room that you wish I could touch?",
      "Describe the next meal you'll eat as if you're saving me a bite.",
      "What time is it for you, and what would you be doing if we were together?",
      "Send me the sound of where you are — or describe it if you can't.",
      "What is one small thing you want to do *together* when we're back in the same place?",
      "Write a 1-line postcard from where you are: “Wish you were here because…”",
      "What is a ritual we can do *apart* at the same time every day?",
      "If distance had a color, what color is ours today — and what would make it warmer?"
    ],
    "design": {
      "title": "Long-Distance Window",
      "whatItDoes": "For couples apart — or just in different rooms — it creates a shared window: same sky, same song, same photo, same minute. Distance is not fixed by grand gestures; it's fixed by tiny simultaneity.",
      "whyPromptsWork": "",
      "playWhen": "Apart, traveling, or in different time zones. Pair with Landing Lights — Window is daytime simultaneity, Landing is nighttime arrival.\n1. Look out your window right now. Describe what you see in 2 sentences, as if I'm there.\n2. Send a photo of the sky above you today. What does it make you think of?\n3. If we were looking at the same moon tonight, what would you want to say?\n4. Share a song you're listening to right now. What does it make you miss?\n5. What is one thing in your current room that you wish I could touch?\n6. Describe the next meal you'll eat as if you're saving me a bite.\n7. What time is it for you, and what would you be doing if we were together?\n8. Send me the sound of where you are — or describe it if you can't.\n9. What is one small thing you want to do *together* when we're back in the same place?\n10. Write a 1-line postcard from where you are: “Wish you were here because…”\n11. What is a ritual we can do *apart* at the same time every day?\n12. If distance had a color, what color is ours today — and what would make it warmer?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Long-Distance Window",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/long-distance-window.webp"
  },
  {
    "id": "kindness-ledger",
    "title": "The Kindness Ledger",
    "vibe": "tender",
    "type": "journal",
    "intensity": 1,
    "description": "A running record of kindnesses *given*, not received. Writing what *you* gave — not what you got — fights scorekeeping by flipping the lens. You notice your own generosity, not your partner's debts.",
    "prompts": [
      "What is one kind thing you did for me today that I might have missed?",
      "Write a ledger entry for a kindness you offered that cost you almost nothing but meant a lot.",
      "What kindness do you want to offer *tomorrow* that you haven't yet?",
      "Name a kindness you gave that you *didn't* get thanked for — and thank yourself for it.",
      "What is the smallest kindness in our ledger that still matters?",
      "If kindness were currency, what would you have “spent” this week?",
      "Write a ledger entry for a kindness you gave to *someone else* that made you think of us.",
      "What kindness did you *almost* give but didn't? What stopped you?",
      "What is a kindness you want to be *known* for in our relationship?",
      "Look back: what kindness from last month still makes you smile?",
      "If we kept a ledger for a year, what would the first page say?",
      "Write one kindness you want to give *yourself* this week, and let me witness it."
    ],
    "design": {
      "title": "The Kindness Ledger",
      "whatItDoes": "A running record of kindnesses *given*, not received. Writing what *you* gave — not what you got — fights scorekeeping by flipping the lens. You notice your own generosity, not your partner's debts.",
      "whyPromptsWork": "",
      "playWhen": "When things feel transactional. Pair with Small Mercies — Ledger is given, Mercies is received.\n1. What is one kind thing you did for me today that I might have missed?\n2. Write a ledger entry for a kindness you offered that cost you almost nothing but meant a lot.\n3. What kindness do you want to offer *tomorrow* that you haven't yet?\n4. Name a kindness you gave that you *didn't* get thanked for — and thank yourself for it.\n5. What is the smallest kindness in our ledger that still matters?\n6. If kindness were currency, what would you have “spent” this week?\n7. Write a ledger entry for a kindness you gave to *someone else* that made you think of us.\n8. What kindness did you *almost* give but didn't? What stopped you?\n9. What is a kindness you want to be *known* for in our relationship?\n10. Look back: what kindness from last month still makes you smile?\n11. If we kept a ledger for a year, what would the first page say?\n12. Write one kindness you want to give *yourself* this week, and let me witness it.",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "The Kindness Ledger",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/kindness-ledger.webp"
  },
  {
    "id": "quiet-company",
    "title": "Quiet Company",
    "vibe": "tender",
    "type": "ritual",
    "intensity": 1,
    "description": "Formalizes parallel play — doing separate things in the same room, together. Not talking, not performing, just *being* nearby. For many couples, quiet company is more intimate than conversation.",
    "prompts": [
      "What are you doing right now that you'd enjoy doing *near* me, not *with* me?",
      "Describe your ideal quiet company setup: same couch, different rooms, or same room, different chairs?",
      "What sound do you want in the background when we're quietly together — music, silence, rain, or something else?",
      "What is a hobby you'd like to do *beside* me, even if I don't do it too?",
      "How do you know when quiet company is working — what does it feel like?",
      "What is one thing you'd want me *not* to do during quiet company (e.g. ask questions, talk, check in)?",
      "Design a quiet company evening: 2 activities, 1 snack, 0 talking required.",
      "What would make quiet company feel like *connection*, not just being in the same house?",
      "When is quiet company *better* than talking for you?",
      "What is a memory of quiet company that felt especially good?",
      "If quiet company had a rule, what would it be?",
      "What is one thing you'd like to do quietly together tomorrow?"
    ],
    "design": {
      "title": "Quiet Company",
      "whatItDoes": "Formalizes parallel play — doing separate things in the same room, together. Not talking, not performing, just *being* nearby. For many couples, quiet company is more intimate than conversation.",
      "whyPromptsWork": "",
      "playWhen": "Tired, overstimulated, or after a busy day. Pair with Quiet Moment duel — Quiet Company is together, Quiet Moment is breath.\n1. What are you doing right now that you'd enjoy doing *near* me, not *with* me?\n2. Describe your ideal quiet company setup: same couch, different rooms, or same room, different chairs?\n3. What sound do you want in the background when we're quietly together — music, silence, rain, or something else?\n4. What is a hobby you'd like to do *beside* me, even if I don't do it too?\n5. How do you know when quiet company is working — what does it feel like?\n6. What is one thing you'd want me *not* to do during quiet company (e.g. ask questions, talk, check in)?\n7. Design a quiet company evening: 2 activities, 1 snack, 0 talking required.\n8. What would make quiet company feel like *connection*, not just being in the same house?\n9. When is quiet company *better* than talking for you?\n10. What is a memory of quiet company that felt especially good?\n11. If quiet company had a rule, what would it be?\n12. What is one thing you'd like to do quietly together tomorrow?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Quiet Company",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/quiet-company.webp"
  },
  {
    "id": "couple-coop",
    "title": "Couple Co-op",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "description": "Turns a real task into a co-op game. Cooking, cleaning, planning, packing — all become a 2-player game with roles, power-ups, and a boss level. Play makes labor feel shared, not divided.",
    "prompts": [
      "If cooking dinner were a video game, what would our roles be — and what is the boss level?",
      "Design a power-up for our least favorite chore. What does it do?",
      "What is the final boss of our week, and how do we beat it together?",
      "If tidying were a co-op game, what would the “combo move” be?",
      "Assign us co-op roles for a grocery run: who is the scout, who is the carrier, who is the snack chooser?",
      "What would our co-op game's save point be — where do we pause and rest?",
      "Invent a cheat code for a chore we both hate.",
      "If we had a “team attack” for a hard day, what would it look like?",
      "What is a chore that is *actually* fun when we do it as a co-op?",
      "Design a co-op level for “getting ready to leave the house on time.”",
      "What is our co-op victory dance?",
      "If we could add one NPC (non-player character) to help us this week, who/what would it be?"
    ],
    "design": {
      "title": "Couple Co-op",
      "whatItDoes": "Turns a real task into a co-op game. Cooking, cleaning, planning, packing — all become a 2-player game with roles, power-ups, and a boss level. Play makes labor feel shared, not divided.",
      "whyPromptsWork": "",
      "playWhen": "Chores, cooking, or planning feel heavy. Pair with Tiny Shark Tank — Co-op is doing, Shark Tank is pitching.\n1. If cooking dinner were a video game, what would our roles be — and what is the boss level?\n2. Design a power-up for our least favorite chore. What does it do?\n3. What is the final boss of our week, and how do we beat it together?\n4. If tidying were a co-op game, what would the “combo move” be?\n5. Assign us co-op roles for a grocery run: who is the scout, who is the carrier, who is the snack chooser?\n6. What would our co-op game's save point be — where do we pause and rest?\n7. Invent a cheat code for a chore we both hate.\n8. If we had a “team attack” for a hard day, what would it look like?\n9. What is a chore that is *actually* fun when we do it as a co-op?\n10. Design a co-op level for “getting ready to leave the house on time.”\n11. What is our co-op victory dance?\n12. If we could add one NPC (non-player character) to help us this week, who/what would it be?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Couple Co-op",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/couple-coop.webp"
  },
  {
    "id": "what-if-machine",
    "title": "The What-If Machine",
    "vibe": "playful",
    "type": "prompt",
    "intensity": 1,
    "description": "A machine that generates absurd what-ifs — “What if we had to communicate only in song lyrics for a day?” — and you have to answer *seriously*. Absurd premises + serious answers = laughter + real insight.",
    "prompts": [
      "What if we could only communicate in emojis for a whole evening? How would we survive?",
      "What if our house was a boat for a week? What would change?",
      "What if we swapped morning routines for a day? What would we learn?",
      "What if we had to plan a date using only a map and no phones?",
      "What if we were the last two people awake in our town? What would we do?",
      "What if we had a tiny dragon as a pet? Who would be in charge of feeding it?",
      "What if we could hear each other's thoughts for 10 minutes? What would we hear?",
      "What if we had to live in a different decade for a week? Which one?",
      "What if our couch could talk? What would it say about us?",
      "What if we had to throw a party for our future selves? What would we serve?",
      "What if we could only eat one meal together for the rest of our lives? What would it be?",
      "What if we had a time machine that only goes back 24 hours? What would we redo?"
    ],
    "design": {
      "title": "The What-If Machine",
      "whatItDoes": "A machine that generates absurd what-ifs — “What if we had to communicate only in song lyrics for a day?” — and you have to answer *seriously*. Absurd premises + serious answers = laughter + real insight.",
      "whyPromptsWork": "",
      "playWhen": "When you want imagination without pressure. Pair with What-If in Love in the Blanks — Machine is premise, Blanks is story.\n1. What if we could only communicate in emojis for a whole evening? How would we survive?\n2. What if our house was a boat for a week? What would change?\n3. What if we swapped morning routines for a day? What would we learn?\n4. What if we had to plan a date using only a map and no phones?\n5. What if we were the last two people awake in our town? What would we do?\n6. What if we had a tiny dragon as a pet? Who would be in charge of feeding it?\n7. What if we could hear each other's thoughts for 10 minutes? What would we hear?\n8. What if we had to live in a different decade for a week? Which one?\n9. What if our couch could talk? What would it say about us?\n10. What if we had to throw a party for our future selves? What would we serve?\n11. What if we could only eat one meal together for the rest of our lives? What would it be?\n12. What if we had a time machine that only goes back 24 hours? What would we redo?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "The What-If Machine",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/what-if-machine.webp"
  },
  {
    "id": "museum-gift-shop",
    "title": "Tiny Museum Gift Shop",
    "vibe": "playful",
    "type": "journal",
    "intensity": 1,
    "description": "Companion to Museum of Us. If the museum is the exhibits, the gift shop is the souvenirs — what would you *sell* to visitors that captures us? Designing souvenirs forces you to distill your relationship into an object.",
    "prompts": [
      "What would our museum gift shop's best-selling item be?",
      "Design a souvenir that makes no sense to outsiders but perfect sense to us.",
      "What would the gift shop's “I was here” postcard say?",
      "Invent a tiny, useless souvenir that we would both love.",
      "What would our gift shop sell that is *actually* useful (e.g. a mug, a tote, a keychain)?",
      "Design a gift-shop item for a *hard* chapter — how do you souvenir a hard time?",
      "What would the gift shop's window display be?",
      "If a stranger bought one item, which one would tell them the most about us?",
      "Design a gift-shop item that is just a *sound* or a *smell*.",
      "What would our gift shop's “staff pick” be, and who picked it?",
      "Invent a souvenir for a memory we haven't made yet.",
      "What would the gift shop's closing-time announcement say?"
    ],
    "design": {
      "title": "Tiny Museum Gift Shop",
      "whatItDoes": "Companion to Museum of Us. If the museum is the exhibits, the gift shop is the souvenirs — what would you *sell* to visitors that captures us? Designing souvenirs forces you to distill your relationship into an object.",
      "whyPromptsWork": "",
      "playWhen": "After Museum of Us. Pair with Museum — Museum is exhibits, Gift Shop is souvenirs.\n1. What would our museum gift shop's best-selling item be?\n2. Design a souvenir that makes no sense to outsiders but perfect sense to us.\n3. What would the gift shop's “I was here” postcard say?\n4. Invent a tiny, useless souvenir that we would both love.\n5. What would our gift shop sell that is *actually* useful (e.g. a mug, a tote, a keychain)?\n6. Design a gift-shop item for a *hard* chapter — how do you souvenir a hard time?\n7. What would the gift shop's window display be?\n8. If a stranger bought one item, which one would tell them the most about us?\n9. Design a gift-shop item that is just a *sound* or a *smell*.\n10. What would our gift shop's “staff pick” be, and who picked it?\n11. Invent a souvenir for a memory we haven't made yet.\n12. What would the gift shop's closing-time announcement say?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Tiny Museum Gift Shop",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/museum-gift-shop.webp"
  },
  {
    "id": "daily-double",
    "title": "The Daily Double",
    "vibe": "playful",
    "type": "match",
    "intensity": 1,
    "description": "Two quick matches a day — one silly, one tender. It's Mind Meld, but daily and tiny. The daily cadence makes it a ritual, not a game. Two questions, one match, done.",
    "prompts": [
      "Today, our ideal snack is… / Today, our ideal way to be cared for is…",
      "If we had 10 minutes together right now, we'd… / The song that fits today is…",
      "Our mascot today would be… / The look I love today is…",
      "The best part of today was… / The hardest part of today was…",
      "If today were a weather report, it would be… / If today were a color, it would be…",
      "The tiny luxury we need today is… / The tiny adventure we could take today is…",
      "Our ideal tonight is… / Our ideal tomorrow morning is…",
      "The thing I want to thank you for today is… / The thing I want to ask you for today is…",
      "If we had a free hour, we'd… / If we had a free day, we'd…",
      "The emoji that fits today is… / The word that fits today is…",
      "Our house rule for today is… / Our tradition for today is…",
      "The memory I want to keep from today is… / The hope I have for tomorrow is…"
    ],
    "design": {
      "title": "The Daily Double",
      "whatItDoes": "Two quick matches a day — one silly, one tender. It's Mind Meld, but daily and tiny. The daily cadence makes it a ritual, not a game. Two questions, one match, done.",
      "whyPromptsWork": "",
      "playWhen": "Daily check-in. Pair with Mind Meld — Daily Double is daily, Mind Meld is nightly.\n1. Today, our ideal snack is… / Today, our ideal way to be cared for is…\n2. If we had 10 minutes together right now, we'd… / The song that fits today is…\n3. Our mascot today would be… / The look I love today is…\n4. The best part of today was… / The hardest part of today was…\n5. If today were a weather report, it would be… / If today were a color, it would be…\n6. The tiny luxury we need today is… / The tiny adventure we could take today is…\n7. Our ideal tonight is… / Our ideal tomorrow morning is…\n8. The thing I want to thank you for today is… / The thing I want to ask you for today is…\n9. If we had a free hour, we'd… / If we had a free day, we'd…\n10. The emoji that fits today is… / The word that fits today is…\n11. Our house rule for today is… / Our tradition for today is…\n12. The memory I want to keep from today is… / The hope I have for tomorrow is…",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "The Daily Double",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/daily-double.webp"
  },
  {
    "id": "longing-ledger",
    "title": "Longing Ledger",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "description": "Companion to What I Miss Today, but longer-form. You keep a running ledger of longing — not just what you miss, but *how* it feels, *when* it hits, and what you'd do when you reunite. Longing, written down, becomes anticipation, not just sadness.",
    "prompts": [
      "When does longing hit you hardest — morning, evening, or in between?",
      "What is a specific, ordinary moment you long for that no one else would understand?",
      "Describe longing as a weather, a color, or a sound. What is ours today?",
      "What would the first 10 minutes of our reunion look like, in detail?",
      "What is something you long for that is *not* physical — a conversation, a routine, a look?",
      "Write a longing entry that is funny, not sad.",
      "What is a longing you have that you *haven't* told me yet?",
      "If longing had a gift, what would you give me when we reunite?",
      "What is a small, daily longing that repeats — a coffee, a walk, a hello?",
      "Describe a longing from *before* we met that makes more sense now.",
      "What would you want me to know about longing on a day when you don't say it?",
      "Write a longing entry for a future version of us who are *not* apart."
    ],
    "design": {
      "title": "Longing Ledger",
      "whatItDoes": "Companion to What I Miss Today, but longer-form. You keep a running ledger of longing — not just what you miss, but *how* it feels, *when* it hits, and what you'd do when you reunite. Longing, written down, becomes anticipation, not just sadness.",
      "whyPromptsWork": "",
      "playWhen": "Apart, or longing for closeness. Pair with What I Miss Today — Longing is ledger, Miss is daily.\n1. When does longing hit you hardest — morning, evening, or in between?\n2. What is a specific, ordinary moment you long for that no one else would understand?\n3. Describe longing as a weather, a color, or a sound. What is ours today?\n4. What would the first 10 minutes of our reunion look like, in detail?\n5. What is something you long for that is *not* physical — a conversation, a routine, a look?\n6. Write a longing entry that is funny, not sad.\n7. What is a longing you have that you *haven't* told me yet?\n8. If longing had a gift, what would you give me when we reunite?\n9. What is a small, daily longing that repeats — a coffee, a walk, a hello?\n10. Describe a longing from *before* we met that makes more sense now.\n11. What would you want me to know about longing on a day when you don't say it?\n12. Write a longing entry for a future version of us who are *not* apart.",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Longing Ledger",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/longing-ledger.webp"
  },
  {
    "id": "slow-hello",
    "title": "The Slow Hello",
    "vibe": "spicy",
    "type": "ritual",
    "intensity": 1,
    "description": "A reunion ritual that is deliberately slow. Not a quick hug and back to phones, but a 60-second hello — eye contact, a breath, a touch, a sentence. Slowness makes hello feel like *arrival*.",
    "prompts": [
      "What would your ideal slow hello look like — where, how, for how long?",
      "What is the first thing you'd want me to say when I see you after a day apart?",
      "What is a touch that says “I missed you” without words?",
      "How do you want to be greeted when you're tired vs when you're happy?",
      "What is a slow hello that is just *looking* — no words, no touch, just seeing each other?",
      "Design a slow hello for a day when one of us is grumpy.",
      "What would a slow hello look like if we were in a crowd?",
      "What is a hello you *wish* we had a ritual for?",
      "If our hello had a soundtrack, what would it be?",
      "What is one thing you'd want me *not* to do during our hello (e.g. check phone, ask about dinner)?",
      "Write a slow hello for a version of us who haven't seen each other in a month.",
      "What is a slow hello that is *also* a goodbye — for when one of us is leaving?"
    ],
    "design": {
      "title": "The Slow Hello",
      "whatItDoes": "A reunion ritual that is deliberately slow. Not a quick hug and back to phones, but a 60-second hello — eye contact, a breath, a touch, a sentence. Slowness makes hello feel like *arrival*.",
      "whyPromptsWork": "",
      "playWhen": "Reuniting after a day apart. Pair with Landing Lights — Slow Hello is arrival, Landing is end-of-day.\n1. What would your ideal slow hello look like — where, how, for how long?\n2. What is the first thing you'd want me to say when I see you after a day apart?\n3. What is a touch that says “I missed you” without words?\n4. How do you want to be greeted when you're tired vs when you're happy?\n5. What is a slow hello that is just *looking* — no words, no touch, just seeing each other?\n6. Design a slow hello for a day when one of us is grumpy.\n7. What would a slow hello look like if we were in a crowd?\n8. What is a hello you *wish* we had a ritual for?\n9. If our hello had a soundtrack, what would it be?\n10. What is one thing you'd want me *not* to do during our hello (e.g. check phone, ask about dinner)?\n11. Write a slow hello for a version of us who haven't seen each other in a month.\n12. What is a slow hello that is *also* a goodbye — for when one of us is leaving?",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "The Slow Hello",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/slow-hello.webp"
  },
  {
    "id": "whispered-map",
    "title": "Whispered Map",
    "vibe": "spicy",
    "type": "prompt",
    "intensity": 2,
    "description": "A map of closeness, whispered. You describe where closeness lives in your day — a chair, a kitchen, a walk, a car — and what makes that place feel close. Places carry intimacy; mapping them makes them intentional.",
    "prompts": [
      "Where in our home (or our day) do you feel closest to me?",
      "What is a place that *only* feels close when we're together?",
      "Describe a place you'd like to be close in that we've never been.",
      "What makes a place feel close — light, sound, privacy, or something else?",
      "What is a place where closeness feels *easy*, and a place where it feels *hard*?",
      "If closeness had a map, where would “home” be?",
      "What is a tiny, ordinary place (a doorway, a car, a kitchen) that feels like ours?",
      "Describe a place you'd want to whisper in — not because it's secret, but because it's soft.",
      "What place would you choose for a 10-minute closeness ritual?",
      "If we could add a room to our home that is *only* for closeness, what would it have?",
      "What is a place from our past that still feels close when you think of it?",
      "Draw (or describe) a map of our closeness: 3 places, 3 feelings, 1 wish."
    ],
    "design": {
      "title": "Whispered Map",
      "whatItDoes": "A map of closeness, whispered. You describe where closeness lives in your day — a chair, a kitchen, a walk, a car — and what makes that place feel close. Places carry intimacy; mapping them makes them intentional.",
      "whyPromptsWork": "",
      "playWhen": "Tender, reflective. Pair with Whisper Line — Map is places, Whisper is words.\n1. Where in our home (or our day) do you feel closest to me?\n2. What is a place that *only* feels close when we're together?\n3. Describe a place you'd like to be close in that we've never been.\n4. What makes a place feel close — light, sound, privacy, or something else?\n5. What is a place where closeness feels *easy*, and a place where it feels *hard*?\n6. If closeness had a map, where would “home” be?\n7. What is a tiny, ordinary place (a doorway, a car, a kitchen) that feels like ours?\n8. Describe a place you'd want to whisper in — not because it's secret, but because it's soft.\n9. What place would you choose for a 10-minute closeness ritual?\n10. If we could add a room to our home that is *only* for closeness, what would it have?\n11. What is a place from our past that still feels close when you think of it?\n12. Draw (or describe) a map of our closeness: 3 places, 3 feelings, 1 wish.",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Whispered Map",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/whispered-map.webp"
  },
  {
    "id": "afterglow-notes",
    "title": "Afterglow Notes",
    "vibe": "spicy",
    "type": "journal",
    "intensity": 2,
    "description": "A journal for the *after* — not the moment itself, but the soft, quiet feeling after a good evening, a good date, a good conversation. Afterglow is the feeling that lingers. Writing it down preserves it.",
    "prompts": [
      "What is lingering for you after tonight — a feeling, a sentence, a look?",
      "Describe tonight's afterglow as a color, a temperature, or a sound.",
      "What is one thing from tonight you want to remember tomorrow?",
      "If tonight had a one-line afterglow note, what would it say?",
      "What made tonight feel *soft* — not exciting, just soft?",
      "What is a small detail from tonight that you didn't want to end?",
      "Write an afterglow note for a night that was *ordinary* but still good.",
      "What would you want me to remember about tonight if I forgot everything else?",
      "Describe an afterglow from *before* we met that makes sense now.",
      "What is an afterglow you want to *create* tomorrow?",
      "If afterglow had a ritual, what would it be — a note, a photo, a sentence?",
      "Write an afterglow note for a future night we haven't had yet."
    ],
    "design": {
      "title": "Afterglow Notes",
      "whatItDoes": "A journal for the *after* — not the moment itself, but the soft, quiet feeling after a good evening, a good date, a good conversation. Afterglow is the feeling that lingers. Writing it down preserves it.",
      "whyPromptsWork": "",
      "playWhen": "After a good night. Pair with After Hours — Afterglow is after, After Hours is during.\n1. What is lingering for you after tonight — a feeling, a sentence, a look?\n2. Describe tonight's afterglow as a color, a temperature, or a sound.\n3. What is one thing from tonight you want to remember tomorrow?\n4. If tonight had a one-line afterglow note, what would it say?\n5. What made tonight feel *soft* — not exciting, just soft?\n6. What is a small detail from tonight that you didn't want to end?\n7. Write an afterglow note for a night that was *ordinary* but still good.\n8. What would you want me to remember about tonight if I forgot everything else?\n9. Describe an afterglow from *before* we met that makes sense now.\n10. What is an afterglow you want to *create* tomorrow?\n11. If afterglow had a ritual, what would it be — a note, a photo, a sentence?\n12. Write an afterglow note for a future night we haven't had yet.\n\n\n## Prompt and question banks — expanded\n\nEach bank below keeps its original prompts (listed in the v2 catalog) and adds new ones in the same voice. The note at the start of each bank explains *why* the bank exists — what relational test it performs.",
      "makeItLand": "",
      "watchOut": "",
      "twist": ""
    },
    "label": "Afterglow Notes",
    "savesToJournal": true,
    "skippable": true,
    "image": "/assets/activity-tiles/afterglow-notes.webp"
  }
]
```

### `duelDefinitions` (21 entries)

```json
[
  {
    "id": "constellation-home",
    "vibe": "tender",
    "intensity": 1,
    "name": "Star Map",
    "tagline": "Rank what matters most",
    "durationSec": 45,
    "players": 2,
    "mechanics": "Each player privately ranks five sentimental values, then both rankings compare in the night reveal.",
    "howToPlay": [
      "Choose five meaningful values in importance order",
      "Submit privately while your partner plays independently",
      "Compare both rankings in tonight’s reveal"
    ],
    "firebaseEvents": [
      "duel:rankingSubmitted",
      "duel:reveal"
    ],
    "boardReward": "Shared hearts for completing the comparison",
    "assetsNeeded": [
      "ranked value cards"
    ],
    "skippable": true,
    "label": "Star Map",
    "prompt": "Choose five meaningful values in importance order"
  },
  {
    "id": "heartbeat-hold-tender",
    "vibe": "tender",
    "intensity": 1,
    "name": "Heartbeat Hold",
    "tagline": "Stay with me",
    "durationSec": 45,
    "players": 2,
    "mechanics": "Both hold button, board pulses. Release ends it. Sync bonus.",
    "howToPlay": [
      "Hold when ready",
      "Board pulses with combined rhythm",
      "Let go whenever you want, game ends when one lets go",
      "No winner, just how long you stayed"
    ],
    "firebaseEvents": [
      "duel:holdStart",
      "duel:holdEnd",
      "duel:pulse"
    ],
    "boardReward": "Both move forward 2 if you beat your record",
    "assetsNeeded": [
      "haptics",
      "pulse animation"
    ],
    "skippable": true,
    "label": "Heartbeat Hold",
    "prompt": "Hold when ready"
  },
  {
    "id": "letterpress-one-word",
    "vibe": "tender",
    "intensity": 2,
    "name": "Letterpress",
    "tagline": "Weave a sentence together",
    "durationSec": 45,
    "players": 2,
    "mechanics": "Each player privately adds four words to the same starter; the reveal weaves their words together in alternating order.",
    "howToPlay": [
      "Read a shared sentence starter",
      "Add four words on your own",
      "Read your woven sentence in tonight’s reveal"
    ],
    "firebaseEvents": [
      "duel:wordsSubmitted",
      "duel:sentenceReveal"
    ],
    "boardReward": "Shared hearts and a sentence in the scrapbook",
    "assetsNeeded": [
      "four-word input",
      "woven sentence reveal"
    ],
    "skippable": true,
    "label": "Letterpress",
    "prompt": "Read a shared sentence starter"
  },
  {
    "id": "sync-breath",
    "vibe": "tender",
    "intensity": 1,
    "name": "Quiet Moment",
    "tagline": "Choose a quiet reset",
    "durationSec": 30,
    "players": 2,
    "mechanics": "Choose a short breathing, grounding, or muscle-release pause.",
    "howToPlay": [
      "Choose a quiet reset",
      "Follow three easy breaths",
      "Or notice what is around you",
      "Or soften your jaw, shoulders, and hands"
    ],
    "firebaseEvents": [
      "duel:breathPhase"
    ],
    "boardReward": "Calm board effect for rest of session",
    "assetsNeeded": [
      "breathing orb animation"
    ],
    "skippable": true,
    "label": "Quiet Moment",
    "prompt": "Choose a quiet reset"
  },
  {
    "id": "gratitude-duel",
    "vibe": "tender",
    "intensity": 1,
    "name": "Gratitude Duel",
    "tagline": "A small thing I appreciate",
    "durationSec": 45,
    "players": 2,
    "mechanics": "Both privately answer one shared appreciation prompt; both responses open in the night reveal.",
    "howToPlay": [
      "Read one shared appreciation prompt",
      "Write a small, specific response",
      "Read both responses in tonight’s reveal"
    ],
    "prompts": [
      "A little thing you did that made today easier",
      "A way you make home feel warmer",
      "A time you made me laugh when I needed it",
      "Something thoughtful you do without being asked",
      "A quality I admire in you",
      "A way you show up when life gets busy",
      "A small ritual I look forward to with you",
      "A memory of us that still makes me smile",
      "A way you make ordinary plans feel special",
      "Something you helped me learn about myself",
      "A moment you made me feel understood",
      "A way you care for the people around you",
      "A little comfort you bring to a hard day",
      "Something about your humor I love",
      "A brave thing I have watched you do",
      "A detail you remember that means a lot to me",
      "A way we make a good team",
      "Something I appreciate about how you listen",
      "A kindness you showed me recently",
      "Something about our life together I feel lucky to have",
      "A way you make me feel welcome",
      "A strength you bring to our relationship",
      "A small adventure I loved sharing with you",
      "Something you do that feels unmistakably like you",
      "A time you listened without rushing to fix things",
      "A small routine you make easier for both of us",
      "A way you encourage me when I try something new",
      "A moment you gave me room to rest or focus",
      "A time we handled a change of plans as a team",
      "A quality you bring to the people you care about",
      "A kind boundary you respect that helps me feel safe",
      "A small way we make space for each other’s interests",
      "A quiet effort of yours I noticed this week",
      "A time you helped me feel welcome somewhere new",
      "A little tradition I hope we keep growing",
      "A way you make it easier to be myself with you"
    ],
    "firebaseEvents": [
      "duel:thanksAdded"
    ],
    "boardReward": "Shared hearts and both notes in the scrapbook",
    "assetsNeeded": [
      "shared prompt card",
      "private response field"
    ],
    "skippable": true,
    "label": "Gratitude Duel",
    "prompt": "Read one shared appreciation prompt"
  },
  {
    "id": "doodle-duel-memory",
    "vibe": "playful",
    "intensity": 1,
    "name": "Keepsake Sketch",
    "tagline": "Draw it bad",
    "durationSec": 60,
    "players": 2,
    "mechanics": "Same prompt, 60 sec draw, reveal simultaneously.",
    "howToPlay": [
      "Prompt appears: \"draw our couch from memory\"",
      "60 sec, thick brush, no eraser - more time to add details",
      "Auto-reveal at same time",
      "Vote: which is more accurate / more cursed"
    ],
    "firebaseEvents": [
      "duel:drawingStroke",
      "duel:drawingComplete",
      "duel:vote"
    ],
    "boardReward": "Winner moves 3, loser moves 2 but gets funny sticker",
    "assetsNeeded": [
      "drawing canvas",
      "brush"
    ],
    "skippable": true,
    "label": "Keepsake Sketch",
    "prompt": "Prompt appears: \"draw our couch from memory\""
  },
  {
    "id": "portrait-panic-directed",
    "vibe": "playful",
    "intensity": 2,
    "name": "Portrait Panic",
    "tagline": "You draw, I direct",
    "durationSec": 60,
    "players": 2,
    "mechanics": "Each player privately sends three simple direction cues, then draws their partner using the cues received.",
    "howToPlay": [
      "Choose three drawing cues for your partner",
      "Draw from the three cues your partner sends",
      "Compare both portraits in tonight’s reveal"
    ],
    "firebaseEvents": [
      "duel:guidanceSubmitted",
      "duel:drawingComplete"
    ],
    "boardReward": "Both portraits become board decorations",
    "assetsNeeded": [
      "direction cue cards",
      "drawing canvas"
    ],
    "skippable": true,
    "label": "Portrait Panic",
    "prompt": "Choose three drawing cues for your partner"
  },
  {
    "id": "wavelength-slider",
    "vibe": "playful",
    "intensity": 1,
    "name": "Wavelength Slider (Archived)",
    "tagline": "How well do you know my brain?",
    "durationSec": 60,
    "players": 2,
    "mechanics": "Hidden slider guess closeness game.",
    "howToPlay": [
      "Prompt: \"How chaotic was your day?\" or \"How much do you want pizza right now?\"",
      "Both place marker on slider secretly",
      "Reveal distance",
      "Closer = more points"
    ],
    "firebaseEvents": [
      "duel:sliderPlaced",
      "duel:reveal"
    ],
    "boardReward": "Perfect match = warp forward 4",
    "assetsNeeded": [
      "slider UI"
    ],
    "skippable": true,
    "label": "Wavelength Slider (Archived)",
    "prompt": "Prompt: \"How chaotic was your day?\" or \"How much do you want pizza right now?\""
  },
  {
    "id": "emoji-court",
    "vibe": "playful",
    "intensity": 1,
    "name": "Emoji Court",
    "tagline": "You are on trial",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Silly trial, prosecution only emoji, defense only words.",
    "howToPlay": [
      "Accusation: \"You stole the blankets\"",
      "Player A prosecutes with 5 emoji only",
      "Player B defends in 10 words",
      "Judge (board) decides: guilty of being cute"
    ],
    "firebaseEvents": [
      "duel:emojiSet",
      "duel:defense"
    ],
    "boardReward": "Loser does a dare from winner",
    "assetsNeeded": [
      "emoji picker"
    ],
    "skippable": true,
    "label": "Emoji Court",
    "prompt": "Accusation: \"You stole the blankets\""
  },
  {
    "id": "reaction-heart",
    "vibe": "playful",
    "intensity": 1,
    "name": "Heartflash",
    "tagline": "One flash. One quick tap.",
    "durationSec": 30,
    "players": 2,
    "mechanics": "A heart or spark flashes after a short wait. Tap the matching symbol as quickly as you can.",
    "howToPlay": [
      "Wait for the flash, then tap the matching symbol."
    ],
    "firebaseEvents": [
      "duel:heartSpawn",
      "duel:tap"
    ],
    "boardReward": "Winner moves 2",
    "assetsNeeded": [
      "tap feedback",
      "haptics"
    ],
    "skippable": true,
    "label": "Heartflash",
    "prompt": "Wait for the flash, then tap the matching symbol."
  },
  {
    "id": "kiss-courier",
    "vibe": "spicy",
    "intensity": 1,
    "name": "Kiss Courier",
    "tagline": "Catch this",
    "durationSec": 30,
    "players": 2,
    "mechanics": "Blow kiss becomes particle across Three.js board, partner catches.",
    "howToPlay": [
      "Player A blows kiss on camera or tap",
      "Kiss becomes particle stream flying across board",
      "Player B moves piece to catch",
      "Catch = board glows warm"
    ],
    "firebaseEvents": [
      "duel:kissSent",
      "duel:kissCaught"
    ],
    "boardReward": "Home tile glows for rest of session",
    "assetsNeeded": [
      "particle system",
      "camera optional"
    ],
    "skippable": true,
    "label": "Kiss Courier",
    "prompt": "Player A blows kiss on camera or tap"
  },
  {
    "id": "fever-dream-date",
    "vibe": "spicy",
    "intensity": 2,
    "name": "Fever Dream Date",
    "tagline": "Most romantic date wins",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Both build dream date in 45 sec, then merge.",
    "howToPlay": [
      "45 sec to type dream date with no budget",
      "Reveal both",
      "Pick one detail from each to create final date",
      "Save final date to journal"
    ],
    "firebaseEvents": [
      "duel:dateDraft",
      "duel:merge"
    ],
    "boardReward": "Date saved to journalEntries with reminder",
    "assetsNeeded": [
      "text area",
      "merge UI"
    ],
    "skippable": true,
    "label": "Fever Dream Date",
    "prompt": "45 sec to type dream date with no budget"
  },
  {
    "id": "voice-note-trailer",
    "vibe": "spicy",
    "intensity": 2,
    "name": "Trailer Voice",
    "tagline": "Say it like you mean it",
    "durationSec": 45,
    "players": 2,
    "mechanics": "Legacy voice-note idea folded into the Kiss Courier recording prompt.",
    "howToPlay": [
      "This standalone game is archived",
      "Its movie-trailer voice prompt now accompanies the Kiss Courier note"
    ],
    "firebaseEvents": [
      "kiss:voicePrompt"
    ],
    "boardReward": "Voice note stays with the sent kiss",
    "assetsNeeded": [
      "device microphone recording"
    ],
    "skippable": true,
    "label": "Trailer Voice",
    "prompt": "This standalone game is archived"
  },
  {
    "id": "temperature-check",
    "vibe": "spicy",
    "intensity": 1,
    "name": "Temperature Check",
    "tagline": "How close do you feel?",
    "durationSec": 30,
    "players": 2,
    "mechanics": "Legacy standalone check-in; its closeness prompt is now part of Wavelength.",
    "howToPlay": [
      "How close do you feel to me right now 1-10?",
      "Both answer privately",
      "If within 1 point, big reward",
      "If far, gentle tender prompt appears, no shame"
    ],
    "firebaseEvents": [
      "duel:tempRating",
      "duel:reveal"
    ],
    "boardReward": "Close = warp 4, Far = unlock tender tile",
    "assetsNeeded": [
      "private slider"
    ],
    "skippable": true,
    "label": "Temperature Check",
    "prompt": "How close do you feel to me right now 1-10?"
  },
  {
    "id": "slow-draw-portrait-romantic",
    "vibe": "spicy",
    "intensity": 2,
    "name": "Slow Draw",
    "tagline": "Draw me like you see me",
    "durationSec": 75,
    "players": 2,
    "mechanics": "Legacy portrait prompt mode merged into Keepsake Sketch.",
    "howToPlay": [
      "This standalone game is archived",
      "Partner portrait prompts now appear in Keepsake Sketch"
    ],
    "firebaseEvents": [
      "duel:slowStroke",
      "duel:complete"
    ],
    "boardReward": "Art becomes permanent frame on home tile",
    "assetsNeeded": [
      "drawing canvas",
      "soft brush"
    ],
    "skippable": true,
    "label": "Slow Draw",
    "prompt": "This standalone game is archived"
  },
  {
    "durationSec": 180,
    "howToPlay": [
      "Five prompts mix choices and 1–10 scales. Answer for yourself, then guess your partner. Close scale guesses count."
    ],
    "id": "wavelength-duel",
    "intensity": 1,
    "name": "Wavelength",
    "skippable": true,
    "tagline": "Answer for you, guess for them. How in sync are you, really?",
    "vibe": "playful",
    "label": "Wavelength",
    "prompt": "Five prompts mix choices and 1–10 scales. Answer for yourself, then guess your partner. Close scale guesses count."
  },
  {
    "id": "love-in-the-blanks",
    "vibe": "playful",
    "intensity": 1,
    "name": "Love in the Blanks",
    "tagline": "Make tonight’s little story",
    "durationSec": 60,
    "players": 2,
    "mechanics": "Each player fills a short romantic Mad Lib privately with At Long Last word choices. Both stories reveal together.",
    "howToPlay": [
      "Pick one word for each blank",
      "Seal your story",
      "Read both stories together later"
    ],
    "firebaseEvents": [
      "duel:madLibSealed",
      "duel:madLibReveal"
    ],
    "boardReward": "A shared story for the scrapbook",
    "assetsNeeded": [
      "word-choice cards",
      "story reveal"
    ],
    "skippable": true,
    "label": "Love in the Blanks",
    "prompt": "Pick one word for each blank"
  },
  {
    "id": "our-next-line",
    "vibe": "tender",
    "intensity": 1,
    "name": "Our Next Line",
    "tagline": "Write a story or song one word at a time",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Each player privately adds eight single words to a shared story or song seed, then the night reveal alternates their words.",
    "howToPlay": [
      "Choose a story or song seed",
      "Add eight words, one at a time",
      "Read the lines woven together later"
    ],
    "firebaseEvents": [
      "duel:lineSealed",
      "duel:lineReveal"
    ],
    "boardReward": "A co-written line for the scrapbook",
    "assetsNeeded": [
      "one-word steps",
      "woven line reveal"
    ],
    "skippable": true,
    "label": "Our Next Line",
    "prompt": "Choose a story or song seed"
  },
  {
    "id": "doodle-duel-postcard",
    "vibe": "tender",
    "intensity": 1,
    "name": "Postcard Sketch",
    "tagline": "Draw the place you want to find together",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Each player sketches a tiny postcard from a place they want to visit together. Both drawings reveal as one pair.",
    "howToPlay": [
      "Choose a detail from the prompt",
      "Sketch your postcard",
      "Reveal the two places together"
    ],
    "firebaseEvents": [
      "duel:postcardDrawn",
      "duel:postcardReveal"
    ],
    "boardReward": "A tiny place to keep",
    "skippable": true,
    "label": "Postcard Sketch",
    "prompt": "Choose a detail from the prompt"
  },
  {
    "id": "doodle-duel-tiny-world",
    "vibe": "playful",
    "intensity": 1,
    "name": "Tiny World",
    "tagline": "Build a little world for two",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Each player draws one tiny world detail from the same seed. The reveal asks what belongs in the space between them.",
    "howToPlay": [
      "Find the strangest detail",
      "Draw it with room to breathe",
      "Reveal both tiny worlds"
    ],
    "firebaseEvents": [
      "duel:tinyWorldDrawn",
      "duel:tinyWorldReveal"
    ],
    "boardReward": "A world made twice",
    "skippable": true,
    "label": "Tiny World",
    "prompt": "Find the strangest detail"
  },
  {
    "id": "doodle-duel-repair",
    "vibe": "tender",
    "intensity": 2,
    "name": "Repair Sketch",
    "tagline": "Draw the small thing that helps you come back",
    "durationSec": 90,
    "players": 2,
    "mechanics": "Each player sketches a gesture, object, or place that makes repair feel possible. The drawings reveal without scoring.",
    "howToPlay": [
      "Think of a gentle return",
      "Draw the symbol or scene",
      "Reveal what helps you reconnect"
    ],
    "firebaseEvents": [
      "duel:repairDrawn",
      "duel:repairReveal"
    ],
    "boardReward": "A shared repair symbol",
    "skippable": true,
    "label": "Repair Sketch",
    "prompt": "Think of a gentle return"
  }
]
```


## Night questions and vault prompts

Source: `src/features/session/nightQuestionBank.js`.

### `NIGHT_CHOICE_QUESTIONS` (50 entries)

```json
[
  {
    "id": "night-rainy-date",
    "text": "A rainy afternoon together calls for…",
    "options": [
      {
        "id": "a",
        "label": "A blanket and a film"
      },
      {
        "id": "b",
        "label": "Baking something"
      },
      {
        "id": "c",
        "label": "A museum wander"
      },
      {
        "id": "d",
        "label": "A puddle-filled walk"
      }
    ]
  },
  {
    "id": "night-surprise-hour",
    "text": "An unexpected hour together is best spent…",
    "options": [
      {
        "id": "a",
        "label": "Talking with no phones"
      },
      {
        "id": "b",
        "label": "Getting coffee"
      },
      {
        "id": "c",
        "label": "Taking a nap"
      },
      {
        "id": "d",
        "label": "Going somewhere new"
      }
    ]
  },
  {
    "id": "night-tiny-holiday",
    "text": "A made-up holiday for us should celebrate…",
    "options": [
      {
        "id": "a",
        "label": "Our first hello"
      },
      {
        "id": "b",
        "label": "Our best inside joke"
      },
      {
        "id": "c",
        "label": "Doing nothing together"
      },
      {
        "id": "d",
        "label": "Our favorite meal"
      }
    ]
  },
  {
    "id": "night-road-seat",
    "text": "On a road trip, my dream role is…",
    "options": [
      {
        "id": "a",
        "label": "Driver"
      },
      {
        "id": "b",
        "label": "DJ"
      },
      {
        "id": "c",
        "label": "Snack manager"
      },
      {
        "id": "d",
        "label": "Scenery commentator"
      }
    ]
  },
  {
    "id": "night-lost-map",
    "text": "If we got lost in a new city, I would…",
    "options": [
      {
        "id": "a",
        "label": "Find a café first"
      },
      {
        "id": "b",
        "label": "Ask a local"
      },
      {
        "id": "c",
        "label": "Open the map"
      },
      {
        "id": "d",
        "label": "Call it an adventure"
      }
    ]
  },
  {
    "id": "night-souvenir",
    "text": "The souvenir I would keep is…",
    "options": [
      {
        "id": "a",
        "label": "A postcard"
      },
      {
        "id": "b",
        "label": "A ridiculous photo"
      },
      {
        "id": "c",
        "label": "A small local treasure"
      },
      {
        "id": "d",
        "label": "The ticket stub"
      }
    ]
  },
  {
    "id": "night-night-sound",
    "text": "The nicest background sound for a quiet night is…",
    "options": [
      {
        "id": "a",
        "label": "Rain"
      },
      {
        "id": "b",
        "label": "A familiar playlist"
      },
      {
        "id": "c",
        "label": "A crackling fire"
      },
      {
        "id": "d",
        "label": "Comfortable silence"
      }
    ]
  },
  {
    "id": "night-breakfast",
    "text": "Breakfast brought to me should include…",
    "options": [
      {
        "id": "a",
        "label": "Coffee and toast"
      },
      {
        "id": "b",
        "label": "Something sweet"
      },
      {
        "id": "c",
        "label": "Eggs and all the extras"
      },
      {
        "id": "d",
        "label": "Whatever you made"
      }
    ]
  },
  {
    "id": "night-little-help",
    "text": "When I feel overwhelmed, start with…",
    "options": [
      {
        "id": "a",
        "label": "A hug"
      },
      {
        "id": "b",
        "label": "A practical offer"
      },
      {
        "id": "c",
        "label": "Listening"
      },
      {
        "id": "d",
        "label": "A little space"
      }
    ]
  },
  {
    "id": "night-good-news",
    "text": "When I have good news, I want…",
    "options": [
      {
        "id": "a",
        "label": "An excited call"
      },
      {
        "id": "b",
        "label": "A big hug"
      },
      {
        "id": "c",
        "label": "A tiny celebration"
      },
      {
        "id": "d",
        "label": "Time to tell the whole story"
      }
    ]
  },
  {
    "id": "night-surprise-kind",
    "text": "My favorite kind of surprise is…",
    "options": [
      {
        "id": "a",
        "label": "A thoughtful note"
      },
      {
        "id": "b",
        "label": "A planned outing"
      },
      {
        "id": "c",
        "label": "A favorite snack"
      },
      {
        "id": "d",
        "label": "A chore already done"
      }
    ]
  },
  {
    "id": "night-home-detail",
    "text": "The detail that makes a place feel like home is…",
    "options": [
      {
        "id": "a",
        "label": "Warm lighting"
      },
      {
        "id": "b",
        "label": "Familiar smells"
      },
      {
        "id": "c",
        "label": "Photos"
      },
      {
        "id": "d",
        "label": "Someone waiting for me"
      }
    ]
  },
  {
    "id": "night-garden",
    "text": "If we grew something together, I would pick…",
    "options": [
      {
        "id": "a",
        "label": "Herbs"
      },
      {
        "id": "b",
        "label": "Wildflowers"
      },
      {
        "id": "c",
        "label": "Tomatoes"
      },
      {
        "id": "d",
        "label": "A slightly dramatic houseplant"
      }
    ]
  },
  {
    "id": "night-silly-trophy",
    "text": "Our couple trophy should reward…",
    "options": [
      {
        "id": "a",
        "label": "Excellent snack decisions"
      },
      {
        "id": "b",
        "label": "Turning errands into dates"
      },
      {
        "id": "c",
        "label": "Impressive teamwork"
      },
      {
        "id": "d",
        "label": "Unnecessary laughter"
      }
    ]
  },
  {
    "id": "night-mystery-box",
    "text": "I would open a mystery box hoping for…",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A tiny gadget"
      },
      {
        "id": "c",
        "label": "Art supplies"
      },
      {
        "id": "d",
        "label": "A map to somewhere"
      }
    ]
  },
  {
    "id": "night-couple-show",
    "text": "Our imaginary TV show would be…",
    "options": [
      {
        "id": "a",
        "label": "A cozy sitcom"
      },
      {
        "id": "b",
        "label": "A travel series"
      },
      {
        "id": "c",
        "label": "A cooking disaster"
      },
      {
        "id": "d",
        "label": "A very gentle mystery"
      }
    ]
  },
  {
    "id": "night-picnic",
    "text": "The most important picnic item is…",
    "options": [
      {
        "id": "a",
        "label": "The good blanket"
      },
      {
        "id": "b",
        "label": "Excellent food"
      },
      {
        "id": "c",
        "label": "A great view"
      },
      {
        "id": "d",
        "label": "A backup plan for ants"
      }
    ]
  },
  {
    "id": "night-dance",
    "text": "If our song came on in a shop, I would…",
    "options": [
      {
        "id": "a",
        "label": "Dance a little"
      },
      {
        "id": "b",
        "label": "Give you a look"
      },
      {
        "id": "c",
        "label": "Sing quietly"
      },
      {
        "id": "d",
        "label": "Wait until we get outside"
      }
    ]
  },
  {
    "id": "night-museum",
    "text": "Our tiny museum needs an exhibit about…",
    "options": [
      {
        "id": "a",
        "label": "Our first adventure"
      },
      {
        "id": "b",
        "label": "Our strangest meal"
      },
      {
        "id": "c",
        "label": "An ordinary perfect day"
      },
      {
        "id": "d",
        "label": "Our running jokes"
      }
    ]
  },
  {
    "id": "night-week-reset",
    "text": "A fresh start to the week means…",
    "options": [
      {
        "id": "a",
        "label": "A tidy space"
      },
      {
        "id": "b",
        "label": "A shared plan"
      },
      {
        "id": "c",
        "label": "A slow breakfast"
      },
      {
        "id": "d",
        "label": "Something fun to anticipate"
      }
    ]
  },
  {
    "id": "night-future-home",
    "text": "Our imaginary dream home needs…",
    "options": [
      {
        "id": "a",
        "label": "A reading nook"
      },
      {
        "id": "b",
        "label": "A big kitchen"
      },
      {
        "id": "c",
        "label": "A garden"
      },
      {
        "id": "d",
        "label": "A room for making things"
      }
    ]
  },
  {
    "id": "night-pet-name",
    "text": "Our imaginary pet should be named after…",
    "options": [
      {
        "id": "a",
        "label": "A food"
      },
      {
        "id": "b",
        "label": "A grand historical figure"
      },
      {
        "id": "c",
        "label": "A favorite character"
      },
      {
        "id": "d",
        "label": "A completely ordinary person"
      }
    ]
  },
  {
    "id": "night-team-power",
    "text": "Our shared superpower should be…",
    "options": [
      {
        "id": "a",
        "label": "Teleporting together"
      },
      {
        "id": "b",
        "label": "Perfect snack timing"
      },
      {
        "id": "c",
        "label": "Finding lost things"
      },
      {
        "id": "d",
        "label": "Pausing busy days"
      }
    ]
  },
  {
    "id": "night-tiny-adventure",
    "text": "A small adventure I would say yes to is…",
    "options": [
      {
        "id": "a",
        "label": "A mystery train stop"
      },
      {
        "id": "b",
        "label": "A new walking trail"
      },
      {
        "id": "c",
        "label": "An unfamiliar restaurant"
      },
      {
        "id": "d",
        "label": "A sunrise outing"
      }
    ]
  },
  {
    "id": "night-gift-wrap",
    "text": "A gift feels most thoughtful when…",
    "options": [
      {
        "id": "a",
        "label": "It recalls something I said"
      },
      {
        "id": "b",
        "label": "You made it"
      },
      {
        "id": "c",
        "label": "It gives us time together"
      },
      {
        "id": "d",
        "label": "It makes daily life easier"
      }
    ]
  },
  {
    "id": "night-photo-style",
    "text": "My favorite photo of us would be…",
    "options": [
      {
        "id": "a",
        "label": "Laughing mid-sentence"
      },
      {
        "id": "b",
        "label": "Somewhere beautiful"
      },
      {
        "id": "c",
        "label": "A slightly blurry candid"
      },
      {
        "id": "d",
        "label": "An ordinary day at home"
      }
    ]
  },
  {
    "id": "night-quiet-company",
    "text": "Quiet company feels best when we…",
    "options": [
      {
        "id": "a",
        "label": "Read side by side"
      },
      {
        "id": "b",
        "label": "Cook without rushing"
      },
      {
        "id": "c",
        "label": "Watch the sky"
      },
      {
        "id": "d",
        "label": "Work on separate hobbies"
      }
    ]
  },
  {
    "id": "night-first-stop",
    "text": "At a fair, I would head straight for…",
    "options": [
      {
        "id": "a",
        "label": "The food"
      },
      {
        "id": "b",
        "label": "The games"
      },
      {
        "id": "c",
        "label": "The biggest ride"
      },
      {
        "id": "d",
        "label": "The animals"
      }
    ]
  },
  {
    "id": "night-dream-class",
    "text": "A class I would take with you is…",
    "options": [
      {
        "id": "a",
        "label": "Pottery"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Dancing"
      },
      {
        "id": "d",
        "label": "Something unexpectedly niche"
      }
    ]
  },
  {
    "id": "night-time-capsule",
    "text": "Our time capsule should include…",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A playlist"
      },
      {
        "id": "c",
        "label": "A photo"
      },
      {
        "id": "d",
        "label": "A very specific inside joke"
      }
    ]
  },
  {
    "id": "night-comfort-color",
    "text": "A room that helps me relax would feel…",
    "options": [
      {
        "id": "a",
        "label": "Warm and golden"
      },
      {
        "id": "b",
        "label": "Cool and blue"
      },
      {
        "id": "c",
        "label": "Soft and green"
      },
      {
        "id": "d",
        "label": "Bright and airy"
      }
    ]
  },
  {
    "id": "night-staycation",
    "text": "The best part of a staycation is…",
    "options": [
      {
        "id": "a",
        "label": "No alarm"
      },
      {
        "id": "b",
        "label": "Room-service-style breakfast"
      },
      {
        "id": "c",
        "label": "Exploring our own town"
      },
      {
        "id": "d",
        "label": "Ignoring the to-do list"
      }
    ]
  },
  {
    "id": "night-secret-talent",
    "text": "A silly talent I would like us to master is…",
    "options": [
      {
        "id": "a",
        "label": "A duet"
      },
      {
        "id": "b",
        "label": "Card tricks"
      },
      {
        "id": "c",
        "label": "Elaborate pancake art"
      },
      {
        "id": "d",
        "label": "A synchronized entrance"
      }
    ]
  },
  {
    "id": "night-walk-choice",
    "text": "On a walk, I would rather find…",
    "options": [
      {
        "id": "a",
        "label": "Water"
      },
      {
        "id": "b",
        "label": "A garden"
      },
      {
        "id": "c",
        "label": "An interesting street"
      },
      {
        "id": "d",
        "label": "A place to sit"
      }
    ]
  },
  {
    "id": "night-reunion",
    "text": "After time apart, my ideal first moment is…",
    "options": [
      {
        "id": "a",
        "label": "A long hug"
      },
      {
        "id": "b",
        "label": "Telling every little story"
      },
      {
        "id": "c",
        "label": "Food together"
      },
      {
        "id": "d",
        "label": "Settling in quietly"
      }
    ]
  },
  {
    "id": "night-small-tradition",
    "text": "A weekly tradition I would enjoy is…",
    "options": [
      {
        "id": "a",
        "label": "A shared breakfast"
      },
      {
        "id": "b",
        "label": "A walk"
      },
      {
        "id": "c",
        "label": "A game night"
      },
      {
        "id": "d",
        "label": "Trying a new recipe"
      }
    ]
  },
  {
    "id": "night-movie-role",
    "text": "In an adventure movie, I would be…",
    "options": [
      {
        "id": "a",
        "label": "The planner"
      },
      {
        "id": "b",
        "label": "The brave improviser"
      },
      {
        "id": "c",
        "label": "The comic relief"
      },
      {
        "id": "d",
        "label": "The one with the supplies"
      }
    ]
  },
  {
    "id": "night-winter-date",
    "text": "A cold-weather date should involve…",
    "options": [
      {
        "id": "a",
        "label": "Hot drinks"
      },
      {
        "id": "b",
        "label": "A snowy walk"
      },
      {
        "id": "c",
        "label": "A warm kitchen"
      },
      {
        "id": "d",
        "label": "A blanket fortress"
      }
    ]
  },
  {
    "id": "night-summer-date",
    "text": "A summer evening together needs…",
    "options": [
      {
        "id": "a",
        "label": "A sunset"
      },
      {
        "id": "b",
        "label": "Ice cream"
      },
      {
        "id": "c",
        "label": "An outdoor concert"
      },
      {
        "id": "d",
        "label": "A quiet porch"
      }
    ]
  },
  {
    "id": "night-one-day-off",
    "text": "One responsibility I would love a day off from is…",
    "options": [
      {
        "id": "a",
        "label": "Making decisions"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Tidying"
      },
      {
        "id": "d",
        "label": "Watching the clock"
      }
    ]
  },
  {
    "id": "night-message",
    "text": "The message I would love to get today is…",
    "options": [
      {
        "id": "a",
        "label": "I am proud of you"
      },
      {
        "id": "b",
        "label": "I saved you some"
      },
      {
        "id": "c",
        "label": "Want to go somewhere?"
      },
      {
        "id": "d",
        "label": "No rush, take your time"
      }
    ]
  },
  {
    "id": "night-dream-shop",
    "text": "Our imaginary shop would sell…",
    "options": [
      {
        "id": "a",
        "label": "Books and tea"
      },
      {
        "id": "b",
        "label": "Odd little treasures"
      },
      {
        "id": "c",
        "label": "Plants"
      },
      {
        "id": "d",
        "label": "Desserts"
      }
    ]
  },
  {
    "id": "night-treasure",
    "text": "The best treasure hunt would end with…",
    "options": [
      {
        "id": "a",
        "label": "A personal letter"
      },
      {
        "id": "b",
        "label": "A picnic"
      },
      {
        "id": "c",
        "label": "An unexpected view"
      },
      {
        "id": "d",
        "label": "A wonderfully silly prize"
      }
    ]
  },
  {
    "id": "night-learning-us",
    "text": "Something I would enjoy learning about you is…",
    "options": [
      {
        "id": "a",
        "label": "A childhood favorite"
      },
      {
        "id": "b",
        "label": "A quiet ambition"
      },
      {
        "id": "c",
        "label": "A surprising opinion"
      },
      {
        "id": "d",
        "label": "Your ideal ordinary day"
      }
    ]
  },
  {
    "id": "night-spare-room",
    "text": "A spare room for us would become…",
    "options": [
      {
        "id": "a",
        "label": "A creative studio"
      },
      {
        "id": "b",
        "label": "A game room"
      },
      {
        "id": "c",
        "label": "A library"
      },
      {
        "id": "d",
        "label": "A peaceful retreat"
      }
    ]
  },
  {
    "id": "night-wrong-turn",
    "text": "The best accidental detour would lead to…",
    "options": [
      {
        "id": "a",
        "label": "A bakery"
      },
      {
        "id": "b",
        "label": "A beautiful overlook"
      },
      {
        "id": "c",
        "label": "A festival"
      },
      {
        "id": "d",
        "label": "A tiny bookstore"
      }
    ]
  },
  {
    "id": "night-party-exit",
    "text": "Our ideal party exit is…",
    "options": [
      {
        "id": "a",
        "label": "Early, with snacks"
      },
      {
        "id": "b",
        "label": "After one last conversation"
      },
      {
        "id": "c",
        "label": "When the music ends"
      },
      {
        "id": "d",
        "label": "A perfectly timed shared glance"
      }
    ]
  },
  {
    "id": "night-little-luxury",
    "text": "The little luxury I would choose today is…",
    "options": [
      {
        "id": "a",
        "label": "Fresh sheets"
      },
      {
        "id": "b",
        "label": "A really good drink"
      },
      {
        "id": "c",
        "label": "Uninterrupted hobby time"
      },
      {
        "id": "d",
        "label": "A meal I did not plan"
      }
    ]
  },
  {
    "id": "night-week-keepsake",
    "text": "I would remember this week through…",
    "options": [
      {
        "id": "a",
        "label": "A photo"
      },
      {
        "id": "b",
        "label": "A funny quote"
      },
      {
        "id": "c",
        "label": "A song"
      },
      {
        "id": "d",
        "label": "One quiet moment"
      }
    ]
  },
  {
    "id": "night-shared-quest",
    "text": "Our next tiny shared quest should be…",
    "options": [
      {
        "id": "a",
        "label": "Find the best local pastry"
      },
      {
        "id": "b",
        "label": "Learn one new game"
      },
      {
        "id": "c",
        "label": "Visit somewhere nearby"
      },
      {
        "id": "d",
        "label": "Make something by hand"
      }
    ]
  }
]
```

### `EXTRA_VAULT_PROMPTS` (28 entries)

```json
[
  {
    "id": "vault-extra-1",
    "prompt": "Leave your partner one sentence to open after a difficult day."
  },
  {
    "id": "vault-extra-2",
    "prompt": "Save one ordinary moment from today that you want to remember."
  },
  {
    "id": "vault-extra-3",
    "prompt": "Write a small adventure you hope to share before this season ends."
  },
  {
    "id": "vault-extra-4",
    "prompt": "Name something your partner does that makes your life gentler."
  },
  {
    "id": "vault-extra-5",
    "prompt": "Write a promise small enough to keep this week."
  },
  {
    "id": "vault-extra-6",
    "prompt": "Save the compliment you almost said out loud today."
  },
  {
    "id": "vault-extra-7",
    "prompt": "Describe a future ordinary Tuesday you would love to share."
  },
  {
    "id": "vault-extra-8",
    "prompt": "Leave a note for the next time you miss each other."
  },
  {
    "id": "vault-extra-9",
    "prompt": "Write one thing you hope the two of you never outgrow."
  },
  {
    "id": "vault-extra-10",
    "prompt": "Save a thank-you for an effort your partner might think went unnoticed."
  },
  {
    "id": "vault-extra-11",
    "prompt": "Name one thing you are looking forward to doing together again."
  },
  {
    "id": "vault-extra-12",
    "prompt": "Write the title of a chapter you hope comes next for you both."
  },
  {
    "id": "vault-extra-13",
    "prompt": "Leave a reminder of something you already handled well together."
  },
  {
    "id": "vault-extra-14",
    "prompt": "Write one question you would love to ask on your next date."
  },
  {
    "id": "vault-extra-15",
    "prompt": "Save one little ritual you would like to bring back."
  },
  {
    "id": "vault-extra-16",
    "prompt": "Describe the place you would take your partner for one peaceful hour."
  },
  {
    "id": "vault-extra-17",
    "prompt": "Write a note about something you appreciate that is easy to overlook."
  },
  {
    "id": "vault-extra-18",
    "prompt": "Save a question you would like to ask when you both have more time."
  },
  {
    "id": "vault-extra-19",
    "prompt": "Leave a reminder that one difficult moment does not define the whole story."
  },
  {
    "id": "vault-extra-20",
    "prompt": "Describe a small way your partner helped you feel at home."
  },
  {
    "id": "vault-extra-21",
    "prompt": "Write a wish for one ordinary afternoon you could share soon."
  },
  {
    "id": "vault-extra-22",
    "prompt": "Save a memory that would make a good opening scene for a new chapter."
  },
  {
    "id": "vault-extra-23",
    "prompt": "Leave a thank-you for a choice your partner made with care."
  },
  {
    "id": "vault-extra-24",
    "prompt": "Write a sentence you would like your partner to find on a tired day."
  },
  {
    "id": "vault-extra-25",
    "prompt": "Save one thing you learned about each other this month."
  },
  {
    "id": "vault-extra-26",
    "prompt": "Describe a place where you would like to pause together for a while."
  },
  {
    "id": "vault-extra-27",
    "prompt": "Leave future-us a reminder to keep asking what kind of help is welcome."
  },
  {
    "id": "vault-extra-28",
    "prompt": "Write down a small hope that does not need a deadline."
  }
]
```


## Connection games

Source: `src/features/session/connectionGameData.js`.

### `MIND_MELD_PROMPTS` (56 entries)

```json
[
  {
    "id": "movie-trope",
    "prompt": "Which movie trope feels most like the two of you lately?",
    "options": [
      {
        "id": "road-trip",
        "label": "Unexpected road trip"
      },
      {
        "id": "slow-burn",
        "label": "Slow-burn romance"
      },
      {
        "id": "heist",
        "label": "Chaotic heist team"
      },
      {
        "id": "cozy-sequel",
        "label": "Cozy sequel"
      }
    ]
  },
  {
    "id": "tiny-luxury",
    "prompt": "Which tiny luxury would improve tonight the most?",
    "options": [
      {
        "id": "dessert",
        "label": "Excellent dessert"
      },
      {
        "id": "blanket",
        "label": "Fresh warm blanket"
      },
      {
        "id": "playlist",
        "label": "Perfect playlist"
      },
      {
        "id": "late-checkout",
        "label": "No alarm tomorrow"
      }
    ]
  },
  {
    "id": "zombie-plan",
    "prompt": "The zombie apocalypse starts. What is your first shared move?",
    "options": [
      {
        "id": "fortify",
        "label": "Fortify the house"
      },
      {
        "id": "road",
        "label": "Hit the road"
      },
      {
        "id": "supplies",
        "label": "Raid the snack aisle"
      },
      {
        "id": "nap",
        "label": "One last nap"
      }
    ]
  },
  {
    "id": "free-hour",
    "prompt": "A surprise free hour appears. Where do you both hope it goes?",
    "options": [
      {
        "id": "walk",
        "label": "Aimless walk"
      },
      {
        "id": "couch",
        "label": "Couch and a show"
      },
      {
        "id": "food",
        "label": "Find something delicious"
      },
      {
        "id": "project",
        "label": "Make something together"
      }
    ]
  },
  {
    "id": "couple-mascot",
    "prompt": "Which unofficial mascot best represents your relationship?",
    "options": [
      {
        "id": "otter",
        "label": "Hand-holding otter"
      },
      {
        "id": "crow",
        "label": "Gift-bringing crow"
      },
      {
        "id": "capybara",
        "label": "Unbothered capybara"
      },
      {
        "id": "raccoon",
        "label": "Snack-seeking raccoon"
      }
    ]
  },
  {
    "id": "soundtrack",
    "prompt": "What should play over the closing credits of this week?",
    "options": [
      {
        "id": "ballad",
        "label": "Tender ballad"
      },
      {
        "id": "disco",
        "label": "Ridiculous disco"
      },
      {
        "id": "instrumental",
        "label": "Dreamy instrumental"
      },
      {
        "id": "anthem",
        "label": "Full-volume anthem"
      }
    ]
  },
  {
    "id": "night-rainy-date",
    "options": [
      {
        "id": "a",
        "label": "A blanket and a film"
      },
      {
        "id": "b",
        "label": "Baking something"
      },
      {
        "id": "c",
        "label": "A museum wander"
      },
      {
        "id": "d",
        "label": "A puddle-filled walk"
      }
    ],
    "prompt": "A rainy afternoon together calls for…"
  },
  {
    "id": "night-surprise-hour",
    "options": [
      {
        "id": "a",
        "label": "Talking with no phones"
      },
      {
        "id": "b",
        "label": "Getting coffee"
      },
      {
        "id": "c",
        "label": "Taking a nap"
      },
      {
        "id": "d",
        "label": "Going somewhere new"
      }
    ],
    "prompt": "An unexpected hour together is best spent…"
  },
  {
    "id": "night-tiny-holiday",
    "options": [
      {
        "id": "a",
        "label": "Our first hello"
      },
      {
        "id": "b",
        "label": "Our best inside joke"
      },
      {
        "id": "c",
        "label": "Doing nothing together"
      },
      {
        "id": "d",
        "label": "Our favorite meal"
      }
    ],
    "prompt": "A made-up holiday for us should celebrate…"
  },
  {
    "id": "night-road-seat",
    "options": [
      {
        "id": "a",
        "label": "Driver"
      },
      {
        "id": "b",
        "label": "DJ"
      },
      {
        "id": "c",
        "label": "Snack manager"
      },
      {
        "id": "d",
        "label": "Scenery commentator"
      }
    ],
    "prompt": "On a road trip, my dream role is…"
  },
  {
    "id": "night-lost-map",
    "options": [
      {
        "id": "a",
        "label": "Find a café first"
      },
      {
        "id": "b",
        "label": "Ask a local"
      },
      {
        "id": "c",
        "label": "Open the map"
      },
      {
        "id": "d",
        "label": "Call it an adventure"
      }
    ],
    "prompt": "If we got lost in a new city, I would…"
  },
  {
    "id": "night-souvenir",
    "options": [
      {
        "id": "a",
        "label": "A postcard"
      },
      {
        "id": "b",
        "label": "A ridiculous photo"
      },
      {
        "id": "c",
        "label": "A small local treasure"
      },
      {
        "id": "d",
        "label": "The ticket stub"
      }
    ],
    "prompt": "The souvenir I would keep is…"
  },
  {
    "id": "night-night-sound",
    "options": [
      {
        "id": "a",
        "label": "Rain"
      },
      {
        "id": "b",
        "label": "A familiar playlist"
      },
      {
        "id": "c",
        "label": "A crackling fire"
      },
      {
        "id": "d",
        "label": "Comfortable silence"
      }
    ],
    "prompt": "The nicest background sound for a quiet night is…"
  },
  {
    "id": "night-breakfast",
    "options": [
      {
        "id": "a",
        "label": "Coffee and toast"
      },
      {
        "id": "b",
        "label": "Something sweet"
      },
      {
        "id": "c",
        "label": "Eggs and all the extras"
      },
      {
        "id": "d",
        "label": "Whatever you made"
      }
    ],
    "prompt": "Breakfast brought to me should include…"
  },
  {
    "id": "night-little-help",
    "options": [
      {
        "id": "a",
        "label": "A hug"
      },
      {
        "id": "b",
        "label": "A practical offer"
      },
      {
        "id": "c",
        "label": "Listening"
      },
      {
        "id": "d",
        "label": "A little space"
      }
    ],
    "prompt": "When I feel overwhelmed, start with…"
  },
  {
    "id": "night-good-news",
    "options": [
      {
        "id": "a",
        "label": "An excited call"
      },
      {
        "id": "b",
        "label": "A big hug"
      },
      {
        "id": "c",
        "label": "A tiny celebration"
      },
      {
        "id": "d",
        "label": "Time to tell the whole story"
      }
    ],
    "prompt": "When I have good news, I want…"
  },
  {
    "id": "night-surprise-kind",
    "options": [
      {
        "id": "a",
        "label": "A thoughtful note"
      },
      {
        "id": "b",
        "label": "A planned outing"
      },
      {
        "id": "c",
        "label": "A favorite snack"
      },
      {
        "id": "d",
        "label": "A chore already done"
      }
    ],
    "prompt": "My favorite kind of surprise is…"
  },
  {
    "id": "night-home-detail",
    "options": [
      {
        "id": "a",
        "label": "Warm lighting"
      },
      {
        "id": "b",
        "label": "Familiar smells"
      },
      {
        "id": "c",
        "label": "Photos"
      },
      {
        "id": "d",
        "label": "Someone waiting for me"
      }
    ],
    "prompt": "The detail that makes a place feel like home is…"
  },
  {
    "id": "night-garden",
    "options": [
      {
        "id": "a",
        "label": "Herbs"
      },
      {
        "id": "b",
        "label": "Wildflowers"
      },
      {
        "id": "c",
        "label": "Tomatoes"
      },
      {
        "id": "d",
        "label": "A slightly dramatic houseplant"
      }
    ],
    "prompt": "If we grew something together, I would pick…"
  },
  {
    "id": "night-silly-trophy",
    "options": [
      {
        "id": "a",
        "label": "Excellent snack decisions"
      },
      {
        "id": "b",
        "label": "Turning errands into dates"
      },
      {
        "id": "c",
        "label": "Impressive teamwork"
      },
      {
        "id": "d",
        "label": "Unnecessary laughter"
      }
    ],
    "prompt": "Our couple trophy should reward…"
  },
  {
    "id": "night-mystery-box",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A tiny gadget"
      },
      {
        "id": "c",
        "label": "Art supplies"
      },
      {
        "id": "d",
        "label": "A map to somewhere"
      }
    ],
    "prompt": "I would open a mystery box hoping for…"
  },
  {
    "id": "night-couple-show",
    "options": [
      {
        "id": "a",
        "label": "A cozy sitcom"
      },
      {
        "id": "b",
        "label": "A travel series"
      },
      {
        "id": "c",
        "label": "A cooking disaster"
      },
      {
        "id": "d",
        "label": "A very gentle mystery"
      }
    ],
    "prompt": "Our imaginary TV show would be…"
  },
  {
    "id": "night-picnic",
    "options": [
      {
        "id": "a",
        "label": "The good blanket"
      },
      {
        "id": "b",
        "label": "Excellent food"
      },
      {
        "id": "c",
        "label": "A great view"
      },
      {
        "id": "d",
        "label": "A backup plan for ants"
      }
    ],
    "prompt": "The most important picnic item is…"
  },
  {
    "id": "night-dance",
    "options": [
      {
        "id": "a",
        "label": "Dance a little"
      },
      {
        "id": "b",
        "label": "Give you a look"
      },
      {
        "id": "c",
        "label": "Sing quietly"
      },
      {
        "id": "d",
        "label": "Wait until we get outside"
      }
    ],
    "prompt": "If our song came on in a shop, I would…"
  },
  {
    "id": "night-museum",
    "options": [
      {
        "id": "a",
        "label": "Our first adventure"
      },
      {
        "id": "b",
        "label": "Our strangest meal"
      },
      {
        "id": "c",
        "label": "An ordinary perfect day"
      },
      {
        "id": "d",
        "label": "Our running jokes"
      }
    ],
    "prompt": "Our tiny museum needs an exhibit about…"
  },
  {
    "id": "night-week-reset",
    "options": [
      {
        "id": "a",
        "label": "A tidy space"
      },
      {
        "id": "b",
        "label": "A shared plan"
      },
      {
        "id": "c",
        "label": "A slow breakfast"
      },
      {
        "id": "d",
        "label": "Something fun to anticipate"
      }
    ],
    "prompt": "A fresh start to the week means…"
  },
  {
    "id": "night-future-home",
    "options": [
      {
        "id": "a",
        "label": "A reading nook"
      },
      {
        "id": "b",
        "label": "A big kitchen"
      },
      {
        "id": "c",
        "label": "A garden"
      },
      {
        "id": "d",
        "label": "A room for making things"
      }
    ],
    "prompt": "Our imaginary dream home needs…"
  },
  {
    "id": "night-pet-name",
    "options": [
      {
        "id": "a",
        "label": "A food"
      },
      {
        "id": "b",
        "label": "A grand historical figure"
      },
      {
        "id": "c",
        "label": "A favorite character"
      },
      {
        "id": "d",
        "label": "A completely ordinary person"
      }
    ],
    "prompt": "Our imaginary pet should be named after…"
  },
  {
    "id": "night-team-power",
    "options": [
      {
        "id": "a",
        "label": "Teleporting together"
      },
      {
        "id": "b",
        "label": "Perfect snack timing"
      },
      {
        "id": "c",
        "label": "Finding lost things"
      },
      {
        "id": "d",
        "label": "Pausing busy days"
      }
    ],
    "prompt": "Our shared superpower should be…"
  },
  {
    "id": "night-tiny-adventure",
    "options": [
      {
        "id": "a",
        "label": "A mystery train stop"
      },
      {
        "id": "b",
        "label": "A new walking trail"
      },
      {
        "id": "c",
        "label": "An unfamiliar restaurant"
      },
      {
        "id": "d",
        "label": "A sunrise outing"
      }
    ],
    "prompt": "A small adventure I would say yes to is…"
  },
  {
    "id": "night-gift-wrap",
    "options": [
      {
        "id": "a",
        "label": "It recalls something I said"
      },
      {
        "id": "b",
        "label": "You made it"
      },
      {
        "id": "c",
        "label": "It gives us time together"
      },
      {
        "id": "d",
        "label": "It makes daily life easier"
      }
    ],
    "prompt": "A gift feels most thoughtful when…"
  },
  {
    "id": "night-photo-style",
    "options": [
      {
        "id": "a",
        "label": "Laughing mid-sentence"
      },
      {
        "id": "b",
        "label": "Somewhere beautiful"
      },
      {
        "id": "c",
        "label": "A slightly blurry candid"
      },
      {
        "id": "d",
        "label": "An ordinary day at home"
      }
    ],
    "prompt": "My favorite photo of us would be…"
  },
  {
    "id": "night-quiet-company",
    "options": [
      {
        "id": "a",
        "label": "Read side by side"
      },
      {
        "id": "b",
        "label": "Cook without rushing"
      },
      {
        "id": "c",
        "label": "Watch the sky"
      },
      {
        "id": "d",
        "label": "Work on separate hobbies"
      }
    ],
    "prompt": "Quiet company feels best when we…"
  },
  {
    "id": "night-first-stop",
    "options": [
      {
        "id": "a",
        "label": "The food"
      },
      {
        "id": "b",
        "label": "The games"
      },
      {
        "id": "c",
        "label": "The biggest ride"
      },
      {
        "id": "d",
        "label": "The animals"
      }
    ],
    "prompt": "At a fair, I would head straight for…"
  },
  {
    "id": "night-dream-class",
    "options": [
      {
        "id": "a",
        "label": "Pottery"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Dancing"
      },
      {
        "id": "d",
        "label": "Something unexpectedly niche"
      }
    ],
    "prompt": "A class I would take with you is…"
  },
  {
    "id": "night-time-capsule",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A playlist"
      },
      {
        "id": "c",
        "label": "A photo"
      },
      {
        "id": "d",
        "label": "A very specific inside joke"
      }
    ],
    "prompt": "Our time capsule should include…"
  },
  {
    "id": "night-comfort-color",
    "options": [
      {
        "id": "a",
        "label": "Warm and golden"
      },
      {
        "id": "b",
        "label": "Cool and blue"
      },
      {
        "id": "c",
        "label": "Soft and green"
      },
      {
        "id": "d",
        "label": "Bright and airy"
      }
    ],
    "prompt": "A room that helps me relax would feel…"
  },
  {
    "id": "night-staycation",
    "options": [
      {
        "id": "a",
        "label": "No alarm"
      },
      {
        "id": "b",
        "label": "Room-service-style breakfast"
      },
      {
        "id": "c",
        "label": "Exploring our own town"
      },
      {
        "id": "d",
        "label": "Ignoring the to-do list"
      }
    ],
    "prompt": "The best part of a staycation is…"
  },
  {
    "id": "night-secret-talent",
    "options": [
      {
        "id": "a",
        "label": "A duet"
      },
      {
        "id": "b",
        "label": "Card tricks"
      },
      {
        "id": "c",
        "label": "Elaborate pancake art"
      },
      {
        "id": "d",
        "label": "A synchronized entrance"
      }
    ],
    "prompt": "A silly talent I would like us to master is…"
  },
  {
    "id": "night-walk-choice",
    "options": [
      {
        "id": "a",
        "label": "Water"
      },
      {
        "id": "b",
        "label": "A garden"
      },
      {
        "id": "c",
        "label": "An interesting street"
      },
      {
        "id": "d",
        "label": "A place to sit"
      }
    ],
    "prompt": "On a walk, I would rather find…"
  },
  {
    "id": "night-reunion",
    "options": [
      {
        "id": "a",
        "label": "A long hug"
      },
      {
        "id": "b",
        "label": "Telling every little story"
      },
      {
        "id": "c",
        "label": "Food together"
      },
      {
        "id": "d",
        "label": "Settling in quietly"
      }
    ],
    "prompt": "After time apart, my ideal first moment is…"
  },
  {
    "id": "night-small-tradition",
    "options": [
      {
        "id": "a",
        "label": "A shared breakfast"
      },
      {
        "id": "b",
        "label": "A walk"
      },
      {
        "id": "c",
        "label": "A game night"
      },
      {
        "id": "d",
        "label": "Trying a new recipe"
      }
    ],
    "prompt": "A weekly tradition I would enjoy is…"
  },
  {
    "id": "night-movie-role",
    "options": [
      {
        "id": "a",
        "label": "The planner"
      },
      {
        "id": "b",
        "label": "The brave improviser"
      },
      {
        "id": "c",
        "label": "The comic relief"
      },
      {
        "id": "d",
        "label": "The one with the supplies"
      }
    ],
    "prompt": "In an adventure movie, I would be…"
  },
  {
    "id": "night-winter-date",
    "options": [
      {
        "id": "a",
        "label": "Hot drinks"
      },
      {
        "id": "b",
        "label": "A snowy walk"
      },
      {
        "id": "c",
        "label": "A warm kitchen"
      },
      {
        "id": "d",
        "label": "A blanket fortress"
      }
    ],
    "prompt": "A cold-weather date should involve…"
  },
  {
    "id": "night-summer-date",
    "options": [
      {
        "id": "a",
        "label": "A sunset"
      },
      {
        "id": "b",
        "label": "Ice cream"
      },
      {
        "id": "c",
        "label": "An outdoor concert"
      },
      {
        "id": "d",
        "label": "A quiet porch"
      }
    ],
    "prompt": "A summer evening together needs…"
  },
  {
    "id": "night-one-day-off",
    "options": [
      {
        "id": "a",
        "label": "Making decisions"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Tidying"
      },
      {
        "id": "d",
        "label": "Watching the clock"
      }
    ],
    "prompt": "One responsibility I would love a day off from is…"
  },
  {
    "id": "night-message",
    "options": [
      {
        "id": "a",
        "label": "I am proud of you"
      },
      {
        "id": "b",
        "label": "I saved you some"
      },
      {
        "id": "c",
        "label": "Want to go somewhere?"
      },
      {
        "id": "d",
        "label": "No rush, take your time"
      }
    ],
    "prompt": "The message I would love to get today is…"
  },
  {
    "id": "night-dream-shop",
    "options": [
      {
        "id": "a",
        "label": "Books and tea"
      },
      {
        "id": "b",
        "label": "Odd little treasures"
      },
      {
        "id": "c",
        "label": "Plants"
      },
      {
        "id": "d",
        "label": "Desserts"
      }
    ],
    "prompt": "Our imaginary shop would sell…"
  },
  {
    "id": "night-treasure",
    "options": [
      {
        "id": "a",
        "label": "A personal letter"
      },
      {
        "id": "b",
        "label": "A picnic"
      },
      {
        "id": "c",
        "label": "An unexpected view"
      },
      {
        "id": "d",
        "label": "A wonderfully silly prize"
      }
    ],
    "prompt": "The best treasure hunt would end with…"
  },
  {
    "id": "night-learning-us",
    "options": [
      {
        "id": "a",
        "label": "A childhood favorite"
      },
      {
        "id": "b",
        "label": "A quiet ambition"
      },
      {
        "id": "c",
        "label": "A surprising opinion"
      },
      {
        "id": "d",
        "label": "Your ideal ordinary day"
      }
    ],
    "prompt": "Something I would enjoy learning about you is…"
  },
  {
    "id": "night-spare-room",
    "options": [
      {
        "id": "a",
        "label": "A creative studio"
      },
      {
        "id": "b",
        "label": "A game room"
      },
      {
        "id": "c",
        "label": "A library"
      },
      {
        "id": "d",
        "label": "A peaceful retreat"
      }
    ],
    "prompt": "A spare room for us would become…"
  },
  {
    "id": "night-wrong-turn",
    "options": [
      {
        "id": "a",
        "label": "A bakery"
      },
      {
        "id": "b",
        "label": "A beautiful overlook"
      },
      {
        "id": "c",
        "label": "A festival"
      },
      {
        "id": "d",
        "label": "A tiny bookstore"
      }
    ],
    "prompt": "The best accidental detour would lead to…"
  },
  {
    "id": "night-party-exit",
    "options": [
      {
        "id": "a",
        "label": "Early, with snacks"
      },
      {
        "id": "b",
        "label": "After one last conversation"
      },
      {
        "id": "c",
        "label": "When the music ends"
      },
      {
        "id": "d",
        "label": "A perfectly timed shared glance"
      }
    ],
    "prompt": "Our ideal party exit is…"
  },
  {
    "id": "night-little-luxury",
    "options": [
      {
        "id": "a",
        "label": "Fresh sheets"
      },
      {
        "id": "b",
        "label": "A really good drink"
      },
      {
        "id": "c",
        "label": "Uninterrupted hobby time"
      },
      {
        "id": "d",
        "label": "A meal I did not plan"
      }
    ],
    "prompt": "The little luxury I would choose today is…"
  },
  {
    "id": "night-week-keepsake",
    "options": [
      {
        "id": "a",
        "label": "A photo"
      },
      {
        "id": "b",
        "label": "A funny quote"
      },
      {
        "id": "c",
        "label": "A song"
      },
      {
        "id": "d",
        "label": "One quiet moment"
      }
    ],
    "prompt": "I would remember this week through…"
  },
  {
    "id": "night-shared-quest",
    "options": [
      {
        "id": "a",
        "label": "Find the best local pastry"
      },
      {
        "id": "b",
        "label": "Learn one new game"
      },
      {
        "id": "c",
        "label": "Visit somewhere nearby"
      },
      {
        "id": "d",
        "label": "Make something by hand"
      }
    ],
    "prompt": "Our next tiny shared quest should be…"
  }
]
```

### `PREDICTION_BOX_PROMPTS` (58 entries)

```json
[
  {
    "id": "surprise-date-original",
    "prompt": "Which surprise date would your partner choose first?",
    "options": [
      {
        "id": "reservation",
        "label": "A secret reservation"
      },
      {
        "id": "drive",
        "label": "A mystery drive"
      },
      {
        "id": "living-room",
        "label": "A transformed living room"
      },
      {
        "id": "morning-note",
        "label": "A note in the morning"
      }
    ]
  },
  {
    "id": "tiny-rescue",
    "prompt": "What would make your partner’s day easier right now?",
    "options": [
      {
        "id": "task",
        "label": "Take one task off their plate"
      },
      {
        "id": "company",
        "label": "Stay close, no advice needed"
      },
      {
        "id": "laugh",
        "label": "Send something ridiculous"
      },
      {
        "id": "space",
        "label": "Give them a quiet hour"
      }
    ]
  },
  {
    "id": "unlikely-duo",
    "prompt": "Which business would your partner start with you for fun?",
    "options": [
      {
        "id": "cafe",
        "label": "A tiny café"
      },
      {
        "id": "rescue",
        "label": "An animal sanctuary"
      },
      {
        "id": "shop",
        "label": "A wonderfully odd shop"
      },
      {
        "id": "travel",
        "label": "A traveling food truck"
      }
    ]
  },
  {
    "id": "surprise-date",
    "prompt": "Which opening would feel most like the perfect surprise date?",
    "options": [
      {
        "id": "reservation",
        "label": "A secret reservation"
      },
      {
        "id": "drive",
        "label": "Get in, we are going somewhere"
      },
      {
        "id": "living-room",
        "label": "A transformed living room"
      },
      {
        "id": "morning-note",
        "label": "A note waiting in the morning"
      }
    ]
  },
  {
    "id": "reset-button",
    "prompt": "Which reset button would your partner choose after a hard day?",
    "options": [
      {
        "id": "quiet",
        "label": "Quiet together"
      },
      {
        "id": "laugh",
        "label": "Make me laugh"
      },
      {
        "id": "food",
        "label": "Bring me food"
      },
      {
        "id": "walk",
        "label": "Take me outside"
      }
    ]
  },
  {
    "id": "free-saturday",
    "prompt": "What does your partner want most from a completely free Saturday?",
    "options": [
      {
        "id": "adventure",
        "label": "A small adventure"
      },
      {
        "id": "nest",
        "label": "Do absolutely nothing"
      },
      {
        "id": "people",
        "label": "See favorite people"
      },
      {
        "id": "project",
        "label": "Finish a satisfying project"
      }
    ]
  },
  {
    "id": "comfort-snack",
    "prompt": "Which comfort-snack category would your partner protect at all costs?",
    "options": [
      {
        "id": "salty",
        "label": "Salty and crunchy"
      },
      {
        "id": "sweet",
        "label": "Soft and sweet"
      },
      {
        "id": "cheese",
        "label": "Anything with cheese"
      },
      {
        "id": "nostalgia",
        "label": "Childhood nostalgia"
      }
    ]
  },
  {
    "id": "compliment",
    "prompt": "Which compliment lands deepest for your partner right now?",
    "options": [
      {
        "id": "seen",
        "label": "You really see me"
      },
      {
        "id": "proud",
        "label": "I am proud of you"
      },
      {
        "id": "safe",
        "label": "I feel safe with you"
      },
      {
        "id": "wanted",
        "label": "I still choose you"
      }
    ]
  },
  {
    "id": "night-rainy-date",
    "options": [
      {
        "id": "a",
        "label": "A blanket and a film"
      },
      {
        "id": "b",
        "label": "Baking something"
      },
      {
        "id": "c",
        "label": "A museum wander"
      },
      {
        "id": "d",
        "label": "A puddle-filled walk"
      }
    ],
    "prompt": "A rainy afternoon together calls for…"
  },
  {
    "id": "night-surprise-hour",
    "options": [
      {
        "id": "a",
        "label": "Talking with no phones"
      },
      {
        "id": "b",
        "label": "Getting coffee"
      },
      {
        "id": "c",
        "label": "Taking a nap"
      },
      {
        "id": "d",
        "label": "Going somewhere new"
      }
    ],
    "prompt": "An unexpected hour together is best spent…"
  },
  {
    "id": "night-tiny-holiday",
    "options": [
      {
        "id": "a",
        "label": "Our first hello"
      },
      {
        "id": "b",
        "label": "Our best inside joke"
      },
      {
        "id": "c",
        "label": "Doing nothing together"
      },
      {
        "id": "d",
        "label": "Our favorite meal"
      }
    ],
    "prompt": "A made-up holiday for us should celebrate…"
  },
  {
    "id": "night-road-seat",
    "options": [
      {
        "id": "a",
        "label": "Driver"
      },
      {
        "id": "b",
        "label": "DJ"
      },
      {
        "id": "c",
        "label": "Snack manager"
      },
      {
        "id": "d",
        "label": "Scenery commentator"
      }
    ],
    "prompt": "On a road trip, my dream role is…"
  },
  {
    "id": "night-lost-map",
    "options": [
      {
        "id": "a",
        "label": "Find a café first"
      },
      {
        "id": "b",
        "label": "Ask a local"
      },
      {
        "id": "c",
        "label": "Open the map"
      },
      {
        "id": "d",
        "label": "Call it an adventure"
      }
    ],
    "prompt": "If we got lost in a new city, I would…"
  },
  {
    "id": "night-souvenir",
    "options": [
      {
        "id": "a",
        "label": "A postcard"
      },
      {
        "id": "b",
        "label": "A ridiculous photo"
      },
      {
        "id": "c",
        "label": "A small local treasure"
      },
      {
        "id": "d",
        "label": "The ticket stub"
      }
    ],
    "prompt": "The souvenir I would keep is…"
  },
  {
    "id": "night-night-sound",
    "options": [
      {
        "id": "a",
        "label": "Rain"
      },
      {
        "id": "b",
        "label": "A familiar playlist"
      },
      {
        "id": "c",
        "label": "A crackling fire"
      },
      {
        "id": "d",
        "label": "Comfortable silence"
      }
    ],
    "prompt": "The nicest background sound for a quiet night is…"
  },
  {
    "id": "night-breakfast",
    "options": [
      {
        "id": "a",
        "label": "Coffee and toast"
      },
      {
        "id": "b",
        "label": "Something sweet"
      },
      {
        "id": "c",
        "label": "Eggs and all the extras"
      },
      {
        "id": "d",
        "label": "Whatever you made"
      }
    ],
    "prompt": "Breakfast brought to me should include…"
  },
  {
    "id": "night-little-help",
    "options": [
      {
        "id": "a",
        "label": "A hug"
      },
      {
        "id": "b",
        "label": "A practical offer"
      },
      {
        "id": "c",
        "label": "Listening"
      },
      {
        "id": "d",
        "label": "A little space"
      }
    ],
    "prompt": "When I feel overwhelmed, start with…"
  },
  {
    "id": "night-good-news",
    "options": [
      {
        "id": "a",
        "label": "An excited call"
      },
      {
        "id": "b",
        "label": "A big hug"
      },
      {
        "id": "c",
        "label": "A tiny celebration"
      },
      {
        "id": "d",
        "label": "Time to tell the whole story"
      }
    ],
    "prompt": "When I have good news, I want…"
  },
  {
    "id": "night-surprise-kind",
    "options": [
      {
        "id": "a",
        "label": "A thoughtful note"
      },
      {
        "id": "b",
        "label": "A planned outing"
      },
      {
        "id": "c",
        "label": "A favorite snack"
      },
      {
        "id": "d",
        "label": "A chore already done"
      }
    ],
    "prompt": "My favorite kind of surprise is…"
  },
  {
    "id": "night-home-detail",
    "options": [
      {
        "id": "a",
        "label": "Warm lighting"
      },
      {
        "id": "b",
        "label": "Familiar smells"
      },
      {
        "id": "c",
        "label": "Photos"
      },
      {
        "id": "d",
        "label": "Someone waiting for me"
      }
    ],
    "prompt": "The detail that makes a place feel like home is…"
  },
  {
    "id": "night-garden",
    "options": [
      {
        "id": "a",
        "label": "Herbs"
      },
      {
        "id": "b",
        "label": "Wildflowers"
      },
      {
        "id": "c",
        "label": "Tomatoes"
      },
      {
        "id": "d",
        "label": "A slightly dramatic houseplant"
      }
    ],
    "prompt": "If we grew something together, I would pick…"
  },
  {
    "id": "night-silly-trophy",
    "options": [
      {
        "id": "a",
        "label": "Excellent snack decisions"
      },
      {
        "id": "b",
        "label": "Turning errands into dates"
      },
      {
        "id": "c",
        "label": "Impressive teamwork"
      },
      {
        "id": "d",
        "label": "Unnecessary laughter"
      }
    ],
    "prompt": "Our couple trophy should reward…"
  },
  {
    "id": "night-mystery-box",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A tiny gadget"
      },
      {
        "id": "c",
        "label": "Art supplies"
      },
      {
        "id": "d",
        "label": "A map to somewhere"
      }
    ],
    "prompt": "I would open a mystery box hoping for…"
  },
  {
    "id": "night-couple-show",
    "options": [
      {
        "id": "a",
        "label": "A cozy sitcom"
      },
      {
        "id": "b",
        "label": "A travel series"
      },
      {
        "id": "c",
        "label": "A cooking disaster"
      },
      {
        "id": "d",
        "label": "A very gentle mystery"
      }
    ],
    "prompt": "Our imaginary TV show would be…"
  },
  {
    "id": "night-picnic",
    "options": [
      {
        "id": "a",
        "label": "The good blanket"
      },
      {
        "id": "b",
        "label": "Excellent food"
      },
      {
        "id": "c",
        "label": "A great view"
      },
      {
        "id": "d",
        "label": "A backup plan for ants"
      }
    ],
    "prompt": "The most important picnic item is…"
  },
  {
    "id": "night-dance",
    "options": [
      {
        "id": "a",
        "label": "Dance a little"
      },
      {
        "id": "b",
        "label": "Give you a look"
      },
      {
        "id": "c",
        "label": "Sing quietly"
      },
      {
        "id": "d",
        "label": "Wait until we get outside"
      }
    ],
    "prompt": "If our song came on in a shop, I would…"
  },
  {
    "id": "night-museum",
    "options": [
      {
        "id": "a",
        "label": "Our first adventure"
      },
      {
        "id": "b",
        "label": "Our strangest meal"
      },
      {
        "id": "c",
        "label": "An ordinary perfect day"
      },
      {
        "id": "d",
        "label": "Our running jokes"
      }
    ],
    "prompt": "Our tiny museum needs an exhibit about…"
  },
  {
    "id": "night-week-reset",
    "options": [
      {
        "id": "a",
        "label": "A tidy space"
      },
      {
        "id": "b",
        "label": "A shared plan"
      },
      {
        "id": "c",
        "label": "A slow breakfast"
      },
      {
        "id": "d",
        "label": "Something fun to anticipate"
      }
    ],
    "prompt": "A fresh start to the week means…"
  },
  {
    "id": "night-future-home",
    "options": [
      {
        "id": "a",
        "label": "A reading nook"
      },
      {
        "id": "b",
        "label": "A big kitchen"
      },
      {
        "id": "c",
        "label": "A garden"
      },
      {
        "id": "d",
        "label": "A room for making things"
      }
    ],
    "prompt": "Our imaginary dream home needs…"
  },
  {
    "id": "night-pet-name",
    "options": [
      {
        "id": "a",
        "label": "A food"
      },
      {
        "id": "b",
        "label": "A grand historical figure"
      },
      {
        "id": "c",
        "label": "A favorite character"
      },
      {
        "id": "d",
        "label": "A completely ordinary person"
      }
    ],
    "prompt": "Our imaginary pet should be named after…"
  },
  {
    "id": "night-team-power",
    "options": [
      {
        "id": "a",
        "label": "Teleporting together"
      },
      {
        "id": "b",
        "label": "Perfect snack timing"
      },
      {
        "id": "c",
        "label": "Finding lost things"
      },
      {
        "id": "d",
        "label": "Pausing busy days"
      }
    ],
    "prompt": "Our shared superpower should be…"
  },
  {
    "id": "night-tiny-adventure",
    "options": [
      {
        "id": "a",
        "label": "A mystery train stop"
      },
      {
        "id": "b",
        "label": "A new walking trail"
      },
      {
        "id": "c",
        "label": "An unfamiliar restaurant"
      },
      {
        "id": "d",
        "label": "A sunrise outing"
      }
    ],
    "prompt": "A small adventure I would say yes to is…"
  },
  {
    "id": "night-gift-wrap",
    "options": [
      {
        "id": "a",
        "label": "It recalls something I said"
      },
      {
        "id": "b",
        "label": "You made it"
      },
      {
        "id": "c",
        "label": "It gives us time together"
      },
      {
        "id": "d",
        "label": "It makes daily life easier"
      }
    ],
    "prompt": "A gift feels most thoughtful when…"
  },
  {
    "id": "night-photo-style",
    "options": [
      {
        "id": "a",
        "label": "Laughing mid-sentence"
      },
      {
        "id": "b",
        "label": "Somewhere beautiful"
      },
      {
        "id": "c",
        "label": "A slightly blurry candid"
      },
      {
        "id": "d",
        "label": "An ordinary day at home"
      }
    ],
    "prompt": "My favorite photo of us would be…"
  },
  {
    "id": "night-quiet-company",
    "options": [
      {
        "id": "a",
        "label": "Read side by side"
      },
      {
        "id": "b",
        "label": "Cook without rushing"
      },
      {
        "id": "c",
        "label": "Watch the sky"
      },
      {
        "id": "d",
        "label": "Work on separate hobbies"
      }
    ],
    "prompt": "Quiet company feels best when we…"
  },
  {
    "id": "night-first-stop",
    "options": [
      {
        "id": "a",
        "label": "The food"
      },
      {
        "id": "b",
        "label": "The games"
      },
      {
        "id": "c",
        "label": "The biggest ride"
      },
      {
        "id": "d",
        "label": "The animals"
      }
    ],
    "prompt": "At a fair, I would head straight for…"
  },
  {
    "id": "night-dream-class",
    "options": [
      {
        "id": "a",
        "label": "Pottery"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Dancing"
      },
      {
        "id": "d",
        "label": "Something unexpectedly niche"
      }
    ],
    "prompt": "A class I would take with you is…"
  },
  {
    "id": "night-time-capsule",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A playlist"
      },
      {
        "id": "c",
        "label": "A photo"
      },
      {
        "id": "d",
        "label": "A very specific inside joke"
      }
    ],
    "prompt": "Our time capsule should include…"
  },
  {
    "id": "night-comfort-color",
    "options": [
      {
        "id": "a",
        "label": "Warm and golden"
      },
      {
        "id": "b",
        "label": "Cool and blue"
      },
      {
        "id": "c",
        "label": "Soft and green"
      },
      {
        "id": "d",
        "label": "Bright and airy"
      }
    ],
    "prompt": "A room that helps me relax would feel…"
  },
  {
    "id": "night-staycation",
    "options": [
      {
        "id": "a",
        "label": "No alarm"
      },
      {
        "id": "b",
        "label": "Room-service-style breakfast"
      },
      {
        "id": "c",
        "label": "Exploring our own town"
      },
      {
        "id": "d",
        "label": "Ignoring the to-do list"
      }
    ],
    "prompt": "The best part of a staycation is…"
  },
  {
    "id": "night-secret-talent",
    "options": [
      {
        "id": "a",
        "label": "A duet"
      },
      {
        "id": "b",
        "label": "Card tricks"
      },
      {
        "id": "c",
        "label": "Elaborate pancake art"
      },
      {
        "id": "d",
        "label": "A synchronized entrance"
      }
    ],
    "prompt": "A silly talent I would like us to master is…"
  },
  {
    "id": "night-walk-choice",
    "options": [
      {
        "id": "a",
        "label": "Water"
      },
      {
        "id": "b",
        "label": "A garden"
      },
      {
        "id": "c",
        "label": "An interesting street"
      },
      {
        "id": "d",
        "label": "A place to sit"
      }
    ],
    "prompt": "On a walk, I would rather find…"
  },
  {
    "id": "night-reunion",
    "options": [
      {
        "id": "a",
        "label": "A long hug"
      },
      {
        "id": "b",
        "label": "Telling every little story"
      },
      {
        "id": "c",
        "label": "Food together"
      },
      {
        "id": "d",
        "label": "Settling in quietly"
      }
    ],
    "prompt": "After time apart, my ideal first moment is…"
  },
  {
    "id": "night-small-tradition",
    "options": [
      {
        "id": "a",
        "label": "A shared breakfast"
      },
      {
        "id": "b",
        "label": "A walk"
      },
      {
        "id": "c",
        "label": "A game night"
      },
      {
        "id": "d",
        "label": "Trying a new recipe"
      }
    ],
    "prompt": "A weekly tradition I would enjoy is…"
  },
  {
    "id": "night-movie-role",
    "options": [
      {
        "id": "a",
        "label": "The planner"
      },
      {
        "id": "b",
        "label": "The brave improviser"
      },
      {
        "id": "c",
        "label": "The comic relief"
      },
      {
        "id": "d",
        "label": "The one with the supplies"
      }
    ],
    "prompt": "In an adventure movie, I would be…"
  },
  {
    "id": "night-winter-date",
    "options": [
      {
        "id": "a",
        "label": "Hot drinks"
      },
      {
        "id": "b",
        "label": "A snowy walk"
      },
      {
        "id": "c",
        "label": "A warm kitchen"
      },
      {
        "id": "d",
        "label": "A blanket fortress"
      }
    ],
    "prompt": "A cold-weather date should involve…"
  },
  {
    "id": "night-summer-date",
    "options": [
      {
        "id": "a",
        "label": "A sunset"
      },
      {
        "id": "b",
        "label": "Ice cream"
      },
      {
        "id": "c",
        "label": "An outdoor concert"
      },
      {
        "id": "d",
        "label": "A quiet porch"
      }
    ],
    "prompt": "A summer evening together needs…"
  },
  {
    "id": "night-one-day-off",
    "options": [
      {
        "id": "a",
        "label": "Making decisions"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Tidying"
      },
      {
        "id": "d",
        "label": "Watching the clock"
      }
    ],
    "prompt": "One responsibility I would love a day off from is…"
  },
  {
    "id": "night-message",
    "options": [
      {
        "id": "a",
        "label": "I am proud of you"
      },
      {
        "id": "b",
        "label": "I saved you some"
      },
      {
        "id": "c",
        "label": "Want to go somewhere?"
      },
      {
        "id": "d",
        "label": "No rush, take your time"
      }
    ],
    "prompt": "The message I would love to get today is…"
  },
  {
    "id": "night-dream-shop",
    "options": [
      {
        "id": "a",
        "label": "Books and tea"
      },
      {
        "id": "b",
        "label": "Odd little treasures"
      },
      {
        "id": "c",
        "label": "Plants"
      },
      {
        "id": "d",
        "label": "Desserts"
      }
    ],
    "prompt": "Our imaginary shop would sell…"
  },
  {
    "id": "night-treasure",
    "options": [
      {
        "id": "a",
        "label": "A personal letter"
      },
      {
        "id": "b",
        "label": "A picnic"
      },
      {
        "id": "c",
        "label": "An unexpected view"
      },
      {
        "id": "d",
        "label": "A wonderfully silly prize"
      }
    ],
    "prompt": "The best treasure hunt would end with…"
  },
  {
    "id": "night-learning-us",
    "options": [
      {
        "id": "a",
        "label": "A childhood favorite"
      },
      {
        "id": "b",
        "label": "A quiet ambition"
      },
      {
        "id": "c",
        "label": "A surprising opinion"
      },
      {
        "id": "d",
        "label": "Your ideal ordinary day"
      }
    ],
    "prompt": "Something I would enjoy learning about you is…"
  },
  {
    "id": "night-spare-room",
    "options": [
      {
        "id": "a",
        "label": "A creative studio"
      },
      {
        "id": "b",
        "label": "A game room"
      },
      {
        "id": "c",
        "label": "A library"
      },
      {
        "id": "d",
        "label": "A peaceful retreat"
      }
    ],
    "prompt": "A spare room for us would become…"
  },
  {
    "id": "night-wrong-turn",
    "options": [
      {
        "id": "a",
        "label": "A bakery"
      },
      {
        "id": "b",
        "label": "A beautiful overlook"
      },
      {
        "id": "c",
        "label": "A festival"
      },
      {
        "id": "d",
        "label": "A tiny bookstore"
      }
    ],
    "prompt": "The best accidental detour would lead to…"
  },
  {
    "id": "night-party-exit",
    "options": [
      {
        "id": "a",
        "label": "Early, with snacks"
      },
      {
        "id": "b",
        "label": "After one last conversation"
      },
      {
        "id": "c",
        "label": "When the music ends"
      },
      {
        "id": "d",
        "label": "A perfectly timed shared glance"
      }
    ],
    "prompt": "Our ideal party exit is…"
  },
  {
    "id": "night-little-luxury",
    "options": [
      {
        "id": "a",
        "label": "Fresh sheets"
      },
      {
        "id": "b",
        "label": "A really good drink"
      },
      {
        "id": "c",
        "label": "Uninterrupted hobby time"
      },
      {
        "id": "d",
        "label": "A meal I did not plan"
      }
    ],
    "prompt": "The little luxury I would choose today is…"
  },
  {
    "id": "night-week-keepsake",
    "options": [
      {
        "id": "a",
        "label": "A photo"
      },
      {
        "id": "b",
        "label": "A funny quote"
      },
      {
        "id": "c",
        "label": "A song"
      },
      {
        "id": "d",
        "label": "One quiet moment"
      }
    ],
    "prompt": "I would remember this week through…"
  },
  {
    "id": "night-shared-quest",
    "options": [
      {
        "id": "a",
        "label": "Find the best local pastry"
      },
      {
        "id": "b",
        "label": "Learn one new game"
      },
      {
        "id": "c",
        "label": "Visit somewhere nearby"
      },
      {
        "id": "d",
        "label": "Make something by hand"
      }
    ],
    "prompt": "Our next tiny shared quest should be…"
  }
]
```

### `VAULT_PROMPTS` (32 entries)

```json
[
  {
    "id": "secret-compliment",
    "prompt": "Seal one compliment you want your partner to discover at the finale."
  },
  {
    "id": "quiet-wish",
    "prompt": "Seal one small wish for the two of you in the coming month."
  },
  {
    "id": "memory-light",
    "prompt": "Seal a memory that still lights up when you think about it."
  },
  {
    "id": "future-thank-you",
    "prompt": "Write a thank-you note to the version of your partner who reaches the finale."
  },
  {
    "id": "vault-extra-1",
    "prompt": "Leave your partner one sentence to open after a difficult day."
  },
  {
    "id": "vault-extra-2",
    "prompt": "Save one ordinary moment from today that you want to remember."
  },
  {
    "id": "vault-extra-3",
    "prompt": "Write a small adventure you hope to share before this season ends."
  },
  {
    "id": "vault-extra-4",
    "prompt": "Name something your partner does that makes your life gentler."
  },
  {
    "id": "vault-extra-5",
    "prompt": "Write a promise small enough to keep this week."
  },
  {
    "id": "vault-extra-6",
    "prompt": "Save the compliment you almost said out loud today."
  },
  {
    "id": "vault-extra-7",
    "prompt": "Describe a future ordinary Tuesday you would love to share."
  },
  {
    "id": "vault-extra-8",
    "prompt": "Leave a note for the next time you miss each other."
  },
  {
    "id": "vault-extra-9",
    "prompt": "Write one thing you hope the two of you never outgrow."
  },
  {
    "id": "vault-extra-10",
    "prompt": "Save a thank-you for an effort your partner might think went unnoticed."
  },
  {
    "id": "vault-extra-11",
    "prompt": "Name one thing you are looking forward to doing together again."
  },
  {
    "id": "vault-extra-12",
    "prompt": "Write the title of a chapter you hope comes next for you both."
  },
  {
    "id": "vault-extra-13",
    "prompt": "Leave a reminder of something you already handled well together."
  },
  {
    "id": "vault-extra-14",
    "prompt": "Write one question you would love to ask on your next date."
  },
  {
    "id": "vault-extra-15",
    "prompt": "Save one little ritual you would like to bring back."
  },
  {
    "id": "vault-extra-16",
    "prompt": "Describe the place you would take your partner for one peaceful hour."
  },
  {
    "id": "vault-extra-17",
    "prompt": "Write a note about something you appreciate that is easy to overlook."
  },
  {
    "id": "vault-extra-18",
    "prompt": "Save a question you would like to ask when you both have more time."
  },
  {
    "id": "vault-extra-19",
    "prompt": "Leave a reminder that one difficult moment does not define the whole story."
  },
  {
    "id": "vault-extra-20",
    "prompt": "Describe a small way your partner helped you feel at home."
  },
  {
    "id": "vault-extra-21",
    "prompt": "Write a wish for one ordinary afternoon you could share soon."
  },
  {
    "id": "vault-extra-22",
    "prompt": "Save a memory that would make a good opening scene for a new chapter."
  },
  {
    "id": "vault-extra-23",
    "prompt": "Leave a thank-you for a choice your partner made with care."
  },
  {
    "id": "vault-extra-24",
    "prompt": "Write a sentence you would like your partner to find on a tired day."
  },
  {
    "id": "vault-extra-25",
    "prompt": "Save one thing you learned about each other this month."
  },
  {
    "id": "vault-extra-26",
    "prompt": "Describe a place where you would like to pause together for a while."
  },
  {
    "id": "vault-extra-27",
    "prompt": "Leave future-us a reminder to keep asking what kind of help is welcome."
  },
  {
    "id": "vault-extra-28",
    "prompt": "Write down a small hope that does not need a deadline."
  }
]
```


## Sealed activities

Source: `src/features/session/sealedActivityData.js`.

### `MIND_MELD_PROMPTS` (58 entries)

```json
[
  "If we had a surprise free Saturday, where would we end up?",
  "What snack is the other person craving right now?",
  "What movie would we both happily rewatch tonight?",
  "Where was our best kiss so far?",
  "If we won a weekend trip anywhere, where are we going?",
  "What song instantly reminds you of us?",
  "Describe our perfect lazy Sunday in five words.",
  "What small thing did your partner do lately that you loved?",
  "A rainy afternoon together calls for…",
  "An unexpected hour together is best spent…",
  "A made-up holiday for us should celebrate…",
  "On a road trip, my dream role is…",
  "If we got lost in a new city, I would…",
  "The souvenir I would keep is…",
  "The nicest background sound for a quiet night is…",
  "Breakfast brought to me should include…",
  "When I feel overwhelmed, start with…",
  "When I have good news, I want…",
  "My favorite kind of surprise is…",
  "The detail that makes a place feel like home is…",
  "If we grew something together, I would pick…",
  "Our couple trophy should reward…",
  "I would open a mystery box hoping for…",
  "Our imaginary TV show would be…",
  "The most important picnic item is…",
  "If our song came on in a shop, I would…",
  "Our tiny museum needs an exhibit about…",
  "A fresh start to the week means…",
  "Our imaginary dream home needs…",
  "Our imaginary pet should be named after…",
  "Our shared superpower should be…",
  "A small adventure I would say yes to is…",
  "A gift feels most thoughtful when…",
  "My favorite photo of us would be…",
  "Quiet company feels best when we…",
  "At a fair, I would head straight for…",
  "A class I would take with you is…",
  "Our time capsule should include…",
  "A room that helps me relax would feel…",
  "The best part of a staycation is…",
  "A silly talent I would like us to master is…",
  "On a walk, I would rather find…",
  "After time apart, my ideal first moment is…",
  "A weekly tradition I would enjoy is…",
  "In an adventure movie, I would be…",
  "A cold-weather date should involve…",
  "A summer evening together needs…",
  "One responsibility I would love a day off from is…",
  "The message I would love to get today is…",
  "Our imaginary shop would sell…",
  "The best treasure hunt would end with…",
  "Something I would enjoy learning about you is…",
  "A spare room for us would become…",
  "The best accidental detour would lead to…",
  "Our ideal party exit is…",
  "The little luxury I would choose today is…",
  "I would remember this week through…",
  "Our next tiny shared quest should be…"
]
```

### `MUTUAL_YES_PROMPTS` (32 entries)

```json
[
  "A slow dance in the kitchen — no music needed?",
  "Breakfast in bed this weekend, with your partner picking the menu?",
  "A completely phone-free evening, just the two of us?",
  "A surprise date, planned entirely in secret by your partner?",
  "Sleeping in tomorrow and letting the world wait?",
  "Recreating our first date, as close as we can get it?",
  "A candlelit bath for two tonight?",
  "Finally trying that adventure we keep talking about?",
  "A short walk with no destination and no phones?",
  "Trading one favorite childhood song tonight?",
  "Making dessert together this week?",
  "A quiet hour with separate books and shared company?",
  "Picking a new café to try together?",
  "A sunset picnic, even if it is on the living-room floor?",
  "Learning one simple dance together?",
  "Writing each other a tiny note for tomorrow?",
  "An evening where neither of us has to make a plan?",
  "Making a playlist for our next trip?",
  "Looking through a few old photos together?",
  "A slow, comfortable hug before the night ends?",
  "A shared playlist for an ordinary walk or drive?",
  "A short outing where we choose the destination after we leave?",
  "A quiet check-in where listening is enough?",
  "Trying a new recipe with permission to order takeout instead?",
  "Taking a photo together somewhere familiar?",
  "A small surprise that can change if the day gets busy?",
  "Setting aside ten minutes for a topic you choose?",
  "A no-pressure cuddle or a nearby seat, whichever feels right?",
  "Revisiting a place that matters to us, even briefly?",
  "Making a tiny plan for a future day off?",
  "Sharing a favorite story from when we were younger?",
  "Choosing a restful activity together and leaving early if needed?"
]
```

### `SEALED_ACTIVITY_DEFINITIONS` (2 entries)

```json
[
  {
    "description": "Answer the same question separately — sealed. Then reveal together and call it: did your minds meld?",
    "id": "same-wavelength",
    "intensity": 2,
    "label": "Same Wavelength",
    "savesToJournal": true,
    "skippable": true,
    "type": "prediction",
    "vibe": "playful"
  },
  {
    "description": "A double-blind desire card. Both answer sealed — only a mutual yes ever sees the light.",
    "id": "mutual-yes",
    "intensity": 3,
    "label": "Mutual Yes",
    "savesToJournal": true,
    "skippable": true,
    "type": "mutual-yes",
    "vibe": "spicy"
  }
]
```


## Wave two prompts and puzzles

Source: `src/features/session/waveTwoGameData.js`.

### `VIBE_CHECK_PROMPTS` (32 entries)

```json
[
  {
    "id": "date-budget",
    "prompt": "A perfect date needs…",
    "leftLabel": "Almost no money",
    "rightLabel": "A little splurge"
  },
  {
    "id": "surprise-level",
    "prompt": "How much surprise sounds good tonight?",
    "leftLabel": "Tell me the plan",
    "rightLabel": "Keep it a mystery"
  },
  {
    "id": "morning-pace",
    "prompt": "Our ideal morning pace is…",
    "leftLabel": "Up and out",
    "rightLabel": "Slow and sleepy"
  },
  {
    "id": "weekend-map",
    "prompt": "Our next weekend should feel…",
    "leftLabel": "Familiar and cozy",
    "rightLabel": "New and adventurous"
  },
  {
    "id": "gift-scale",
    "prompt": "The nicest gift would be…",
    "leftLabel": "A tiny thoughtful thing",
    "rightLabel": "A grand shared experience"
  },
  {
    "id": "party-size",
    "prompt": "The gathering I want right now is…",
    "leftLabel": "Just us",
    "rightLabel": "Everyone we love"
  },
  {
    "id": "food-adventure",
    "prompt": "Tonight’s menu should be…",
    "leftLabel": "Our reliable favorite",
    "rightLabel": "Something neither of us tried"
  },
  {
    "id": "planning-style",
    "prompt": "Planning our next outing should be…",
    "leftLabel": "A careful itinerary",
    "rightLabel": "A vague direction"
  },
  {
    "id": "energy-reset",
    "prompt": "The best reset for today is…",
    "leftLabel": "Stillness",
    "rightLabel": "Movement"
  },
  {
    "id": "memory-style",
    "prompt": "I remember our adventures through…",
    "leftLabel": "Tiny details",
    "rightLabel": "The overall feeling"
  },
  {
    "id": "home-sound",
    "prompt": "The home atmosphere I want is…",
    "leftLabel": "Peacefully quiet",
    "rightLabel": "Music and chatter"
  },
  {
    "id": "date-duration",
    "prompt": "Our next date should be…",
    "leftLabel": "A tiny escape",
    "rightLabel": "A whole day"
  },
  {
    "id": "learning-style",
    "prompt": "Learning something together sounds best as…",
    "leftLabel": "Following instructions",
    "rightLabel": "Experimenting freely"
  },
  {
    "id": "movie-choice",
    "prompt": "Tonight’s movie should be…",
    "leftLabel": "Comfort rewatch",
    "rightLabel": "A complete surprise"
  },
  {
    "id": "talk-depth",
    "prompt": "A conversation I have energy for is…",
    "leftLabel": "Light and easy",
    "rightLabel": "Deep and thoughtful"
  },
  {
    "id": "weekend-energy",
    "leftLabel": "Plan every detail",
    "prompt": "What makes a shared weekend feel best right now?",
    "rightLabel": "Follow the mood"
  },
  {
    "id": "social-battery",
    "leftLabel": "Stay in together",
    "prompt": "Where is your shared social battery tonight?",
    "rightLabel": "Work the room"
  },
  {
    "id": "affection-style",
    "leftLabel": "Quiet gestures",
    "prompt": "How do you most want affection to show up this week?",
    "rightLabel": "Big declarations"
  },
  {
    "id": "adventure-setting",
    "leftLabel": "Comfort zone",
    "prompt": "How adventurous should your next date feel?",
    "rightLabel": "Thrill seeker"
  },
  {
    "id": "conversation-mode",
    "leftLabel": "Soft and reflective",
    "prompt": "What kind of conversation sounds best tonight?",
    "rightLabel": "Silly and chaotic"
  },
  {
    "id": "rest-style",
    "leftLabel": "A quiet pause",
    "prompt": "What kind of rest would help most?",
    "rightLabel": "A change of scene"
  },
  {
    "id": "date-planning",
    "leftLabel": "Keep it simple",
    "prompt": "How much planning feels good for our next outing?",
    "rightLabel": "Add a few details"
  },
  {
    "id": "celebration-size",
    "leftLabel": "A private little moment",
    "prompt": "How should we celebrate a small win?",
    "rightLabel": "Make an occasion of it"
  },
  {
    "id": "new-tradition",
    "leftLabel": "One easy repeat",
    "prompt": "A new tradition should begin with…",
    "rightLabel": "A memorable first try"
  },
  {
    "id": "together-time",
    "leftLabel": "Doing something side by side",
    "prompt": "The best shared time today might be…",
    "rightLabel": "Talking face to face"
  },
  {
    "id": "weeknight-mood",
    "leftLabel": "Soft and familiar",
    "prompt": "A good weeknight feels…",
    "rightLabel": "A little unexpected"
  },
  {
    "id": "comfort-choice",
    "leftLabel": "Something cozy",
    "prompt": "For a reset, I would pick…",
    "rightLabel": "Something energizing"
  },
  {
    "id": "travel-pace",
    "leftLabel": "Settle into one place",
    "prompt": "On a trip, I like to…",
    "rightLabel": "See what is around the corner"
  },
  {
    "id": "music-mood",
    "leftLabel": "Calm and steady",
    "prompt": "Our shared soundtrack should be…",
    "rightLabel": "Bright and bouncy"
  },
  {
    "id": "memory-keeper",
    "leftLabel": "A photo or object",
    "prompt": "A memory is easiest to keep with…",
    "rightLabel": "A story we retell"
  },
  {
    "id": "home-atmosphere",
    "leftLabel": "Quiet and tucked in",
    "prompt": "Tonight, home should feel…",
    "rightLabel": "Open and lively"
  },
  {
    "id": "small-adventure",
    "leftLabel": "Close to home",
    "prompt": "A small adventure sounds best…",
    "rightLabel": "Somewhere new"
  }
]
```

### `TEMPO_TAP_ROUNDS` (8 entries)

```json
[
  {
    "id": "porch-swing",
    "label": "Porch swing",
    "targetIntervalMs": 1100,
    "prompt": "Follow this pulse for five unhurried taps."
  },
  {
    "id": "gentle-rain",
    "label": "Gentle rain",
    "targetIntervalMs": 760,
    "prompt": "Follow this pulse for five unhurried taps."
  },
  {
    "id": "walking-home",
    "label": "Walking home",
    "targetIntervalMs": 960,
    "prompt": "Follow this pulse for five unhurried taps."
  },
  {
    "id": "kitchen-waltz",
    "label": "Kitchen waltz",
    "targetIntervalMs": 850,
    "prompt": "Follow this pulse for five unhurried taps."
  },
  {
    "id": "slow-heartbeat",
    "label": "Slow heartbeat",
    "targetIntervalMs": 1200,
    "prompt": "Follow this pulse for five unhurried taps."
  },
  {
    "id": "easy-pulse",
    "label": "Easy pulse",
    "prompt": "Find the calm beat and keep it steady for five taps.",
    "targetIntervalMs": 800
  },
  {
    "id": "slow-dance",
    "label": "Slow dance",
    "prompt": "Hold a slow, close rhythm for five taps.",
    "targetIntervalMs": 920
  },
  {
    "id": "bright-spark",
    "label": "Bright spark",
    "prompt": "Catch the quick pulse without rushing it.",
    "targetIntervalMs": 680
  }
]
```

### `WORD_WEAVER_PUZZLES` (12 entries)

```json
[
  {
    "allowedWords": [
      "art",
      "arts",
      "ear",
      "earth",
      "east",
      "eat",
      "hare",
      "has",
      "hat",
      "hear",
      "heart",
      "hearts",
      "heat",
      "her",
      "rat",
      "rate",
      "rest",
      "sat",
      "sea",
      "seat",
      "set",
      "share",
      "she",
      "star",
      "tare",
      "tea",
      "tear",
      "tears"
    ],
    "id": "hearts",
    "letters": [
      "H",
      "E",
      "A",
      "R",
      "T",
      "S"
    ],
    "prompt": "Weave as many words as you can from the same six letters."
  },
  {
    "allowedWords": [
      "dear",
      "dare",
      "date",
      "deal",
      "ear",
      "eat",
      "late",
      "lead",
      "read",
      "real",
      "red",
      "tale",
      "tea",
      "teal",
      "trade",
      "tread"
    ],
    "id": "related",
    "letters": [
      "R",
      "E",
      "L",
      "A",
      "T",
      "D"
    ],
    "prompt": "Turn this shared tray into a tiny love-letter dictionary."
  },
  {
    "allowedWords": [
      "calm",
      "came",
      "clan",
      "clean",
      "lace",
      "lane",
      "lean",
      "male",
      "meal",
      "mean",
      "name",
      "once",
      "one",
      "ocean"
    ],
    "id": "ocean",
    "letters": [
      "O",
      "C",
      "E",
      "A",
      "N",
      "L",
      "M"
    ],
    "prompt": "Make something surprising from this calm little letter tray."
  },
  {
    "id": "listen",
    "letters": [
      "L",
      "I",
      "S",
      "T",
      "E",
      "N"
    ],
    "prompt": "Find the words tucked inside LISTEN.",
    "allowedWords": [
      "listen",
      "silent",
      "enlist",
      "inlets",
      "tinsel",
      "inlet",
      "stein",
      "islet",
      "lines",
      "line",
      "list",
      "lens",
      "lent",
      "nest",
      "net",
      "nets",
      "nit",
      "nits",
      "sit",
      "set",
      "sin",
      "tie",
      "ties",
      "tin",
      "tins",
      "ten",
      "tens",
      "tile",
      "tiles",
      "lie",
      "lies",
      "lit",
      "let",
      "lets",
      "sent"
    ]
  },
  {
    "id": "smiles",
    "letters": [
      "S",
      "M",
      "I",
      "L",
      "E",
      "S"
    ],
    "prompt": "Turn a tray of SMILES into a shared dictionary.",
    "allowedWords": [
      "smiles",
      "smile",
      "slime",
      "slimes",
      "miles",
      "mile",
      "lime",
      "limes",
      "slim",
      "slims",
      "semi",
      "elm",
      "elms",
      "isle",
      "isles",
      "lie",
      "lies",
      "less",
      "mess",
      "miss"
    ]
  },
  {
    "id": "garden",
    "letters": [
      "G",
      "A",
      "R",
      "D",
      "E",
      "N"
    ],
    "prompt": "Grow a few words from this little GARDEN.",
    "allowedWords": [
      "garden",
      "danger",
      "ranged",
      "range",
      "anger",
      "grade",
      "grand",
      "dear",
      "dare",
      "read",
      "gear",
      "rage",
      "near",
      "earn",
      "aged",
      "age",
      "and",
      "are",
      "ear",
      "era",
      "den",
      "end",
      "red",
      "rag",
      "ran",
      "nag",
      "drag",
      "dean"
    ]
  },
  {
    "id": "stream",
    "letters": [
      "S",
      "T",
      "R",
      "E",
      "A",
      "M"
    ],
    "prompt": "Let this little STREAM of letters lead somewhere good.",
    "allowedWords": [
      "stream",
      "master",
      "smart",
      "teams",
      "terms",
      "stare",
      "rates",
      "tears",
      "steam",
      "meats",
      "tamer",
      "smear",
      "ream",
      "same",
      "mare",
      "meat",
      "mate",
      "team",
      "star",
      "rats",
      "arts",
      "ear",
      "are",
      "sea",
      "eat",
      "tea",
      "set",
      "met",
      "ram",
      "arm",
      "sat",
      "tar"
    ]
  },
  {
    "id": "planet",
    "letters": [
      "P",
      "L",
      "A",
      "N",
      "E",
      "T"
    ],
    "prompt": "Find a few words on this small PLANET of letters.",
    "allowedWords": [
      "planet",
      "platen",
      "panel",
      "plane",
      "plant",
      "plate",
      "pleat",
      "petal",
      "leapt",
      "penal",
      "late",
      "lane",
      "lean",
      "neat",
      "tale",
      "teal",
      "peat",
      "pane",
      "pale",
      "peal",
      "leap",
      "tape",
      "lap",
      "pal",
      "pen",
      "net",
      "ant",
      "tan",
      "pat",
      "tap",
      "pet",
      "tea",
      "eat",
      "ate",
      "let",
      "ale",
      "nap",
      "pan",
      "apt"
    ]
  },
  {
    "id": "orange",
    "letters": [
      "O",
      "R",
      "A",
      "N",
      "G",
      "E"
    ],
    "prompt": "Turn this ORANGE tray into a small word garden.",
    "allowedWords": [
      "orange",
      "groan",
      "organ",
      "anger",
      "range",
      "gone",
      "gore",
      "ogre",
      "gear",
      "earn",
      "near",
      "rage",
      "oar",
      "ore",
      "are",
      "ear",
      "era",
      "ran",
      "nag",
      "rag",
      "ago",
      "one",
      "nor",
      "roe",
      "go",
      "no",
      "on",
      "an",
      "or",
      "age"
    ]
  },
  {
    "id": "pocket",
    "letters": [
      "P",
      "O",
      "C",
      "K",
      "E",
      "T"
    ],
    "prompt": "See what this POCKET-sized letter tray can hold.",
    "allowedWords": [
      "pocket",
      "poke",
      "poet",
      "tope",
      "cote",
      "peck",
      "kept",
      "cope",
      "coke",
      "pock",
      "tock",
      "toke",
      "top",
      "cot",
      "cop",
      "pot",
      "pet",
      "toe",
      "opt"
    ]
  },
  {
    "id": "gentle",
    "letters": [
      "G",
      "E",
      "N",
      "T",
      "L",
      "E"
    ],
    "prompt": "A GENTLE round: collect the words that feel familiar.",
    "allowedWords": [
      "gentle",
      "gent",
      "gene",
      "teen",
      "lent",
      "glee",
      "eel",
      "lee",
      "tee",
      "get",
      "gel",
      "leg",
      "let",
      "net",
      "ten",
      "gee",
      "gleet"
    ]
  },
  {
    "id": "sunset",
    "letters": [
      "S",
      "U",
      "N",
      "S",
      "E",
      "T"
    ],
    "prompt": "Catch a few last words before this SUNSET tray fades.",
    "allowedWords": [
      "sunset",
      "unsets",
      "tunes",
      "tune",
      "nest",
      "sent",
      "sets",
      "nets",
      "tens",
      "suns",
      "sun",
      "use",
      "ten",
      "net",
      "nut",
      "sue",
      "set"
    ]
  }
]
```

### `WAVE_TWO_ACTIVITY_DEFINITIONS` (3 entries)

```json
[
  {
    "description": "Place two secret markers on the same continuum and reveal the distance.",
    "durationSec": 50,
    "id": "vibe-check",
    "intensity": 1,
    "label": "Vibe Check",
    "prompt": "A perfect date needs…",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "slider",
      "sync",
      "featured"
    ],
    "title": "Vibe Check",
    "type": "vibe-sync",
    "vibe": "playful"
  },
  {
    "description": "Tap a five-beat pulse, then compare how steadily you both held the rhythm.",
    "durationSec": 45,
    "id": "tempo-tap",
    "intensity": 1,
    "label": "Tempo Tap",
    "prompt": "Follow this pulse for five unhurried taps.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "rhythm",
      "timing",
      "featured"
    ],
    "title": "Tempo Tap",
    "type": "tempo",
    "vibe": "playful"
  },
  {
    "description": "Race the same letter tray and save the words only each of you found.",
    "durationSec": 75,
    "id": "word-weaver",
    "intensity": 1,
    "label": "Word Weaver",
    "prompt": "Weave as many words as you can from the same six letters.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "word",
      "timed",
      "featured"
    ],
    "title": "Word Weaver",
    "type": "word",
    "vibe": "playful"
  }
]
```


## Wave three prompts and layouts

Source: `src/features/session/waveThreeGameData.js`.

### `DUAL_AXIS_MAZES` (2 entries)

```json
[
  {
    "goal": {
      "x": 4,
      "y": 0
    },
    "height": 5,
    "id": "garden-path",
    "label": "Garden path",
    "obstacles": [
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 0
      }
    ],
    "prompt": "Guide the pearl from the garden gate to the moonlit table.",
    "start": {
      "x": 0,
      "y": 4
    },
    "width": 5
  },
  {
    "goal": {
      "x": 0,
      "y": 0
    },
    "height": 5,
    "id": "candle-route",
    "label": "Candle route",
    "obstacles": [
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 1,
        "y": 0
      }
    ],
    "prompt": "Pass the little flame through the room without touching the keepsakes.",
    "start": {
      "x": 4,
      "y": 4
    },
    "width": 5
  }
]
```

### `BLIND_CANVAS_PROMPTS` (38 entries)

```json
[
  {
    "id": "canvas-extra-1",
    "prompt": "Our dream breakfast café"
  },
  {
    "id": "canvas-extra-2",
    "prompt": "A spaceship built for two"
  },
  {
    "id": "canvas-extra-3",
    "prompt": "A tiny home for our imaginary pet"
  },
  {
    "id": "canvas-extra-4",
    "prompt": "The world’s least practical picnic"
  },
  {
    "id": "canvas-extra-5",
    "prompt": "A treehouse with everything we need"
  },
  {
    "id": "canvas-extra-6",
    "prompt": "Our relationship as a friendly monster"
  },
  {
    "id": "canvas-extra-7",
    "prompt": "A garden on the moon"
  },
  {
    "id": "canvas-extra-8",
    "prompt": "A bakery run by woodland creatures"
  },
  {
    "id": "canvas-extra-9",
    "prompt": "A postcard from our imaginary island"
  },
  {
    "id": "canvas-extra-10",
    "prompt": "Our very own carnival ride"
  },
  {
    "id": "canvas-extra-11",
    "prompt": "A rainy-day blanket fortress"
  },
  {
    "id": "canvas-extra-12",
    "prompt": "A trophy for our best inside joke"
  },
  {
    "id": "canvas-extra-13",
    "prompt": "A food truck with our names on it"
  },
  {
    "id": "canvas-extra-14",
    "prompt": "A lighthouse for lost socks"
  },
  {
    "id": "canvas-extra-15",
    "prompt": "A map of a perfect lazy Sunday"
  },
  {
    "id": "canvas-extra-16",
    "prompt": "Our secret headquarters"
  },
  {
    "id": "canvas-extra-17",
    "prompt": "A robot that plans dates"
  },
  {
    "id": "canvas-extra-18",
    "prompt": "A tiny train carrying our favorite snacks"
  },
  {
    "id": "canvas-extra-19",
    "prompt": "A moonlit greenhouse for two"
  },
  {
    "id": "canvas-extra-20",
    "prompt": "A map where every path leads to a snack break"
  },
  {
    "id": "canvas-extra-21",
    "prompt": "A friendly sea monster who runs our favorite café"
  },
  {
    "id": "canvas-extra-22",
    "prompt": "A tiny parade celebrating a finished chore"
  },
  {
    "id": "canvas-extra-23",
    "prompt": "A tree that grows notes instead of leaves"
  },
  {
    "id": "canvas-extra-24",
    "prompt": "A cloud shaped like our next day off"
  },
  {
    "id": "canvas-extra-25",
    "prompt": "A neighborhood built for rainy afternoons"
  },
  {
    "id": "canvas-extra-26",
    "prompt": "A lighthouse that guides sleepy people home"
  },
  {
    "id": "canvas-extra-27",
    "prompt": "A pocket-sized planet with one perfect picnic spot"
  },
  {
    "id": "canvas-extra-28",
    "prompt": "A museum exhibit about our funniest detour"
  },
  {
    "id": "canvas-extra-29",
    "prompt": "A train station for people who need a fresh start"
  },
  {
    "id": "canvas-extra-30",
    "prompt": "A garden where each plant represents a shared hope"
  },
  {
    "id": "canvas-extra-31",
    "prompt": "A cozy spaceship with room for one more blanket"
  },
  {
    "id": "canvas-extra-32",
    "prompt": "A bridge between two very different snack opinions"
  },
  {
    "id": "canvas-extra-33",
    "prompt": "A tiny festival for an achievement nobody else noticed"
  },
  {
    "id": "canvas-extra-34",
    "prompt": "A friendly robot that remembers our best stories"
  },
  {
    "id": "cozy-cabin",
    "prompt": "A cozy cabin in the woods"
  },
  {
    "id": "dream-date",
    "prompt": "Your impossible dream date"
  },
  {
    "id": "relationship-mascot",
    "prompt": "The unofficial mascot of your relationship"
  },
  {
    "id": "tiny-kingdom",
    "prompt": "A tiny kingdom built just for two"
  }
]
```

### `HARMONIC_LOCK_ROUNDS` (8 entries)

```json
[
  {
    "id": "warm-resonance",
    "label": "Warm resonance",
    "prompt": "Find the frequency where the two rings feel calmest.",
    "target": 36
  },
  {
    "id": "bright-resonance",
    "label": "Bright resonance",
    "prompt": "Tune toward the point where the glass seems to glow.",
    "target": 68
  },
  {
    "id": "quiet-resonance",
    "label": "Quiet resonance",
    "prompt": "Settle into the softest shared hum.",
    "target": 52
  },
  {
    "id": "porcelain",
    "label": "Porcelain",
    "target": 28,
    "prompt": "Let the glow guide you toward a steady shared resonance."
  },
  {
    "id": "moon-glass",
    "label": "Moon glass",
    "target": 44,
    "prompt": "Let the glow guide you toward a steady shared resonance."
  },
  {
    "id": "copper-light",
    "label": "Copper light",
    "target": 61,
    "prompt": "Let the glow guide you toward a steady shared resonance."
  },
  {
    "id": "evening-hum",
    "label": "Evening hum",
    "target": 76,
    "prompt": "Let the glow guide you toward a steady shared resonance."
  },
  {
    "id": "little-lantern",
    "label": "Little lantern",
    "target": 83,
    "prompt": "Let the glow guide you toward a steady shared resonance."
  }
]
```

### `WAVE_THREE_ACTIVITY_DEFINITIONS` (3 entries)

```json
[
  {
    "description": "One player moves sideways and the other moves vertically through a shared maze.",
    "durationSec": 90,
    "id": "dual-axis-maze",
    "intensity": 1,
    "label": "Dual-Axis Maze",
    "prompt": "Guide the pearl from the garden gate to the moonlit table.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "maze",
      "communication",
      "featured"
    ],
    "title": "Dual-Axis Maze",
    "type": "maze",
    "vibe": "playful"
  },
  {
    "description": "Draw two unseen halves of one picture, then join them in the scrapbook.",
    "durationSec": 120,
    "id": "blind-canvas",
    "intensity": 1,
    "label": "Blind Canvas",
    "prompt": "Our dream breakfast café",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "drawing",
      "memory",
      "featured"
    ],
    "title": "Blind Canvas",
    "type": "canvas",
    "vibe": "playful"
  },
  {
    "description": "Follow the resonance separately and discover whether both dials found the lock.",
    "durationSec": 60,
    "id": "harmonic-lock",
    "intensity": 1,
    "label": "Harmonic Lock",
    "prompt": "Find the frequency where the two rings feel calmest.",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "cooperative",
      "slider",
      "haptic",
      "featured"
    ],
    "title": "Harmonic Lock",
    "type": "harmonic",
    "vibe": "tender"
  }
]
```


## Wave four prompts

Source: `src/features/session/waveFourGameData.js`.

### `BLUFF_BIDDING_TOPICS` (44 entries)

```json
[
  {
    "id": "bluff-extra-1",
    "prompt": "Things we would pack for a picnic"
  },
  {
    "id": "bluff-extra-2",
    "prompt": "Places for a free date"
  },
  {
    "id": "bluff-extra-3",
    "prompt": "Animals that would make terrible roommates"
  },
  {
    "id": "bluff-extra-4",
    "prompt": "Things that belong in a blanket fort"
  },
  {
    "id": "bluff-extra-5",
    "prompt": "Songs with love in the title"
  },
  {
    "id": "bluff-extra-6",
    "prompt": "Foods we could cook together"
  },
  {
    "id": "bluff-extra-7",
    "prompt": "Things we would put in a time capsule"
  },
  {
    "id": "bluff-extra-8",
    "prompt": "Fictional places we could visit"
  },
  {
    "id": "bluff-extra-9",
    "prompt": "Ways to spend a rainy afternoon"
  },
  {
    "id": "bluff-extra-10",
    "prompt": "Things that make a home cozy"
  },
  {
    "id": "bluff-extra-11",
    "prompt": "Ridiculous names for a pet"
  },
  {
    "id": "bluff-extra-12",
    "prompt": "Things we could grow in a garden"
  },
  {
    "id": "bluff-extra-13",
    "prompt": "Reasons to celebrate an ordinary Tuesday"
  },
  {
    "id": "bluff-extra-14",
    "prompt": "Things to spot on a neighborhood walk"
  },
  {
    "id": "bluff-extra-15",
    "prompt": "Ideas for a tiny adventure"
  },
  {
    "id": "bluff-extra-16",
    "prompt": "Things to bring on a road trip"
  },
  {
    "id": "bluff-extra-17",
    "prompt": "Jobs on our imaginary spaceship"
  },
  {
    "id": "bluff-extra-18",
    "prompt": "Desserts worth sharing"
  },
  {
    "id": "bluff-extra-19",
    "prompt": "Things that would ruin a romantic movie scene"
  },
  {
    "id": "bluff-extra-20",
    "prompt": "Objects in our imaginary couple museum"
  },
  {
    "id": "bluff-extra-21",
    "prompt": "Things we would put in a tiny emergency comfort kit"
  },
  {
    "id": "bluff-extra-22",
    "prompt": "Jobs for a very polite dragon"
  },
  {
    "id": "bluff-extra-23",
    "prompt": "Reasons a neighborhood walk might become legendary"
  },
  {
    "id": "bluff-extra-24",
    "prompt": "Things we would name a boat that never leaves the lake"
  },
  {
    "id": "bluff-extra-25",
    "prompt": "Invented holidays worth celebrating in the kitchen"
  },
  {
    "id": "bluff-extra-26",
    "prompt": "Objects that could be a surprisingly good date planner"
  },
  {
    "id": "bluff-extra-27",
    "prompt": "Things we would bring to a picnic on another planet"
  },
  {
    "id": "bluff-extra-28",
    "prompt": "Awards for ordinary acts of teamwork"
  },
  {
    "id": "bluff-extra-29",
    "prompt": "Places to hide from a very boring robot"
  },
  {
    "id": "bluff-extra-30",
    "prompt": "Things that make a room feel welcoming"
  },
  {
    "id": "bluff-extra-31",
    "prompt": "Tiny problems that deserve an unnecessarily grand solution"
  },
  {
    "id": "bluff-extra-32",
    "prompt": "Names for a café run by our future selves"
  },
  {
    "id": "bluff-extra-33",
    "prompt": "Things a time traveler would misunderstand about our home"
  },
  {
    "id": "bluff-extra-34",
    "prompt": "Reasons to take the scenic route"
  },
  {
    "id": "bluff-extra-35",
    "prompt": "Items for a museum dedicated to good timing"
  },
  {
    "id": "bluff-extra-36",
    "prompt": "Things to do during a five-minute surprise holiday"
  },
  {
    "id": "bluff-extra-37",
    "prompt": "Objects that belong in a pocket-sized adventure"
  },
  {
    "id": "bluff-extra-38",
    "prompt": "Things we could teach a friendly alien about comfort"
  },
  {
    "id": "bluff-extra-39",
    "prompt": "Ideas for celebrating a plan that changed for the better"
  },
  {
    "id": "romance-movies",
    "prompt": "Famous romance movies"
  },
  {
    "id": "date-songs",
    "prompt": "Songs that belong on a date-night playlist"
  },
  {
    "id": "dream-trips",
    "prompt": "Places that would make a great couple trip"
  },
  {
    "id": "comfort-foods",
    "prompt": "Foods worthy of a cozy night in"
  },
  {
    "id": "fictional-couples",
    "prompt": "Memorable fictional couples"
  }
]
```

### `PHOTO_FLASHBACK_PROMPTS` (36 entries)

```json
[
  {
    "id": "photo-extra-1",
    "prompt": "Choose a photo that makes you laugh. What happened just before it?"
  },
  {
    "id": "photo-extra-2",
    "prompt": "Choose a photo of a place you would visit together again."
  },
  {
    "id": "photo-extra-3",
    "prompt": "Choose a picture of a meal. What do you remember about the conversation?"
  },
  {
    "id": "photo-extra-4",
    "prompt": "Choose a photo that feels like the beginning of a chapter."
  },
  {
    "id": "photo-extra-5",
    "prompt": "Choose a photo with terrible lighting and a wonderful memory."
  },
  {
    "id": "photo-extra-6",
    "prompt": "Choose a photo of an everyday object that has a story for you both."
  },
  {
    "id": "photo-extra-7",
    "prompt": "Choose a photo that captures your partner being completely themselves."
  },
  {
    "id": "photo-extra-8",
    "prompt": "Choose a picture that would surprise someone who just met you both."
  },
  {
    "id": "photo-extra-9",
    "prompt": "Choose a photo you would put on the cover of this year."
  },
  {
    "id": "photo-extra-10",
    "prompt": "Choose a photo and caption it with one thing you appreciate now."
  },
  {
    "id": "photo-extra-11",
    "prompt": "Choose a picture of a small adventure you nearly did not take."
  },
  {
    "id": "photo-extra-12",
    "prompt": "Choose a photo you wish had sound. Describe what we would hear."
  },
  {
    "id": "photo-extra-13",
    "prompt": "Choose a photo and invent its overly dramatic movie title."
  },
  {
    "id": "photo-extra-14",
    "prompt": "Choose a picture of a moment you would happily repeat."
  },
  {
    "id": "photo-extra-15",
    "prompt": "Choose a photo with a detail you never pointed out before."
  },
  {
    "id": "photo-extra-16",
    "prompt": "Choose a picture that deserves a handwritten note on the back."
  },
  {
    "id": "photo-extra-17",
    "prompt": "Choose a photo from a day that went differently than planned. What made it good anyway?"
  },
  {
    "id": "photo-extra-18",
    "prompt": "Find a picture where someone was paying attention to a small detail."
  },
  {
    "id": "photo-extra-19",
    "prompt": "Choose a photo that would make a lovely opening frame for a story about us."
  },
  {
    "id": "photo-extra-20",
    "prompt": "Find a shared picture with an object that has its own backstory."
  },
  {
    "id": "photo-extra-21",
    "prompt": "Choose a photo that reminds you how we handled a change of plans."
  },
  {
    "id": "photo-extra-22",
    "prompt": "Pick a picture that captures a kind thing one of us almost forgot to mention."
  },
  {
    "id": "photo-extra-23",
    "prompt": "Choose a photo that would make a good postcard from an ordinary day."
  },
  {
    "id": "photo-extra-24",
    "prompt": "Find a photo where the weather became part of the memory."
  },
  {
    "id": "photo-extra-25",
    "prompt": "Pick a shared picture that feels calmer now than it did when it was taken."
  },
  {
    "id": "photo-extra-26",
    "prompt": "Choose a photo from a small celebration. What were you proud of?"
  },
  {
    "id": "photo-extra-27",
    "prompt": "Find a picture that holds a sound you can still remember."
  },
  {
    "id": "photo-extra-28",
    "prompt": "Choose a photo where you can see a favorite way your partner looks at the world."
  },
  {
    "id": "photo-extra-29",
    "prompt": "Pick a picture of a place that feels different because you went there together."
  },
  {
    "id": "photo-extra-30",
    "prompt": "Choose a photo that deserves a caption from future-us."
  },
  {
    "id": "photo-extra-31",
    "prompt": "Find a picture of a simple moment you would happily make room for again."
  },
  {
    "id": "photo-extra-32",
    "prompt": "Choose a photo that shows a detail you appreciate more now than you did then."
  },
  {
    "id": "missing-detail",
    "prompt": "Choose a photo of the two of you. What detail does the picture leave out?"
  },
  {
    "id": "soundtrack",
    "prompt": "Choose a favorite shared photo. What song belongs underneath it?"
  },
  {
    "id": "future-caption",
    "prompt": "Choose an old photo together. Caption it from five years in the future."
  },
  {
    "id": "tiny-moment",
    "prompt": "Choose a photo from an ordinary day that became important later."
  }
]
```

### `WAVE_FOUR_ACTIVITY_DEFINITIONS` (2 entries)

```json
[
  {
    "description": "Raise the promise or call the bluff, then see whether the bidder can prove it.",
    "durationSec": 90,
    "id": "bluff-bidding",
    "intensity": 1,
    "label": "Bluff Bidding",
    "prompt": "Things we would pack for a picnic",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "head-to-head",
      "bidding",
      "word",
      "featured"
    ],
    "title": "Bluff Bidding",
    "type": "bluff",
    "vibe": "playful"
  },
  {
    "description": "Choose one shared photo and write two captions without seeing the first.",
    "durationSec": 120,
    "id": "photo-flashback",
    "intensity": 2,
    "label": "Photo Flashback",
    "prompt": "Choose a photo that makes you laugh. What happened just before it?",
    "savesToJournal": true,
    "skippable": true,
    "tags": [
      "memory",
      "photo",
      "caption",
      "featured"
    ],
    "title": "Photo Flashback",
    "type": "photo",
    "vibe": "tender"
  }
]
```


## Expanded and themed prompt pools

Source: `src/features/session/moreNightPrompts.js`.

### `MORE_NIGHT_PROMPTS` (30 entries)

```json
{
  "comfort-menu": [
    "What helps you feel cared for when words feel tiring?",
    "Design a ten-minute reset we can do from different places.",
    "What should I remember about you on a difficult morning?"
  ],
  "small-mercies": [
    "Which tiny task feels lighter when we share it?",
    "What did we quietly get right this month?",
    "What is a small kindness you want more room for?"
  ],
  "weather-report": [
    "What would help your inner weather clear tonight?",
    "What part of your day felt like sunshine?",
    "If we shared an umbrella today, what would it shelter us from?"
  ],
  "receipts": [
    "Pick a photo that makes you remember a sound.",
    "Choose a picture whose best story happened off camera.",
    "Find a photo that deserves a second caption today."
  ],
  "future-artifact": [
    "What little object would represent our next adventure?",
    "What should go on a shelf labeled Our Ordinary Magic?",
    "Choose a keepsake we could make rather than buy."
  ],
  "translation": [
    "What does your version of I need company look like?",
    "Which little gesture says welcome home to you?",
    "How can I tell when you want encouragement rather than advice?"
  ],
  "director-commentary": [
    "Describe a moment when we made a surprisingly good team.",
    "Which ordinary scene of us deserves a slow-motion replay?",
    "Give the opening line of a documentary about our weekend."
  ],
  "growth-ring": [
    "What have we learned to laugh about together?",
    "Which shared habit has made our lives easier?",
    "Name a challenge we would handle differently now."
  ],
  "anchor-memory": [
    "Describe a shared place using only sounds and smells.",
    "What moment reminds you that we can figure things out?",
    "Which tiny detail from an old date still stays with you?"
  ],
  "gratitude-snapshot": [
    "Show something nearby that reminds you of us.",
    "Photograph an everyday object and give it a thank-you note.",
    "Share a view you would like us to see together."
  ],
  "cursed-date-12": [
    "Plan a date where every purchase must be yellow.",
    "Create a luxury date with the contents of one drawer.",
    "Plan the finest possible date at an airport during a delay."
  ],
  "yelp-review": [
    "Review our teamwork as a tiny moving company.",
    "Write a review of your partner as a personal tour guide.",
    "Give our most ordinary evening an absurd five-star review."
  ],
  "lore-drop": [
    "Invent the legend of our missing socks.",
    "Give a household object a scandalous backstory.",
    "Explain our favorite snack as a sacred family tradition."
  ],
  "two-truths-one-dream": [
    "Name two places you have been and one you wish existed.",
    "Share two real talents and one ridiculous power you want.",
    "Offer two true childhood favorites and one convincing fake."
  ],
  "alternate-job": [
    "Assign your partner a job on a very small spaceship.",
    "What would your partner teach at a school for dragons?",
    "Invent an award only your partner could win."
  ],
  "apocalypse-role": [
    "Who negotiates with the aliens, and who serves snacks?",
    "Assign our jobs on an island with excellent Wi-Fi.",
    "What is our emergency plan for a town overrun by puppies?"
  ],
  "pet-peeve-love-letter": [
    "Write an affectionate product description for a quirky habit.",
    "Turn our messiest routine into a royal ceremony.",
    "Give a tiny disagreement a completely overblown movie title."
  ],
  "wikipedia-us": [
    "Write the entry for our most quotable phrase.",
    "Give our favorite ordinary place an official historical marker.",
    "Name three chapters in the unofficial history of us."
  ],
  "theme-song": [
    "Choose an entrance song for our next grocery trip.",
    "Invent a three-line jingle for our teamwork.",
    "What song would play while we make breakfast?"
  ],
  "villain-origin": [
    "Invent a villain whose weakness is our favorite snack.",
    "What ridiculous rule would we impose as benevolent rulers?",
    "Design our villain uniforms with one very practical feature."
  ],
  "replay-favorite-kiss": [
    "What made one goodbye feel especially sweet?",
    "Describe a moment when a kiss felt like a fresh hello.",
    "Where would you like a quiet affectionate moment again?"
  ],
  "wanted-list": [
    "What small invitation makes you feel included?",
    "How do you like to be welcomed after a busy day?",
    "Name a moment when you felt especially appreciated."
  ],
  "slow-morning": [
    "Choose the soundtrack, breakfast, and view for a slow morning.",
    "What morning chore would we happily postpone?",
    "Design a leisurely morning together from two different cities."
  ],
  "confidence-fit": [
    "What makes you feel comfortable and completely yourself?",
    "Name a look of mine that reminds you of a happy day.",
    "What confidence boost would you give your partner today?"
  ],
  "whisper-line": [
    "Write a tiny invitation for a date at home.",
    "What would you whisper before we step onto a dance floor?",
    "Leave a playful six-word note in an imaginary coat pocket."
  ],
  "scent-memory": [
    "What kitchen smell reminds you of a shared moment?",
    "Describe a place we love without naming it.",
    "What would a candle named after our weekend smell like?"
  ],
  "favorite-way-held": [
    "What kind of welcome hug sounds best today?",
    "How do you ask for closeness when you are tired?",
    "Describe an affectionate gesture that helps you feel grounded."
  ],
  "look-you-love": [
    "What expression tells you I have a surprise planned?",
    "Describe your partner concentrating on something they love.",
    "What face do we make when we know the same joke is coming?"
  ],
  "secret-admiration": [
    "Which effort of yours do you wish I noticed more?",
    "What thoughtful quality in your partner deserves a spotlight?",
    "What ordinary skill of theirs makes you smile?"
  ],
  "rewind-touch": [
    "What small goodbye ritual would you like to keep?",
    "Describe a moment when a hand squeeze said enough.",
    "What gentle gesture could we make a daily tradition?"
  ]
}
```

### `EXTRA_CANVAS_PROMPTS` (34 entries)

```json
[
  {
    "id": "canvas-extra-1",
    "prompt": "Our dream breakfast café"
  },
  {
    "id": "canvas-extra-2",
    "prompt": "A spaceship built for two"
  },
  {
    "id": "canvas-extra-3",
    "prompt": "A tiny home for our imaginary pet"
  },
  {
    "id": "canvas-extra-4",
    "prompt": "The world’s least practical picnic"
  },
  {
    "id": "canvas-extra-5",
    "prompt": "A treehouse with everything we need"
  },
  {
    "id": "canvas-extra-6",
    "prompt": "Our relationship as a friendly monster"
  },
  {
    "id": "canvas-extra-7",
    "prompt": "A garden on the moon"
  },
  {
    "id": "canvas-extra-8",
    "prompt": "A bakery run by woodland creatures"
  },
  {
    "id": "canvas-extra-9",
    "prompt": "A postcard from our imaginary island"
  },
  {
    "id": "canvas-extra-10",
    "prompt": "Our very own carnival ride"
  },
  {
    "id": "canvas-extra-11",
    "prompt": "A rainy-day blanket fortress"
  },
  {
    "id": "canvas-extra-12",
    "prompt": "A trophy for our best inside joke"
  },
  {
    "id": "canvas-extra-13",
    "prompt": "A food truck with our names on it"
  },
  {
    "id": "canvas-extra-14",
    "prompt": "A lighthouse for lost socks"
  },
  {
    "id": "canvas-extra-15",
    "prompt": "A map of a perfect lazy Sunday"
  },
  {
    "id": "canvas-extra-16",
    "prompt": "Our secret headquarters"
  },
  {
    "id": "canvas-extra-17",
    "prompt": "A robot that plans dates"
  },
  {
    "id": "canvas-extra-18",
    "prompt": "A tiny train carrying our favorite snacks"
  },
  {
    "id": "canvas-extra-19",
    "prompt": "A moonlit greenhouse for two"
  },
  {
    "id": "canvas-extra-20",
    "prompt": "A map where every path leads to a snack break"
  },
  {
    "id": "canvas-extra-21",
    "prompt": "A friendly sea monster who runs our favorite café"
  },
  {
    "id": "canvas-extra-22",
    "prompt": "A tiny parade celebrating a finished chore"
  },
  {
    "id": "canvas-extra-23",
    "prompt": "A tree that grows notes instead of leaves"
  },
  {
    "id": "canvas-extra-24",
    "prompt": "A cloud shaped like our next day off"
  },
  {
    "id": "canvas-extra-25",
    "prompt": "A neighborhood built for rainy afternoons"
  },
  {
    "id": "canvas-extra-26",
    "prompt": "A lighthouse that guides sleepy people home"
  },
  {
    "id": "canvas-extra-27",
    "prompt": "A pocket-sized planet with one perfect picnic spot"
  },
  {
    "id": "canvas-extra-28",
    "prompt": "A museum exhibit about our funniest detour"
  },
  {
    "id": "canvas-extra-29",
    "prompt": "A train station for people who need a fresh start"
  },
  {
    "id": "canvas-extra-30",
    "prompt": "A garden where each plant represents a shared hope"
  },
  {
    "id": "canvas-extra-31",
    "prompt": "A cozy spaceship with room for one more blanket"
  },
  {
    "id": "canvas-extra-32",
    "prompt": "A bridge between two very different snack opinions"
  },
  {
    "id": "canvas-extra-33",
    "prompt": "A tiny festival for an achievement nobody else noticed"
  },
  {
    "id": "canvas-extra-34",
    "prompt": "A friendly robot that remembers our best stories"
  }
]
```

### `EXTRA_PHOTO_PROMPTS` (32 entries)

```json
[
  {
    "id": "photo-extra-1",
    "prompt": "Choose a photo that makes you laugh. What happened just before it?"
  },
  {
    "id": "photo-extra-2",
    "prompt": "Choose a photo of a place you would visit together again."
  },
  {
    "id": "photo-extra-3",
    "prompt": "Choose a picture of a meal. What do you remember about the conversation?"
  },
  {
    "id": "photo-extra-4",
    "prompt": "Choose a photo that feels like the beginning of a chapter."
  },
  {
    "id": "photo-extra-5",
    "prompt": "Choose a photo with terrible lighting and a wonderful memory."
  },
  {
    "id": "photo-extra-6",
    "prompt": "Choose a photo of an everyday object that has a story for you both."
  },
  {
    "id": "photo-extra-7",
    "prompt": "Choose a photo that captures your partner being completely themselves."
  },
  {
    "id": "photo-extra-8",
    "prompt": "Choose a picture that would surprise someone who just met you both."
  },
  {
    "id": "photo-extra-9",
    "prompt": "Choose a photo you would put on the cover of this year."
  },
  {
    "id": "photo-extra-10",
    "prompt": "Choose a photo and caption it with one thing you appreciate now."
  },
  {
    "id": "photo-extra-11",
    "prompt": "Choose a picture of a small adventure you nearly did not take."
  },
  {
    "id": "photo-extra-12",
    "prompt": "Choose a photo you wish had sound. Describe what we would hear."
  },
  {
    "id": "photo-extra-13",
    "prompt": "Choose a photo and invent its overly dramatic movie title."
  },
  {
    "id": "photo-extra-14",
    "prompt": "Choose a picture of a moment you would happily repeat."
  },
  {
    "id": "photo-extra-15",
    "prompt": "Choose a photo with a detail you never pointed out before."
  },
  {
    "id": "photo-extra-16",
    "prompt": "Choose a picture that deserves a handwritten note on the back."
  },
  {
    "id": "photo-extra-17",
    "prompt": "Choose a photo from a day that went differently than planned. What made it good anyway?"
  },
  {
    "id": "photo-extra-18",
    "prompt": "Find a picture where someone was paying attention to a small detail."
  },
  {
    "id": "photo-extra-19",
    "prompt": "Choose a photo that would make a lovely opening frame for a story about us."
  },
  {
    "id": "photo-extra-20",
    "prompt": "Find a shared picture with an object that has its own backstory."
  },
  {
    "id": "photo-extra-21",
    "prompt": "Choose a photo that reminds you how we handled a change of plans."
  },
  {
    "id": "photo-extra-22",
    "prompt": "Pick a picture that captures a kind thing one of us almost forgot to mention."
  },
  {
    "id": "photo-extra-23",
    "prompt": "Choose a photo that would make a good postcard from an ordinary day."
  },
  {
    "id": "photo-extra-24",
    "prompt": "Find a photo where the weather became part of the memory."
  },
  {
    "id": "photo-extra-25",
    "prompt": "Pick a shared picture that feels calmer now than it did when it was taken."
  },
  {
    "id": "photo-extra-26",
    "prompt": "Choose a photo from a small celebration. What were you proud of?"
  },
  {
    "id": "photo-extra-27",
    "prompt": "Find a picture that holds a sound you can still remember."
  },
  {
    "id": "photo-extra-28",
    "prompt": "Choose a photo where you can see a favorite way your partner looks at the world."
  },
  {
    "id": "photo-extra-29",
    "prompt": "Pick a picture of a place that feels different because you went there together."
  },
  {
    "id": "photo-extra-30",
    "prompt": "Choose a photo that deserves a caption from future-us."
  },
  {
    "id": "photo-extra-31",
    "prompt": "Find a picture of a simple moment you would happily make room for again."
  },
  {
    "id": "photo-extra-32",
    "prompt": "Choose a photo that shows a detail you appreciate more now than you did then."
  }
]
```

### `EXTRA_BLUFF_TOPICS` (39 entries)

```json
[
  {
    "id": "bluff-extra-1",
    "prompt": "Things we would pack for a picnic"
  },
  {
    "id": "bluff-extra-2",
    "prompt": "Places for a free date"
  },
  {
    "id": "bluff-extra-3",
    "prompt": "Animals that would make terrible roommates"
  },
  {
    "id": "bluff-extra-4",
    "prompt": "Things that belong in a blanket fort"
  },
  {
    "id": "bluff-extra-5",
    "prompt": "Songs with love in the title"
  },
  {
    "id": "bluff-extra-6",
    "prompt": "Foods we could cook together"
  },
  {
    "id": "bluff-extra-7",
    "prompt": "Things we would put in a time capsule"
  },
  {
    "id": "bluff-extra-8",
    "prompt": "Fictional places we could visit"
  },
  {
    "id": "bluff-extra-9",
    "prompt": "Ways to spend a rainy afternoon"
  },
  {
    "id": "bluff-extra-10",
    "prompt": "Things that make a home cozy"
  },
  {
    "id": "bluff-extra-11",
    "prompt": "Ridiculous names for a pet"
  },
  {
    "id": "bluff-extra-12",
    "prompt": "Things we could grow in a garden"
  },
  {
    "id": "bluff-extra-13",
    "prompt": "Reasons to celebrate an ordinary Tuesday"
  },
  {
    "id": "bluff-extra-14",
    "prompt": "Things to spot on a neighborhood walk"
  },
  {
    "id": "bluff-extra-15",
    "prompt": "Ideas for a tiny adventure"
  },
  {
    "id": "bluff-extra-16",
    "prompt": "Things to bring on a road trip"
  },
  {
    "id": "bluff-extra-17",
    "prompt": "Jobs on our imaginary spaceship"
  },
  {
    "id": "bluff-extra-18",
    "prompt": "Desserts worth sharing"
  },
  {
    "id": "bluff-extra-19",
    "prompt": "Things that would ruin a romantic movie scene"
  },
  {
    "id": "bluff-extra-20",
    "prompt": "Objects in our imaginary couple museum"
  },
  {
    "id": "bluff-extra-21",
    "prompt": "Things we would put in a tiny emergency comfort kit"
  },
  {
    "id": "bluff-extra-22",
    "prompt": "Jobs for a very polite dragon"
  },
  {
    "id": "bluff-extra-23",
    "prompt": "Reasons a neighborhood walk might become legendary"
  },
  {
    "id": "bluff-extra-24",
    "prompt": "Things we would name a boat that never leaves the lake"
  },
  {
    "id": "bluff-extra-25",
    "prompt": "Invented holidays worth celebrating in the kitchen"
  },
  {
    "id": "bluff-extra-26",
    "prompt": "Objects that could be a surprisingly good date planner"
  },
  {
    "id": "bluff-extra-27",
    "prompt": "Things we would bring to a picnic on another planet"
  },
  {
    "id": "bluff-extra-28",
    "prompt": "Awards for ordinary acts of teamwork"
  },
  {
    "id": "bluff-extra-29",
    "prompt": "Places to hide from a very boring robot"
  },
  {
    "id": "bluff-extra-30",
    "prompt": "Things that make a room feel welcoming"
  },
  {
    "id": "bluff-extra-31",
    "prompt": "Tiny problems that deserve an unnecessarily grand solution"
  },
  {
    "id": "bluff-extra-32",
    "prompt": "Names for a café run by our future selves"
  },
  {
    "id": "bluff-extra-33",
    "prompt": "Things a time traveler would misunderstand about our home"
  },
  {
    "id": "bluff-extra-34",
    "prompt": "Reasons to take the scenic route"
  },
  {
    "id": "bluff-extra-35",
    "prompt": "Items for a museum dedicated to good timing"
  },
  {
    "id": "bluff-extra-36",
    "prompt": "Things to do during a five-minute surprise holiday"
  },
  {
    "id": "bluff-extra-37",
    "prompt": "Objects that belong in a pocket-sized adventure"
  },
  {
    "id": "bluff-extra-38",
    "prompt": "Things we could teach a friendly alien about comfort"
  },
  {
    "id": "bluff-extra-39",
    "prompt": "Ideas for celebrating a plan that changed for the better"
  }
]
```


## Authored activity prompt variations

Source: `src/features/session/activityPromptExpansion.js`.

### `ACTIVITY_PROMPT_EXPANSION` (63 entries)

```json
{
  "comfort-menu": [
    "You have had a disappointing day. Would you like company, a distraction, practical help, or something else?",
    "What small comfort from your childhood would you like to share with me?",
    "How could we make waiting for difficult news a little gentler together?",
    "Describe your ideal welcome after a tiring journey, from the door to the first drink.",
    "When plans fall through, what helps you feel that the evening is still ours?",
    "What does useful comfort look like when you are excited but nervous about something new?"
  ],
  "small-mercies": [
    "Which moment this week became easier because you knew I was in your corner?",
    "What did I remember recently that made you feel listened to?",
    "Name a small kindness we could offer each other on busy days without adding another task.",
    "What is an everyday favor between us that deserves a better thank-you?",
    "Which of our differences has quietly helped you lately?",
    "What is a kind thing your partner does for other people that you admire?"
  ],
  "weather-report": [
    "Give your energy, patience, and hope their own weather forecasts for tonight.",
    "What is one cloud you would like me to sit beside without trying to move it?",
    "Which feeling surprised you today like an unexpected change in the weather?",
    "Describe our week as a landscape, including one comfortable place to rest.",
    "What would a gentle change of pace look like for tomorrow?",
    "If your mood had a weather advisory, what would you want me to know before coming closer?"
  ],
  "receipts": [
    "Find a shared photo you nearly deleted. What makes it worth keeping now?",
    "Choose a picture from a journey. What happened on the way there?",
    "Which photo captures a version of us you would like to thank?",
    "Pick a picture with food in it. What else was happening at that table?",
    "Find a photo where one small background detail tells the real story.",
    "Choose a picture of somewhere ordinary. How did that place become part of us?"
  ],
  "future-artifact": [
    "What everyday object would prove to future archaeologists that we were a very good team?",
    "Design a tiny keepsake for a milestone we have not reached yet.",
    "Which worn-out object from our lives deserves to be repaired and kept?",
    "Imagine a receipt from our ideal future weekend. What would be listed on it?",
    "What note should we attach to a treasured object so its story is not forgotten?",
    "If our future home had a drawer for this chapter, what would go inside first?"
  ],
  "translation": [
    "When you say you are fine but still want company, how could I recognize the invitation?",
    "What does making room for you look like in an ordinary conversation?",
    "How do you show that you are proud of someone when a big speech feels awkward?",
    "What little action from me means I remembered you while we were apart?",
    "Finish this translation: when I ask for a quiet evening, I am really hoping for...",
    "Which kind of check-in feels caring to you without needing an immediate reply?"
  ],
  "director-commentary": [
    "Narrate our first ordinary errand together as if it secretly changed the whole film.",
    "Choose a shared mishap and explain which scene the editor should absolutely keep.",
    "What would the costume designer notice about a favorite day we spent together?",
    "Describe a quiet moment between us using only what the audience could see and hear.",
    "Give a deleted scene from our week a title and explain why it deserves to return.",
    "If our next chapter opened with one shot, where would the camera find us?"
  ],
  "growth-ring": [
    "What have you become more comfortable asking me for since we first met?",
    "Which small adjustment has helped us understand each other better?",
    "What would you tell an earlier version of us about taking things at our own pace?",
    "Name a mistake that taught us something useful without becoming our whole story.",
    "What is a shared strength we have built through ordinary repetition?",
    "Which difference between us do you understand with more kindness now?"
  ],
  "anchor-memory": [
    "Recall a time when we did not have a plan but still felt okay together.",
    "Which shared memory makes you feel most like yourself?",
    "Remember a moment when we laughed after something went wrong. What broke the tension?",
    "Describe a familiar route that carries a good memory of us.",
    "What is one sentence from a past conversation you still carry with you?",
    "Choose a peaceful memory and describe where each of us was sitting or standing."
  ],
  "gratitude-snapshot": [
    "Describe a small detail in your current view that your partner would probably appreciate.",
    "If you framed one moment from today as a thank-you, what would the caption say?",
    "Choose a color around you and connect it to something you appreciate about us.",
    "Describe an empty space nearby where you wish your partner could sit for a minute.",
    "What unnoticed corner of your day would you like to show me, and why?",
    "Imagine a before-and-after picture of a day your partner made better. What changes?"
  ],
  "cursed-date-12": [
    "Plan a charming date in a laundromat while every dryer is occupied.",
    "Build a date around a bus ride, a shared umbrella, and absolutely no sense of direction.",
    "Our reservation is accidentally at a garden center. Make this the date of the year.",
    "Plan an elegant anniversary using only items from a convenience-store clearance shelf.",
    "Design a date for two people wearing fancy clothes in a very unfancy place.",
    "We have one bench, two snacks, and a town neither of us knows. What happens next?"
  ],
  "yelp-review": [
    "Review your partner as a hotel, including the breakfast service and one wonderfully specific amenity.",
    "Give our shared sense of direction a generous review that somehow remains honest.",
    "Review an imaginary business that sells the kind of hugs we like.",
    "Write a customer review of our ability to choose something to watch.",
    "Review your partner as an emergency snack-delivery service during a very long day.",
    "Describe our inside jokes as a tourist attraction with confusing opening hours."
  ],
  "lore-drop": [
    "Explain why one of our usual phrases is actually the password to an enchanted city.",
    "Give a favorite shared meal a heroic origin involving a terrible misunderstanding.",
    "Invent the ancient rivalry between two objects in our imaginary home.",
    "Tell the legend of the first time we successfully chose what to watch.",
    "Explain an ordinary shared habit as if you are a historian from a thousand years in the future.",
    "Which tiny event from our week would a traveling storyteller exaggerate beyond recognition?"
  ],
  "two-truths-one-dream": [
    "Offer two real things you would pack for a trip and one wildly impractical dream item. Let me guess.",
    "Name two skills you have tried and one you only wish you had. Which is the dream?",
    "Share two true things about your ideal day and one invented detail for me to spot.",
    "Give me two real childhood ambitions and one career your younger self never considered.",
    "Describe two real gifts you have received and one dream gift. Let your partner find it.",
    "Share two genuine places on your wish list and one imaginary destination. Which one did you invent?"
  ],
  "alternate-job": [
    "What would your partner do at a hotel for mythical creatures, and who would be their favorite guest?",
    "Assign your partner a role in a museum where all the exhibits have escaped.",
    "Which highly specific problem would make someone call your partner as the world expert?",
    "Invent a tiny shop your partner could run brilliantly, including its most popular item.",
    "Give your partner a behind-the-scenes job on the film of our lives.",
    "If we ran a radio station for one day, what would each of our shows be called?"
  ],
  "apocalypse-role": [
    "We are snowed in at a library. Who organizes survival, and who starts the book club?",
    "The robots have taken every job except two. Invent the roles we save for ourselves.",
    "We must turn an abandoned cinema into a home. What does each of us tackle first?",
    "The town has lost the ability to make decisions. Which tiny decision do we each take charge of?",
    "We have to lead a caravan of very dramatic cats. Divide the responsibilities.",
    "Our island needs one useful invention and one morale-boosting luxury. Who makes which?"
  ],
  "pet-peeve-love-letter": [
    "Write a tender apology to an object caught in the middle of one of our harmless disagreements.",
    "Describe a lovable quirk of mine as a feature in an extremely expensive brochure.",
    "Give one of our recurring tiny debates a ceremonial opening statement.",
    "Write a love note to the way we are both a little inconvenient sometimes.",
    "Nominate one harmless habit for a lifetime achievement award and read the citation.",
    "Turn a small difference in our routines into an affectionate two-line poem."
  ],
  "wikipedia-us": [
    "Write the Early History section of our encyclopedia entry using three very serious facts.",
    "What belongs in the Cultural Impact section about our influence on snack consumption?",
    "Invent a footnote explaining one phrase that outsiders never understand.",
    "Write the Geography section describing our most frequently visited places.",
    "Give a shared adventure a historical name and a one-sentence summary.",
    "What would the References section cite as evidence that we make a good team?"
  ],
  "theme-song": [
    "Choose a theme for the moment we finally settle on dinner after discussing every possible option.",
    "What instrument would represent each of us in a duet about our week?",
    "Write the chorus of a theme song for our least glamorous shared chore.",
    "Pick a song for the walk home after a really good date. What part would we sing?",
    "Our relationship becomes a cooking show. Describe its opening theme.",
    "Choose an unexpectedly dramatic song for a very small victory we recently shared."
  ],
  "villain-origin": [
    "Your partner becomes a villain after a disappointing sandwich. What is their first decree?",
    "Design our villain getaway vehicle with room for one unnecessary comfort.",
    "What would your partner demand in exchange for returning all the missing teaspoons?",
    "Invent a hero whose only power can defeat our most ridiculous villain plan.",
    "Write the apology our villain duo sends after accidentally improving the town.",
    "What is the one wholesome hobby our villain characters refuse to give up?"
  ],
  "replay-favorite-kiss": [
    "What do you remember about the place around a kiss that mattered to you?",
    "Describe the anticipation before an affectionate moment you still smile about.",
    "Which ordinary hello would you turn into an unhurried reunion?",
    "What song, sound, or bit of weather belongs in the background of a kiss you remember?",
    "Imagine recreating a sweet moment with none of the original scenery. What would still matter?",
    "What would your ideal goodnight kiss say without using any words?"
  ],
  "wanted-list": [
    "What kind of invitation tells you that I am choosing your company rather than just filling time?",
    "When do you most enjoy being asked for your opinion?",
    "What detail do you love it when I remember without being reminded?",
    "How would you like me to celebrate an achievement that feels small to everyone else?",
    "What makes a message feel personal to you rather than just a routine check-in?",
    "Describe a moment when your partner made room for your interests, even if they were not their own."
  ],
  "slow-morning": [
    "We wake up somewhere unfamiliar with no obligations. What is the first thing we explore?",
    "Describe a slow morning when one of us wants quiet and the other wants to chat.",
    "Plan a relaxed breakfast using three things already in your kitchen.",
    "Imagine our ideal winter morning. What keeps us from rushing?",
    "What small preparation tonight could give us a gentler morning tomorrow?",
    "Write a postcard from a lazy morning we might share ten years from now."
  ],
  "confidence-fit": [
    "Choose an imaginary outfit for your partner to wear while accepting an award they deserve.",
    "Which piece of clothing carries a particularly good memory for you?",
    "What would you wear on a date where feeling like yourself mattered more than dressing up?",
    "Describe a tiny getting-ready ritual that helps your confidence arrive.",
    "If we each picked one accessory for the other, what would we choose and why?",
    "What compliment about your style would feel especially good to hear?"
  ],
  "whisper-line": [
    "What would you quietly say to your partner just before they do something brave?",
    "Write a whispered compliment that mentions no part of how your partner looks.",
    "We are pretending to be strangers at a party. What is your first quiet line to me?",
    "What one-sentence invitation would make an ordinary evening feel like a secret date?",
    "Choose a line for the moment we sneak away from a noisy gathering to get some air.",
    "What could you whisper during a dull errand that would make your partner grin?"
  ],
  "scent-memory": [
    "Which outdoor smell brings back a place you would like to visit with me?",
    "Describe the imaginary fragrance of the first chapter of our relationship.",
    "What smell would you hope to notice first when arriving at our ideal weekend getaway?",
    "Choose a familiar scent and tell me a story about it that I might not know.",
    "If a shared meal had a scent-based postcard, what would it remind us of?",
    "What three scents would make a place feel like home to you?"
  ],
  "favorite-way-held": [
    "What kind of closeness would feel welcome after a day full of people?",
    "Describe a comfortable way to sit together while doing completely different things.",
    "How could we make a hug feel like a question you are free to answer?",
    "What is the difference between the comfort you want before a challenge and after it?",
    "Imagine a chilly evening outside. What small affectionate gesture sounds nicest?",
    "What should I know about when you prefer company nearby without being touched?"
  ],
  "look-you-love": [
    "Describe the expression your partner makes when they are trying not to spoil a surprise.",
    "What look tells you your partner has just had a very good idea?",
    "Which expression of yours do you think I would recognize from across a busy room?",
    "What does your partner look like when they feel completely at ease?",
    "Describe the face your partner makes when a favorite meal arrives.",
    "What expression would you put on a tiny portrait of your partner, and why?"
  ],
  "secret-admiration": [
    "What is a way your partner treats people that makes you quietly proud?",
    "Name a strength in your partner that they tend to underestimate.",
    "What do you admire about how your partner approaches something they are still learning?",
    "Which small act of courage have you noticed in your partner lately?",
    "What is something your partner cares about that has helped you see it differently?",
    "Finish this sentence: I hope you know how much I admire the way you..."
  ],
  "rewind-touch": [
    "Which ordinary moment would you like to mark with a small affectionate gesture?",
    "Describe a brief touch that helped you feel less alone in a crowded place.",
    "What small greeting could we make our own without needing a big occasion?",
    "What is a tiny gesture you would choose for wishing your partner good luck?",
    "Recall a time when sitting close was more comforting than finding the right words.",
    "Imagine a quiet reunion at a station. What is the first gentle gesture you would offer?"
  ],
  "postcard-next-year": [
    "Write two sentences to us one year from now about something ordinary you hope we still enjoy.",
    "Leave our future selves a question about a small hope you have for the coming year.",
    "Tell next-year us what makes this chapter worth remembering, even if life changes.",
    "Write a postcard to our future selves describing a tradition you hope we have started.",
    "What should us-a-year-from-now remember about how we look after each other today?",
    "Leave a two-sentence prediction about a tiny adventure we might have before this note opens.",
    "Write to our future selves about something we are learning to do together right now.",
    "Tell next-year us one thing you hope they have made more time for.",
    "Describe a little pleasure from today that you hope still exists in our lives in twelve months.",
    "Leave future-us a gentle reminder about taking life at our own pace.",
    "Write a two-sentence toast for the day we read this note together a year from now."
  ],
  "map-pin-wish": [
    "Imagine a pin on a map of your hometown. Where would you take me first, and why?",
    "Choose a place within a short walk where you would like a tiny date together.",
    "Think of a place we have never visited. Give three clues so I can guess your choice.",
    "Where would you place a map pin for a day when we both need a little quiet?",
    "Pick a place from your childhood you would like me to understand through your eyes.",
    "Choose a spot for a future picnic and describe what we would see from our blanket.",
    "Which place on our shared map deserves another visit for a completely different reason?",
    "Imagine a pin labeled No plans needed. Where is it, and what do we do there?",
    "Pick a meeting point halfway between our imaginary dream destinations. Describe the compromise.",
    "What place would you choose for watching the sun come up together?",
    "Place an imaginary pin somewhere ordinary that could become special with the right company."
  ],
  "house-rules": [
    "Invent a house rule for rainy Sundays that protects our right to be wonderfully unproductive.",
    "Create a ridiculous rule about what happens when someone finishes the last snack.",
    "Our future house has a ceremonial entrance greeting. What is the rule?",
    "Write a house rule that makes doing an annoying chore slightly more amusing.",
    "What is the official policy for adopting a very ugly but lovable decorative object?",
    "Invent a rule for choosing music when our imaginary kitchen becomes a dance floor.",
    "Our house needs a constitution for blanket ownership. Write its first article.",
    "Create a house rule that allows a spontaneous tiny celebration on an ordinary day.",
    "What harmless behavior earns the title of Household Hero for the evening?",
    "Write the rule posted beside a secret cupboard full of emergency treats.",
    "Invent a house rule our guests would find baffling but we would understand immediately."
  ],
  "unsent-draft": [
    "What small compliment have you thought about giving me but not found the moment for?",
    "Write the message you would send if you knew you did not have to phrase it perfectly.",
    "What funny observation from your day did you nearly send me?",
    "Share a question you have been meaning to ask me, with no pressure to answer tonight.",
    "What is a tiny invitation you almost made because it felt too ordinary to mention?",
    "Write a message that begins: There is a little thing I wanted to tell you...",
    "What happy news would you like to have interrupted my day with?",
    "Share an appreciation that would have made a past conversation feel more complete.",
    "What would you text me from the queue at a shop if the goal were simply to make me smile?",
    "Write a kind message to us from the version of you who sometimes overthinks sending it.",
    "What ordinary part of today deserved a quick thinking-of-you message?"
  ],
  "shared-seed": [
    "Imagine planting one tiny intention for us this week. What would help it grow?",
    "Our relationship has a little windowsill garden. Which habit gets its own pot?",
    "Choose a seed of an idea we could each spend five minutes nurturing.",
    "What would we name a plant that grows whenever we make time to listen?",
    "Which small shared effort deserves patient watering rather than instant results?",
    "Design an imaginary garden bed for the things we want more of in our evenings.",
    "What is one tiny action each of us could take to support the same hope?",
    "Pick a gardening metaphor for a habit we would like to care for more gently.",
    "What is already growing between us that we sometimes forget to notice?",
    "Imagine our first little harvest from a week of kindness. What do we gather?",
    "What would a sign beside our shared seed remind us on a day when progress feels slow?"
  ],
  "build-a-cult": [
    "Invent a silly secret society devoted to our favorite snack. Give it a greeting and a hat.",
    "Our most ordinary shared habit becomes a club. What is the very low-stakes initiation?",
    "Design the uniform for an organization dedicated to staying in on Friday nights.",
    "Write three absurd commandments for the Society of One More Episode.",
    "Our imaginary club has an annual festival. What harmless nonsense happens there?",
    "Invent a secret handshake for people who share our most specific enthusiasm.",
    "What ridiculously grand title would each of us hold in a club of exactly two?",
    "Create a recruitment poster for our imaginary order of excellent snack decisions.",
    "Our shared quirk needs a crest, a motto, and an official beverage. Choose all three.",
    "Invent a club tradition that turns one boring weekly task into a tiny ceremony.",
    "What completely optional vow would members of our very unserious society make?"
  ],
  "conspiracy-us": [
    "Make the case that a tiny coincidence from our week was arranged by romantic pigeons.",
    "Explain why our matching snack cravings are evidence of a completely harmless secret plot.",
    "Which ordinary object is obviously working behind the scenes to help our relationship?",
    "Invent a conspiracy connecting three unrelated details from the day we met.",
    "Prove, using terrible logic, that our favorite song has been following us on purpose.",
    "What would our imaginary detective board suggest about why we keep choosing the same dinner?",
    "Explain how a minor travel delay was secretly part of an elaborate meet-cute operation.",
    "Our pets or houseplants are running a matchmaking agency. What is your evidence?",
    "Choose an inside joke and explain why it must be a coded message from future-us.",
    "What suspicious pattern connects our best ordinary evenings?",
    "Invent the least believable explanation for why we make such a good team."
  ],
  "bad-advice": [
    "Give terrible advice for choosing dinner when both of us say we do not mind.",
    "Advise an imaginary couple who cannot agree on the temperature of a room. Be spectacularly unhelpful.",
    "What is the worst possible way to prepare for a relaxed weekend?",
    "Give me terrible advice for packing a bag for one night away.",
    "Explain the least efficient way we could decide what to watch together.",
    "Advise us on becoming morning people using only obviously ridiculous suggestions.",
    "What completely impractical advice would you give someone planning a surprise picnic?",
    "Solve the imaginary problem of having too many snacks in the worst possible way.",
    "Offer an absurd productivity tip for a couple who would rather take a nap.",
    "Give the worst possible advice for keeping a very small plant alive in an imaginary house.",
    "Invent a useless relationship tip from a self-help book written by a confused raccoon."
  ],
  "nudge-wars": [
    "Imagine leaving a tiny rubber duck on my board. What encouraging message comes with it?",
    "Choose an imaginary surprise to make my next boring task more entertaining.",
    "Design a harmless board-side prank with a reveal that would make us both laugh.",
    "Invent a tiny good-luck mascot I could imagine beside my next roll.",
    "Leave an imaginary disco ball somewhere unexpected and explain what we are celebrating.",
    "Choose a board-side snack offering and write its overly dramatic delivery note.",
    "What miniature sign would you leave to welcome me back to our little world?",
    "Invent an imaginary cactus with a surprisingly affectionate message attached.",
    "Leave me a pretend clue for finding a very small treasure. What is the treasure?",
    "Design the least intimidating challenge you could leave beside my piece.",
    "What imaginary surprise would say I know exactly what kind of day you have had?"
  ],
  "sound-capsule": [
    "Describe seven seconds of sound that would transport me to a place you love.",
    "Write a tiny soundscape for our perfect rainy evening, using three familiar noises.",
    "If you left me a sound from your childhood, what would I hear and why?",
    "Describe the sound of your day at its happiest point.",
    "Write out the noises our imaginary café makes just before opening.",
    "Choose one sound that means home to you and tell me the memory behind it.",
    "Describe a seven-second audio postcard from a trip we have not taken yet.",
    "What would the soundtrack to our shared laugh sound like without using music?",
    "Build a tiny sound capsule from a familiar voice, a background noise, and a moment of quiet.",
    "Describe a sound I would recognize immediately even if I could not see you.",
    "Imagine leaving a gentle goodnight sound on the board. What would it be?"
  ],
  "flirt-resume": [
    "Write the opening line of your application for the position of My Favorite Distraction.",
    "List three very specific qualifications for planning a date with me.",
    "Describe your signature flirting move as an overly formal professional skill.",
    "What would a reference from our best date say about your charm?",
    "Write a cover letter of two sentences explaining why I should hold your hand tonight.",
    "Your flirt resume needs a special achievement. Which sweet moment goes on it?",
    "Invent a charming job title for the way you make me laugh.",
    "What is one flirting skill you would like to practice on our next date?",
    "Write a personal statement that begins: I bring enthusiasm, excellent company, and...",
    "What would your partner put in the Strengths section of your flirt resume?",
    "Pitch yourself as a companion for an extremely ordinary errand that could become a date."
  ],
  "what-miss-today": [
    "What is one tiny part of sharing a room with me that you would welcome right now?",
    "Describe an ordinary sound of mine that you miss hearing nearby.",
    "What shared errand would you happily do today just for the company?",
    "Which little moment from your day would have been nicer if we had experienced it side by side?",
    "What detail of an unhurried evening together sounds especially good today?",
    "Imagine I could join you for ten minutes. Which ten minutes would you choose?",
    "What familiar greeting do you most look forward to when we next meet?",
    "Which routine feels most different when we are not doing it together?",
    "What is one thing you would point out to me if I were sitting beside you now?",
    "What small shared pleasure would you like us to make time for soon?",
    "Describe the place you would save for me next to you today."
  ],
  "date-that-never-ends": [
    "Our date begins at sunrise with no schedule. Describe the first three turns we take.",
    "Imagine a date where we can stay in each place until we are truly ready to leave. Where do we linger?",
    "Design a day together that moves from a busy place to somewhere peaceful without rushing.",
    "Write the middle of a date when we forget to check the time because the conversation is that good.",
    "We have a whole rainy day and nowhere to report back to. Tell the story of our date.",
    "Plan a date guided entirely by whatever smells delicious next.",
    "Our date can include one familiar place and one new place. How do they connect?",
    "Describe a wandering date in a city where neither of us knows the streets.",
    "Imagine a date with no purchases, no appointments, and a very comfortable pace.",
    "What would make us decide to keep an ordinary afternoon together going into the evening?",
    "Write the final scene of a date that gently becomes the next morning over breakfast."
  ],
  "after-hours-tile": [
    "Describe the kind of quiet company you would welcome at the end of tonight.",
    "What small detail in your face or posture would tell me how your evening has felt?",
    "Write an after-hours note that would make an ordinary room feel a little warmer.",
    "Imagine we are the last two people awake in a sleepy house. What do we talk about?",
    "What would your ideal last ten minutes together before sleep look like?",
    "Describe a favorite late-evening light and the scene you would share beneath it.",
    "What gentle question would you like to hear when the day is finally done?",
    "Choose one small comfort for an imaginary midnight kitchen visit together.",
    "Write a quiet invitation to sit beside you with no need to entertain each other.",
    "What part of yourself do you find easier to share when the evening slows down?",
    "Imagine a peaceful late-night walk together. What do we notice that daytime hides?"
  ],
  "landing-lights": [
    "Choose one thing from today to set down before we spend a few quiet minutes together.",
    "What short welcome would help your mind arrive here after a busy day?",
    "Design a two-minute landing ritual for evenings when neither of us has much energy.",
    "What should our imaginary home beacon say when one of us has had a difficult day?",
    "Name one small good thing we can bring from today into tomorrow.",
    "What kind of check-in would feel like a soft landing rather than another obligation?",
    "Write a one-sentence all-clear message for the end of a long day.",
    "Choose a sound, a drink, and a comfortable place for our end-of-day landing.",
    "What would you like us to leave outside the door of this evening for a little while?",
    "Imagine meeting at our home tile after separate adventures. What do you tell me first?",
    "What simple goodnight ritual could we keep even when our schedules do not match?"
  ],
  "rose-thorn-seed": [
    "Share one small win, one lingering worry, and one gentle intention for tomorrow.",
    "Name one moment you enjoyed, one that took effort, and one thing you would like to try together.",
    "Look back on our week: what felt warm, what felt tangled, and what deserves more room to grow?",
    "Offer one appreciation, one thing you need patience with, and one hope for our next evening.",
    "Describe a bright spot in your routine, a rough edge, and a tiny change that might help.",
    "Share one surprise you liked, one disappointment, and one possibility you are curious about.",
    "What should we celebrate, what could use care, and what would you like us to make time for?",
    "Name something that made you laugh, something that tired you, and something you are looking forward to.",
    "Give this chapter of us a rose, a thorn, and a seed using one sentence for each.",
    "Share one thing to keep doing, one to approach more gently, and one small experiment for us.",
    "What nourished you today, what drained you, and what might restore a little energy tomorrow?"
  ],
  "ordinary-treasure": [
    "Which everyday sound from a shared day would you put in a tiny treasure box?",
    "Recall a meal that mattered because of the company rather than the food.",
    "What unremarkable place became quietly special because we spent time there?",
    "Name an ordinary object that carries more of our story than anyone else would guess.",
    "Which small part of our routine would you miss if it disappeared?",
    "Describe a time when doing almost nothing together felt like exactly enough.",
    "What five-minute memory of us deserves a frame?",
    "Which ordinary journey would you happily take together again?",
    "What is a little kindness between us that has become so familiar you almost overlook it?",
    "Choose a shared moment with no special occasion and tell me why you kept it.",
    "What detail from today might become a treasure if we remember to notice it?"
  ],
  "invisible-backpack": [
    "Which unfinished thought has been taking up more space than it deserves lately?",
    "What is one responsibility you would like me to understand better without needing me to fix it?",
    "When your mind feels full, what kind of company makes room to breathe?",
    "Name one small decision that feels tiring right now and the support you would welcome.",
    "What is something you have been managing that has gone mostly unnoticed?",
    "If we could put one worry on a shelf until tomorrow, which would you choose?",
    "What would taking one thing off your mental checklist look like this week?",
    "Which expectation would you like permission to hold a little more loosely?",
    "What is a kind question I could ask when you seem to be carrying a lot?",
    "Describe one way we can share the weight of an ordinary busy day.",
    "What would feeling ten percent less stretched look like for you tonight?"
  ],
  "gentle-signal": [
    "Choose a tiny phrase that means I have room to listen if you want company.",
    "Invent a message for I need a pause, and I still care about this conversation.",
    "What low-pressure question could invite us to reconnect after a distracted day?",
    "Design a small signal for asking whether now is a good time to talk.",
    "Choose a gesture that could mean thank you for understanding without interrupting the moment.",
    "What could we say when we want closeness but do not know what kind yet?",
    "Invent a lighthearted signal for I am getting overwhelmed; can we slow down?",
    "What brief message would reassure you that a quiet reply is not a lack of affection?",
    "Create a phrase for I would love to share something good when you have a minute.",
    "What gentle opening could help us return to a conversation we left unfinished?",
    "Choose a small check-in that leaves room for either yes, later, or not today."
  ],
  "five-minute-tradition": [
    "Design a five-minute reunion ritual for days when we have been in different places.",
    "Invent a tiny weekly celebration that requires no purchases or preparation.",
    "What five-minute tradition could turn the end of a chore into a moment together?",
    "Create a short rainy-day ritual with a name that makes us both smile.",
    "Design a tradition we can share by message when our schedules do not overlap.",
    "What could we do for five minutes before a busy weekend to feel like a team?",
    "Invent a tiny ritual for noticing one good thing about our ordinary surroundings.",
    "Create a five-minute tradition built around a song we both enjoy.",
    "What short routine could make a Sunday evening feel a little more welcoming?",
    "Design a five-minute adventure that starts at the nearest doorway.",
    "Invent a tradition with a smaller version for days when we have only one minute."
  ],
  "museum-of-us": [
    "Design a visiting exhibition about a place we both love, using three objects you would borrow.",
    "Which shared moment deserves an entire room in the Museum of Us?",
    "Write the first lines of the audio guide for the exhibit about how we met.",
    "Describe an exhibit that only the two of us would understand.",
    "Our museum has a room for plans that went wrong. What is its most beloved exhibit?",
    "Choose a sound for an interactive exhibit about our everyday life.",
    "Write a curator note for an object we used until it nearly fell apart.",
    "What belongs in the museum gift shop that visitors would find puzzling but we would love?",
    "Design a temporary exhibition about our funniest shared habit.",
    "Write a museum label for a place we cannot physically bring into the collection.",
    "What would you put in a small display called The Beginning of This Chapter?"
  ],
  "wrong-answers-only": [
    "Why do we take so long to choose dinner? Wrong answers only.",
    "What is the secret purpose of our most ordinary shared routine? Be completely incorrect.",
    "Explain why we make each other laugh using the least plausible scientific theory.",
    "Where are we going on our next date? Give the most confidently wrong answer.",
    "What are we actually doing when we say we are having a quiet night in?",
    "Why does one of us always need a snack? Invent a ridiculous explanation.",
    "Explain how we first met as if every important detail had been misheard.",
    "What is the true meaning of our favorite inside joke? Answers must be spectacularly wrong.",
    "Why are we so qualified to run an imaginary tiny kingdom? Give terrible evidence.",
    "What is our couple superpower? Invent the least useful possible option.",
    "Explain why an ordinary household object is obviously our relationship coach."
  ],
  "couple-mascot": [
    "Invent a mascot for our rainy-day plans, including its name and most impractical accessory.",
    "Our mascot needs a rival who is still very lovable. Describe them both.",
    "What would a tiny creature representing our shared sense of humor look like?",
    "Design the mascot of our imaginary kitchen and its signature catchphrase.",
    "Create a mascot for our ability to get through a long week together.",
    "Our mascot has one completely useless magical power. What is it?",
    "Write the first paragraph of our mascot biography, including its suspicious origin.",
    "What advice would a mascot based on our best shared habit give us tonight?",
    "Choose an animal, an outfit, and a favorite snack for our weekend-adventure mascot.",
    "Our mascot is applying for a job. What does its reference from us say?",
    "Design an emblem featuring our mascot that we would put on an imaginary club jacket."
  ],
  "tiny-shark-tank": [
    "Pitch an unnecessary gadget that would settle our imaginary blanket disputes.",
    "Invent a product that improves choosing dinner by a very questionable amount.",
    "Sell us a subscription box for our most specific shared interest.",
    "Pitch a tiny service that makes a boring errand slightly more romantic.",
    "Invent a ridiculous app for people who share our sense of humor. Give the sales pitch.",
    "Our inside joke becomes a product. What is it, and why would exactly two people buy it?",
    "Pitch an invention that solves a problem we only encounter on lazy Sundays.",
    "Sell us an extremely overengineered way to leave each other a nice note.",
    "Invent a date-planning device with one brilliant feature and one obvious flaw.",
    "Pitch a travel accessory designed specifically for the two of us.",
    "Our imaginary company needs a flagship product for cozy evenings. Convince your partner to invest."
  ],
  "plot-twist": [
    "Retell a shared journey with one invented passenger. Can your partner spot the addition?",
    "Describe a real meal together but secretly change one dramatic detail.",
    "Retell an ordinary errand as an adventure with one fake obstacle for your partner to identify.",
    "Choose a memory and replace one object with an absurdly expensive version. What changed?",
    "Tell a real story from our early days but sneak in one impossible coincidence.",
    "Describe a shared celebration with one convincing but invented surprise.",
    "Retell a small mishap while adding one imaginary heroic rescue.",
    "Describe a real place we have visited with one extra room that never existed.",
    "Tell the story of a good evening while changing one line of dialogue. Can I guess which?",
    "Give a shared memory a different ending and let your partner find where reality changed.",
    "Retell an inside-joke origin with one fake witness. Let your partner investigate."
  ],
  "soundtrack-shuffle": [
    "Choose a song for getting ready, one for the journey, and one for the ride home from a date.",
    "Build a three-song soundtrack for a rainy afternoon that gradually gets cozier.",
    "Pick songs for our imaginary cooking-show opening, kitchen disaster, and happy ending.",
    "Choose one song each for our past, our present, and a future adventure.",
    "Make a three-track playlist for surviving an ordinary chore together with style.",
    "Pick a song to make us laugh, a song to help us slow down, and a song for a goodnight.",
    "Choose the soundtrack for a tiny road trip: leaving, getting lost, and finding something lovely.",
    "Build the three-song score for our relationship as a wonderfully low-budget film.",
    "Pick songs for a quiet morning, a spontaneous afternoon, and a long conversation after dark.",
    "Choose a track for each of us and a third that sounds like us together.",
    "Make a three-song soundtrack for our imaginary home: the doorway, the kitchen, and the sofa."
  ],
  "emoji-forecast": [
    "Predict our ideal weekend using five emoji, then explain the one your partner is least likely to guess.",
    "Describe a recent shared adventure using five emoji with no words until your partner guesses.",
    "Give tomorrow a five-emoji forecast with one hopeful surprise in it.",
    "Tell the story of our first meeting in five emoji, then decode the strangest choice.",
    "Describe the date you would like next using five emoji and one very unhelpful clue.",
    "Make a five-emoji weather report for our imaginary holiday together.",
    "Predict the plot of our next grocery trip using exactly five emoji.",
    "Use five emoji to describe what a wonderfully lazy day together would contain.",
    "Give our current chapter a five-emoji title sequence and explain your casting choices.",
    "Choose five emoji for an evening that starts badly and ends sweetly. What happens?",
    "Send future-us a forecast in five emoji for something you hope we will try together."
  ],
  "closer-than-words": [
    "What kind of quiet company makes you feel especially understood?",
    "Describe a small shared routine that helps distance feel less important.",
    "When do you most appreciate your partner noticing something without being asked?",
    "What is a gentle way to reconnect when we are both distracted?",
    "Which familiar sound, look, or gesture from your partner feels like an invitation?",
    "What tiny detail can turn a practical conversation into a warm one for you?",
    "Describe an ordinary moment when doing the same thing side by side felt connecting.",
    "What could we do for a minute together when neither of us has words left?",
    "Which small sign tells you that your partner is fully present with you?",
    "What affectionate habit would you like us to notice more deliberately?",
    "Describe a moment when silence between us felt comfortable rather than empty."
  ],
  "date-trailer": [
    "Write a trailer for a date that begins with a shared umbrella and a very small mystery.",
    "Our next cozy night becomes a blockbuster. Give it a voice-over and a closing title card.",
    "Tease an ideal date without naming the location, the food, or the activity.",
    "Write a romantic-comedy trailer about two people attempting one ordinary errand together.",
    "Give our dream day trip a dramatic trailer with one excellent review quote.",
    "Write the trailer for a date told entirely through its sounds and tiny details.",
    "Our date trailer has the wrong movie genre. Make an innocent picnic sound like a thriller.",
    "Pitch a date trailer with one spectacular promise that costs absolutely nothing.",
    "Write a trailer for a sequel to a date we would happily revisit.",
    "Tease a spontaneous date using three quick scenes and one unanswered question.",
    "Write a trailer for our ideal slow evening as if it were the adventure of a lifetime."
  ],
  "favorite-detail": [
    "What is a small detail in how I speak that you think you would recognize anywhere?",
    "Describe one tiny habit of mine that makes an ordinary moment unmistakably ours.",
    "What detail do you notice when your partner becomes excited about something?",
    "Which small thing about my handwriting, messages, or word choices do you like?",
    "Name a detail about the way your partner moves through a familiar place.",
    "What ordinary preference of mine have you learned so well you can predict it?",
    "Describe a small thing your partner does when they are concentrating.",
    "What is a detail about me that you first overlooked and now find endearing?",
    "Which little expression, phrase, or gesture would you include in a portrait of us?",
    "What tiny sign tells you that I am having a particularly good day?",
    "Name one small detail you would point out if someone asked what makes me me."
  ],
  "green-light-tonight": [
    "Would a sweet message, a little flirting, quiet company, or space feel nicest tonight? You can choose none.",
    "What is a low-pressure invitation you would enjoy receiving today, if any?",
    "Name one kind of affection that sounds welcome and one that can wait. Passing is welcome too.",
    "Would you rather be listened to, made to laugh, or left room to rest tonight?",
    "What would help an invitation feel easy to accept or decline without awkwardness?",
    "If you could set the pace of a cozy evening together, what pace would feel comfortable?",
    "What kind of compliment would feel good today? It is okay to prefer no spotlight.",
    "Choose a small way we could show care tonight that asks very little of either of us.",
    "Would you welcome a playful question, a tender one, or a change of subject right now?",
    "What is one gentle way to ask whether you are in the mood for closeness?",
    "What could an especially considerate goodnight look like for you tonight?"
  ],
  "chemistry-recipe": [
    "Write a recipe for our perfect ordinary evening, including one ingredient that cannot be bought.",
    "Our laughter is a recipe. What are its three main ingredients and its secret seasoning?",
    "Invent a drink named after our chemistry and explain what each ingredient represents.",
    "What happens if you mix our two strongest qualities with one tiny shared flaw?",
    "Write the instructions for making a good date from one simple plan and two curious people.",
    "Give a favorite shared memory a recipe title and a list of emotional ingredients.",
    "What ingredient would you add to our week, and which one has been a little overpowering?",
    "Describe our teamwork as a recipe that somehow works despite the unusual combination.",
    "Invent a cozy-night recipe with a generous helping of something your partner does well.",
    "Write a warning label for a recipe containing too much of our shared sense of humor.",
    "What are the essential ingredients in a reunion that feels like us?"
  ],
  "doorstep-scene": [
    "Write the first three lines of a reunion scene on a rainy evening, with a familiar bag by the door.",
    "We meet at a station after time apart. What do we each say before going anywhere?",
    "Write a reunion scene where the first meaningful thing is a small gesture rather than a speech.",
    "Imagine arriving with terrible travel hair and excellent news. Write the doorway conversation.",
    "Write three lines for a quiet reunion when one of us is too tired to tell the whole story yet.",
    "Our reunion takes place in a busy airport. Describe how we find each other in the crowd.",
    "Write the first few lines of seeing each other after a long day rather than a long absence.",
    "Imagine a reunion in a place neither of us has visited. What familiar thing happens first?",
    "Write a doorstep scene with one tiny surprise hidden behind your back.",
    "Describe our reunion as the opening of a cozy film, including the first sound we hear.",
    "Write three lines of a reunion scene where everything goes a little wrong and we laugh anyway."
  ]
}
```


## Original and expanded activity prompts

Source: `src/features/session/expandedPromptData.js`.

### `ACTIVITY_PROMPT_VARIANTS` (63 entries)

```json
{
  "comfort-menu": [
    "When I go quiet after a hard day, the kindest first move is...",
    "Build me a three-item comfort menu for a low-energy night: one thing to say, one thing to do, and one thing to bring.",
    "What helps you feel cared for when words feel tiring?",
    "Design a ten-minute reset we can do from different places.",
    "What should I remember about you on a difficult morning?",
    "You have had a disappointing day. Would you like company, a distraction, practical help, or something else?",
    "What small comfort from your childhood would you like to share with me?",
    "How could we make waiting for difficult news a little gentler together?",
    "Describe your ideal welcome after a tiring journey, from the door to the first drink.",
    "When plans fall through, what helps you feel that the evening is still ours?",
    "What does useful comfort look like when you are excited but nervous about something new?",
    "When you feel overloaded, would a smaller plan, a quieter room, or a little company help most?",
    "What kind of check-in feels kind when you do not yet know what you need?",
    "Choose one small comfort we could keep ready for a rough evening.",
    "What helps you feel cared for without having to explain the whole day first?"
  ],
  "small-mercies": [
    "What ordinary thing did I make easier for you lately without realizing it?",
    "Name one quiet way I showed up for us this week that deserves a tiny celebration.",
    "Which tiny task feels lighter when we share it?",
    "What did we quietly get right this month?",
    "What is a small kindness you want more room for?",
    "Which moment this week became easier because you knew I was in your corner?",
    "What did I remember recently that made you feel listened to?",
    "Name a small kindness we could offer each other on busy days without adding another task.",
    "What is an everyday favor between us that deserves a better thank-you?",
    "Which of our differences has quietly helped you lately?",
    "What is a kind thing your partner does for other people that you admire?",
    "What ordinary thing did we make easier for each other this week?",
    "Name a moment when you felt included in my thinking, even while we were apart.",
    "What small kindness would make a busy day feel less like a relay race?",
    "Which helpful habit between us deserves to become a tiny tradition?"
  ],
  "weather-report": [
    "If your inner weather had a forecast for tomorrow, what would it predict and what might change it?",
    "Describe today as a season, a temperature, and one thing moving through the sky.",
    "What would help your inner weather clear tonight?",
    "What part of your day felt like sunshine?",
    "If we shared an umbrella today, what would it shelter us from?",
    "Give your energy, patience, and hope their own weather forecasts for tonight.",
    "What is one cloud you would like me to sit beside without trying to move it?",
    "Which feeling surprised you today like an unexpected change in the weather?",
    "Describe our week as a landscape, including one comfortable place to rest.",
    "What would a gentle change of pace look like for tomorrow?",
    "If your mood had a weather advisory, what would you want me to know before coming closer?",
    "Give your attention, energy, and optimism separate forecasts for today.",
    "What weather would make a good backdrop for the kind of evening you want?",
    "Is there a feeling you would like me to notice without trying to change it?",
    "Describe one patch of clear sky you found in an otherwise crowded week."
  ],
  "receipts": [
    "Find a photo of an ordinary day together. Why did that small moment become worth keeping?",
    "Choose a shared photo you would place in a tiny museum. What would its exhibit card say?",
    "Pick a photo that makes you remember a sound.",
    "Choose a picture whose best story happened off camera.",
    "Find a photo that deserves a second caption today.",
    "Find a shared photo you nearly deleted. What makes it worth keeping now?",
    "Choose a picture from a journey. What happened on the way there?",
    "Which photo captures a version of us you would like to thank?",
    "Pick a picture with food in it. What else was happening at that table?",
    "Find a photo where one small background detail tells the real story.",
    "Choose a picture of somewhere ordinary. How did that place become part of us?",
    "Find a shared photo with a background detail that deserves its own story.",
    "Choose a picture that captures how the day felt more than how it looked.",
    "Which photo would you send to future-us as proof that we made time for fun?",
    "Pick a picture where the best part happened just outside the frame."
  ],
  "future-artifact": [
    "Choose three objects from your life now that future-you should never throw away. Why those three?",
    "What object from the next chapter of your relationship do you hope exists one year from now?",
    "What little object would represent our next adventure?",
    "What should go on a shelf labeled Our Ordinary Magic?",
    "Choose a keepsake we could make rather than buy.",
    "What everyday object would prove to future archaeologists that we were a very good team?",
    "Design a tiny keepsake for a milestone we have not reached yet.",
    "Which worn-out object from our lives deserves to be repaired and kept?",
    "Imagine a receipt from our ideal future weekend. What would be listed on it?",
    "What note should we attach to a treasured object so its story is not forgotten?",
    "If our future home had a drawer for this chapter, what would go inside first?",
    "Invent a keepsake from a future ordinary Tuesday we would be happy to repeat.",
    "What small object would help future-us remember how this chapter began?",
    "Choose a household item to turn into a time capsule, then name its first clue.",
    "What would we leave in a drawer for ourselves to find after a long year?"
  ],
  "translation": [
    "A small action from you that always translates to “I am on your side” is...",
    "What do I do that means “I missed you” even when I never say those words?",
    "What does your version of I need company look like?",
    "Which little gesture says welcome home to you?",
    "How can I tell when you want encouragement rather than advice?",
    "When you say you are fine but still want company, how could I recognize the invitation?",
    "What does making room for you look like in an ordinary conversation?",
    "How do you show that you are proud of someone when a big speech feels awkward?",
    "What little action from me means I remembered you while we were apart?",
    "Finish this translation: when I ask for a quiet evening, I am really hoping for...",
    "Which kind of check-in feels caring to you without needing an immediate reply?",
    "Translate one of your partner's everyday phrases into the feeling underneath it.",
    "What does a good apology sound like in your own dialect of care?",
    "Complete the translation: when I make time for this, I am trying to say...",
    "Which signal helps you hear encouragement when you are already doubting yourself?"
  ],
  "director-commentary": [
    "Give the director commentary for one tiny moment when you first realized this relationship mattered.",
    "If this week were one scene in your love story, what detail would the camera linger on?",
    "Describe a moment when we made a surprisingly good team.",
    "Which ordinary scene of us deserves a slow-motion replay?",
    "Give the opening line of a documentary about our weekend.",
    "Narrate our first ordinary errand together as if it secretly changed the whole film.",
    "Choose a shared mishap and explain which scene the editor should absolutely keep.",
    "What would the costume designer notice about a favorite day we spent together?",
    "Describe a quiet moment between us using only what the audience could see and hear.",
    "Give a deleted scene from our week a title and explain why it deserves to return.",
    "If our next chapter opened with one shot, where would the camera find us?",
    "Add director commentary to a moment when one of you made the other laugh unexpectedly.",
    "What would the camera catch during our best unplanned five minutes this month?",
    "Narrate a small act of teamwork as if it were the turning point of a heist film.",
    "Which quiet scene from our week would you keep in the final cut, and why?"
  ],
  "growth-ring": [
    "What is one way the two of you handle hard conversations better than you used to?",
    "Which version of your relationship would be proudest of the way you work together now?",
    "What have we learned to laugh about together?",
    "Which shared habit has made our lives easier?",
    "Name a challenge we would handle differently now.",
    "What have you become more comfortable asking me for since we first met?",
    "Which small adjustment has helped us understand each other better?",
    "What would you tell an earlier version of us about taking things at our own pace?",
    "Name a mistake that taught us something useful without becoming our whole story.",
    "What is a shared strength we have built through ordinary repetition?",
    "Which difference between us do you understand with more kindness now?",
    "What conversation became easier because of something we practiced together?",
    "Name a boundary or preference we understand more clearly now than before.",
    "Which small change has made our shared routines fit us better?",
    "What would an earlier version of us be relieved to know about where we are now?"
  ],
  "anchor-memory": [
    "Which shared memory can still calm your nervous system when you replay it slowly?",
    "Choose a memory that feels like a safe room. What is the first detail you notice when you enter it?",
    "Describe a shared place using only sounds and smells.",
    "What moment reminds you that we can figure things out?",
    "Which tiny detail from an old date still stays with you?",
    "Recall a time when we did not have a plan but still felt okay together.",
    "Which shared memory makes you feel most like yourself?",
    "Remember a moment when we laughed after something went wrong. What broke the tension?",
    "Describe a familiar route that carries a good memory of us.",
    "What is one sentence from a past conversation you still carry with you?",
    "Choose a peaceful memory and describe where each of us was sitting or standing.",
    "Recall a shared moment that still feels steady when the week gets noisy.",
    "Which place from our story would you visit for ten quiet minutes tonight?",
    "What tiny detail from an old conversation still makes you feel understood?",
    "Choose a memory that feels like a deep breath and tell me where it begins."
  ],
  "gratitude-snapshot": [
    "Take a photo of one ordinary thing near you that you wish your partner could see right now, then explain why.",
    "Photograph the light where you are and caption it with one thing your partner brought into your day.",
    "Show something nearby that reminds you of us.",
    "Photograph an everyday object and give it a thank-you note.",
    "Share a view you would like us to see together.",
    "Describe a small detail in your current view that your partner would probably appreciate.",
    "If you framed one moment from today as a thank-you, what would the caption say?",
    "Choose a color around you and connect it to something you appreciate about us.",
    "Describe an empty space nearby where you wish your partner could sit for a minute.",
    "What unnoticed corner of your day would you like to show me, and why?",
    "Imagine a before-and-after picture of a day your partner made better. What changes?",
    "Take a picture of a small detail you noticed today and tell me why it stayed with you.",
    "Photograph something ordinary that your partner helped make feel like home.",
    "Capture the light where you are and add one sentence you want to keep from today.",
    "Show me a corner of your day that you would like us to notice together."
  ],
  "cursed-date-12": [
    "Plan a date using only things found in a grocery store and a parking lot. Make it weirdly excellent.",
    "You have fifteen dollars, one hour, and terrible weather. Build the date anyway.",
    "Plan a date where every purchase must be yellow.",
    "Create a luxury date with the contents of one drawer.",
    "Plan the finest possible date at an airport during a delay.",
    "Plan a charming date in a laundromat while every dryer is occupied.",
    "Build a date around a bus ride, a shared umbrella, and absolutely no sense of direction.",
    "Our reservation is accidentally at a garden center. Make this the date of the year.",
    "Plan an elegant anniversary using only items from a convenience-store clearance shelf.",
    "Design a date for two people wearing fancy clothes in a very unfancy place.",
    "We have one bench, two snacks, and a town neither of us knows. What happens next?",
    "Plan a date around a vending machine, a long hallway, and one excellent question.",
    "Create a fancy tasting menu using only snacks from a gas station.",
    "You have matching raincoats and a closed museum. Make the outing memorable anyway.",
    "Design a date where every activity is chosen by a coin that keeps landing on its edge."
  ],
  "yelp-review": [
    "Review your partner as if they were a five-star roadside attraction. Be extremely specific.",
    "Write a glowing review of your relationship as if it were a tiny neighborhood café.",
    "Review our teamwork as a tiny moving company.",
    "Write a review of your partner as a personal tour guide.",
    "Give our most ordinary evening an absurd five-star review.",
    "Review your partner as a hotel, including the breakfast service and one wonderfully specific amenity.",
    "Give our shared sense of direction a generous review that somehow remains honest.",
    "Review an imaginary business that sells the kind of hugs we like.",
    "Write a customer review of our ability to choose something to watch.",
    "Review your partner as an emergency snack-delivery service during a very long day.",
    "Describe our inside jokes as a tourist attraction with confusing opening hours.",
    "Review your partner as a late-night problem-solving desk with unusually good snacks.",
    "Write a review of our shared calendar as if it were a tiny theme park.",
    "Rate our ability to turn a wrong turn into an interesting stop, with evidence.",
    "Review your partner as a personal hype team that occasionally misreads the assignment."
  ],
  "lore-drop": [
    "Turn one completely normal couple habit into an ancient prophecy.",
    "Explain the secret mythology behind an object the two of you see every day.",
    "Invent the legend of our missing socks.",
    "Give a household object a scandalous backstory.",
    "Explain our favorite snack as a sacred family tradition.",
    "Explain why one of our usual phrases is actually the password to an enchanted city.",
    "Give a favorite shared meal a heroic origin involving a terrible misunderstanding.",
    "Invent the ancient rivalry between two objects in our imaginary home.",
    "Tell the legend of the first time we successfully chose what to watch.",
    "Explain an ordinary shared habit as if you are a historian from a thousand years in the future.",
    "Which tiny event from our week would a traveling storyteller exaggerate beyond recognition?",
    "Give one shared routine a secret origin story involving a very small dragon.",
    "Explain why a familiar object in your home is actually guarding a portal.",
    "Write the legend of the snack that once saved an entire evening.",
    "What would a future historian get hilariously wrong about one of our traditions?"
  ],
  "two-truths-one-dream": [
    "Share two real future plans and one impossible dream date. Let your partner find the impossible one.",
    "Offer two accurate memories and one detail you wish had happened. Which detail is the beautiful fake?",
    "Name two places you have been and one you wish existed.",
    "Share two real talents and one ridiculous power you want.",
    "Offer two true childhood favorites and one convincing fake.",
    "Offer two real things you would pack for a trip and one wildly impractical dream item. Let me guess.",
    "Name two skills you have tried and one you only wish you had. Which is the dream?",
    "Share two true things about your ideal day and one invented detail for me to spot.",
    "Give me two real childhood ambitions and one career your younger self never considered.",
    "Describe two real gifts you have received and one dream gift. Let your partner find it.",
    "Share two genuine places on your wish list and one imaginary destination. Which one did you invent?",
    "Name two real places you would revisit and one invented place you would take me.",
    "Offer two true things you admire about us and one dream you hope we try.",
    "Share two real tiny luxuries and one impossible luxury for a perfect day.",
    "Tell two true stories about a favorite meal and invent a third detail for me to spot."
  ],
  "alternate-job": [
    "Give your partner a highly specific job in a fantasy kingdom and defend the appointment.",
    "What oddly niche competition would your partner secretly dominate on television?",
    "Assign your partner a job on a very small spaceship.",
    "What would your partner teach at a school for dragons?",
    "Invent an award only your partner could win.",
    "What would your partner do at a hotel for mythical creatures, and who would be their favorite guest?",
    "Assign your partner a role in a museum where all the exhibits have escaped.",
    "Which highly specific problem would make someone call your partner as the world expert?",
    "Invent a tiny shop your partner could run brilliantly, including its most popular item.",
    "Give your partner a behind-the-scenes job on the film of our lives.",
    "If we ran a radio station for one day, what would each of our shows be called?",
    "Hire your partner to run one department in a hotel for time travelers.",
    "What would your partner teach in a class for people learning to be excellent neighbors?",
    "Give each of us a role in a tiny observatory that studies lost socks.",
    "Invent a job title for the skill your partner uses when everyone else is flustered."
  ],
  "apocalypse-role": [
    "The power is out for a week. Assign each of you one useful role and one deeply unnecessary role.",
    "Your train is stranded overnight. Who handles logistics and who becomes entertainment director?",
    "Who negotiates with the aliens, and who serves snacks?",
    "Assign our jobs on an island with excellent Wi-Fi.",
    "What is our emergency plan for a town overrun by puppies?",
    "We are snowed in at a library. Who organizes survival, and who starts the book club?",
    "The robots have taken every job except two. Invent the roles we save for ourselves.",
    "We must turn an abandoned cinema into a home. What does each of us tackle first?",
    "The town has lost the ability to make decisions. Which tiny decision do we each take charge of?",
    "We have to lead a caravan of very dramatic cats. Divide the responsibilities.",
    "Our island needs one useful invention and one morale-boosting luxury. Who makes which?",
    "The town's clocks all stop at once. What does each of us organize first?",
    "We have to guide a group of confused tourists through a power outage. Divide the jobs.",
    "Pick one practical task and one morale task for our two-person rescue crew.",
    "Our shelter has room for one useful tool and one comfort item. Who chooses each?"
  ],
  "pet-peeve-love-letter": [
    "Deliver a dramatic acceptance speech thanking your partner for their most lovable annoying habit.",
    "Turn one tiny pet peeve into a luxury feature you would proudly advertise.",
    "Write an affectionate product description for a quirky habit.",
    "Turn our messiest routine into a royal ceremony.",
    "Give a tiny disagreement a completely overblown movie title.",
    "Write a tender apology to an object caught in the middle of one of our harmless disagreements.",
    "Describe a lovable quirk of mine as a feature in an extremely expensive brochure.",
    "Give one of our recurring tiny debates a ceremonial opening statement.",
    "Write a love note to the way we are both a little inconvenient sometimes.",
    "Nominate one harmless habit for a lifetime achievement award and read the citation.",
    "Turn a small difference in our routines into an affectionate two-line poem.",
    "Write a loving award citation for a harmless habit that makes you laugh.",
    "Turn one recurring household debate into an affectionate weather alert.",
    "What small quirk would you list as a premium feature in your partner's brochure?",
    "Write a peace treaty between two of our routines, with one silly ceremonial clause."
  ],
  "wikipedia-us": [
    "Write the section heading for the most chaotic era of your relationship and summarize it in one sentence.",
    "What oddly specific fact belongs in the “Legacy” section of your shared encyclopedia page?",
    "Write the entry for our most quotable phrase.",
    "Give our favorite ordinary place an official historical marker.",
    "Name three chapters in the unofficial history of us.",
    "Write the Early History section of our encyclopedia entry using three very serious facts.",
    "What belongs in the Cultural Impact section about our influence on snack consumption?",
    "Invent a footnote explaining one phrase that outsiders never understand.",
    "Write the Geography section describing our most frequently visited places.",
    "Give a shared adventure a historical name and a one-sentence summary.",
    "What would the References section cite as evidence that we make a good team?",
    "Draft the section on our unofficial snack-related achievements.",
    "What belongs in the footnotes of our shared history because only we would understand it?",
    "Write a two-sentence entry about a small tradition that quietly became important.",
    "Name the chapter historians would call The Year We Finally Figured Out..."
  ],
  "theme-song": [
    "Choose the song that should play when the two of you enter a room this week. Explain the choreography.",
    "What three sounds belong in the opening five seconds of your current couple theme?",
    "Choose an entrance song for our next grocery trip.",
    "Invent a three-line jingle for our teamwork.",
    "What song would play while we make breakfast?",
    "Choose a theme for the moment we finally settle on dinner after discussing every possible option.",
    "What instrument would represent each of us in a duet about our week?",
    "Write the chorus of a theme song for our least glamorous shared chore.",
    "Pick a song for the walk home after a really good date. What part would we sing?",
    "Our relationship becomes a cooking show. Describe its opening theme.",
    "Choose an unexpectedly dramatic song for a very small victory we recently shared.",
    "Choose the music for the moment we successfully finish a boring task together.",
    "Invent one lyric for our current chapter, then pick the instrument that carries it.",
    "What song would play over a montage of our best tiny victories this month?",
    "Pick a gentle closing theme for tonight and tell me what the final shot shows."
  ],
  "villain-origin": [
    "Invent the minor inconvenience that turns your partner into a glamorous supervillain.",
    "Design your shared villain lair, including the one domestic feature neither of you would compromise on.",
    "Invent a villain whose weakness is our favorite snack.",
    "What ridiculous rule would we impose as benevolent rulers?",
    "Design our villain uniforms with one very practical feature.",
    "Your partner becomes a villain after a disappointing sandwich. What is their first decree?",
    "Design our villain getaway vehicle with room for one unnecessary comfort.",
    "What would your partner demand in exchange for returning all the missing teaspoons?",
    "Invent a hero whose only power can defeat our most ridiculous villain plan.",
    "Write the apology our villain duo sends after accidentally improving the town.",
    "What is the one wholesome hobby our villain characters refuse to give up?",
    "Our villain duo is defeated by one inconvenient household rule. What is it?",
    "Design a dramatic lair with one practical feature for tired people.",
    "Write the villain's first decree after discovering the world's last good pastry.",
    "What kind act would give our fearsome characters an unexpectedly wholesome reputation?"
  ],
  "replay-favorite-kiss": [
    "Which almost-kiss or quick goodbye kiss deserves a slower replay, and what made it stay with you?",
    "Describe a kiss you remember mostly because of what happened immediately before or after it.",
    "What made one goodbye feel especially sweet?",
    "Describe a moment when a kiss felt like a fresh hello.",
    "Where would you like a quiet affectionate moment again?",
    "What do you remember about the place around a kiss that mattered to you?",
    "Describe the anticipation before an affectionate moment you still smile about.",
    "Which ordinary hello would you turn into an unhurried reunion?",
    "What song, sound, or bit of weather belongs in the background of a kiss you remember?",
    "Imagine recreating a sweet moment with none of the original scenery. What would still matter?",
    "What would your ideal goodnight kiss say without using any words?",
    "What made a small affectionate moment feel especially welcome that day?",
    "Describe a reunion you would like to make unhurried, even if the setting changes.",
    "Which detail around a favorite kiss do you remember more clearly than you expected?",
    "Imagine a quiet hello after a long day. What would help it feel like arrival?"
  ],
  "wanted-list": [
    "What is one way your partner pays attention that makes you feel unmistakably chosen?",
    "Name one sentence from your partner that can make you feel wanted without being flirty at all.",
    "What small invitation makes you feel included?",
    "How do you like to be welcomed after a busy day?",
    "Name a moment when you felt especially appreciated.",
    "What kind of invitation tells you that I am choosing your company rather than just filling time?",
    "When do you most enjoy being asked for your opinion?",
    "What detail do you love it when I remember without being reminded?",
    "How would you like me to celebrate an achievement that feels small to everyone else?",
    "What makes a message feel personal to you rather than just a routine check-in?",
    "Describe a moment when your partner made room for your interests, even if they were not their own.",
    "What invitation makes you feel that I want your company, not just your help?",
    "Which part of your day would you like me to ask about more often?",
    "How do you like to be included when a plan is still taking shape?",
    "What kind of praise feels most like being seen for who you are?"
  ],
  "slow-morning": [
    "Design a no-alarm morning together using five small details from waking up through breakfast.",
    "What would make a rainy morning together feel luxurious without leaving the house?",
    "Choose the soundtrack, breakfast, and view for a slow morning.",
    "What morning chore would we happily postpone?",
    "Design a leisurely morning together from two different cities.",
    "We wake up somewhere unfamiliar with no obligations. What is the first thing we explore?",
    "Describe a slow morning when one of us wants quiet and the other wants to chat.",
    "Plan a relaxed breakfast using three things already in your kitchen.",
    "Imagine our ideal winter morning. What keeps us from rushing?",
    "What small preparation tonight could give us a gentler morning tomorrow?",
    "Write a postcard from a lazy morning we might share ten years from now.",
    "Choose the view, first drink, and no-rush activity for a morning we could share.",
    "What tiny preparation tonight would make tomorrow start more gently?",
    "Plan a slow morning where one of us wakes early and the other needs extra time.",
    "Describe the most comforting ten minutes between waking up and getting moving."
  ],
  "confidence-fit": [
    "Describe the version of your partner who walks into a room already knowing they look incredible.",
    "Which color, texture, or tiny styling detail brings out your partner’s confidence most?",
    "What makes you feel comfortable and completely yourself?",
    "Name a look of mine that reminds you of a happy day.",
    "What confidence boost would you give your partner today?",
    "Choose an imaginary outfit for your partner to wear while accepting an award they deserve.",
    "Which piece of clothing carries a particularly good memory for you?",
    "What would you wear on a date where feeling like yourself mattered more than dressing up?",
    "Describe a tiny getting-ready ritual that helps your confidence arrive.",
    "If we each picked one accessory for the other, what would we choose and why?",
    "What compliment about your style would feel especially good to hear?",
    "Choose an outfit for your partner's ordinary-day victory lap and name the soundtrack.",
    "What detail helps you feel most like yourself when you enter a new room?",
    "Describe a style choice your partner makes that feels unmistakably theirs.",
    "What would you tell your partner to wear for a day they deserve to feel celebrated?"
  ],
  "whisper-line": [
    "You get one sentence in your partner’s ear before a crowded room goes quiet. What do you say?",
    "What six-word message would make your partner blush if it arrived at exactly the right moment?",
    "Write a tiny invitation for a date at home.",
    "What would you whisper before we step onto a dance floor?",
    "Leave a playful six-word note in an imaginary coat pocket.",
    "What would you quietly say to your partner just before they do something brave?",
    "Write a whispered compliment that mentions no part of how your partner looks.",
    "We are pretending to be strangers at a party. What is your first quiet line to me?",
    "What one-sentence invitation would make an ordinary evening feel like a secret date?",
    "Choose a line for the moment we sneak away from a noisy gathering to get some air.",
    "What could you whisper during a dull errand that would make your partner grin?",
    "Write a six-word invitation for a quiet break together.",
    "What would you whisper to make a long errand feel like a secret adventure?",
    "Give your partner one soft sentence to carry into a busy room.",
    "Choose a whispered line for the moment the two of you finally get a little quiet."
  ],
  "scent-memory": [
    "Build the scent of a favorite shared memory from three notes: something warm, something fresh, and something unexpected.",
    "What familiar scent would you bottle as an instant portal back to the two of you?",
    "What kitchen smell reminds you of a shared moment?",
    "Describe a place we love without naming it.",
    "What would a candle named after our weekend smell like?",
    "Which outdoor smell brings back a place you would like to visit with me?",
    "Describe the imaginary fragrance of the first chapter of our relationship.",
    "What smell would you hope to notice first when arriving at our ideal weekend getaway?",
    "Choose a familiar scent and tell me a story about it that I might not know.",
    "If a shared meal had a scent-based postcard, what would it remind us of?",
    "What three scents would make a place feel like home to you?",
    "Name three smells that would recreate a favorite shared afternoon.",
    "What scent would you put in a tiny bottle labeled Home For A Minute?",
    "Describe a place from your past through one smell, one sound, and one color.",
    "Choose a familiar smell that would make a future trip feel instantly welcoming."
  ],
  "favorite-way-held": [
    "What kind of hug do you want when you need courage, and how is it different from a celebration hug?",
    "Describe the exact hand squeeze, shoulder lean, or cuddle position that says “stay here a minute.”",
    "What kind of welcome hug sounds best today?",
    "How do you ask for closeness when you are tired?",
    "Describe an affectionate gesture that helps you feel grounded.",
    "What kind of closeness would feel welcome after a day full of people?",
    "Describe a comfortable way to sit together while doing completely different things.",
    "How could we make a hug feel like a question you are free to answer?",
    "What is the difference between the comfort you want before a challenge and after it?",
    "Imagine a chilly evening outside. What small affectionate gesture sounds nicest?",
    "What should I know about when you prefer company nearby without being touched?",
    "What kind of closeness feels good when you want comfort but not a conversation?",
    "How can we make affection easy to accept, adjust, or decline in the moment?",
    "Describe a comfortable way to sit near each other during a quiet evening.",
    "What small gesture helps you feel grounded after a stressful transition?"
  ],
  "look-you-love": [
    "What expression crosses your partner’s face right before they laugh for real?",
    "Describe the look your partner gives when the two of you share a thought nobody else caught.",
    "What expression tells you I have a surprise planned?",
    "Describe your partner concentrating on something they love.",
    "What face do we make when we know the same joke is coming?",
    "Describe the expression your partner makes when they are trying not to spoil a surprise.",
    "What look tells you your partner has just had a very good idea?",
    "Which expression of yours do you think I would recognize from across a busy room?",
    "What does your partner look like when they feel completely at ease?",
    "Describe the face your partner makes when a favorite meal arrives.",
    "What expression would you put on a tiny portrait of your partner, and why?",
    "What expression tells you your partner is enjoying a moment but trying to play it cool?",
    "Describe the look your partner gets when they are proud of something they made.",
    "Which tiny expression of yours would your partner recognize from across a room?",
    "What does your partner's relaxed face look like when there is nowhere else to be?"
  ],
  "secret-admiration": [
    "What quality in your partner has become more attractive the longer you have known them?",
    "Name a completely ordinary moment when your partner looked especially beautiful to you.",
    "Which effort of yours do you wish I noticed more?",
    "What thoughtful quality in your partner deserves a spotlight?",
    "What ordinary skill of theirs makes you smile?",
    "What is a way your partner treats people that makes you quietly proud?",
    "Name a strength in your partner that they tend to underestimate.",
    "What do you admire about how your partner approaches something they are still learning?",
    "Which small act of courage have you noticed in your partner lately?",
    "What is something your partner cares about that has helped you see it differently?",
    "Finish this sentence: I hope you know how much I admire the way you...",
    "What quiet skill of your partner makes daily life better for people around them?",
    "Name a time your partner kept trying after nobody was watching.",
    "What value does your partner show through an ordinary choice?",
    "Which part of your partner's character do you hope they give themselves more credit for?"
  ],
  "rewind-touch": [
    "Replay one tiny touch that made a public moment feel private for a second.",
    "Which small affectionate habit—hand on a shoulder, forehead touch, knee bump—would you never want to lose?",
    "What small goodbye ritual would you like to keep?",
    "Describe a moment when a hand squeeze said enough.",
    "What gentle gesture could we make a daily tradition?",
    "Which ordinary moment would you like to mark with a small affectionate gesture?",
    "Describe a brief touch that helped you feel less alone in a crowded place.",
    "What small greeting could we make our own without needing a big occasion?",
    "What is a tiny gesture you would choose for wishing your partner good luck?",
    "Recall a time when sitting close was more comforting than finding the right words.",
    "Imagine a quiet reunion at a station. What is the first gentle gesture you would offer?",
    "Which small affectionate gesture helps you shift from busy mode to together mode?",
    "Describe a moment when sitting shoulder to shoulder felt like enough.",
    "What touch-based greeting feels welcome after you have both been away?",
    "Choose a gentle everyday gesture you would like to remember to offer more often."
  ],
  "postcard-next-year": [
    "Write two sentences to us one year from now about something ordinary you hope we still enjoy.",
    "Leave our future selves a question about a small hope you have for the coming year.",
    "Tell next-year us what makes this chapter worth remembering, even if life changes.",
    "Write a postcard to our future selves describing a tradition you hope we have started.",
    "What should us-a-year-from-now remember about how we look after each other today?",
    "Leave a two-sentence prediction about a tiny adventure we might have before this note opens.",
    "Write to our future selves about something we are learning to do together right now.",
    "Tell next-year us one thing you hope they have made more time for.",
    "Describe a little pleasure from today that you hope still exists in our lives in twelve months.",
    "Leave future-us a gentle reminder about taking life at our own pace.",
    "Write a two-sentence toast for the day we read this note together a year from now.",
    "Write from one year ahead about a small routine you are glad you kept.",
    "Send future-us a postcard from a place we have not visited yet.",
    "What ordinary thing do you hope still makes us laugh next year?",
    "Write one promise to future-us that leaves room for life to change the plan."
  ],
  "map-pin-wish": [
    "Imagine a pin on a map of your hometown. Where would you take me first, and why?",
    "Choose a place within a short walk where you would like a tiny date together.",
    "Think of a place we have never visited. Give three clues so I can guess your choice.",
    "Where would you place a map pin for a day when we both need a little quiet?",
    "Pick a place from your childhood you would like me to understand through your eyes.",
    "Choose a spot for a future picnic and describe what we would see from our blanket.",
    "Which place on our shared map deserves another visit for a completely different reason?",
    "Imagine a pin labeled No plans needed. Where is it, and what do we do there?",
    "Pick a meeting point halfway between our imaginary dream destinations. Describe the compromise.",
    "What place would you choose for watching the sun come up together?",
    "Place an imaginary pin somewhere ordinary that could become special with the right company.",
    "Pin a place for a ten-minute pause we could take together this month.",
    "Choose a nearby spot where we could celebrate an ordinary win.",
    "Mark a place you would like to show your partner through your own eyes.",
    "Pick a destination for a gentle walk with no goal except noticing things."
  ],
  "house-rules": [
    "Invent a house rule for rainy Sundays that protects our right to be wonderfully unproductive.",
    "Create a ridiculous rule about what happens when someone finishes the last snack.",
    "Our future house has a ceremonial entrance greeting. What is the rule?",
    "Write a house rule that makes doing an annoying chore slightly more amusing.",
    "What is the official policy for adopting a very ugly but lovable decorative object?",
    "Invent a rule for choosing music when our imaginary kitchen becomes a dance floor.",
    "Our house needs a constitution for blanket ownership. Write its first article.",
    "Create a house rule that allows a spontaneous tiny celebration on an ordinary day.",
    "What harmless behavior earns the title of Household Hero for the evening?",
    "Write the rule posted beside a secret cupboard full of emergency treats.",
    "Invent a house rule our guests would find baffling but we would understand immediately.",
    "Write a house rule for making plans when both of us are low on energy.",
    "What rule would protect a little unstructured time in our week?",
    "Invent a playful rule for choosing the next shared snack.",
    "Draft one kind rule for pausing a conversation and returning to it later."
  ],
  "unsent-draft": [
    "What small compliment have you thought about giving me but not found the moment for?",
    "Write the message you would send if you knew you did not have to phrase it perfectly.",
    "What funny observation from your day did you nearly send me?",
    "Share a question you have been meaning to ask me, with no pressure to answer tonight.",
    "What is a tiny invitation you almost made because it felt too ordinary to mention?",
    "Write a message that begins: There is a little thing I wanted to tell you...",
    "What happy news would you like to have interrupted my day with?",
    "Share an appreciation that would have made a past conversation feel more complete.",
    "What would you text me from the queue at a shop if the goal were simply to make me smile?",
    "Write a kind message to us from the version of you who sometimes overthinks sending it.",
    "What ordinary part of today deserved a quick thinking-of-you message?",
    "Write the first sentence of something you have wanted to say but have not found the moment for.",
    "What thank-you would you put in a draft and polish later?",
    "Leave your partner an unfinished sentence they can answer when ready.",
    "Write a note to your past self about what you needed from us then."
  ],
  "shared-seed": [
    "Imagine planting one tiny intention for us this week. What would help it grow?",
    "Our relationship has a little windowsill garden. Which habit gets its own pot?",
    "Choose a seed of an idea we could each spend five minutes nurturing.",
    "What would we name a plant that grows whenever we make time to listen?",
    "Which small shared effort deserves patient watering rather than instant results?",
    "Design an imaginary garden bed for the things we want more of in our evenings.",
    "What is one tiny action each of us could take to support the same hope?",
    "Pick a gardening metaphor for a habit we would like to care for more gently.",
    "What is already growing between us that we sometimes forget to notice?",
    "Imagine our first little harvest from a week of kindness. What do we gather?",
    "What would a sign beside our shared seed remind us on a day when progress feels slow?",
    "Choose one small thing we can tend together this week, even from different places.",
    "What shared habit would you like to water with five relaxed minutes?",
    "Pick a tiny hope for our next chapter and name one gentle first step.",
    "What would help our shared plans grow without turning them into pressure?"
  ],
  "build-a-cult": [
    "Invent a silly secret society devoted to our favorite snack. Give it a greeting and a hat.",
    "Our most ordinary shared habit becomes a club. What is the very low-stakes initiation?",
    "Design the uniform for an organization dedicated to staying in on Friday nights.",
    "Write three absurd commandments for the Society of One More Episode.",
    "Our imaginary club has an annual festival. What harmless nonsense happens there?",
    "Invent a secret handshake for people who share our most specific enthusiasm.",
    "What ridiculously grand title would each of us hold in a club of exactly two?",
    "Create a recruitment poster for our imaginary order of excellent snack decisions.",
    "Our shared quirk needs a crest, a motto, and an official beverage. Choose all three.",
    "Invent a club tradition that turns one boring weekly task into a tiny ceremony.",
    "What completely optional vow would members of our very unserious society make?",
    "Invent a ceremonial greeting for people who understand our favorite inside joke.",
    "Name the tiny object our imaginary society treats as a symbol of good teamwork.",
    "Write a friendly membership rule that is really just an excuse to do something fun.",
    "What annual festival would our household mythology celebrate?"
  ],
  "conspiracy-us": [
    "Make the case that a tiny coincidence from our week was arranged by romantic pigeons.",
    "Explain why our matching snack cravings are evidence of a completely harmless secret plot.",
    "Which ordinary object is obviously working behind the scenes to help our relationship?",
    "Invent a conspiracy connecting three unrelated details from the day we met.",
    "Prove, using terrible logic, that our favorite song has been following us on purpose.",
    "What would our imaginary detective board suggest about why we keep choosing the same dinner?",
    "Explain how a minor travel delay was secretly part of an elaborate meet-cute operation.",
    "Our pets or houseplants are running a matchmaking agency. What is your evidence?",
    "Choose an inside joke and explain why it must be a coded message from future-us.",
    "What suspicious pattern connects our best ordinary evenings?",
    "Invent the least believable explanation for why we make such a good team.",
    "Invent a harmless conspiracy explaining why we keep choosing the same comfort show.",
    "What secret pattern might a detective notice in our snack choices?",
    "Build a playful theory about how one of our routines became tradition.",
    "What everyday coincidence would our fictional investigators dramatically connect?"
  ],
  "bad-advice": [
    "Give terrible advice for choosing dinner when both of us say we do not mind.",
    "Advise an imaginary couple who cannot agree on the temperature of a room. Be spectacularly unhelpful.",
    "What is the worst possible way to prepare for a relaxed weekend?",
    "Give me terrible advice for packing a bag for one night away.",
    "Explain the least efficient way we could decide what to watch together.",
    "Advise us on becoming morning people using only obviously ridiculous suggestions.",
    "What completely impractical advice would you give someone planning a surprise picnic?",
    "Solve the imaginary problem of having too many snacks in the worst possible way.",
    "Offer an absurd productivity tip for a couple who would rather take a nap.",
    "Give the worst possible advice for keeping a very small plant alive in an imaginary house.",
    "Invent a useless relationship tip from a self-help book written by a confused raccoon.",
    "Give intentionally terrible advice for choosing a movie, then reveal the useful advice hiding inside.",
    "What is the worst possible way to prepare for a calm weekend together?",
    "Offer bad advice for remembering a special date, followed by the kind version.",
    "Invent a ridiculous rule for handling a minor household mystery."
  ],
  "nudge-wars": [
    "Imagine leaving a tiny rubber duck on my board. What encouraging message comes with it?",
    "Choose an imaginary surprise to make my next boring task more entertaining.",
    "Design a harmless board-side prank with a reveal that would make us both laugh.",
    "Invent a tiny good-luck mascot I could imagine beside my next roll.",
    "Leave an imaginary disco ball somewhere unexpected and explain what we are celebrating.",
    "Choose a board-side snack offering and write its overly dramatic delivery note.",
    "What miniature sign would you leave to welcome me back to our little world?",
    "Invent an imaginary cactus with a surprisingly affectionate message attached.",
    "Leave me a pretend clue for finding a very small treasure. What is the treasure?",
    "Design the least intimidating challenge you could leave beside my piece.",
    "What imaginary surprise would say I know exactly what kind of day you have had?",
    "Send a tiny nudge that says I am thinking of you without requiring a reply.",
    "Choose a harmless symbol that could mean time for a two-minute break.",
    "What friendly reminder would make an ordinary afternoon feel more shared?",
    "Invent a low-pressure signal for I saved you the last good snack."
  ],
  "sound-capsule": [
    "Describe seven seconds of sound that would transport me to a place you love.",
    "Write a tiny soundscape for our perfect rainy evening, using three familiar noises.",
    "If you left me a sound from your childhood, what would I hear and why?",
    "Describe the sound of your day at its happiest point.",
    "Write out the noises our imaginary café makes just before opening.",
    "Choose one sound that means home to you and tell me the memory behind it.",
    "Describe a seven-second audio postcard from a trip we have not taken yet.",
    "What would the soundtrack to our shared laugh sound like without using music?",
    "Build a tiny sound capsule from a familiar voice, a background noise, and a moment of quiet.",
    "Describe a sound I would recognize immediately even if I could not see you.",
    "Imagine leaving a gentle goodnight sound on the board. What would it be?",
    "Record a sound from your day that your partner might recognize without seeing it.",
    "Capture ten seconds of the quiet where you are and add what you were thinking about.",
    "Make a tiny audio postcard from a place you would like to revisit together.",
    "What sound would you save to remember this season of ordinary life?"
  ],
  "flirt-resume": [
    "Write the opening line of your application for the position of My Favorite Distraction.",
    "List three very specific qualifications for planning a date with me.",
    "Describe your signature flirting move as an overly formal professional skill.",
    "What would a reference from our best date say about your charm?",
    "Write a cover letter of two sentences explaining why I should hold your hand tonight.",
    "Your flirt resume needs a special achievement. Which sweet moment goes on it?",
    "Invent a charming job title for the way you make me laugh.",
    "What is one flirting skill you would like to practice on our next date?",
    "Write a personal statement that begins: I bring enthusiasm, excellent company, and...",
    "What would your partner put in the Strengths section of your flirt resume?",
    "Pitch yourself as a companion for an extremely ordinary errand that could become a date.",
    "List one charming skill you bring to a shared evening and one you are still learning.",
    "Write a playful headline for your partner's most attractive everyday talent.",
    "What would your references say about the way you make someone feel welcome?",
    "Add one oddly specific qualification for being an excellent date-night teammate."
  ],
  "what-miss-today": [
    "What is one tiny part of sharing a room with me that you would welcome right now?",
    "Describe an ordinary sound of mine that you miss hearing nearby.",
    "What shared errand would you happily do today just for the company?",
    "Which little moment from your day would have been nicer if we had experienced it side by side?",
    "What detail of an unhurried evening together sounds especially good today?",
    "Imagine I could join you for ten minutes. Which ten minutes would you choose?",
    "What familiar greeting do you most look forward to when we next meet?",
    "Which routine feels most different when we are not doing it together?",
    "What is one thing you would point out to me if I were sitting beside you now?",
    "What small shared pleasure would you like us to make time for soon?",
    "Describe the place you would save for me next to you today.",
    "What small part of being together would you choose for a quick replay today?",
    "Which sound from your partner's day would you be happiest to hear right now?",
    "Name something ordinary you look forward to doing side by side again.",
    "What helps missing each other feel like anticipation instead of just distance?"
  ],
  "date-that-never-ends": [
    "Our date begins at sunrise with no schedule. Describe the first three turns we take.",
    "Imagine a date where we can stay in each place until we are truly ready to leave. Where do we linger?",
    "Design a day together that moves from a busy place to somewhere peaceful without rushing.",
    "Write the middle of a date when we forget to check the time because the conversation is that good.",
    "We have a whole rainy day and nowhere to report back to. Tell the story of our date.",
    "Plan a date guided entirely by whatever smells delicious next.",
    "Our date can include one familiar place and one new place. How do they connect?",
    "Describe a wandering date in a city where neither of us knows the streets.",
    "Imagine a date with no purchases, no appointments, and a very comfortable pace.",
    "What would make us decide to keep an ordinary afternoon together going into the evening?",
    "Write the final scene of a date that gently becomes the next morning over breakfast.",
    "Design a date with a built-in pause where either of you can change the plan.",
    "What would we do if a favorite evening had one extra unhurried hour?",
    "Build a date around one good view, one shared snack, and no schedule afterward.",
    "Invent a date that can be enjoyed in short pieces across a busy week."
  ],
  "after-hours-tile": [
    "Describe the kind of quiet company you would welcome at the end of tonight.",
    "What small detail in your face or posture would tell me how your evening has felt?",
    "Write an after-hours note that would make an ordinary room feel a little warmer.",
    "Imagine we are the last two people awake in a sleepy house. What do we talk about?",
    "What would your ideal last ten minutes together before sleep look like?",
    "Describe a favorite late-evening light and the scene you would share beneath it.",
    "What gentle question would you like to hear when the day is finally done?",
    "Choose one small comfort for an imaginary midnight kitchen visit together.",
    "Write a quiet invitation to sit beside you with no need to entertain each other.",
    "What part of yourself do you find easier to share when the evening slows down?",
    "Imagine a peaceful late-night walk together. What do we notice that daytime hides?",
    "Choose a gentle way to mark the end of a busy day when the timing works for both of us.",
    "What small ritual helps you switch from doing things to resting together?",
    "Name a quiet sign that says I would enjoy a little company tonight.",
    "Build a short end-of-day ritual with an easy skip option for tired nights."
  ],
  "landing-lights": [
    "Choose one thing from today to set down before we spend a few quiet minutes together.",
    "What short welcome would help your mind arrive here after a busy day?",
    "Design a two-minute landing ritual for evenings when neither of us has much energy.",
    "What should our imaginary home beacon say when one of us has had a difficult day?",
    "Name one small good thing we can bring from today into tomorrow.",
    "What kind of check-in would feel like a soft landing rather than another obligation?",
    "Write a one-sentence all-clear message for the end of a long day.",
    "Choose a sound, a drink, and a comfortable place for our end-of-day landing.",
    "What would you like us to leave outside the door of this evening for a little while?",
    "Imagine meeting at our home tile after separate adventures. What do you tell me first?",
    "What simple goodnight ritual could we keep even when our schedules do not match?",
    "Pick a shared song or phrase that could become our signal for winding down.",
    "What would make a goodnight feel connected even when our schedules do not match?",
    "Choose one detail to include in a calm bedtime check-in from different places.",
    "Design a two-minute landing ritual that works on nights when words are scarce."
  ],
  "rose-thorn-seed": [
    "Share one small win, one lingering worry, and one gentle intention for tomorrow.",
    "Name one moment you enjoyed, one that took effort, and one thing you would like to try together.",
    "Look back on our week: what felt warm, what felt tangled, and what deserves more room to grow?",
    "Offer one appreciation, one thing you need patience with, and one hope for our next evening.",
    "Describe a bright spot in your routine, a rough edge, and a tiny change that might help.",
    "Share one surprise you liked, one disappointment, and one possibility you are curious about.",
    "What should we celebrate, what could use care, and what would you like us to make time for?",
    "Name something that made you laugh, something that tired you, and something you are looking forward to.",
    "Give this chapter of us a rose, a thorn, and a seed using one sentence for each.",
    "Share one thing to keep doing, one to approach more gently, and one small experiment for us.",
    "What nourished you today, what drained you, and what might restore a little energy tomorrow?",
    "Name one small good thing, one snag, and one possibility you want to carry forward.",
    "What would you like your partner to know about the part of today that felt uneven?",
    "Choose a tiny bright spot from today and a small thing you hope grows tomorrow.",
    "What seed of an idea would you like us to revisit when there is more room?"
  ],
  "ordinary-treasure": [
    "Which everyday sound from a shared day would you put in a tiny treasure box?",
    "Recall a meal that mattered because of the company rather than the food.",
    "What unremarkable place became quietly special because we spent time there?",
    "Name an ordinary object that carries more of our story than anyone else would guess.",
    "Which small part of our routine would you miss if it disappeared?",
    "Describe a time when doing almost nothing together felt like exactly enough.",
    "What five-minute memory of us deserves a frame?",
    "Which ordinary journey would you happily take together again?",
    "What is a little kindness between us that has become so familiar you almost overlook it?",
    "Choose a shared moment with no special occasion and tell me why you kept it.",
    "What detail from today might become a treasure if we remember to notice it?",
    "What everyday object has quietly become part of our story?",
    "Choose a tiny routine you would keep if we had to simplify the week.",
    "What ordinary sound or smell would you save as a reminder of home?",
    "Name a small moment from this month you would put behind glass for one day."
  ],
  "invisible-backpack": [
    "Which unfinished thought has been taking up more space than it deserves lately?",
    "What is one responsibility you would like me to understand better without needing me to fix it?",
    "When your mind feels full, what kind of company makes room to breathe?",
    "Name one small decision that feels tiring right now and the support you would welcome.",
    "What is something you have been managing that has gone mostly unnoticed?",
    "If we could put one worry on a shelf until tomorrow, which would you choose?",
    "What would taking one thing off your mental checklist look like this week?",
    "Which expectation would you like permission to hold a little more loosely?",
    "What is a kind question I could ask when you seem to be carrying a lot?",
    "Describe one way we can share the weight of an ordinary busy day.",
    "What would feeling ten percent less stretched look like for you tonight?",
    "What responsibility are you carrying that I might not see from the outside?",
    "Would it help more if I listened, helped with one task, or simply stayed nearby?",
    "Name one thing in your backpack that can wait until tomorrow.",
    "What could we take out of the load together without needing to solve everything?"
  ],
  "gentle-signal": [
    "Choose a tiny phrase that means I have room to listen if you want company.",
    "Invent a message for I need a pause, and I still care about this conversation.",
    "What low-pressure question could invite us to reconnect after a distracted day?",
    "Design a small signal for asking whether now is a good time to talk.",
    "Choose a gesture that could mean thank you for understanding without interrupting the moment.",
    "What could we say when we want closeness but do not know what kind yet?",
    "Invent a lighthearted signal for I am getting overwhelmed; can we slow down?",
    "What brief message would reassure you that a quiet reply is not a lack of affection?",
    "Create a phrase for I would love to share something good when you have a minute.",
    "What gentle opening could help us return to a conversation we left unfinished?",
    "Choose a small check-in that leaves room for either yes, later, or not today.",
    "Choose a short phrase that means I want to reconnect when you have room.",
    "What signal could help us pause a tense moment without making either person wrong?",
    "Invent a kind check-in that makes no demand for an immediate answer.",
    "What would a clear, low-pressure invitation to repair sound like in your words?"
  ],
  "five-minute-tradition": [
    "Design a five-minute reunion ritual for days when we have been in different places.",
    "Invent a tiny weekly celebration that requires no purchases or preparation.",
    "What five-minute tradition could turn the end of a chore into a moment together?",
    "Create a short rainy-day ritual with a name that makes us both smile.",
    "Design a tradition we can share by message when our schedules do not overlap.",
    "What could we do for five minutes before a busy weekend to feel like a team?",
    "Invent a tiny ritual for noticing one good thing about our ordinary surroundings.",
    "Create a five-minute tradition built around a song we both enjoy.",
    "What short routine could make a Sunday evening feel a little more welcoming?",
    "Design a five-minute adventure that starts at the nearest doorway.",
    "Invent a tradition with a smaller version for days when we have only one minute.",
    "Invent a five-minute tradition for the start of a weekend together.",
    "What repeatable ritual could fit between finishing work and making dinner?",
    "Choose one tiny thing we could celebrate on the same day each month.",
    "Design a tradition small enough to keep even when the week gets messy."
  ],
  "museum-of-us": [
    "Design a visiting exhibition about a place we both love, using three objects you would borrow.",
    "Which shared moment deserves an entire room in the Museum of Us?",
    "Write the first lines of the audio guide for the exhibit about how we met.",
    "Describe an exhibit that only the two of us would understand.",
    "Our museum has a room for plans that went wrong. What is its most beloved exhibit?",
    "Choose a sound for an interactive exhibit about our everyday life.",
    "Write a curator note for an object we used until it nearly fell apart.",
    "What belongs in the museum gift shop that visitors would find puzzling but we would love?",
    "Design a temporary exhibition about our funniest shared habit.",
    "Write a museum label for a place we cannot physically bring into the collection.",
    "What would you put in a small display called The Beginning of This Chapter?",
    "Choose an everyday object for an exhibit called We Figured It Out Together.",
    "What would the label say beside a receipt, ticket, or note from our story?",
    "Invent a quiet room in our museum where visitors can rest before the next exhibit.",
    "Which ordinary object deserves the most dramatic spotlight in our shared collection?"
  ],
  "wrong-answers-only": [
    "Why do we take so long to choose dinner? Wrong answers only.",
    "What is the secret purpose of our most ordinary shared routine? Be completely incorrect.",
    "Explain why we make each other laugh using the least plausible scientific theory.",
    "Where are we going on our next date? Give the most confidently wrong answer.",
    "What are we actually doing when we say we are having a quiet night in?",
    "Why does one of us always need a snack? Invent a ridiculous explanation.",
    "Explain how we first met as if every important detail had been misheard.",
    "What is the true meaning of our favorite inside joke? Answers must be spectacularly wrong.",
    "Why are we so qualified to run an imaginary tiny kingdom? Give terrible evidence.",
    "What is our couple superpower? Invent the least useful possible option.",
    "Explain why an ordinary household object is obviously our relationship coach.",
    "Why did we really take the scenic route to the kitchen? Wrong answers only.",
    "Invent the official reason our favorite snack is missing from the cupboard.",
    "What extremely suspicious hobby do we secretly share?",
    "Give a ridiculous explanation for why our ordinary Tuesday made the history books."
  ],
  "couple-mascot": [
    "Invent a mascot for our rainy-day plans, including its name and most impractical accessory.",
    "Our mascot needs a rival who is still very lovable. Describe them both.",
    "What would a tiny creature representing our shared sense of humor look like?",
    "Design the mascot of our imaginary kitchen and its signature catchphrase.",
    "Create a mascot for our ability to get through a long week together.",
    "Our mascot has one completely useless magical power. What is it?",
    "Write the first paragraph of our mascot biography, including its suspicious origin.",
    "What advice would a mascot based on our best shared habit give us tonight?",
    "Choose an animal, an outfit, and a favorite snack for our weekend-adventure mascot.",
    "Our mascot is applying for a job. What does its reference from us say?",
    "Design an emblem featuring our mascot that we would put on an imaginary club jacket.",
    "Create a mascot that represents how we recover when a plan goes sideways.",
    "What tiny creature would cheer us on during a week full of errands?",
    "Give our mascot one helpful power and one extremely inconvenient habit.",
    "Choose a catchphrase our mascot uses when we remember to be a team."
  ],
  "tiny-shark-tank": [
    "Pitch an unnecessary gadget that would settle our imaginary blanket disputes.",
    "Invent a product that improves choosing dinner by a very questionable amount.",
    "Sell us a subscription box for our most specific shared interest.",
    "Pitch a tiny service that makes a boring errand slightly more romantic.",
    "Invent a ridiculous app for people who share our sense of humor. Give the sales pitch.",
    "Our inside joke becomes a product. What is it, and why would exactly two people buy it?",
    "Pitch an invention that solves a problem we only encounter on lazy Sundays.",
    "Sell us an extremely overengineered way to leave each other a nice note.",
    "Invent a date-planning device with one brilliant feature and one obvious flaw.",
    "Pitch a travel accessory designed specifically for the two of us.",
    "Our imaginary company needs a flagship product for cozy evenings. Convince your partner to invest.",
    "Pitch a tiny invention that would make one shared chore more pleasant.",
    "Sell your partner on a five-minute adventure with a very modest budget.",
    "Invent a product for people who want to leave a party kindly and on time.",
    "Make a one-minute pitch for a snack-saving device our home desperately needs."
  ],
  "plot-twist": [
    "Retell a shared journey with one invented passenger. Can your partner spot the addition?",
    "Describe a real meal together but secretly change one dramatic detail.",
    "Retell an ordinary errand as an adventure with one fake obstacle for your partner to identify.",
    "Choose a memory and replace one object with an absurdly expensive version. What changed?",
    "Tell a real story from our early days but sneak in one impossible coincidence.",
    "Describe a shared celebration with one convincing but invented surprise.",
    "Retell a small mishap while adding one imaginary heroic rescue.",
    "Describe a real place we have visited with one extra room that never existed.",
    "Tell the story of a good evening while changing one line of dialogue. Can I guess which?",
    "Give a shared memory a different ending and let your partner find where reality changed.",
    "Retell an inside-joke origin with one fake witness. Let your partner investigate.",
    "Tell a short version of a shared memory with one detail changed. Can your partner spot it?",
    "What harmless event from our week would make the best surprise reveal?",
    "Add a gentle plot twist to the story of how we chose our favorite place.",
    "Which small decision in our story had a sweeter result than expected?"
  ],
  "soundtrack-shuffle": [
    "Choose a song for getting ready, one for the journey, and one for the ride home from a date.",
    "Build a three-song soundtrack for a rainy afternoon that gradually gets cozier.",
    "Pick songs for our imaginary cooking-show opening, kitchen disaster, and happy ending.",
    "Choose one song each for our past, our present, and a future adventure.",
    "Make a three-track playlist for surviving an ordinary chore together with style.",
    "Pick a song to make us laugh, a song to help us slow down, and a song for a goodnight.",
    "Choose the soundtrack for a tiny road trip: leaving, getting lost, and finding something lovely.",
    "Build the three-song score for our relationship as a wonderfully low-budget film.",
    "Pick songs for a quiet morning, a spontaneous afternoon, and a long conversation after dark.",
    "Choose a track for each of us and a third that sounds like us together.",
    "Make a three-song soundtrack for our imaginary home: the doorway, the kitchen, and the sofa.",
    "Choose one song for the chapter we are in and one for the chapter we hope to enter.",
    "Build a three-song soundtrack for an ordinary errand that becomes a mini adventure.",
    "What song would help us slow down after a day that moved too fast?",
    "Pick an instrumental theme for the small ritual we want to keep."
  ],
  "emoji-forecast": [
    "Predict our ideal weekend using five emoji, then explain the one your partner is least likely to guess.",
    "Describe a recent shared adventure using five emoji with no words until your partner guesses.",
    "Give tomorrow a five-emoji forecast with one hopeful surprise in it.",
    "Tell the story of our first meeting in five emoji, then decode the strangest choice.",
    "Describe the date you would like next using five emoji and one very unhelpful clue.",
    "Make a five-emoji weather report for our imaginary holiday together.",
    "Predict the plot of our next grocery trip using exactly five emoji.",
    "Use five emoji to describe what a wonderfully lazy day together would contain.",
    "Give our current chapter a five-emoji title sequence and explain your casting choices.",
    "Choose five emoji for an evening that starts badly and ends sweetly. What happens?",
    "Send future-us a forecast in five emoji for something you hope we will try together.",
    "Send three emojis for the kind of evening you would welcome, then explain one of them.",
    "Predict tomorrow with an emoji forecast and one small suggestion for bringing sunshine.",
    "Choose an emoji for what you need, one for what you can offer, and one for our shared mood.",
    "Make a playful forecast for our next date and include one possible plot twist."
  ],
  "closer-than-words": [
    "What kind of quiet company makes you feel especially understood?",
    "Describe a small shared routine that helps distance feel less important.",
    "When do you most appreciate your partner noticing something without being asked?",
    "What is a gentle way to reconnect when we are both distracted?",
    "Which familiar sound, look, or gesture from your partner feels like an invitation?",
    "What tiny detail can turn a practical conversation into a warm one for you?",
    "Describe an ordinary moment when doing the same thing side by side felt connecting.",
    "What could we do for a minute together when neither of us has words left?",
    "Which small sign tells you that your partner is fully present with you?",
    "What affectionate habit would you like us to notice more deliberately?",
    "Describe a moment when silence between us felt comfortable rather than empty.",
    "What low-key invitation helps you feel close without needing a big conversation?",
    "Choose a comfortable way to share space when one of us is quiet.",
    "What small act of attention makes you feel like we are on the same side?",
    "Describe a moment when simply doing the same thing nearby felt connecting."
  ],
  "date-trailer": [
    "Write a trailer for a date that begins with a shared umbrella and a very small mystery.",
    "Our next cozy night becomes a blockbuster. Give it a voice-over and a closing title card.",
    "Tease an ideal date without naming the location, the food, or the activity.",
    "Write a romantic-comedy trailer about two people attempting one ordinary errand together.",
    "Give our dream day trip a dramatic trailer with one excellent review quote.",
    "Write the trailer for a date told entirely through its sounds and tiny details.",
    "Our date trailer has the wrong movie genre. Make an innocent picnic sound like a thriller.",
    "Pitch a date trailer with one spectacular promise that costs absolutely nothing.",
    "Write a trailer for a sequel to a date we would happily revisit.",
    "Tease a spontaneous date using three quick scenes and one unanswered question.",
    "Write a trailer for our ideal slow evening as if it were the adventure of a lifetime.",
    "Write a dramatic trailer line for a very ordinary date we could actually do this week.",
    "Describe the opening shot, the snack, and the surprise cameo in our next outing.",
    "Give a title to an evening with no reservations and one excellent detour.",
    "Pitch a cozy date in three scenes, ending with a reason to make a sequel."
  ],
  "favorite-detail": [
    "What is a small detail in how I speak that you think you would recognize anywhere?",
    "Describe one tiny habit of mine that makes an ordinary moment unmistakably ours.",
    "What detail do you notice when your partner becomes excited about something?",
    "Which small thing about my handwriting, messages, or word choices do you like?",
    "Name a detail about the way your partner moves through a familiar place.",
    "What ordinary preference of mine have you learned so well you can predict it?",
    "Describe a small thing your partner does when they are concentrating.",
    "What is a detail about me that you first overlooked and now find endearing?",
    "Which little expression, phrase, or gesture would you include in a portrait of us?",
    "What tiny sign tells you that I am having a particularly good day?",
    "Name one small detail you would point out if someone asked what makes me me.",
    "Name a small detail your partner pays attention to that makes shared life smoother.",
    "What is something your partner does with care even when nobody praises it?",
    "Choose a detail in your partner's way of thinking that you hope they keep.",
    "What ordinary moment recently showed you a side of your partner you appreciate?"
  ],
  "green-light-tonight": [
    "Would a sweet message, a little flirting, quiet company, or space feel nicest tonight? You can choose none.",
    "What is a low-pressure invitation you would enjoy receiving today, if any?",
    "Name one kind of affection that sounds welcome and one that can wait. Passing is welcome too.",
    "Would you rather be listened to, made to laugh, or left room to rest tonight?",
    "What would help an invitation feel easy to accept or decline without awkwardness?",
    "If you could set the pace of a cozy evening together, what pace would feel comfortable?",
    "What kind of compliment would feel good today? It is okay to prefer no spotlight.",
    "Choose a small way we could show care tonight that asks very little of either of us.",
    "Would you welcome a playful question, a tender one, or a change of subject right now?",
    "What is one gentle way to ask whether you are in the mood for closeness?",
    "What could an especially considerate goodnight look like for you tonight?",
    "Offer one invitation for tonight and make the easiest possible pass feel welcome too.",
    "What kind of closeness sounds good, maybe, or not today? Share only what feels useful.",
    "Name one small thing you would enjoy together and one alternative if energy changes.",
    "What is a clear way to ask for connection while leaving room for either answer?"
  ],
  "chemistry-recipe": [
    "Write a recipe for our perfect ordinary evening, including one ingredient that cannot be bought.",
    "Our laughter is a recipe. What are its three main ingredients and its secret seasoning?",
    "Invent a drink named after our chemistry and explain what each ingredient represents.",
    "What happens if you mix our two strongest qualities with one tiny shared flaw?",
    "Write the instructions for making a good date from one simple plan and two curious people.",
    "Give a favorite shared memory a recipe title and a list of emotional ingredients.",
    "What ingredient would you add to our week, and which one has been a little overpowering?",
    "Describe our teamwork as a recipe that somehow works despite the unusual combination.",
    "Invent a cozy-night recipe with a generous helping of something your partner does well.",
    "Write a warning label for a recipe containing too much of our shared sense of humor.",
    "What are the essential ingredients in a reunion that feels like us?",
    "Write a recipe for a good shared evening with one ingredient each of you contributes.",
    "What is the secret seasoning that makes your teamwork feel like yours?",
    "Mix one part silliness, one part comfort, and one part surprise into a date idea.",
    "Which ingredient would you add when we need a reset, and which can wait?"
  ],
  "doorstep-scene": [
    "Write the first three lines of a reunion scene on a rainy evening, with a familiar bag by the door.",
    "We meet at a station after time apart. What do we each say before going anywhere?",
    "Write a reunion scene where the first meaningful thing is a small gesture rather than a speech.",
    "Imagine arriving with terrible travel hair and excellent news. Write the doorway conversation.",
    "Write three lines for a quiet reunion when one of us is too tired to tell the whole story yet.",
    "Our reunion takes place in a busy airport. Describe how we find each other in the crowd.",
    "Write the first few lines of seeing each other after a long day rather than a long absence.",
    "Imagine a reunion in a place neither of us has visited. What familiar thing happens first?",
    "Write a doorstep scene with one tiny surprise hidden behind your back.",
    "Describe our reunion as the opening of a cozy film, including the first sound we hear.",
    "Write three lines of a reunion scene where everything goes a little wrong and we laugh anyway.",
    "Describe a reunion scene where the first thing you notice is a small familiar detail.",
    "What would make arriving home feel warm even if the day had been ordinary?",
    "Write a short scene about one of you arriving with a tiny surprise and no big plan.",
    "Choose the first line, gesture, and background sound for a welcome you would enjoy."
  ]
}
```


## Wavelength duel

Source: `src/features/session/wavelengthDuelData.js`.

### `WAVELENGTH_PROMPT_COUNT`

```json
5
```

### `WAVELENGTH_MATCHES_TOTAL`

```json
10
```

### `WAVELENGTH_PROMPTS` (157 entries)

```json
[
  {
    "id": "friday-night",
    "options": [
      {
        "id": "a",
        "label": "Takeout + couch fort"
      },
      {
        "id": "b",
        "label": "Out with friends"
      },
      {
        "id": "c",
        "label": "Cooking something new together"
      },
      {
        "id": "d",
        "label": "Stargazing drive"
      }
    ],
    "text": "The ideal Friday night is…"
  },
  {
    "id": "best-gift",
    "options": [
      {
        "id": "a",
        "label": "A handwritten letter"
      },
      {
        "id": "b",
        "label": "A surprise date, planned"
      },
      {
        "id": "c",
        "label": "Something sparkly"
      },
      {
        "id": "d",
        "label": "A whole free day, no plans"
      }
    ],
    "text": "The best gift to receive is…"
  },
  {
    "id": "recharge",
    "options": [
      {
        "id": "a",
        "label": "Quiet solo time"
      },
      {
        "id": "b",
        "label": "Venting it all out"
      },
      {
        "id": "c",
        "label": "A long walk"
      },
      {
        "id": "d",
        "label": "Music + dance break"
      }
    ],
    "text": "After a long day, the recharge looks like…"
  },
  {
    "id": "dream-trip",
    "options": [
      {
        "id": "a",
        "label": "Beach, nothing planned"
      },
      {
        "id": "b",
        "label": "City food tour"
      },
      {
        "id": "c",
        "label": "Cabin in the woods"
      },
      {
        "id": "d",
        "label": "Road trip, no map"
      }
    ],
    "text": "The dream trip together is…"
  },
  {
    "id": "love-moment",
    "options": [
      {
        "id": "a",
        "label": "Coffee in bed"
      },
      {
        "id": "b",
        "label": "A random “thinking of you” text"
      },
      {
        "id": "c",
        "label": "A long, no-rush hug"
      },
      {
        "id": "d",
        "label": "A chore quietly handled"
      }
    ],
    "text": "The smallest moment that says “I love you”…"
  },
  {
    "id": "sunday-morning",
    "options": [
      {
        "id": "a",
        "label": "Coffee and nowhere to be"
      },
      {
        "id": "b",
        "label": "A big cooked breakfast"
      },
      {
        "id": "c",
        "label": "A slow walk, no phones"
      },
      {
        "id": "d",
        "label": "Back to sleep, obviously"
      }
    ],
    "text": "The perfect slow Sunday morning starts with…"
  },
  {
    "id": "chore-least",
    "options": [
      {
        "id": "a",
        "label": "Dishes. Always the dishes"
      },
      {
        "id": "b",
        "label": "Folding laundry"
      },
      {
        "id": "c",
        "label": "Cleaning the bathroom"
      },
      {
        "id": "d",
        "label": "Taking out the trash"
      }
    ],
    "text": "The chore you would happily never do again…"
  },
  {
    "id": "comfort-watch",
    "options": [
      {
        "id": "a",
        "label": "The old sitcom, again"
      },
      {
        "id": "b",
        "label": "A cozy documentary"
      },
      {
        "id": "c",
        "label": "Reality TV, zero shame"
      },
      {
        "id": "d",
        "label": "Whatever is shortest"
      }
    ],
    "text": "The comfort rewatch when nothing else sounds good…"
  },
  {
    "id": "grocery-extra",
    "options": [
      {
        "id": "a",
        "label": "Something from the bakery"
      },
      {
        "id": "b",
        "label": "Fancy cheese, obviously"
      },
      {
        "id": "c",
        "label": "Ice cream, obviously"
      },
      {
        "id": "d",
        "label": "Snacks for the couch"
      }
    ],
    "text": "The grocery run always ends with one extra…"
  },
  {
    "id": "day-over",
    "options": [
      {
        "id": "a",
        "label": "Pajamas immediately"
      },
      {
        "id": "b",
        "label": "A hot shower"
      },
      {
        "id": "c",
        "label": "Couch + blanket cocoon"
      },
      {
        "id": "d",
        "label": "Cooking something nice"
      }
    ],
    "text": "The signal that the day is officially over…"
  },
  {
    "id": "road-trip-role",
    "options": [
      {
        "id": "a",
        "label": "Driver, windows down"
      },
      {
        "id": "b",
        "label": "DJ, full control"
      },
      {
        "id": "c",
        "label": "Navigator with snacks"
      },
      {
        "id": "d",
        "label": "Passenger princess, napping"
      }
    ],
    "text": "On a road trip, your natural role is…"
  },
  {
    "id": "bad-day-fix",
    "options": [
      {
        "id": "a",
        "label": "Vent it all out"
      },
      {
        "id": "b",
        "label": "A walk to clear the head"
      },
      {
        "id": "c",
        "label": "Comfort food, stat"
      },
      {
        "id": "d",
        "label": "Quiet time, then talk"
      }
    ],
    "text": "The fastest fix for a bad day…"
  },
  {
    "id": "weekend-project",
    "options": [
      {
        "id": "a",
        "label": "Rearranging a room"
      },
      {
        "id": "b",
        "label": "Trying a new recipe"
      },
      {
        "id": "c",
        "label": "A thrift-store treasure hunt"
      },
      {
        "id": "d",
        "label": "Absolutely nothing, on purpose"
      }
    ],
    "text": "The ideal low-stakes weekend project…"
  },
  {
    "id": "sleep-essential",
    "options": [
      {
        "id": "a",
        "label": "Total darkness"
      },
      {
        "id": "b",
        "label": "A fan humming"
      },
      {
        "id": "c",
        "label": "The good pillow arrangement"
      },
      {
        "id": "d",
        "label": "Cool room, warm blanket"
      }
    ],
    "text": "The non-negotiable for good sleep…"
  },
  {
    "id": "small-win",
    "options": [
      {
        "id": "a",
        "label": "Dessert, obviously"
      },
      {
        "id": "b",
        "label": "Tell everyone immediately"
      },
      {
        "id": "c",
        "label": "A little dance"
      },
      {
        "id": "d",
        "label": "Bank it quietly, smile all day"
      }
    ],
    "text": "The right way to celebrate a small win…"
  },
  {
    "id": "night-rainy-date",
    "text": "A rainy afternoon together calls for…",
    "options": [
      {
        "id": "a",
        "label": "A blanket and a film"
      },
      {
        "id": "b",
        "label": "Baking something"
      },
      {
        "id": "c",
        "label": "A museum wander"
      },
      {
        "id": "d",
        "label": "A puddle-filled walk"
      }
    ]
  },
  {
    "id": "night-surprise-hour",
    "text": "An unexpected hour together is best spent…",
    "options": [
      {
        "id": "a",
        "label": "Talking with no phones"
      },
      {
        "id": "b",
        "label": "Getting coffee"
      },
      {
        "id": "c",
        "label": "Taking a nap"
      },
      {
        "id": "d",
        "label": "Going somewhere new"
      }
    ]
  },
  {
    "id": "night-tiny-holiday",
    "text": "A made-up holiday for us should celebrate…",
    "options": [
      {
        "id": "a",
        "label": "Our first hello"
      },
      {
        "id": "b",
        "label": "Our best inside joke"
      },
      {
        "id": "c",
        "label": "Doing nothing together"
      },
      {
        "id": "d",
        "label": "Our favorite meal"
      }
    ]
  },
  {
    "id": "night-road-seat",
    "text": "On a road trip, my dream role is…",
    "options": [
      {
        "id": "a",
        "label": "Driver"
      },
      {
        "id": "b",
        "label": "DJ"
      },
      {
        "id": "c",
        "label": "Snack manager"
      },
      {
        "id": "d",
        "label": "Scenery commentator"
      }
    ]
  },
  {
    "id": "night-lost-map",
    "text": "If we got lost in a new city, I would…",
    "options": [
      {
        "id": "a",
        "label": "Find a café first"
      },
      {
        "id": "b",
        "label": "Ask a local"
      },
      {
        "id": "c",
        "label": "Open the map"
      },
      {
        "id": "d",
        "label": "Call it an adventure"
      }
    ]
  },
  {
    "id": "night-souvenir",
    "text": "The souvenir I would keep is…",
    "options": [
      {
        "id": "a",
        "label": "A postcard"
      },
      {
        "id": "b",
        "label": "A ridiculous photo"
      },
      {
        "id": "c",
        "label": "A small local treasure"
      },
      {
        "id": "d",
        "label": "The ticket stub"
      }
    ]
  },
  {
    "id": "night-night-sound",
    "text": "The nicest background sound for a quiet night is…",
    "options": [
      {
        "id": "a",
        "label": "Rain"
      },
      {
        "id": "b",
        "label": "A familiar playlist"
      },
      {
        "id": "c",
        "label": "A crackling fire"
      },
      {
        "id": "d",
        "label": "Comfortable silence"
      }
    ]
  },
  {
    "id": "night-breakfast",
    "text": "Breakfast brought to me should include…",
    "options": [
      {
        "id": "a",
        "label": "Coffee and toast"
      },
      {
        "id": "b",
        "label": "Something sweet"
      },
      {
        "id": "c",
        "label": "Eggs and all the extras"
      },
      {
        "id": "d",
        "label": "Whatever you made"
      }
    ]
  },
  {
    "id": "night-little-help",
    "text": "When I feel overwhelmed, start with…",
    "options": [
      {
        "id": "a",
        "label": "A hug"
      },
      {
        "id": "b",
        "label": "A practical offer"
      },
      {
        "id": "c",
        "label": "Listening"
      },
      {
        "id": "d",
        "label": "A little space"
      }
    ]
  },
  {
    "id": "night-good-news",
    "text": "When I have good news, I want…",
    "options": [
      {
        "id": "a",
        "label": "An excited call"
      },
      {
        "id": "b",
        "label": "A big hug"
      },
      {
        "id": "c",
        "label": "A tiny celebration"
      },
      {
        "id": "d",
        "label": "Time to tell the whole story"
      }
    ]
  },
  {
    "id": "night-surprise-kind",
    "text": "My favorite kind of surprise is…",
    "options": [
      {
        "id": "a",
        "label": "A thoughtful note"
      },
      {
        "id": "b",
        "label": "A planned outing"
      },
      {
        "id": "c",
        "label": "A favorite snack"
      },
      {
        "id": "d",
        "label": "A chore already done"
      }
    ]
  },
  {
    "id": "night-home-detail",
    "text": "The detail that makes a place feel like home is…",
    "options": [
      {
        "id": "a",
        "label": "Warm lighting"
      },
      {
        "id": "b",
        "label": "Familiar smells"
      },
      {
        "id": "c",
        "label": "Photos"
      },
      {
        "id": "d",
        "label": "Someone waiting for me"
      }
    ]
  },
  {
    "id": "night-garden",
    "text": "If we grew something together, I would pick…",
    "options": [
      {
        "id": "a",
        "label": "Herbs"
      },
      {
        "id": "b",
        "label": "Wildflowers"
      },
      {
        "id": "c",
        "label": "Tomatoes"
      },
      {
        "id": "d",
        "label": "A slightly dramatic houseplant"
      }
    ]
  },
  {
    "id": "night-silly-trophy",
    "text": "Our couple trophy should reward…",
    "options": [
      {
        "id": "a",
        "label": "Excellent snack decisions"
      },
      {
        "id": "b",
        "label": "Turning errands into dates"
      },
      {
        "id": "c",
        "label": "Impressive teamwork"
      },
      {
        "id": "d",
        "label": "Unnecessary laughter"
      }
    ]
  },
  {
    "id": "night-mystery-box",
    "text": "I would open a mystery box hoping for…",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A tiny gadget"
      },
      {
        "id": "c",
        "label": "Art supplies"
      },
      {
        "id": "d",
        "label": "A map to somewhere"
      }
    ]
  },
  {
    "id": "night-couple-show",
    "text": "Our imaginary TV show would be…",
    "options": [
      {
        "id": "a",
        "label": "A cozy sitcom"
      },
      {
        "id": "b",
        "label": "A travel series"
      },
      {
        "id": "c",
        "label": "A cooking disaster"
      },
      {
        "id": "d",
        "label": "A very gentle mystery"
      }
    ]
  },
  {
    "id": "night-picnic",
    "text": "The most important picnic item is…",
    "options": [
      {
        "id": "a",
        "label": "The good blanket"
      },
      {
        "id": "b",
        "label": "Excellent food"
      },
      {
        "id": "c",
        "label": "A great view"
      },
      {
        "id": "d",
        "label": "A backup plan for ants"
      }
    ]
  },
  {
    "id": "night-dance",
    "text": "If our song came on in a shop, I would…",
    "options": [
      {
        "id": "a",
        "label": "Dance a little"
      },
      {
        "id": "b",
        "label": "Give you a look"
      },
      {
        "id": "c",
        "label": "Sing quietly"
      },
      {
        "id": "d",
        "label": "Wait until we get outside"
      }
    ]
  },
  {
    "id": "night-museum",
    "text": "Our tiny museum needs an exhibit about…",
    "options": [
      {
        "id": "a",
        "label": "Our first adventure"
      },
      {
        "id": "b",
        "label": "Our strangest meal"
      },
      {
        "id": "c",
        "label": "An ordinary perfect day"
      },
      {
        "id": "d",
        "label": "Our running jokes"
      }
    ]
  },
  {
    "id": "night-week-reset",
    "text": "A fresh start to the week means…",
    "options": [
      {
        "id": "a",
        "label": "A tidy space"
      },
      {
        "id": "b",
        "label": "A shared plan"
      },
      {
        "id": "c",
        "label": "A slow breakfast"
      },
      {
        "id": "d",
        "label": "Something fun to anticipate"
      }
    ]
  },
  {
    "id": "night-future-home",
    "text": "Our imaginary dream home needs…",
    "options": [
      {
        "id": "a",
        "label": "A reading nook"
      },
      {
        "id": "b",
        "label": "A big kitchen"
      },
      {
        "id": "c",
        "label": "A garden"
      },
      {
        "id": "d",
        "label": "A room for making things"
      }
    ]
  },
  {
    "id": "night-pet-name",
    "text": "Our imaginary pet should be named after…",
    "options": [
      {
        "id": "a",
        "label": "A food"
      },
      {
        "id": "b",
        "label": "A grand historical figure"
      },
      {
        "id": "c",
        "label": "A favorite character"
      },
      {
        "id": "d",
        "label": "A completely ordinary person"
      }
    ]
  },
  {
    "id": "night-team-power",
    "text": "Our shared superpower should be…",
    "options": [
      {
        "id": "a",
        "label": "Teleporting together"
      },
      {
        "id": "b",
        "label": "Perfect snack timing"
      },
      {
        "id": "c",
        "label": "Finding lost things"
      },
      {
        "id": "d",
        "label": "Pausing busy days"
      }
    ]
  },
  {
    "id": "night-tiny-adventure",
    "text": "A small adventure I would say yes to is…",
    "options": [
      {
        "id": "a",
        "label": "A mystery train stop"
      },
      {
        "id": "b",
        "label": "A new walking trail"
      },
      {
        "id": "c",
        "label": "An unfamiliar restaurant"
      },
      {
        "id": "d",
        "label": "A sunrise outing"
      }
    ]
  },
  {
    "id": "night-gift-wrap",
    "text": "A gift feels most thoughtful when…",
    "options": [
      {
        "id": "a",
        "label": "It recalls something I said"
      },
      {
        "id": "b",
        "label": "You made it"
      },
      {
        "id": "c",
        "label": "It gives us time together"
      },
      {
        "id": "d",
        "label": "It makes daily life easier"
      }
    ]
  },
  {
    "id": "night-photo-style",
    "text": "My favorite photo of us would be…",
    "options": [
      {
        "id": "a",
        "label": "Laughing mid-sentence"
      },
      {
        "id": "b",
        "label": "Somewhere beautiful"
      },
      {
        "id": "c",
        "label": "A slightly blurry candid"
      },
      {
        "id": "d",
        "label": "An ordinary day at home"
      }
    ]
  },
  {
    "id": "night-quiet-company",
    "text": "Quiet company feels best when we…",
    "options": [
      {
        "id": "a",
        "label": "Read side by side"
      },
      {
        "id": "b",
        "label": "Cook without rushing"
      },
      {
        "id": "c",
        "label": "Watch the sky"
      },
      {
        "id": "d",
        "label": "Work on separate hobbies"
      }
    ]
  },
  {
    "id": "night-first-stop",
    "text": "At a fair, I would head straight for…",
    "options": [
      {
        "id": "a",
        "label": "The food"
      },
      {
        "id": "b",
        "label": "The games"
      },
      {
        "id": "c",
        "label": "The biggest ride"
      },
      {
        "id": "d",
        "label": "The animals"
      }
    ]
  },
  {
    "id": "night-dream-class",
    "text": "A class I would take with you is…",
    "options": [
      {
        "id": "a",
        "label": "Pottery"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Dancing"
      },
      {
        "id": "d",
        "label": "Something unexpectedly niche"
      }
    ]
  },
  {
    "id": "night-time-capsule",
    "text": "Our time capsule should include…",
    "options": [
      {
        "id": "a",
        "label": "A letter"
      },
      {
        "id": "b",
        "label": "A playlist"
      },
      {
        "id": "c",
        "label": "A photo"
      },
      {
        "id": "d",
        "label": "A very specific inside joke"
      }
    ]
  },
  {
    "id": "night-comfort-color",
    "text": "A room that helps me relax would feel…",
    "options": [
      {
        "id": "a",
        "label": "Warm and golden"
      },
      {
        "id": "b",
        "label": "Cool and blue"
      },
      {
        "id": "c",
        "label": "Soft and green"
      },
      {
        "id": "d",
        "label": "Bright and airy"
      }
    ]
  },
  {
    "id": "night-staycation",
    "text": "The best part of a staycation is…",
    "options": [
      {
        "id": "a",
        "label": "No alarm"
      },
      {
        "id": "b",
        "label": "Room-service-style breakfast"
      },
      {
        "id": "c",
        "label": "Exploring our own town"
      },
      {
        "id": "d",
        "label": "Ignoring the to-do list"
      }
    ]
  },
  {
    "id": "night-secret-talent",
    "text": "A silly talent I would like us to master is…",
    "options": [
      {
        "id": "a",
        "label": "A duet"
      },
      {
        "id": "b",
        "label": "Card tricks"
      },
      {
        "id": "c",
        "label": "Elaborate pancake art"
      },
      {
        "id": "d",
        "label": "A synchronized entrance"
      }
    ]
  },
  {
    "id": "night-walk-choice",
    "text": "On a walk, I would rather find…",
    "options": [
      {
        "id": "a",
        "label": "Water"
      },
      {
        "id": "b",
        "label": "A garden"
      },
      {
        "id": "c",
        "label": "An interesting street"
      },
      {
        "id": "d",
        "label": "A place to sit"
      }
    ]
  },
  {
    "id": "night-reunion",
    "text": "After time apart, my ideal first moment is…",
    "options": [
      {
        "id": "a",
        "label": "A long hug"
      },
      {
        "id": "b",
        "label": "Telling every little story"
      },
      {
        "id": "c",
        "label": "Food together"
      },
      {
        "id": "d",
        "label": "Settling in quietly"
      }
    ]
  },
  {
    "id": "night-small-tradition",
    "text": "A weekly tradition I would enjoy is…",
    "options": [
      {
        "id": "a",
        "label": "A shared breakfast"
      },
      {
        "id": "b",
        "label": "A walk"
      },
      {
        "id": "c",
        "label": "A game night"
      },
      {
        "id": "d",
        "label": "Trying a new recipe"
      }
    ]
  },
  {
    "id": "night-movie-role",
    "text": "In an adventure movie, I would be…",
    "options": [
      {
        "id": "a",
        "label": "The planner"
      },
      {
        "id": "b",
        "label": "The brave improviser"
      },
      {
        "id": "c",
        "label": "The comic relief"
      },
      {
        "id": "d",
        "label": "The one with the supplies"
      }
    ]
  },
  {
    "id": "night-winter-date",
    "text": "A cold-weather date should involve…",
    "options": [
      {
        "id": "a",
        "label": "Hot drinks"
      },
      {
        "id": "b",
        "label": "A snowy walk"
      },
      {
        "id": "c",
        "label": "A warm kitchen"
      },
      {
        "id": "d",
        "label": "A blanket fortress"
      }
    ]
  },
  {
    "id": "night-summer-date",
    "text": "A summer evening together needs…",
    "options": [
      {
        "id": "a",
        "label": "A sunset"
      },
      {
        "id": "b",
        "label": "Ice cream"
      },
      {
        "id": "c",
        "label": "An outdoor concert"
      },
      {
        "id": "d",
        "label": "A quiet porch"
      }
    ]
  },
  {
    "id": "night-one-day-off",
    "text": "One responsibility I would love a day off from is…",
    "options": [
      {
        "id": "a",
        "label": "Making decisions"
      },
      {
        "id": "b",
        "label": "Cooking"
      },
      {
        "id": "c",
        "label": "Tidying"
      },
      {
        "id": "d",
        "label": "Watching the clock"
      }
    ]
  },
  {
    "id": "night-message",
    "text": "The message I would love to get today is…",
    "options": [
      {
        "id": "a",
        "label": "I am proud of you"
      },
      {
        "id": "b",
        "label": "I saved you some"
      },
      {
        "id": "c",
        "label": "Want to go somewhere?"
      },
      {
        "id": "d",
        "label": "No rush, take your time"
      }
    ]
  },
  {
    "id": "night-dream-shop",
    "text": "Our imaginary shop would sell…",
    "options": [
      {
        "id": "a",
        "label": "Books and tea"
      },
      {
        "id": "b",
        "label": "Odd little treasures"
      },
      {
        "id": "c",
        "label": "Plants"
      },
      {
        "id": "d",
        "label": "Desserts"
      }
    ]
  },
  {
    "id": "night-treasure",
    "text": "The best treasure hunt would end with…",
    "options": [
      {
        "id": "a",
        "label": "A personal letter"
      },
      {
        "id": "b",
        "label": "A picnic"
      },
      {
        "id": "c",
        "label": "An unexpected view"
      },
      {
        "id": "d",
        "label": "A wonderfully silly prize"
      }
    ]
  },
  {
    "id": "night-learning-us",
    "text": "Something I would enjoy learning about you is…",
    "options": [
      {
        "id": "a",
        "label": "A childhood favorite"
      },
      {
        "id": "b",
        "label": "A quiet ambition"
      },
      {
        "id": "c",
        "label": "A surprising opinion"
      },
      {
        "id": "d",
        "label": "Your ideal ordinary day"
      }
    ]
  },
  {
    "id": "night-spare-room",
    "text": "A spare room for us would become…",
    "options": [
      {
        "id": "a",
        "label": "A creative studio"
      },
      {
        "id": "b",
        "label": "A game room"
      },
      {
        "id": "c",
        "label": "A library"
      },
      {
        "id": "d",
        "label": "A peaceful retreat"
      }
    ]
  },
  {
    "id": "night-wrong-turn",
    "text": "The best accidental detour would lead to…",
    "options": [
      {
        "id": "a",
        "label": "A bakery"
      },
      {
        "id": "b",
        "label": "A beautiful overlook"
      },
      {
        "id": "c",
        "label": "A festival"
      },
      {
        "id": "d",
        "label": "A tiny bookstore"
      }
    ]
  },
  {
    "id": "night-party-exit",
    "text": "Our ideal party exit is…",
    "options": [
      {
        "id": "a",
        "label": "Early, with snacks"
      },
      {
        "id": "b",
        "label": "After one last conversation"
      },
      {
        "id": "c",
        "label": "When the music ends"
      },
      {
        "id": "d",
        "label": "A perfectly timed shared glance"
      }
    ]
  },
  {
    "id": "night-little-luxury",
    "text": "The little luxury I would choose today is…",
    "options": [
      {
        "id": "a",
        "label": "Fresh sheets"
      },
      {
        "id": "b",
        "label": "A really good drink"
      },
      {
        "id": "c",
        "label": "Uninterrupted hobby time"
      },
      {
        "id": "d",
        "label": "A meal I did not plan"
      }
    ]
  },
  {
    "id": "night-week-keepsake",
    "text": "I would remember this week through…",
    "options": [
      {
        "id": "a",
        "label": "A photo"
      },
      {
        "id": "b",
        "label": "A funny quote"
      },
      {
        "id": "c",
        "label": "A song"
      },
      {
        "id": "d",
        "label": "One quiet moment"
      }
    ]
  },
  {
    "id": "night-shared-quest",
    "text": "Our next tiny shared quest should be…",
    "options": [
      {
        "id": "a",
        "label": "Find the best local pastry"
      },
      {
        "id": "b",
        "label": "Learn one new game"
      },
      {
        "id": "c",
        "label": "Visit somewhere nearby"
      },
      {
        "id": "d",
        "label": "Make something by hand"
      }
    ]
  },
  {
    "id": "wavelength-after-work",
    "text": "After work, the nicest welcome is…",
    "options": [
      {
        "id": "a",
        "label": "A few minutes to decompress"
      },
      {
        "id": "b",
        "label": "A quick hello and a hug"
      },
      {
        "id": "c",
        "label": "A snack already waiting"
      },
      {
        "id": "d",
        "label": "A question about my day"
      }
    ]
  },
  {
    "id": "wavelength-errand-together",
    "text": "An ordinary errand becomes a date when we…",
    "options": [
      {
        "id": "a",
        "label": "Get a treat on the way"
      },
      {
        "id": "b",
        "label": "Take the scenic route"
      },
      {
        "id": "c",
        "label": "Make up a silly challenge"
      },
      {
        "id": "d",
        "label": "Leave time to browse"
      }
    ]
  },
  {
    "id": "wavelength-rain-plan",
    "text": "A rainy day off is best spent…",
    "options": [
      {
        "id": "a",
        "label": "Cooking something cozy"
      },
      {
        "id": "b",
        "label": "Reading in the same room"
      },
      {
        "id": "c",
        "label": "Watching a double feature"
      },
      {
        "id": "d",
        "label": "Putting on rain gear and going out"
      }
    ]
  },
  {
    "id": "wavelength-coffee-order",
    "text": "A little morning pick-me-up would be…",
    "options": [
      {
        "id": "a",
        "label": "Coffee made just right"
      },
      {
        "id": "b",
        "label": "Tea and a quiet start"
      },
      {
        "id": "c",
        "label": "A favorite breakfast"
      },
      {
        "id": "d",
        "label": "A cheerful message"
      }
    ]
  },
  {
    "id": "wavelength-late-start",
    "text": "A slow morning together should begin with…",
    "options": [
      {
        "id": "a",
        "label": "No alarm and no plan"
      },
      {
        "id": "b",
        "label": "Breakfast in pajamas"
      },
      {
        "id": "c",
        "label": "A walk for fresh air"
      },
      {
        "id": "d",
        "label": "Music while we get ready"
      }
    ]
  },
  {
    "id": "wavelength-celebrate-news",
    "text": "When good news arrives, I first want to…",
    "options": [
      {
        "id": "a",
        "label": "Tell you every detail"
      },
      {
        "id": "b",
        "label": "Celebrate with a favorite meal"
      },
      {
        "id": "c",
        "label": "Share a happy hug"
      },
      {
        "id": "d",
        "label": "Make a plan for what comes next"
      }
    ]
  },
  {
    "id": "wavelength-rough-evening",
    "text": "When the evening has been a lot, I would choose…",
    "options": [
      {
        "id": "a",
        "label": "A quiet reset together"
      },
      {
        "id": "b",
        "label": "A little humor"
      },
      {
        "id": "c",
        "label": "An easy dinner"
      },
      {
        "id": "d",
        "label": "Early sleep and a fresh start"
      }
    ]
  },
  {
    "id": "wavelength-spontaneous-date",
    "text": "A spontaneous date sounds most like…",
    "options": [
      {
        "id": "a",
        "label": "Dessert somewhere nearby"
      },
      {
        "id": "b",
        "label": "A drive with music"
      },
      {
        "id": "c",
        "label": "A walk somewhere pretty"
      },
      {
        "id": "d",
        "label": "A game at home"
      }
    ]
  },
  {
    "id": "wavelength-homecoming",
    "text": "Coming home feels especially good when…",
    "options": [
      {
        "id": "a",
        "label": "The lights are warm"
      },
      {
        "id": "b",
        "label": "There is something good to eat"
      },
      {
        "id": "c",
        "label": "The place is peaceful"
      },
      {
        "id": "d",
        "label": "We have a small ritual"
      }
    ]
  },
  {
    "id": "wavelength-shared-playlist",
    "text": "Our shared playlist needs more…",
    "options": [
      {
        "id": "a",
        "label": "Songs we can sing loudly"
      },
      {
        "id": "b",
        "label": "Soft background music"
      },
      {
        "id": "c",
        "label": "Old favorites"
      },
      {
        "id": "d",
        "label": "New finds to trade"
      }
    ]
  },
  {
    "id": "wavelength-photo-memory",
    "text": "The photo I would most want from a date is…",
    "options": [
      {
        "id": "a",
        "label": "A candid laugh"
      },
      {
        "id": "b",
        "label": "The place we went"
      },
      {
        "id": "c",
        "label": "A tiny detail we noticed"
      },
      {
        "id": "d",
        "label": "A posed picture together"
      }
    ]
  },
  {
    "id": "wavelength-food-adventure",
    "text": "Trying a new place is more fun when…",
    "options": [
      {
        "id": "a",
        "label": "We split a few dishes"
      },
      {
        "id": "b",
        "label": "We each order a surprise"
      },
      {
        "id": "c",
        "label": "We pick somewhere cozy"
      },
      {
        "id": "d",
        "label": "We wander until something looks good"
      }
    ]
  },
  {
    "id": "wavelength-little-note",
    "text": "A note left for me would be sweetest if it…",
    "options": [
      {
        "id": "a",
        "label": "Made me laugh"
      },
      {
        "id": "b",
        "label": "Reminded me I am loved"
      },
      {
        "id": "c",
        "label": "Pointed to a small surprise"
      },
      {
        "id": "d",
        "label": "Said you noticed my effort"
      }
    ]
  },
  {
    "id": "wavelength-weeknight-date",
    "text": "A good weeknight date can be as simple as…",
    "options": [
      {
        "id": "a",
        "label": "Making dinner side by side"
      },
      {
        "id": "b",
        "label": "A walk after the day ends"
      },
      {
        "id": "c",
        "label": "A favorite show and a snack"
      },
      {
        "id": "d",
        "label": "Talking somewhere without screens"
      }
    ]
  },
  {
    "id": "wavelength-doing-nothing",
    "text": "Doing nothing together looks like…",
    "options": [
      {
        "id": "a",
        "label": "Separate books, same couch"
      },
      {
        "id": "b",
        "label": "A long nap"
      },
      {
        "id": "c",
        "label": "Sitting outside"
      },
      {
        "id": "d",
        "label": "A comfort show on low volume"
      }
    ]
  },
  {
    "id": "wavelength-tiny-surprise",
    "text": "The best tiny surprise in an ordinary day is…",
    "options": [
      {
        "id": "a",
        "label": "A favorite snack"
      },
      {
        "id": "b",
        "label": "A kind text"
      },
      {
        "id": "c",
        "label": "A task already handled"
      },
      {
        "id": "d",
        "label": "A little detour together"
      }
    ]
  },
  {
    "id": "wavelength-shared-hobby",
    "text": "A hobby we could enjoy side by side is…",
    "options": [
      {
        "id": "a",
        "label": "Growing plants"
      },
      {
        "id": "b",
        "label": "Making something by hand"
      },
      {
        "id": "c",
        "label": "Learning a game"
      },
      {
        "id": "d",
        "label": "Exploring local places"
      }
    ]
  },
  {
    "id": "wavelength-morning-message",
    "text": "A morning message I would enjoy most says…",
    "options": [
      {
        "id": "a",
        "label": "Hope your day feels easy"
      },
      {
        "id": "b",
        "label": "I saved you some coffee"
      },
      {
        "id": "c",
        "label": "Looking forward to seeing you"
      },
      {
        "id": "d",
        "label": "Here is something that made me smile"
      }
    ]
  },
  {
    "id": "wavelength-goodbyes",
    "text": "A goodbye before a busy day feels best with…",
    "options": [
      {
        "id": "a",
        "label": "A lingering hug"
      },
      {
        "id": "b",
        "label": "A playful send-off"
      },
      {
        "id": "c",
        "label": "A quick check-in plan"
      },
      {
        "id": "d",
        "label": "A small note for later"
      }
    ]
  },
  {
    "id": "wavelength-wind-down",
    "text": "The best way for us to wind down is…",
    "options": [
      {
        "id": "a",
        "label": "Talk through the day"
      },
      {
        "id": "b",
        "label": "Listen to something calming"
      },
      {
        "id": "c",
        "label": "Make a simple snack"
      },
      {
        "id": "d",
        "label": "Sit quietly together"
      }
    ]
  },
  {
    "id": "wavelength-weekend-outing",
    "text": "For a weekend outing, I would pick…",
    "options": [
      {
        "id": "a",
        "label": "A market or little shop"
      },
      {
        "id": "b",
        "label": "A trail or garden"
      },
      {
        "id": "c",
        "label": "A museum or gallery"
      },
      {
        "id": "d",
        "label": "A neighborhood we have not explored"
      }
    ]
  },
  {
    "id": "wavelength-shared-meal",
    "text": "A meal feels more special when…",
    "options": [
      {
        "id": "a",
        "label": "We cook it together"
      },
      {
        "id": "b",
        "label": "We eat somewhere with a view"
      },
      {
        "id": "c",
        "label": "We make a familiar favorite"
      },
      {
        "id": "d",
        "label": "We take our time at the table"
      }
    ]
  },
  {
    "id": "wavelength-small-compliment",
    "text": "A compliment that would brighten my day is about…",
    "options": [
      {
        "id": "a",
        "label": "Something I worked hard on"
      },
      {
        "id": "b",
        "label": "A small way I care for you"
      },
      {
        "id": "c",
        "label": "My sense of humor"
      },
      {
        "id": "d",
        "label": "Who I am when nobody is watching"
      }
    ]
  },
  {
    "id": "wavelength-comfort-object",
    "text": "For a cozy evening, I reach for…",
    "options": [
      {
        "id": "a",
        "label": "A soft blanket"
      },
      {
        "id": "b",
        "label": "A warm drink"
      },
      {
        "id": "c",
        "label": "Comfortable clothes"
      },
      {
        "id": "d",
        "label": "A familiar book or show"
      }
    ]
  },
  {
    "id": "wavelength-walk-pace",
    "text": "The best kind of walk together is…",
    "options": [
      {
        "id": "a",
        "label": "A meandering one with lots of stops"
      },
      {
        "id": "b",
        "label": "A brisk walk with a destination"
      },
      {
        "id": "c",
        "label": "A quiet walk without a plan"
      },
      {
        "id": "d",
        "label": "A short loop before dinner"
      }
    ]
  },
  {
    "id": "wavelength-surprise-date-size",
    "text": "A date surprise is best when it is…",
    "options": [
      {
        "id": "a",
        "label": "A tiny thoughtful detail"
      },
      {
        "id": "b",
        "label": "A whole afternoon planned"
      },
      {
        "id": "c",
        "label": "A simple invitation to choose together"
      },
      {
        "id": "d",
        "label": "A familiar favorite made special"
      }
    ]
  },
  {
    "id": "wavelength-shared-space",
    "text": "Our best shared space would have…",
    "options": [
      {
        "id": "a",
        "label": "A big comfortable couch"
      },
      {
        "id": "b",
        "label": "A table for projects and snacks"
      },
      {
        "id": "c",
        "label": "A sunny spot by a window"
      },
      {
        "id": "d",
        "label": "A little outdoor corner"
      }
    ]
  },
  {
    "id": "wavelength-music-mood",
    "text": "The right music for a calm evening is…",
    "options": [
      {
        "id": "a",
        "label": "Piano or strings"
      },
      {
        "id": "b",
        "label": "Soft acoustic songs"
      },
      {
        "id": "c",
        "label": "Rain or nature sounds"
      },
      {
        "id": "d",
        "label": "A familiar album from start to finish"
      }
    ]
  },
  {
    "id": "wavelength-dessert-choice",
    "text": "For a shared dessert, I would choose…",
    "options": [
      {
        "id": "a",
        "label": "Something warm from the oven"
      },
      {
        "id": "b",
        "label": "A few bites of everything"
      },
      {
        "id": "c",
        "label": "A favorite ice cream"
      },
      {
        "id": "d",
        "label": "A new flavor to try"
      }
    ]
  },
  {
    "id": "wavelength-date-keepsake",
    "text": "The keepsake from a simple date I would save is…",
    "options": [
      {
        "id": "a",
        "label": "A photo booth strip"
      },
      {
        "id": "b",
        "label": "A ticket or receipt"
      },
      {
        "id": "c",
        "label": "A note about the best moment"
      },
      {
        "id": "d",
        "label": "A small thing we found"
      }
    ]
  },
  {
    "id": "wavelength-recharge-together",
    "text": "Recharging together can mean…",
    "options": [
      {
        "id": "a",
        "label": "A little conversation, then quiet"
      },
      {
        "id": "b",
        "label": "Doing our own things nearby"
      },
      {
        "id": "c",
        "label": "Getting outside for fresh air"
      },
      {
        "id": "d",
        "label": "Making something easy to eat"
      }
    ]
  },
  {
    "id": "wavelength-shared-ritual",
    "text": "A small ritual I would look forward to is…",
    "options": [
      {
        "id": "a",
        "label": "A goodnight check-in"
      },
      {
        "id": "b",
        "label": "A weekly treat stop"
      },
      {
        "id": "c",
        "label": "A song we play while cooking"
      },
      {
        "id": "d",
        "label": "A short walk after dinner"
      }
    ]
  },
  {
    "id": "wavelength-unexpected-free-day",
    "text": "With an unexpected free day, I would rather…",
    "options": [
      {
        "id": "a",
        "label": "Stay local and keep it easy"
      },
      {
        "id": "b",
        "label": "Take a short day trip"
      },
      {
        "id": "c",
        "label": "Finish one satisfying project"
      },
      {
        "id": "d",
        "label": "Leave the whole day open"
      }
    ]
  },
  {
    "id": "wavelength-kindness-receive",
    "text": "A practical kindness that would help me today is…",
    "options": [
      {
        "id": "a",
        "label": "Taking one task off my list"
      },
      {
        "id": "b",
        "label": "Bringing me something to eat"
      },
      {
        "id": "c",
        "label": "Making a decision for us"
      },
      {
        "id": "d",
        "label": "Giving me uninterrupted rest"
      }
    ]
  },
  {
    "id": "wavelength-talk-setting",
    "text": "For a good conversation, I prefer…",
    "options": [
      {
        "id": "a",
        "label": "A walk side by side"
      },
      {
        "id": "b",
        "label": "A quiet table"
      },
      {
        "id": "c",
        "label": "A relaxed drive"
      },
      {
        "id": "d",
        "label": "A late-night check-in at home"
      }
    ]
  },
  {
    "id": "wavelength-shared-laugh",
    "text": "The kind of laugh I want more of is…",
    "options": [
      {
        "id": "a",
        "label": "A ridiculous inside joke"
      },
      {
        "id": "b",
        "label": "A story that gets funnier each time"
      },
      {
        "id": "c",
        "label": "A playful competition"
      },
      {
        "id": "d",
        "label": "Finding humor in a small mishap"
      }
    ]
  },
  {
    "id": "wavelength-celebration-style",
    "text": "For a personal milestone, I would enjoy…",
    "options": [
      {
        "id": "a",
        "label": "A quiet proud moment together"
      },
      {
        "id": "b",
        "label": "A favorite meal"
      },
      {
        "id": "c",
        "label": "A small gathering"
      },
      {
        "id": "d",
        "label": "A surprise note or keepsake"
      }
    ]
  },
  {
    "id": "wavelength-home-evening",
    "text": "A comfortable evening at home includes…",
    "options": [
      {
        "id": "a",
        "label": "Cooking with music on"
      },
      {
        "id": "b",
        "label": "A blanket and a movie"
      },
      {
        "id": "c",
        "label": "A shared project"
      },
      {
        "id": "d",
        "label": "Time to unwind in the same room"
      }
    ]
  },
  {
    "id": "wavelength-travel-memory",
    "text": "On a trip, the moment I remember longest is often…",
    "options": [
      {
        "id": "a",
        "label": "A meal we discovered"
      },
      {
        "id": "b",
        "label": "A view we did not expect"
      },
      {
        "id": "c",
        "label": "A funny wrong turn"
      },
      {
        "id": "d",
        "label": "A slow morning with nowhere to be"
      }
    ]
  },
  {
    "id": "wavelength-encouragement-style",
    "text": "When I am trying something new, encouragement feels best as…",
    "options": [
      {
        "id": "a",
        "label": "You have got this"
      },
      {
        "id": "b",
        "label": "Want me beside you?"
      },
      {
        "id": "c",
        "label": "I can help with the first step"
      },
      {
        "id": "d",
        "label": "Tell me how it goes when you are ready"
      }
    ]
  },
  {
    "id": "wavelength-little-treat",
    "text": "A small treat that can rescue an ordinary afternoon is…",
    "options": [
      {
        "id": "a",
        "label": "A cold drink"
      },
      {
        "id": "b",
        "label": "A bakery stop"
      },
      {
        "id": "c",
        "label": "Ten minutes outside"
      },
      {
        "id": "d",
        "label": "A message from you"
      }
    ]
  },
  {
    "id": "wavelength-evening-outside",
    "text": "A little time outside together sounds best at…",
    "options": [
      {
        "id": "a",
        "label": "Sunset"
      },
      {
        "id": "b",
        "label": "A cool clear night"
      },
      {
        "id": "c",
        "label": "A warm early morning"
      },
      {
        "id": "d",
        "label": "Anytime the air feels good"
      }
    ]
  },
  {
    "id": "wavelength-household-win",
    "text": "The most satisfying shared household win is…",
    "options": [
      {
        "id": "a",
        "label": "A clear kitchen counter"
      },
      {
        "id": "b",
        "label": "Fresh sheets on the bed"
      },
      {
        "id": "c",
        "label": "A finished small repair"
      },
      {
        "id": "d",
        "label": "A tidy room before relaxing"
      }
    ]
  },
  {
    "id": "wavelength-date-conversation",
    "text": "On a date, I most enjoy talking about…",
    "options": [
      {
        "id": "a",
        "label": "A memory we both love"
      },
      {
        "id": "b",
        "label": "Something we are curious about"
      },
      {
        "id": "c",
        "label": "A future little plan"
      },
      {
        "id": "d",
        "label": "Whatever funny thing happened today"
      }
    ]
  },
  {
    "id": "wavelength-low-energy-connection",
    "text": "When we are both low on energy, connection can be…",
    "options": [
      {
        "id": "a",
        "label": "A hand held quietly"
      },
      {
        "id": "b",
        "label": "A familiar show together"
      },
      {
        "id": "c",
        "label": "A simple check-in"
      },
      {
        "id": "d",
        "label": "Sharing a snack without a plan"
      }
    ]
  },
  {
    "id": "wavelength-noticed-effort",
    "text": "A small sign that you noticed my effort would be…",
    "options": [
      {
        "id": "a",
        "label": "A thank-you out loud"
      },
      {
        "id": "b",
        "label": "Taking the next small task"
      },
      {
        "id": "c",
        "label": "A quick affectionate touch"
      },
      {
        "id": "d",
        "label": "A note or message later"
      }
    ]
  },
  {
    "id": "wavelength-small-win",
    "text": "After a small personal win, I would most enjoy…",
    "options": [
      {
        "id": "a",
        "label": "A proud little cheer"
      },
      {
        "id": "b",
        "label": "A favorite treat"
      },
      {
        "id": "c",
        "label": "A hug and a quiet moment"
      },
      {
        "id": "d",
        "label": "Making a plan for what comes next"
      }
    ]
  },
  {
    "id": "wavelength-tired-day-support",
    "text": "When I am worn out, the kindest first move is…",
    "options": [
      {
        "id": "a",
        "label": "Listen while I talk"
      },
      {
        "id": "b",
        "label": "Help with one practical thing"
      },
      {
        "id": "c",
        "label": "Make me laugh"
      },
      {
        "id": "d",
        "label": "Give me a little quiet"
      }
    ]
  },
  {
    "id": "wavelength-milestone-style",
    "text": "For a milestone that matters to me, I would choose…",
    "options": [
      {
        "id": "a",
        "label": "A private moment together"
      },
      {
        "id": "b",
        "label": "A favorite meal"
      },
      {
        "id": "c",
        "label": "A small keepsake"
      },
      {
        "id": "d",
        "label": "A day out to remember"
      }
    ]
  },
  {
    "id": "wavelength-shared-ritual-time",
    "text": "A new little ritual would fit our week best…",
    "options": [
      {
        "id": "a",
        "label": "At breakfast"
      },
      {
        "id": "b",
        "label": "After work or school"
      },
      {
        "id": "c",
        "label": "During a weekend outing"
      },
      {
        "id": "d",
        "label": "Before bed"
      }
    ]
  },
  {
    "id": "wavelength-reunion-mood",
    "text": "After a day apart, I most like to reconnect by…",
    "options": [
      {
        "id": "a",
        "label": "Sharing the day’s stories"
      },
      {
        "id": "b",
        "label": "A long hug first"
      },
      {
        "id": "c",
        "label": "Doing something ordinary side by side"
      },
      {
        "id": "d",
        "label": "Taking a little time to settle in"
      }
    ]
  },
  {
    "id": "wavelength-goal-support",
    "text": "When I am working toward something, support feels most like…",
    "options": [
      {
        "id": "a",
        "label": "Cheering me on"
      },
      {
        "id": "b",
        "label": "Helping me make a plan"
      },
      {
        "id": "c",
        "label": "Checking in later"
      },
      {
        "id": "d",
        "label": "Making room for me to focus"
      }
    ]
  },
  {
    "id": "wavelength-date-planning-style",
    "text": "Planning a date is most fun for me when…",
    "options": [
      {
        "id": "a",
        "label": "Every detail is a surprise"
      },
      {
        "id": "b",
        "label": "We choose the main idea together"
      },
      {
        "id": "c",
        "label": "We pick a place and improvise"
      },
      {
        "id": "d",
        "label": "We keep it familiar and easy"
      }
    ]
  },
  {
    "id": "wavelength-shared-values-moment",
    "text": "A good day together feels most like we…",
    "options": [
      {
        "id": "a",
        "label": "Made time for each other"
      },
      {
        "id": "b",
        "label": "Tried something new"
      },
      {
        "id": "c",
        "label": "Helped someone out"
      },
      {
        "id": "d",
        "label": "Found laughter in the ordinary"
      }
    ]
  },
  {
    "id": "wavelength-thoughtful-message",
    "text": "A message from you in the middle of the day should…",
    "options": [
      {
        "id": "a",
        "label": "Make me smile"
      },
      {
        "id": "b",
        "label": "Tell me you are thinking of me"
      },
      {
        "id": "c",
        "label": "Share a little story"
      },
      {
        "id": "d",
        "label": "Help me look forward to later"
      }
    ]
  },
  {
    "id": "wavelength-memory-keepsake",
    "text": "From a lovely ordinary day, I would most want to keep…",
    "options": [
      {
        "id": "a",
        "label": "A candid photo"
      },
      {
        "id": "b",
        "label": "A funny quote"
      },
      {
        "id": "c",
        "label": "A little object from the day"
      },
      {
        "id": "d",
        "label": "A few lines about how it felt"
      }
    ]
  },
  {
    "id": "wavelength-comforting-affection",
    "text": "Everyday affection feels especially good when it is…",
    "options": [
      {
        "id": "a",
        "label": "A hand to hold"
      },
      {
        "id": "b",
        "label": "A hello or goodbye hug"
      },
      {
        "id": "c",
        "label": "Leaning close while we relax"
      },
      {
        "id": "d",
        "label": "A spontaneous kiss"
      }
    ]
  },
  {
    "id": "wavelength-together-at-home",
    "text": "The best way to share a quiet evening at home is…",
    "options": [
      {
        "id": "a",
        "label": "Make something side by side"
      },
      {
        "id": "b",
        "label": "Read or do hobbies nearby"
      },
      {
        "id": "c",
        "label": "Watch a favorite together"
      },
      {
        "id": "d",
        "label": "Sit and talk without a plan"
      }
    ]
  },
  {
    "id": "wavelength-micro-adventure",
    "text": "A small adventure I would happily say yes to is…",
    "options": [
      {
        "id": "a",
        "label": "A new café or bakery"
      },
      {
        "id": "b",
        "label": "A different walking route"
      },
      {
        "id": "c",
        "label": "A local event we have not tried"
      },
      {
        "id": "d",
        "label": "A short drive with a playlist"
      }
    ]
  },
  {
    "id": "wavelength-future-tradition",
    "text": "A tradition I would be excited to look back on is…",
    "options": [
      {
        "id": "a",
        "label": "A yearly photo in the same place"
      },
      {
        "id": "b",
        "label": "A special meal we make"
      },
      {
        "id": "c",
        "label": "A little trip we repeat"
      },
      {
        "id": "d",
        "label": "A day we keep unscheduled"
      }
    ]
  },
  {
    "id": "wavelength-shared-learning",
    "text": "If we learned something together, I would pick…",
    "options": [
      {
        "id": "a",
        "label": "A recipe or cooking skill"
      },
      {
        "id": "b",
        "label": "A dance or song"
      },
      {
        "id": "c",
        "label": "A hands-on craft"
      },
      {
        "id": "d",
        "label": "A topic we can explore at our own pace"
      }
    ]
  },
  {
    "id": "wavelength-phone-free-hour",
    "text": "For an hour with no phones, I would rather…",
    "options": [
      {
        "id": "a",
        "label": "Go for a walk"
      },
      {
        "id": "b",
        "label": "Make a snack together"
      },
      {
        "id": "c",
        "label": "Play or make something"
      },
      {
        "id": "d",
        "label": "Settle somewhere cozy and talk"
      }
    ]
  },
  {
    "id": "wavelength-kindness-receive-week",
    "text": "A practical kindness that would brighten my week is…",
    "options": [
      {
        "id": "a",
        "label": "A task handled without fuss"
      },
      {
        "id": "b",
        "label": "A favorite drink brought to me"
      },
      {
        "id": "c",
        "label": "A little time protected for me"
      },
      {
        "id": "d",
        "label": "An offer to do something together"
      }
    ]
  },
  {
    "id": "wavelength-shared-celebration",
    "text": "When we celebrate something together, I lean toward…",
    "options": [
      {
        "id": "a",
        "label": "A cozy meal at home"
      },
      {
        "id": "b",
        "label": "Going somewhere lively"
      },
      {
        "id": "c",
        "label": "A tiny private tradition"
      },
      {
        "id": "d",
        "label": "A spontaneous treat or outing"
      }
    ]
  },
  {
    "id": "wavelength-future-daydream",
    "text": "A future day together sounds best when it includes…",
    "options": [
      {
        "id": "a",
        "label": "Somewhere new to explore"
      },
      {
        "id": "b",
        "label": "A slow morning and no rush"
      },
      {
        "id": "c",
        "label": "Friends, food, and a full table"
      },
      {
        "id": "d",
        "label": "A quiet place with time to ourselves"
      }
    ]
  },
  {
    "id": "wavelength-heard-in-a-talk",
    "text": "I feel most heard in a conversation when you…",
    "options": [
      {
        "id": "a",
        "label": "Let me finish my thought"
      },
      {
        "id": "b",
        "label": "Ask one curious question"
      },
      {
        "id": "c",
        "label": "Reflect back what you heard"
      },
      {
        "id": "d",
        "label": "Sit close and listen quietly"
      }
    ]
  },
  {
    "id": "wavelength-misunderstanding-reset",
    "text": "After a small misunderstanding, a kind first step is…",
    "options": [
      {
        "id": "a",
        "label": "Take a breath together"
      },
      {
        "id": "b",
        "label": "Ask what I meant"
      },
      {
        "id": "c",
        "label": "Say what each of us needs next"
      },
      {
        "id": "d",
        "label": "Get a little water and return calmly"
      }
    ]
  },
  {
    "id": "wavelength-conversation-pause",
    "text": "If I need a pause in a hard conversation, I prefer…",
    "options": [
      {
        "id": "a",
        "label": "A clear time to come back"
      },
      {
        "id": "b",
        "label": "A short walk first"
      },
      {
        "id": "c",
        "label": "A reassuring touch, if welcome"
      },
      {
        "id": "d",
        "label": "A little quiet before we decide"
      }
    ]
  },
  {
    "id": "wavelength-daily-value",
    "text": "The value I most want us to show in ordinary moments is…",
    "options": [
      {
        "id": "a",
        "label": "Patience"
      },
      {
        "id": "b",
        "label": "Curiosity"
      },
      {
        "id": "c",
        "label": "Kindness"
      },
      {
        "id": "d",
        "label": "Keeping our word"
      }
    ]
  },
  {
    "id": "wavelength-shared-decision",
    "text": "When we make a small decision together, I like to…",
    "options": [
      {
        "id": "a",
        "label": "Talk through a few options"
      },
      {
        "id": "b",
        "label": "Choose quickly and adjust later"
      },
      {
        "id": "c",
        "label": "Hear what matters most to each of us"
      },
      {
        "id": "d",
        "label": "Take turns choosing"
      }
    ]
  },
  {
    "id": "wavelength-goal-momentum",
    "text": "A shared goal feels easiest to keep when we…",
    "options": [
      {
        "id": "a",
        "label": "Make one tiny first step"
      },
      {
        "id": "b",
        "label": "Check in once a week"
      },
      {
        "id": "c",
        "label": "Celebrate small progress"
      },
      {
        "id": "d",
        "label": "Leave room to change the plan"
      }
    ]
  },
  {
    "id": "wavelength-weekly-check-in",
    "text": "A low-pressure weekly check-in would fit best…",
    "options": [
      {
        "id": "a",
        "label": "Over breakfast"
      },
      {
        "id": "b",
        "label": "On a walk"
      },
      {
        "id": "c",
        "label": "At the end of the week"
      },
      {
        "id": "d",
        "label": "Whenever a calm moment appears"
      }
    ]
  },
  {
    "id": "wavelength-new-tradition",
    "text": "A tradition built from ordinary days could be…",
    "options": [
      {
        "id": "a",
        "label": "A favorite meal each month"
      },
      {
        "id": "b",
        "label": "A yearly photo in one place"
      },
      {
        "id": "c",
        "label": "A small outing we repeat"
      },
      {
        "id": "d",
        "label": "A quiet ritual before bed"
      }
    ]
  },
  {
    "id": "wavelength-affection-signal",
    "text": "Everyday affection feels easiest to welcome as…",
    "options": [
      {
        "id": "a",
        "label": "A hand offered to hold"
      },
      {
        "id": "b",
        "label": "A hello or goodbye hug"
      },
      {
        "id": "c",
        "label": "Leaning close on the couch"
      },
      {
        "id": "d",
        "label": "A quick check-in before a kiss"
      }
    ]
  },
  {
    "id": "wavelength-pause-signal",
    "text": "If I want to slow an affectionate moment, I want us to…",
    "options": [
      {
        "id": "a",
        "label": "Pause and check in"
      },
      {
        "id": "b",
        "label": "Share a gentle signal first"
      },
      {
        "id": "c",
        "label": "Keep it playful and easy to say"
      },
      {
        "id": "d",
        "label": "Let either of us change the moment"
      }
    ]
  },
  {
    "id": "wavelength-kindness-together",
    "text": "A small kindness we could offer someone together is…",
    "options": [
      {
        "id": "a",
        "label": "Bring a meal or treat"
      },
      {
        "id": "b",
        "label": "Help with one practical task"
      },
      {
        "id": "c",
        "label": "Send an encouraging note"
      },
      {
        "id": "d",
        "label": "Make time to listen"
      }
    ]
  },
  {
    "id": "wavelength-new-skill-together",
    "text": "A skill I would enjoy learning together is…",
    "options": [
      {
        "id": "a",
        "label": "A recipe we both like"
      },
      {
        "id": "b",
        "label": "A dance or song"
      },
      {
        "id": "c",
        "label": "A hands-on craft"
      },
      {
        "id": "d",
        "label": "Something useful for a shared project"
      }
    ]
  },
  {
    "id": "wavelength-screen-free-connection",
    "text": "A screen-free hour together sounds best with…",
    "options": [
      {
        "id": "a",
        "label": "A walk and a warm drink"
      },
      {
        "id": "b",
        "label": "Making something simple"
      },
      {
        "id": "c",
        "label": "A card or board game"
      },
      {
        "id": "d",
        "label": "A slow conversation at home"
      }
    ]
  },
  {
    "id": "wavelength-repair-appreciation",
    "text": "When we find our way back after a tense moment, I value…",
    "options": [
      {
        "id": "a",
        "label": "A sincere apology"
      },
      {
        "id": "b",
        "label": "A little humor when we are ready"
      },
      {
        "id": "c",
        "label": "A calm check-in later"
      },
      {
        "id": "d",
        "label": "A small action that shows care"
      }
    ]
  },
  {
    "id": "wavelength-encouraging-growth",
    "text": "When I am trying to grow at something, I appreciate…",
    "options": [
      {
        "id": "a",
        "label": "A cheer from you"
      },
      {
        "id": "b",
        "label": "Room to try it my way"
      },
      {
        "id": "c",
        "label": "A practical hand when I ask"
      },
      {
        "id": "d",
        "label": "A check-in after I have had time"
      }
    ]
  },
  {
    "id": "wavelength-future-memory",
    "text": "A future memory I would love us to make is…",
    "options": [
      {
        "id": "a",
        "label": "A tiny local adventure"
      },
      {
        "id": "b",
        "label": "A celebration with our favorite people"
      },
      {
        "id": "c",
        "label": "A peaceful day with no rush"
      },
      {
        "id": "d",
        "label": "A new tradition we make our own"
      }
    ]
  },
  {
    "id": "wavelength-scale-connection-today",
    "scale": true,
    "scaleLabels": [
      "A little distant",
      "Very connected"
    ],
    "text": "How close do you feel to your partner today?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-spontaneous-outing",
    "scale": true,
    "scaleLabels": [
      "Not at all",
      "A lot"
    ],
    "text": "How much would a spontaneous day trip delight you?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-unplanned-evening",
    "scale": true,
    "scaleLabels": [
      "Rather not",
      "Love it"
    ],
    "text": "How much do you enjoy an unplanned evening together?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-shared-rituals",
    "scale": true,
    "scaleLabels": [
      "We have enough",
      "I would love that"
    ],
    "text": "How much would you like another small ritual together?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-try-something-new",
    "scale": true,
    "scaleLabels": [
      "Not ready",
      "Very ready"
    ],
    "text": "How ready are you to try a new activity together?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-quiet-time",
    "scale": true,
    "scaleLabels": [
      "Not much",
      "A great deal"
    ],
    "text": "How restorative is quiet time together?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-small-celebrations",
    "scale": true,
    "scaleLabels": [
      "A little",
      "So much"
    ],
    "text": "How much do small celebrations brighten your week?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-dance-break",
    "scale": true,
    "scaleLabels": [
      "Not likely",
      "Absolutely"
    ],
    "text": "How likely are you to join a surprise dance break?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-future-plans",
    "scale": true,
    "scaleLabels": [
      "Prefer the present",
      "I love planning"
    ],
    "text": "How much do you enjoy making little plans for the future?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-affection",
    "scale": true,
    "scaleLabels": [
      "A little goes far",
      "Bring on the cuddles"
    ],
    "text": "How much affection feels right on an ordinary day?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  },
  {
    "id": "wavelength-scale-adventure-level",
    "scale": true,
    "scaleLabels": [
      "Stay familiar",
      "Let’s explore"
    ],
    "text": "How adventurous would you feel about a new place tonight?",
    "options": [
      {
        "id": "a",
        "label": "1"
      },
      {
        "id": "b",
        "label": "2"
      },
      {
        "id": "c",
        "label": "3"
      },
      {
        "id": "d",
        "label": "4"
      },
      {
        "id": "e",
        "label": "5"
      },
      {
        "id": "f",
        "label": "6"
      },
      {
        "id": "g",
        "label": "7"
      },
      {
        "id": "h",
        "label": "8"
      },
      {
        "id": "i",
        "label": "9"
      },
      {
        "id": "j",
        "label": "10"
      }
    ]
  }
]
```

### `WAVELENGTH_DUEL_DEFINITION` (8 entries)

```json
{
  "durationSec": 180,
  "howToPlay": [
    "Five prompts mix choices and 1–10 scales. Answer for yourself, then guess your partner. Close scale guesses count."
  ],
  "id": "wavelength-duel",
  "intensity": 1,
  "name": "Wavelength",
  "skippable": true,
  "tagline": "Answer for you, guess for them. How in sync are you, really?",
  "vibe": "playful"
}
```


## Letterpress shared sentence starters

Source: `src/features/session/letterpressData.js`.

### `LETTERPRESS_PROMPTS` (55 entries)

```json
[
  "A small ritual we should keep is…",
  "The coziest ordinary evening includes…",
  "A place that feels like ours is…",
  "One tiny adventure we should take…",
  "A perfect slow morning begins with…",
  "The sound that feels like home…",
  "A tradition we could start this week…",
  "The best kind of unexpected day…",
  "A little thing that always makes me smile…",
  "Our ideal hideaway would have…",
  "One memory I want to make with you…",
  "A shared home should always feel…",
  "The loveliest way to spend an hour…",
  "A meal tastes better when…",
  "Our private celebration dance needs…",
  "A note I would leave for you says…",
  "A rainy afternoon is made for…",
  "A tiny promise for an ordinary day…",
  "The best view is better with…",
  "One thing we should plant or grow…",
  "A favorite chapter still ahead…",
  "The gentlest way to say “I’m here”…",
  "A keepsake from tonight might be…",
  "When the world gets loud, we can…",
  "Our easiest kind of date begins with…",
  "A new skill we could learn side by side…",
  "A tradition worth trying once a month…",
  "One small way to make a busy week kinder…",
  "A screen-free hour would be better with…",
  "The best way to cheer a small win…",
  "After a long day, the softest reunion…",
  "A little goal we could make progress on…",
  "A place nearby we could explore…",
  "Something thoughtful we could do for someone…",
  "A good way to pause and return to a talk…",
  "A future memory made from an ordinary day…",
  "A small celebration for this week…",
  "A shared home feels most like ours when…",
  "A gentle check-in sounds like…",
  "The way we make room for each other…",
  "Something we should make time to enjoy…",
  "A kindness I hope becomes our habit…",
  "The next chapter could include…",
  "A quiet evening together feels best when…",
  "The next small adventure we should take is…",
  "A memory I want to keep from this week…",
  "Our home feels most like ours when…",
  "A tiny kindness I want to offer this week…",
  "The best way to say “I'm here” without words…",
  "A place we should visit together someday…",
  "One thing we should celebrate, even if it's small…",
  "A tradition we could start tonight…",
  "The sound of our home on a good day…",
  "A future version of us I can't wait to meet…",
  "The next chapter should start with…"
]
```


## Board spaces and keepsakes

Source: `src/features/session/boardConfig.js`.

### `BASE_DUEL_HEART_BONUS`

```json
3
```

### `KEEPSAKES` (4 entries)

```json
[
  {
    "id": "sparkler-photo",
    "label": "Sparkler Photo",
    "cost": 5,
    "blurb": "A flash-lit snapshot worth replaying.",
    "perkDescription": "The next journal-saving activity grants +1 extra heart.",
    "perkId": "sparkler-photo",
    "perkLabel": "Encore Glow"
  },
  {
    "id": "midnight-snack",
    "label": "Midnight Snack",
    "cost": 6,
    "blurb": "A sweet little win for the road.",
    "perkDescription": "The first oops space this night deals 0 heart loss.",
    "perkId": "midnight-snack",
    "perkLabel": "Soft Landing Snack"
  },
  {
    "id": "love-note",
    "label": "Pocket Love Note",
    "cost": 7,
    "blurb": "Tiny, sincere, impossible to forget.",
    "perkDescription": "The first skipped activity still leaves behind a short journal note.",
    "perkId": "pocket-love-note",
    "perkLabel": "Saved Anyway"
  },
  {
    "id": "dance-ticket",
    "label": "Last Dance Ticket",
    "cost": 8,
    "blurb": "Saved for the moment the lights go low.",
    "perkDescription": "The final duel is worth +2 more shared hearts.",
    "perkId": "last-dance-ticket",
    "perkLabel": "Finale Boost"
  }
]
```

### `BOARD_SPACES` (20 entries)

```json
[
  {
    "id": "starlight-start",
    "label": "Starlight Start",
    "type": "heart"
  },
  {
    "id": "soft-reset",
    "label": "Soft Reset",
    "type": "oops"
  },
  {
    "id": "spark-checkin",
    "label": "Spark Check-In",
    "type": "connection"
  },
  {
    "id": "duel-beat",
    "label": "Duel Beat",
    "type": "duel"
  },
  {
    "id": "keepsake-kiosk",
    "label": "Mystery Card",
    "type": "keepsake"
  },
  {
    "id": "glow-up",
    "label": "Glow Up",
    "type": "heart"
  },
  {
    "id": "story-chain",
    "label": "Story Chain",
    "type": "connection"
  },
  {
    "id": "rain-check",
    "label": "Rain Check",
    "type": "oops"
  },
  {
    "id": "duel-spark",
    "label": "Duel Spark",
    "type": "duel"
  },
  {
    "id": "glad-you-came",
    "label": "Glad You Came",
    "type": "heart"
  },
  {
    "id": "gratitude-drop",
    "label": "Gratitude Drop",
    "type": "connection"
  },
  {
    "id": "souvenir-stop",
    "label": "Mystery Card",
    "type": "keepsake"
  },
  {
    "id": "trip-up",
    "label": "Trip Up",
    "type": "oops"
  },
  {
    "id": "bonus-beat",
    "label": "Bonus Beat",
    "type": "duel"
  },
  {
    "id": "heart-burst",
    "label": "Heart Burst",
    "type": "heart"
  },
  {
    "id": "story-swerve",
    "label": "Story Swerve",
    "type": "connection"
  },
  {
    "id": "spilled-soda",
    "label": "Spilled Soda",
    "type": "oops"
  },
  {
    "id": "prize-corner",
    "label": "Mystery Card",
    "type": "keepsake"
  },
  {
    "id": "crowd-roar",
    "label": "Crowd Roar",
    "type": "heart"
  },
  {
    "id": "final-glow",
    "label": "Final Glow",
    "type": "duel"
  }
]
```


## Night setup and vibe choices

Source: `src/features/session/sessionPresets.js and sessionLogic.js`.

### `SESSION_PRESETS` (3 entries)

```json
{
  "quick": {
    "id": "quick",
    "label": "Quick",
    "minutesLabel": "~10 min",
    "description": "A short, sweet warm-up night: one laugh, one connection, one warm close.",
    "totalRounds": 4
  },
  "standard": {
    "id": "standard",
    "label": "Date night",
    "minutesLabel": "~25 min",
    "description": "The full board-night rhythm: warm-up, variety, and a meaningful close.",
    "totalRounds": 6
  },
  "long": {
    "id": "long",
    "label": "Stay awhile",
    "minutesLabel": "~40 min",
    "description": "A longer night with two mini-arcs and more room for keepsakes.",
    "totalRounds": 8
  }
}
```

### `DEFAULT_SESSION_PRESET`

```json
"quick"
```

### `SESSION_PRESET_OPTIONS` (3 entries)

```json
[
  {
    "id": "quick",
    "label": "Quick",
    "minutesLabel": "~10 min",
    "description": "A short, sweet warm-up night: one laugh, one connection, one warm close.",
    "totalRounds": 4
  },
  {
    "id": "standard",
    "label": "Date night",
    "minutesLabel": "~25 min",
    "description": "The full board-night rhythm: warm-up, variety, and a meaningful close.",
    "totalRounds": 6
  },
  {
    "id": "long",
    "label": "Stay awhile",
    "minutesLabel": "~40 min",
    "description": "A longer night with two mini-arcs and more room for keepsakes.",
    "totalRounds": 8
  }
]
```

### `MOOD_OPTIONS` (5 entries)

```json
[
  {
    "emoji": "🛋️",
    "id": "cozy",
    "label": "Cozy"
  },
  {
    "emoji": "🎉",
    "id": "playful",
    "label": "Playful"
  },
  {
    "emoji": "💋",
    "id": "flirty",
    "label": "Flirty"
  },
  {
    "emoji": "🌙",
    "id": "dreamy",
    "label": "Dreamy"
  },
  {
    "emoji": "🔥",
    "id": "wild",
    "label": "Wild"
  }
]
```


## Board themes and scene decorations

Source: `src/board/boardThemes.js`.

### `BOARD_THEME_SETS` (5 entries)

```json
{
  "cozy": {
    "id": "cozy",
    "label": "Cozy night in",
    "environment": {
      "top": "#2c2037",
      "horizon": "#8b576b",
      "bottom": "#372637",
      "glow": "#ffc797",
      "motes": "#f3c78a",
      "mode": "dust",
      "count": 18,
      "panorama": "/assets/board/skyboxes/cozy.webp"
    },
    "skinOverlay": "/assets/board/skins/cozy.png",
    "diceSkin": {
      "face": "#493042",
      "alternate": "#382335",
      "pip": "#f4d49b",
      "edge": "#f2d6a0",
      "fabric": "#557b78"
    },
    "spaceColors": {
      "connection": "#694a68",
      "duel": "#3c526c",
      "heart": "#8a5367",
      "keepsake": "#705472",
      "oops": "#674355"
    },
    "cardSkin": {
      "top": "#fff0e4",
      "bottom": "#eed6dc",
      "ink": "#352432",
      "accent": "#aa5b72",
      "border": "#eac5bd"
    },
    "surfaces": {
      "inset": {
        "color": "#ffffff",
        "repeat": [
          3,
          3
        ],
        "texture": "/assets/board/rose-velvet-texture-v2.png"
      },
      "tabletop": {
        "color": "#fff2f4",
        "repeat": [
          3.2,
          3.2
        ],
        "texture": "/assets/board/wine-velvet-texture-v2.png"
      }
    },
    "decorations": [
      {
        "id": "cozy-slippers",
        "label": "Cozy slippers",
        "model": "/assets/board/cozy/cozy-slippers.glb",
        "position": [
          -6.4,
          -0.02,
          -3.8
        ],
        "rotation": -0.38,
        "size": 1.8
      },
      {
        "id": "cozy-latte",
        "label": "Latte on a coaster",
        "model": "/assets/board/cozy/latte-on-coaster.glb",
        "position": [
          6.4,
          -0.02,
          -3.6
        ],
        "rotation": 0.48,
        "size": 1.5
      },
      {
        "id": "cozy-blankets",
        "label": "Folded blankets",
        "model": "/assets/board/cozy/folded-blankets.glb",
        "position": [
          -5.1,
          -0.02,
          3.2
        ],
        "rotation": 0.24,
        "size": 1.75
      },
      {
        "id": "cozy-record-player",
        "label": "Record player",
        "model": "/assets/board/cozy/record-player.glb",
        "position": [
          5.2,
          -0.02,
          3.4
        ],
        "rotation": -0.2,
        "size": 1.7
      },
      {
        "id": "cozy-lamp",
        "label": "Table lamp",
        "model": "/assets/board/cozy/table-lamp.glb",
        "position": [
          0.1,
          -0.02,
          5.5
        ],
        "rotation": 0.1,
        "size": 1.65,
        "glow": {
          "color": "#ffd0a1",
          "intensity": 1.2,
          "distance": 8
        }
      }
    ]
  },
  "garden": {
    "id": "garden",
    "label": "Secret garden",
    "environment": {
      "top": "#243b4a",
      "horizon": "#b47d92",
      "bottom": "#324b47",
      "glow": "#e4c5a5",
      "motes": "#d8f4a5",
      "mode": "fireflies",
      "count": 25,
      "panorama": "/assets/board/skyboxes/garden.webp"
    },
    "skinOverlay": "/assets/board/skins/garden.png",
    "diceSkin": {
      "face": "#315241",
      "alternate": "#243f3b",
      "pip": "#f7e9b8",
      "edge": "#c5dca5",
      "fabric": "#b88c67"
    },
    "spaceColors": {
      "connection": "#456953",
      "duel": "#3b5260",
      "heart": "#725a4c",
      "keepsake": "#436859",
      "oops": "#71545f"
    },
    "cardSkin": {
      "top": "#f3efd9",
      "bottom": "#dbe3ca",
      "ink": "#253932",
      "accent": "#587f62",
      "border": "#c4d1a9"
    },
    "surfaces": {
      "inset": {
        "color": "#ffffff",
        "repeat": [
          3,
          3
        ],
        "texture": "/assets/board/garden-velvet-texture.png"
      },
      "tabletop": {
        "color": "#e9ebc8",
        "repeat": [
          2.5,
          2.5
        ],
        "texture": "/assets/board/garden-velvet-texture.png"
      }
    },
    "decorations": [
      {
        "id": "garden-rose-planter",
        "label": "Rose planter",
        "model": "/assets/board/garden/rose-planter.glb",
        "position": [
          -6.4,
          -0.02,
          -3.8
        ],
        "rotation": -0.3,
        "size": 1.9
      },
      {
        "id": "garden-bench",
        "label": "Garden bench",
        "model": "/assets/board/garden/garden-bench.glb",
        "position": [
          6.4,
          -0.02,
          -3.6
        ],
        "rotation": 0.56,
        "size": 2.05
      },
      {
        "id": "garden-watering-can",
        "label": "Watering can",
        "model": "/assets/board/garden/watering-can.glb",
        "position": [
          -5.1,
          -0.02,
          3.2
        ],
        "rotation": 0.28,
        "size": 1.55
      },
      {
        "id": "garden-butterfly",
        "label": "Blue butterfly",
        "model": "/assets/board/garden/blue-butterfly.glb",
        "position": [
          -5.25,
          1.1,
          -2.5
        ],
        "rotation": -0.2,
        "size": 1.15,
        "motion": "flutter"
      },
      {
        "id": "garden-songbird",
        "label": "Garden songbird",
        "model": "/assets/board/garden/garden-songbird.glb",
        "position": [
          0.1,
          -0.02,
          5.5
        ],
        "rotation": 0.26,
        "size": 1.4,
        "motion": "perch"
      }
    ]
  },
  "beach": {
    "id": "beach",
    "label": "Seaside date",
    "environment": {
      "top": "#2e7696",
      "horizon": "#e6ac8b",
      "bottom": "#65819a",
      "glow": "#f7d4b0",
      "motes": "#f7e8c7",
      "mode": "sea",
      "count": 20,
      "panorama": "/assets/board/skyboxes/beach.webp"
    },
    "skinOverlay": "/assets/board/skins/beach.png",
    "diceSkin": {
      "face": "#26556b",
      "alternate": "#183f55",
      "pip": "#f9e5b8",
      "edge": "#aad9df",
      "fabric": "#bd7b72"
    },
    "spaceColors": {
      "connection": "#316b77",
      "duel": "#315b79",
      "heart": "#985e62",
      "keepsake": "#436e78",
      "oops": "#915c62"
    },
    "cardSkin": {
      "top": "#f0f7f0",
      "bottom": "#cce4e3",
      "ink": "#173f50",
      "accent": "#248092",
      "border": "#abd5d5"
    },
    "surfaces": {
      "inset": {
        "color": "#ffffff",
        "repeat": [
          3,
          3
        ],
        "texture": "/assets/board/beach-velvet-texture.png"
      },
      "tabletop": {
        "color": "#e2f0ef",
        "repeat": [
          2.7,
          2.7
        ],
        "texture": "/assets/board/beach-velvet-texture.png"
      }
    },
    "decorations": [
      {
        "id": "beach-surfboard-rack",
        "label": "Surfboard rack",
        "model": "/assets/board/beach/surfboard-rack.glb",
        "position": [
          -6.4,
          -0.02,
          -3.8
        ],
        "rotation": -0.34,
        "size": 2.1
      },
      {
        "id": "beach-sandcastle",
        "label": "Sandcastle",
        "model": "/assets/board/beach/sandcastle.glb",
        "position": [
          6.4,
          -0.02,
          -3.6
        ],
        "rotation": 0.48,
        "size": 1.9
      },
      {
        "id": "beach-picnic-basket",
        "label": "Beach picnic basket",
        "model": "/assets/board/beach/beach-picnic-basket.glb",
        "position": [
          -5.1,
          -0.02,
          3.2
        ],
        "rotation": 0.2,
        "size": 1.8
      },
      {
        "id": "beach-firepit",
        "label": "Beach fire pit",
        "model": "/assets/board/beach/beach-firepit.glb",
        "position": [
          5.2,
          -0.02,
          3.4
        ],
        "rotation": -0.18,
        "size": 1.85,
        "glow": {
          "color": "#ffba79",
          "intensity": 1.5,
          "distance": 7
        }
      },
      {
        "id": "beach-deck-chair",
        "label": "Striped deck chair",
        "model": "/assets/board/beach/striped-deck-chair.glb",
        "position": [
          2.65,
          -0.02,
          4.65
        ],
        "rotation": -0.28,
        "size": 1.75
      }
    ]
  },
  "city": {
    "id": "city",
    "label": "City date night",
    "environment": {
      "top": "#1b1e40",
      "horizon": "#745a8c",
      "bottom": "#2f2946",
      "glow": "#d8b1ef",
      "motes": "#ffd4ab",
      "mode": "lights",
      "count": 22,
      "panorama": "/assets/board/skyboxes/city.webp"
    },
    "skinOverlay": "/assets/board/skins/city.png",
    "diceSkin": {
      "face": "#3b315f",
      "alternate": "#25203f",
      "pip": "#ffe0ad",
      "edge": "#d9b6ef",
      "fabric": "#9079a3"
    },
    "spaceColors": {
      "connection": "#55466f",
      "duel": "#38496d",
      "heart": "#78465f",
      "keepsake": "#594c78",
      "oops": "#69465f"
    },
    "cardSkin": {
      "top": "#eee6f4",
      "bottom": "#d8cde7",
      "ink": "#312541",
      "accent": "#7a5b9b",
      "border": "#d0bee4"
    },
    "surfaces": {
      "inset": {
        "color": "#ffffff",
        "repeat": [
          3,
          3
        ],
        "texture": "/assets/board/city-velvet-texture.png"
      },
      "tabletop": {
        "color": "#efe5ef",
        "repeat": [
          2.2,
          2.2
        ],
        "texture": "/assets/board/city-velvet-texture.png"
      }
    },
    "decorations": [
      {
        "id": "city-dessert",
        "label": "Dessert for two",
        "model": "/assets/board/city/dessert-for-two.glb",
        "position": [
          -6.4,
          -0.02,
          -3.8
        ],
        "rotation": -0.38,
        "size": 1.7
      },
      {
        "id": "city-heart-coffee",
        "label": "Black heart coffee",
        "model": "/assets/board/city/black-heart-coffee.glb",
        "position": [
          -4.1,
          -0.02,
          -3.2
        ],
        "rotation": 0.48,
        "size": 1.45
      },
      {
        "id": "city-love-note-bouquet",
        "label": "Love-note bouquet",
        "model": "/assets/board/city/love-note-bouquet.glb",
        "position": [
          2.5,
          -0.02,
          2.65
        ],
        "rotation": 0.24,
        "size": 1.85
      },
      {
        "id": "city-flower-cart",
        "label": "Flower cart",
        "model": "/assets/board/city/flower-cart.glb",
        "position": [
          5.2,
          -0.02,
          3.4
        ],
        "rotation": -0.2,
        "size": 2.1,
        "glow": {
          "color": "#f4b7d5",
          "intensity": 0.8,
          "distance": 7
        }
      },
      {
        "id": "city-taxi",
        "label": "Little yellow taxi",
        "model": "/assets/board/city/little-yellow-taxi.glb",
        "position": [
          0.1,
          -0.02,
          5.5
        ],
        "rotation": 0.1,
        "size": 1.8
      }
    ]
  },
  "holiday": {
    "id": "holiday",
    "label": "Holiday sparkle",
    "environment": {
      "top": "#1b3447",
      "horizon": "#8097a9",
      "bottom": "#244257",
      "glow": "#dbeaf5",
      "motes": "#f6f6ee",
      "mode": "snow",
      "count": 42,
      "panorama": "/assets/board/skyboxes/holiday.webp"
    },
    "skinOverlay": "/assets/board/skins/holiday.png",
    "diceSkin": {
      "face": "#294a56",
      "alternate": "#1b3543",
      "pip": "#f3d58f",
      "edge": "#d6c28d",
      "fabric": "#a5727d"
    },
    "spaceColors": {
      "connection": "#365d64",
      "duel": "#3f596c",
      "heart": "#82545b",
      "keepsake": "#416171",
      "oops": "#744e56"
    },
    "cardSkin": {
      "top": "#f7f4e8",
      "bottom": "#d6e5e7",
      "ink": "#183845",
      "accent": "#9b6d41",
      "border": "#d2c69a"
    },
    "surfaces": {
      "inset": {
        "color": "#ffffff",
        "repeat": [
          3,
          3
        ],
        "texture": "/assets/board/holiday-velvet-texture.png"
      },
      "tabletop": {
        "color": "#e6f0de",
        "repeat": [
          2.2,
          2.2
        ],
        "texture": "/assets/board/holiday-velvet-texture.png"
      }
    },
    "decorations": [
      {
        "id": "holiday-snow-mug",
        "label": "Snowy cocoa mug",
        "model": "/assets/board/holiday/snowy-cocoa-mug.glb",
        "position": [
          -6.4,
          -0.02,
          -3.8
        ],
        "rotation": -0.38,
        "size": 1.5
      },
      {
        "id": "holiday-cocoa-jar",
        "label": "Cocoa jar",
        "model": "/assets/board/holiday/cocoa-jar.glb",
        "position": [
          -4.15,
          -0.02,
          -3.25
        ],
        "rotation": 0.48,
        "size": 1.55
      },
      {
        "id": "holiday-twinkle-lights",
        "label": "Twinkle lights",
        "model": "/assets/board/holiday/twinkle-lights.glb",
        "position": [
          -5.1,
          0.02,
          3.2
        ],
        "rotation": 0.24,
        "size": 1.9,
        "glow": {
          "color": "#ffd5a7",
          "intensity": 1,
          "distance": 8
        }
      },
      {
        "id": "holiday-wreath",
        "label": "Winter wreath",
        "model": "/assets/board/holiday/winter-wreath.glb",
        "position": [
          5.2,
          0.12,
          3.4
        ],
        "rotation": -0.2,
        "size": 1.7
      },
      {
        "id": "holiday-gift",
        "label": "Wrapped present",
        "model": "/assets/board/holiday/wrapped-present.glb",
        "position": [
          0.1,
          -0.02,
          5.5
        ],
        "rotation": 0.1,
        "size": 1.6
      }
    ]
  }
}
```


## Player pieces and visual styles

Source: `src/features/couple/playerAvatar.js`.

### `PLAYER_PIECE_CATEGORIES` (5 entries)

```json
[
  {
    "id": "romance",
    "label": "Love Notes"
  },
  {
    "id": "cozy",
    "label": "Cozy"
  },
  {
    "id": "game-night",
    "label": "Game Night"
  },
  {
    "id": "adventure",
    "label": "Adventure"
  },
  {
    "id": "creative",
    "label": "Creative"
  }
]
```

### `PLAYER_PIECES` (52 entries)

```json
[
  {
    "avatar": "/assets/players/heart.glb",
    "category": "romance",
    "id": "heart",
    "label": "Heart",
    "thumbnail": "/assets/players/thumbs/heart.webp"
  },
  {
    "avatar": "/assets/players/ring.glb",
    "category": "romance",
    "id": "ring",
    "label": "Ring",
    "thumbnail": "/assets/players/thumbs/ring.webp"
  },
  {
    "avatar": "/assets/players/cupid.glb",
    "category": "romance",
    "id": "cupid",
    "label": "Cupid",
    "thumbnail": "/assets/players/thumbs/cupid.webp"
  },
  {
    "avatar": "/assets/players/rose-bouquet.glb",
    "category": "romance",
    "id": "rose-bouquet",
    "label": "Roses",
    "thumbnail": "/assets/players/thumbs/rose-bouquet.webp"
  },
  {
    "avatar": "/assets/players/gift-box.glb",
    "category": "romance",
    "id": "gift-box",
    "label": "Gift",
    "thumbnail": "/assets/players/thumbs/gift-box.webp"
  },
  {
    "avatar": "/assets/players/teddy-bear.glb",
    "category": "romance",
    "id": "teddy-bear",
    "label": "Teddy",
    "thumbnail": "/assets/players/thumbs/teddy-bear.webp"
  },
  {
    "avatar": "/assets/players/curled-cat.glb",
    "category": "cozy",
    "id": "curled-cat",
    "label": "Cat",
    "thumbnail": "/assets/players/thumbs/curled-cat.webp"
  },
  {
    "avatar": "/assets/players/puppy.glb",
    "category": "cozy",
    "id": "puppy",
    "label": "Puppy",
    "thumbnail": "/assets/players/thumbs/puppy.webp"
  },
  {
    "avatar": "/assets/players/rabbit.glb",
    "category": "cozy",
    "id": "rabbit",
    "label": "Rabbit",
    "thumbnail": "/assets/players/thumbs/rabbit.webp"
  },
  {
    "avatar": "/assets/players/owl.glb",
    "category": "cozy",
    "id": "owl",
    "label": "Owl",
    "thumbnail": "/assets/players/thumbs/owl.webp"
  },
  {
    "avatar": "/assets/players/penguin.glb",
    "category": "cozy",
    "id": "penguin",
    "label": "Penguin",
    "thumbnail": "/assets/players/thumbs/penguin.webp"
  },
  {
    "avatar": "/assets/players/dolphin.glb",
    "category": "cozy",
    "id": "dolphin",
    "label": "Dolphin",
    "thumbnail": "/assets/players/thumbs/dolphin.webp"
  },
  {
    "avatar": "/assets/players/tiger.glb",
    "category": "cozy",
    "id": "tiger",
    "label": "Tiger",
    "thumbnail": "/assets/players/thumbs/tiger.webp"
  },
  {
    "avatar": "/assets/players/gorilla.glb",
    "category": "cozy",
    "id": "gorilla",
    "label": "Gorilla",
    "thumbnail": "/assets/players/thumbs/gorilla.webp"
  },
  {
    "avatar": "/assets/players/chicken.glb",
    "category": "cozy",
    "id": "chicken",
    "label": "Chicken",
    "thumbnail": "/assets/players/thumbs/chicken.webp"
  },
  {
    "avatar": "/assets/players/strawberry.glb",
    "category": "cozy",
    "id": "strawberry",
    "label": "Strawberry",
    "thumbnail": "/assets/players/thumbs/strawberry.webp"
  },
  {
    "avatar": "/assets/players/campfire.glb",
    "category": "cozy",
    "id": "campfire",
    "label": "Campfire",
    "thumbnail": "/assets/players/thumbs/campfire.webp"
  },
  {
    "avatar": "/assets/players/hot-air-balloon.glb",
    "category": "cozy",
    "id": "hot-air-balloon",
    "label": "Balloon",
    "thumbnail": "/assets/players/thumbs/hot-air-balloon.webp"
  },
  {
    "avatar": "/assets/players/game-controller.glb",
    "category": "game-night",
    "id": "game-controller",
    "label": "Controller",
    "thumbnail": "/assets/players/thumbs/game-controller.webp"
  },
  {
    "avatar": "/assets/players/chess-knight.glb",
    "category": "game-night",
    "id": "chess-knight",
    "label": "Knight",
    "thumbnail": "/assets/players/thumbs/chess-knight.webp"
  },
  {
    "avatar": "/assets/players/royal-crown.glb",
    "category": "game-night",
    "id": "royal-crown",
    "label": "Royal Crown",
    "thumbnail": "/assets/players/thumbs/royal-crown.webp"
  },
  {
    "avatar": "/assets/players/jeweled-crown.glb",
    "category": "game-night",
    "id": "jeweled-crown",
    "label": "Jeweled Crown",
    "thumbnail": "/assets/players/thumbs/jeweled-crown.webp"
  },
  {
    "avatar": "/assets/players/floral-crown.glb",
    "category": "game-night",
    "id": "floral-crown",
    "label": "Floral Crown",
    "thumbnail": "/assets/players/thumbs/floral-crown.webp"
  },
  {
    "avatar": "/assets/players/treasure-chest.glb",
    "category": "game-night",
    "id": "treasure-chest",
    "label": "Treasure",
    "thumbnail": "/assets/players/thumbs/treasure-chest.webp"
  },
  {
    "avatar": "/assets/players/jester-hat.glb",
    "category": "game-night",
    "id": "jester-hat",
    "label": "Jester",
    "thumbnail": "/assets/players/thumbs/jester-hat.webp"
  },
  {
    "avatar": "/assets/players/magic-wand.glb",
    "category": "game-night",
    "id": "magic-wand",
    "label": "Wand",
    "thumbnail": "/assets/players/thumbs/magic-wand.webp"
  },
  {
    "avatar": "/assets/players/throne.glb",
    "category": "game-night",
    "id": "throne",
    "label": "Throne",
    "thumbnail": "/assets/players/thumbs/throne.webp"
  },
  {
    "avatar": "/assets/players/horseshoe.glb",
    "category": "game-night",
    "id": "horseshoe",
    "label": "Horseshoe",
    "thumbnail": "/assets/players/thumbs/horseshoe.webp"
  },
  {
    "avatar": "/assets/players/paw-print.glb",
    "category": "game-night",
    "id": "paw-print",
    "label": "Paw",
    "thumbnail": "/assets/players/thumbs/paw-print.webp"
  },
  {
    "avatar": "/assets/players/maple-leaf.glb",
    "category": "game-night",
    "id": "maple-leaf",
    "label": "Leaf",
    "thumbnail": "/assets/players/thumbs/maple-leaf.webp"
  },
  {
    "avatar": "/assets/players/hourglass.glb",
    "category": "game-night",
    "id": "hourglass",
    "label": "Hourglass",
    "thumbnail": "/assets/players/thumbs/hourglass.webp"
  },
  {
    "avatar": "/assets/players/locomotive.glb",
    "category": "adventure",
    "id": "locomotive",
    "label": "Train",
    "thumbnail": "/assets/players/thumbs/locomotive.webp"
  },
  {
    "avatar": "/assets/players/scooter.glb",
    "category": "adventure",
    "id": "scooter",
    "label": "Scooter",
    "thumbnail": "/assets/players/thumbs/scooter.webp"
  },
  {
    "avatar": "/assets/players/motorcycle.glb",
    "category": "adventure",
    "id": "motorcycle",
    "label": "Motorcycle",
    "thumbnail": "/assets/players/thumbs/motorcycle.webp"
  },
  {
    "avatar": "/assets/players/classic-car.glb",
    "category": "adventure",
    "id": "classic-car",
    "label": "Car",
    "thumbnail": "/assets/players/thumbs/classic-car.webp"
  },
  {
    "avatar": "/assets/players/airplane.glb",
    "category": "adventure",
    "id": "airplane",
    "label": "Plane",
    "thumbnail": "/assets/players/thumbs/airplane.webp"
  },
  {
    "avatar": "/assets/players/sailboat.glb",
    "category": "adventure",
    "id": "sailboat",
    "label": "Sailboat",
    "thumbnail": "/assets/players/thumbs/sailboat.webp"
  },
  {
    "avatar": "/assets/players/globe-classic.glb",
    "category": "adventure",
    "id": "globe-classic",
    "label": "Globe",
    "thumbnail": "/assets/players/thumbs/globe-classic.webp"
  },
  {
    "avatar": "/assets/players/camera.glb",
    "category": "adventure",
    "id": "camera",
    "label": "Camera",
    "thumbnail": "/assets/players/thumbs/camera.webp"
  },
  {
    "avatar": "/assets/players/sneaker.glb",
    "category": "adventure",
    "id": "sneaker",
    "label": "Sneaker",
    "thumbnail": "/assets/players/thumbs/sneaker.webp"
  },
  {
    "avatar": "/assets/players/microphone.glb",
    "category": "creative",
    "id": "microphone",
    "label": "Mic",
    "thumbnail": "/assets/players/thumbs/microphone.webp"
  },
  {
    "avatar": "/assets/players/music-note.glb",
    "category": "creative",
    "id": "music-note",
    "label": "Note",
    "thumbnail": "/assets/players/thumbs/music-note.webp"
  },
  {
    "avatar": "/assets/players/guitar.glb",
    "category": "creative",
    "id": "guitar",
    "label": "Guitar",
    "thumbnail": "/assets/players/thumbs/guitar.webp"
  },
  {
    "avatar": "/assets/players/pencil.glb",
    "category": "creative",
    "id": "pencil",
    "label": "Pencil",
    "thumbnail": "/assets/players/thumbs/pencil.webp"
  },
  {
    "avatar": "/assets/players/book-stack.glb",
    "category": "creative",
    "id": "book-stack",
    "label": "Books",
    "thumbnail": "/assets/players/thumbs/book-stack.webp"
  },
  {
    "avatar": "/assets/players/vintage-tv.glb",
    "category": "creative",
    "id": "vintage-tv",
    "label": "TV",
    "thumbnail": "/assets/players/thumbs/vintage-tv.webp"
  },
  {
    "avatar": "/assets/players/laptop.glb",
    "category": "creative",
    "id": "laptop",
    "label": "Laptop",
    "thumbnail": "/assets/players/thumbs/laptop.webp"
  },
  {
    "avatar": "/assets/players/smartphone-classic.glb",
    "category": "creative",
    "id": "smartphone-classic",
    "label": "Classic Phone",
    "thumbnail": "/assets/players/thumbs/smartphone-classic.webp"
  },
  {
    "avatar": "/assets/players/smartphone-modern.glb",
    "category": "creative",
    "id": "smartphone-modern",
    "label": "Modern Phone",
    "thumbnail": "/assets/players/thumbs/smartphone-modern.webp"
  },
  {
    "avatar": "/assets/players/smartwatch.glb",
    "category": "creative",
    "id": "smartwatch",
    "label": "Watch",
    "thumbnail": "/assets/players/thumbs/smartwatch.webp"
  },
  {
    "avatar": "/assets/players/headphones.glb",
    "category": "creative",
    "id": "headphones",
    "label": "Headphones",
    "thumbnail": "/assets/players/thumbs/headphones.webp"
  },
  {
    "avatar": "/assets/players/frying-pan.glb",
    "category": "creative",
    "id": "frying-pan",
    "label": "Pan",
    "thumbnail": "/assets/players/thumbs/frying-pan.webp"
  }
]
```

### `PLAYER_THEMES` (2 entries)

```json
[
  {
    "color": "#ff7a97",
    "accent": "#ff5478",
    "avatar": "/assets/players/heart.glb"
  },
  {
    "color": "#59b5ff",
    "accent": "#2aa1ff",
    "avatar": "/assets/players/globe-classic.glb"
  }
]
```


## Portrait frames

Source: `src/features/couple/portraitFrames.js`.

### `PORTRAIT_FRAMES` (6 entries)

```json
[
  {
    "id": "ribbon",
    "label": "Our Ribbon",
    "cost": 0,
    "description": "Two fine gold loops, tied together."
  },
  {
    "id": "ivory",
    "label": "Ivory Cameo",
    "cost": 0,
    "description": "A pearl edge for your everyday portrait."
  },
  {
    "id": "midnight",
    "label": "Midnight",
    "cost": 0,
    "description": "Quiet teal with an engraved gold edge."
  },
  {
    "id": "starlight",
    "label": "Starlit Promise",
    "cost": 24,
    "description": "A little constellation around your person."
  },
  {
    "id": "rose",
    "label": "Rose Gilt",
    "cost": 48,
    "description": "Petal scrolls in warm rose gold."
  },
  {
    "id": "laurel",
    "label": "Evergreen Vow",
    "cost": 80,
    "description": "A gilded botanical wreath, made to keep."
  }
]
```


## Pinky Swear promise draw deck and progression

Source: `src/features/couple/progressService.js`.

### `KOUPON_DECK` (18 entries)

```json
[
  {
    "detail": "",
    "label": "Breakfast in bed"
  },
  {
    "detail": "",
    "label": "Your movie pick"
  },
  {
    "detail": "",
    "label": "Shoulder rub"
  },
  {
    "detail": "",
    "label": "Phone-free walk"
  },
  {
    "detail": "",
    "label": "Anything you want"
  },
  {
    "detail": "",
    "label": "Your playlist"
  },
  {
    "detail": "",
    "label": "Sleep-in pass"
  },
  {
    "detail": "",
    "label": "Stargazing"
  },
  {
    "detail": "",
    "label": "Fine dining for two"
  },
  {
    "detail": "",
    "label": "Surprise date"
  },
  {
    "detail": "",
    "label": "Letters"
  },
  {
    "detail": "",
    "label": "Day trip"
  },
  {
    "detail": "",
    "label": "Takeout surprise"
  },
  {
    "detail": "",
    "label": "Slow morning"
  },
  {
    "detail": "",
    "label": "Make a playlist"
  },
  {
    "detail": "",
    "label": "Framed photo"
  },
  {
    "detail": "",
    "label": "Chore takeover"
  },
  {
    "detail": "",
    "label": "Coffee run"
  }
]
```

### `BASE_THEME_CARDS` (5 entries)

```json
[
  {
    "art": "/assets/themes/tabletop-cozy-night-in.webp",
    "id": "cozy",
    "label": "Cozy"
  },
  {
    "art": "/assets/themes/tabletop-secret-garden.webp",
    "id": "garden",
    "label": "Garden"
  },
  {
    "art": "/assets/themes/tabletop-seaside-date.webp",
    "id": "beach",
    "label": "Seaside"
  },
  {
    "art": "/assets/themes/tabletop-city-date-night.webp",
    "id": "city",
    "label": "City"
  },
  {
    "art": "/assets/themes/tabletop-holiday-sparkle.webp",
    "id": "holiday",
    "label": "Holiday"
  }
]
```

### `UNLOCKABLE_THEMES` (4 entries)

```json
[
  {
    "art": "/assets/themes/unlock-starlit-rooftop.webp",
    "blurb": "String lights, skyline hum, just the two of you above it all.",
    "cost": 60,
    "id": "starlit-rooftop",
    "label": "Rooftop"
  },
  {
    "art": "/assets/themes/unlock-autumn-embers.webp",
    "blurb": "Crackling leaves and cider-warm light.",
    "cost": 120,
    "id": "autumn-embers",
    "label": "Autumn"
  },
  {
    "art": "/assets/themes/unlock-cherry-blossom.webp",
    "blurb": "A soft storm of petals over the board.",
    "cost": 200,
    "id": "cherry-blossom",
    "label": "Blossom"
  },
  {
    "art": "/assets/themes/unlock-aurora-veil.webp",
    "blurb": "The sky itself leans in to watch you play.",
    "cost": 320,
    "id": "aurora-veil",
    "label": "Aurora"
  }
]
```

### `TROPHIES` (13 entries)

```json
[
  {
    "detail": "Closed out your very first game night.",
    "id": "first-night",
    "label": "First Night"
  },
  {
    "detail": "Ten nights together and counting.",
    "id": "ten-nights",
    "label": "Ten Nights"
  },
  {
    "detail": "Twenty-five nights of play.",
    "id": "twentyfive-nights",
    "label": "25 Nights"
  },
  {
    "detail": "Fifty nights. That is devotion.",
    "id": "fifty-nights",
    "label": "50 Nights"
  },
  {
    "detail": "A 7-night streak, together.",
    "id": "streak-7",
    "label": "Week of Us"
  },
  {
    "detail": "A 30-night streak, together.",
    "id": "streak-30",
    "label": "Month of Us"
  },
  {
    "detail": "Shared a duel victory.",
    "id": "duel-champions",
    "label": "Duel Champions"
  },
  {
    "detail": "Matched on a sealed prediction.",
    "id": "mind-reader",
    "label": "Mind Reader"
  },
  {
    "detail": "Pocketed 3 keepsakes in one night.",
    "id": "keepsake-keeper",
    "label": "Keepsake Keeper"
  },
  {
    "detail": "Unlocked a tabletop theme.",
    "id": "theme-collector",
    "label": "Table Stylist"
  },
  {
    "detail": "Fulfilled a pinky swear.",
    "id": "koupon-giver",
    "label": "Promise Keeper"
  },
  {
    "detail": "Finished a full-length night.",
    "id": "marathon",
    "label": "Marathoners"
  },
  {
    "detail": "Matched on a sealed desire card.",
    "id": "mutual-yes",
    "label": "Mutual Yes"
  }
]
```

### `COMPANION_STAGES` (4 entries)

```json
[
  {
    "heartsNeeded": 0,
    "label": "Egg"
  },
  {
    "heartsNeeded": 50,
    "label": "Hatchling"
  },
  {
    "heartsNeeded": 150,
    "label": "Baby"
  },
  {
    "heartsNeeded": 300,
    "label": "Adult"
  }
]
```

### `FLOWER_STAGES` (4 entries)

```json
[
  {
    "growthNeeded": 0,
    "label": "A tiny seed"
  },
  {
    "growthNeeded": 1,
    "label": "Sprout"
  },
  {
    "growthNeeded": 3,
    "label": "Bud"
  },
  {
    "growthNeeded": 6,
    "label": "In bloom"
  }
]
```

### `MILESTONE_NIGHTS` (5 entries)

```json
[
  1,
  10,
  25,
  50,
  100
]
```


## Our Bloom flower collection

Source: `src/flower/flowerSpecies.js`.

### `FLOWER_SPECIES` (5 entries)

```json
[
  {
    "id": "daisy",
    "name": "Daisy",
    "kind": "ray",
    "petals": 12,
    "petalColor": "#fff9ea",
    "petalShade": "#e8d9d4",
    "centerColor": "#e4a936",
    "leafColor": "#4e9a5c",
    "leafWidth": 0.9,
    "leafLength": 0.9,
    "stemHeight": 1
  },
  {
    "id": "tulip",
    "name": "Tulip",
    "kind": "cup",
    "petals": 6,
    "petalColor": "#e86971",
    "petalShade": "#b93b59",
    "centerColor": "#f0c75e",
    "leafColor": "#4a956b",
    "leafWidth": 0.68,
    "leafLength": 1.4,
    "stemHeight": 0.92
  },
  {
    "id": "sunflower",
    "name": "Sunflower",
    "kind": "ray",
    "petals": 18,
    "petalColor": "#efb83e",
    "petalShade": "#d77c2f",
    "centerColor": "#684335",
    "leafColor": "#5d8e47",
    "leafWidth": 1.3,
    "leafLength": 1.06,
    "stemHeight": 1.16
  },
  {
    "id": "rose",
    "name": "Rose",
    "kind": "rose",
    "petals": 14,
    "petalColor": "#df688b",
    "petalShade": "#a63d66",
    "centerColor": "#e7a2a2",
    "leafColor": "#467e58",
    "leafWidth": 1.1,
    "leafLength": 0.78,
    "stemHeight": 0.94
  },
  {
    "id": "cosmos",
    "name": "Cosmos",
    "kind": "ray",
    "petals": 8,
    "petalColor": "#eaa4c1",
    "petalShade": "#ca719b",
    "centerColor": "#efba52",
    "leafColor": "#5b9d62",
    "leafWidth": 0.46,
    "leafLength": 1.12,
    "stemHeight": 1.08
  }
]
```

### `FLOWER_DAYS_TO_BLOOM`

```json
6
```
