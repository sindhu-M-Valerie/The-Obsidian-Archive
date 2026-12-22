// Every inspectable object in the archive is a clue. Rooms are listed in the
// order a visitor is guided through them.
export const rooms = [
  { scene: 'archive', name: 'The Wardrobe Room', chapter: 'I' },
  { scene: 'investigation', name: 'The Frozen Library', chapter: 'II' },
  { scene: 'nocturne', name: 'The Lantern Road', chapter: 'III' },
  { scene: 'laboratory', name: 'The Rune Ruins', chapter: 'IV' },
  { scene: 'observatory', name: 'The Ice Palace', chapter: 'V' },
]

export const clues = [
  { id: 'journal', room: 'archive', label: 'The open journal', hint: 'Look down: an open journal lies on the floor, beside the red velvet.' },
  { id: 'magnifier', room: 'archive', label: 'The armillary sphere', hint: 'The brass armillary sphere on the left is turning slowly. Inspect it.' },
  { id: 'letter', room: 'archive', label: 'A letter by owl', hint: 'The snowy owl on the left has carried a letter. Look above the sphere.' },
  { id: 'clock', room: 'archive', label: 'The hourglass', hint: 'On the right, beside the stacked books, the hourglass is running.' },

  { id: 'case-wall', room: 'investigation', label: 'The Case Wall', hint: 'High on the right wall hangs a banner with a tree. Start there.' },
  { id: 'policy-ledger', room: 'investigation', label: 'The Policy Ledger', hint: 'An open book rests on the front desk, lower left.' },
  { id: 'quality-dossier', room: 'investigation', label: 'The Quality Dossier', hint: 'Far to the left, look among the candles and stacked books.' },
  { id: 'intelligence-desk', room: 'investigation', label: 'The Intelligence Desk', hint: 'The brass sphere on the centre desk hides a file.' },
  { id: 'ai-governance', room: 'investigation', label: 'The AI Governance File', hint: 'Something glows in the bottom-right corner: the ice crystal.' },
  { id: 'sulli-bulli', room: 'investigation', label: 'Sulli Deals / Bulli Bai', hint: 'Climb with your eyes to the spiral staircase balcony on the left.' },
  { id: 'tj-actions', room: 'investigation', label: 'The tj-actions attack', hint: 'Frost covers the tall window, upper right of centre. Look there.' },

  { id: 'google', room: 'nocturne', label: 'Lantern I · Google', hint: 'The first lantern on the road is marked Google.' },
  { id: 'meta', room: 'nocturne', label: 'Lantern II · Meta', hint: 'The second lantern on the road is marked Meta.' },
  { id: 'github', room: 'nocturne', label: 'Lantern III · GitHub / Microsoft', hint: 'The third lantern on the road is marked GitHub / Microsoft.' },
  { id: 'alice', room: 'nocturne', label: 'Lantern IV · ALICE', hint: 'The fourth lantern on the road is marked ALICE.' },
  { id: 'crowdstrike', room: 'nocturne', label: 'Lantern V · CrowdStrike', hint: 'The last lantern on the road is marked CrowdStrike.' },

  { id: 'argus', room: 'laboratory', label: 'Argus', hint: 'Among the relics, find Argus, the watchful eye.' },
  { id: 'reflectocat', room: 'laboratory', label: 'ReflectoCat', hint: 'Among the relics, find ReflectoCat.' },
  { id: 'octomask', room: 'laboratory', label: 'OctoMask', hint: 'Among the relics, find OctoMask.' },
  { id: 'fatigat', room: 'laboratory', label: 'FatiGat', hint: 'Among the relics, find FatiGat.' },
  { id: 'episkoai', room: 'laboratory', label: 'EpiskoAI', hint: 'Among the relics, find EpiskoAI.' },
  { id: 'sage', room: 'laboratory', label: 'Sage', hint: 'Among the relics, find Sage, the policy librarian.' },
  { id: 'jarvis', room: 'laboratory', label: 'Jarvis', hint: 'Among the relics, find Jarvis.' },
  { id: 'groundtruth', room: 'laboratory', label: 'Ground Truth', hint: 'Among the relics, find Ground Truth.' },

  { id: 'expertise', room: 'observatory', label: 'The Frost Map', hint: 'The Frost Map is waiting in the palace. Open it.' },
  { id: 'tools', room: 'observatory', label: "The Keeper's Ledger", hint: "The Keeper's Ledger lists every tool. Open it." },
  { id: 'languages', room: 'observatory', label: 'The Aurora', hint: 'The Aurora holds the languages. Open it.' },
  { id: 'connect', room: 'observatory', label: 'The Beacon', hint: 'The Beacon shows how to reach the investigator.' },
]

export const clueById = Object.fromEntries(clues.map((clue) => [clue.id, clue]))
export const roomByScene = Object.fromEntries(rooms.map((room) => [room.scene, room]))

export const narration = {
  archive: "Detective's note: snow drifts through the open wardrobe. Four objects in this room hold the first clues. Look closer at anything that glints.",
  investigation: "Detective's note: seven case files are frozen into this library. Each one is a chapter of the work.",
  nocturne: "Wayfarer's note: five lanterns light the road, one for each chapter. Stop at each to see where the journey went.",
  laboratory: "Keeper's note: eight relics rest among these runes, each one an experiment. Inspect them all.",
  observatory: "Guardian's note: four treasures remain in the palace. Read them, then seal the archive.",
}
