import { pickFreshPrompt } from './promptRotation.js'

export const STORY_STITCH_PROMPTS = [
  {
    id: 'night-train',
    prompt: 'A late train leaves the station with one strange passenger and a very good reason to hurry.',
  },
  {
    id: 'tiny-museum',
    prompt: 'You discover a museum devoted entirely to the small things you have done for each other.',
  },
  {
    id: 'lost-island',
    prompt: 'A postcard arrives from an island neither of you remembers visiting, signed with both your names.',
  },
  {
    id: 'door-in-the-rain',
    prompt: 'There is a new door in the rain outside your home, and the key is already in your pocket.',
  },
  {
    id: 'future-kitchen',
    prompt: 'Years from now, you are cooking together when a familiar object begins to tell its story.',
  },
  { id: 'moon-market', prompt: 'A market appears only at moonrise, and every stall is selling something one of you forgot.' },
  { id: 'borrowed-shadow', prompt: 'One of your shadows starts acting out a scene from a day you have not lived yet.' },
  { id: 'pocket-weather', prompt: 'A tiny weather system is found in a coat pocket, complete with a forecast for two.' },
  { id: 'quiet-planet', prompt: 'You land on a quiet planet where the only footprints lead toward a welcoming light.' },
  { id: 'library-of-later', prompt: 'A library lends books from possible futures, but you may only read one page together.' },
  { id: 'midnight-postbox', prompt: 'A postbox appears at midnight and accepts letters addressed to tomorrow morning.' },
  { id: 'kindness-clock', prompt: 'A clock begins counting the small kind things people did but never mentioned.' },
  { id: 'traveling-window', prompt: 'A window in your room opens onto a different gentle place each time you blink.' },
  { id: 'lost-and-found', prompt: 'You find a lost-and-found box containing an object that belongs to your next adventure.' },
  { id: 'tiny-orchestra', prompt: 'The sounds of your home assemble into an orchestra that needs one final instrument.' },
  { id: 'borrowed-umbrella', prompt: 'An umbrella invites you to follow it through a rainstorm to a place that is not on any map.' },
  { id: 'message-in-a-mug', prompt: 'A message appears at the bottom of a mug, written by the two of you from a future morning.' },
]

export const SIGNAL_SWAP_PROMPTS = [
  {
    id: 'lantern-route',
    prompt: 'Place three lanterns to light a path your partner will want to follow.',
  },
  {
    id: 'secret-garden',
    prompt: 'Plant three markers where a secret garden should grow between you.',
  },
  {
    id: 'constellation',
    prompt: 'Choose three stars that turn the empty sky into something that feels like yours.',
  },
  {
    id: 'picnic-blanket',
    prompt: 'Lay three warm spots on the blanket where the best part of the evening might happen.',
  },
  { id: 'comet-trail', prompt: 'Place three bright markers along a comet trail that should lead you back to each other.' },
  { id: 'harbor-lights', prompt: 'Set three harbor lights for a small boat bringing a very good story home.' },
  { id: 'tea-garden', prompt: 'Plant three signs for a quiet garden where the kettle is always nearly ready.' },
  { id: 'secret-staircase', prompt: 'Mark three steps on a hidden staircase that leads to an excellent view.' },
  { id: 'cozy-constellation', prompt: 'Connect three stars that would help a tired traveler find a cozy place to rest.' },
  { id: 'weekend-map', prompt: 'Choose three stops for a weekend map with plenty of room to change your mind.' },
  { id: 'lantern-festival', prompt: 'Place three lanterns where a tiny celebration should begin, wander, and end.' },
  { id: 'kindness-trail', prompt: 'Mark three places where a kind surprise could make an ordinary day lighter.' },
  { id: 'rainy-day-route', prompt: 'Lay out three sheltered spots on a route through a wonderfully rainy afternoon.' },
  { id: 'shared-orbit', prompt: 'Choose three points in an orbit that keeps two curious travelers in easy reach.' },
  { id: 'little-bookshop', prompt: 'Place three bookmarks in a tiny bookshop to point toward a story you would share.' },
  { id: 'homeward-glow', prompt: 'Set three lights along a path that makes coming home feel like an arrival.' },
]

export const WAVE_FIVE_ACTIVITY_DEFINITIONS = [
  {
    description: 'Take turns adding one line to a shared story; the finished scene belongs to both of you.',
    durationSec: 120,
    id: 'story-stitch',
    intensity: 1,
    label: 'Story Stitch',
    prompt: STORY_STITCH_PROMPTS[0].prompt,
    savesToJournal: true,
    skippable: true,
    tags: ['creative', 'writing', 'cooperative', 'featured'],
    title: 'Story Stitch',
    type: 'story',
    vibe: 'tender',
  },
  {
    description: 'Place three hidden signals on a shared grid, then see where your paths met.',
    durationSec: 75,
    id: 'signal-swap',
    intensity: 1,
    label: 'Signal Swap',
    prompt: SIGNAL_SWAP_PROMPTS[0].prompt,
    savesToJournal: true,
    skippable: true,
    tags: ['tactile', 'grid', 'cooperative', 'featured'],
    title: 'Signal Swap',
    type: 'signal',
    vibe: 'playful',
  },
]

export function pickStoryPrompt(random = Math.random, history = []) {
  return pickFreshPrompt(STORY_STITCH_PROMPTS, random, history)
}

export function pickSignalPrompt(random = Math.random, history = []) {
  return pickFreshPrompt(SIGNAL_SWAP_PROMPTS, random, history)
}
