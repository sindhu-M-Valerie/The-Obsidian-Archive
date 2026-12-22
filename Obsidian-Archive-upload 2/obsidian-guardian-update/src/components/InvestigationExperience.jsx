import SafeCanvas from './SafeCanvas'
import SceneStage from './SceneStage'
import { useGame } from '../game/GameContext'
import { Suspense } from 'react'
import InvestigationRoom from '../scenes/InvestigationRoom'

const frozenLibraryUrl = `${import.meta.env.BASE_URL}assets/winter/room2-library.jpg`

const cases = [
  { id: 'case-wall', label: 'The Case Wall', x: 91, y: 19 },
  { id: 'policy-ledger', label: 'The Policy Ledger', x: 25, y: 79 },
  { id: 'quality-dossier', label: 'The Quality Dossier', x: 9, y: 72 },
  { id: 'intelligence-desk', label: 'The Intelligence Desk', x: 47, y: 63 },
  { id: 'ai-governance', label: 'The AI Governance File', x: 89, y: 71 },
  { id: 'sulli-bulli', label: 'Sulli Deals / Bulli Bai', x: 34, y: 40 },
  { id: 'tj-actions', label: 'tj-actions', x: 64, y: 24 },
]

export default function InvestigationExperience({ reducedMotion, onSelect }) {
  const { isFound, isHinted } = useGame()
  const compactDevice = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
  return (
    <div className="archive-canvas investigation-25d winter-room" aria-label="Interactive illustrated Frozen Library">
      <SceneStage art={frozenLibraryUrl} ratio={2000 / 2089} focus={50} label="The Frozen Library" markers={cases} fit="contain">
        <div className="stage-glow glow-crystal-ice" style={{ left: '89%', top: '72%' }} aria-hidden="true" />
        <div className="stage-glow glow-candle-small" style={{ left: '16%', top: '72%' }} aria-hidden="true" />
        <div className="stage-glow glow-window" style={{ left: '64%', top: '26%' }} aria-hidden="true" />
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`archive-hotspot investigation-hotspot stage-hotspot ${isFound(item.id) ? 'is-found' : ''} ${isHinted(item.id) ? 'is-hinted' : ''}`}
            data-clue={item.id}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            aria-label={item.label}
            title={item.label}
            onClick={() => onSelect(item.id)}
          >
            <span aria-hidden="true" />
            <em className="hotspot-tag" aria-hidden="true">{item.label}</em>
            {item.label}
          </button>
        ))}
      </SceneStage>
      <SafeCanvas
        dpr={compactDevice ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 2.8, 9.2], fov: 48, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Suspense fallback={null}>
          <InvestigationRoom reducedMotion={reducedMotion} onSelect={onSelect} />
        </Suspense>
      </SafeCanvas>
    </div>
  )
}
