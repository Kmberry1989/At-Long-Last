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
