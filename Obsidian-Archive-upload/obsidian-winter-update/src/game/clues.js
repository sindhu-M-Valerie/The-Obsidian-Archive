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
  { id: 'journal', room: 'archive', label: 'The open journal' },
  { id: 'magnifier', room: 'archive', label: 'The armillary sphere' },
  { id: 'letter', room: 'archive', label: 'A letter by owl' },
  { id: 'clock', room: 'archive', label: 'The hourglass' },

  { id: 'case-wall', room: 'investigation', label: 'The Case Wall' },
  { id: 'policy-ledger', room: 'investigation', label: 'The Policy Ledger' },
  { id: 'quality-dossier', room: 'investigation', label: 'The Quality Dossier' },
  { id: 'intelligence-desk', room: 'investigation', label: 'The Intelligence Desk' },
  { id: 'ai-governance', room: 'investigation', label: 'The AI Governance File' },
  { id: 'sulli-bulli', room: 'investigation', label: 'Sulli Deals / Bulli Bai' },
  { id: 'tj-actions', room: 'investigation', label: 'The tj-actions attack' },

  { id: 'google', room: 'nocturne', label: 'Lantern I · Google' },
  { id: 'meta', room: 'nocturne', label: 'Lantern II · Meta' },
  { id: 'github', room: 'nocturne', label: 'Lantern III · GitHub / Microsoft' },
  { id: 'alice', room: 'nocturne', label: 'Lantern IV · ALICE' },
  { id: 'crowdstrike', room: 'nocturne', label: 'Lantern V · CrowdStrike' },

  { id: 'argus', room: 'laboratory', label: 'Argus' },
  { id: 'reflectocat', room: 'laboratory', label: 'ReflectoCat' },
  { id: 'octomask', room: 'laboratory', label: 'OctoMask' },
  { id: 'fatigat', room: 'laboratory', label: 'FatiGat' },
  { id: 'episkoai', room: 'laboratory', label: 'EpiskoAI' },
  { id: 'sage', room: 'laboratory', label: 'Sage' },
  { id: 'jarvis', room: 'laboratory', label: 'Jarvis' },
  { id: 'groundtruth', room: 'laboratory', label: 'Ground Truth' },

  { id: 'expertise', room: 'observatory', label: 'The Frost Map' },
  { id: 'tools', room: 'observatory', label: "The Keeper's Ledger" },
  { id: 'languages', room: 'observatory', label: 'The Aurora' },
  { id: 'connect', room: 'observatory', label: 'The Beacon' },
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
