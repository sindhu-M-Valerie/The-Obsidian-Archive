import SafeCanvas from './SafeCanvas'
import SceneStage from './SceneStage'
import { useGame } from '../game/GameContext'
import { Suspense } from 'react'
import GrandArchive from '../scenes/GrandArchive'

const wardrobeRoomUrl = `${import.meta.env.BASE_URL}assets/winter/room1-wardrobe.jpg`

// Clue markers sit on objects in the painting, in percentages of the picture.
const clues = [
  { id: 'journal', label: 'The open journal', x: 23, y: 89 },
  { id: 'magnifier', label: 'The armillary sphere', x: 19, y: 67 },
  { id: 'letter', label: 'The snowy owl', x: 19, y: 41 },
  { id: 'clock', label: 'The hourglass', x: 93, y: 67 },
]

export default function ArchiveExperience({ reducedMotion, onSelect }) {
  const { isFound, isHinted } = useGame()
  const compactDevice = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
  return (
    <div className="archive-canvas grand-archive-25d winter-room" aria-label="Interactive illustrated Wardrobe Room">
      <SceneStage art={wardrobeRoomUrl} ratio={2400 / 1488} focus={52} label="The Wardrobe Room" markers={clues}>
        <div className="stage-glow glow-lamp" style={{ left: '12%', top: '22%' }} aria-hidden="true" />
        <div className="stage-glow glow-candle-small" style={{ left: '22.5%', top: '87%' }} aria-hidden="true" />
        <div className="stage-glow glow-doorway" style={{ left: '60%', top: '55%' }} aria-hidden="true" />
        {clues.map((clue) => (
          <button
            key={clue.id}
            type="button"
            className={`archive-hotspot stage-hotspot ${isFound(clue.id) ? 'is-found' : ''} ${isHinted(clue.id) ? 'is-hinted' : ''}`}
            data-clue={clue.id}
            style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
            aria-label={clue.label}
            title={clue.label}
            onClick={() => onSelect(clue.id)}
          >
            <span aria-hidden="true" />
            <em className="hotspot-tag" aria-hidden="true">{clue.label}</em>
            {clue.label}
          </button>
        ))}
      </SceneStage>
      <SafeCanvas
        dpr={compactDevice ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 2.7, 9.5], fov: 48, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Suspense fallback={null}>
          <GrandArchive reducedMotion={reducedMotion} onSelect={onSelect} />
        </Suspense>
      </SafeCanvas>
    </div>
  )
}
