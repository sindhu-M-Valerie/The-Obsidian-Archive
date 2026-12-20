import SafeCanvas from './SafeCanvas'
import { useGame } from '../game/GameContext'
import { Suspense } from 'react'
import GrandArchive from '../scenes/GrandArchive'
const grandArchiveUrl = `${import.meta.env.BASE_URL}assets/concept-art/525fc678-d13e-4f01-9c88-a858f0f61571.png`

export default function ArchiveExperience({ reducedMotion, onSelect }) {
  const { isFound } = useGame()
  const compactDevice = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
  return (
    <div
      className="archive-canvas grand-archive-25d"
      style={{ '--grand-archive-art': `url("${grandArchiveUrl}")` }}
      aria-label="Interactive illustrated Grand Archive"
    >
      <img
        className="grand-archive-artwork"
        src={grandArchiveUrl}
        alt=""
        aria-hidden="true"
      />
      <div className="archive-ambience" aria-hidden="true">
        <i className="glow-candle" />
        <i className="glow-crystal" />
        <i className="glow-orb" />
      </div>
      <div className="archive-hotspots" aria-label="Grand Archive interactive objects">
        <button type="button" className={`archive-hotspot hotspot-journal ${isFound('journal') ? 'is-found' : ''}`} aria-label="Investigation journal" title="Investigation journal" onClick={() => onSelect('journal')}>
          <span aria-hidden="true" />
          Investigation journal
        </button>
        <button type="button" className={`archive-hotspot hotspot-magnifier ${isFound('magnifier') ? 'is-found' : ''}`} aria-label="Magnifying glass" title="Magnifying glass" onClick={() => onSelect('magnifier')}>
          <span aria-hidden="true" />
          Magnifying glass
        </button>
        <button type="button" className={`archive-hotspot hotspot-clock ${isFound('clock') ? 'is-found' : ''}`} aria-label="Antique clock" title="Antique clock" onClick={() => onSelect('clock')}>
          <span aria-hidden="true" />
          Antique clock
        </button>
        <button type="button" className={`archive-hotspot hotspot-letter ${isFound('letter') ? 'is-found' : ''}`} aria-label="Letter" title="Letter" onClick={() => onSelect('letter')}>
          <span aria-hidden="true" />
          Letter
        </button>
      </div>
      <SafeCanvas
        shadows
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
