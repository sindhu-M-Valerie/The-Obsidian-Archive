import SafeCanvas from './SafeCanvas'
import { useGame } from '../game/GameContext'
import { Suspense } from 'react'
import InvestigationRoom from '../scenes/InvestigationRoom'
const investigationArtworkUrl = `${import.meta.env.BASE_URL}assets/concept-art/L8y2VOmYCWiKpEGb2Op6E2FjoMwB8SI3Cos7bJYQpg-YqUFpCmZlGsyp07tK3nM0ShgIZEKo0zHNCToCVl7IZn5ZHP5D5yxeEe7FM39IkMqPJ9ODqAbek-Bn3DzaGTo4Vllar7QB_zSbFH1fxiY41VcM0rwIrEXqfnpMPObt44ef0q2_HnGeQoMjP3RWpbx8.jpeg`

export default function InvestigationExperience({ reducedMotion, onSelect }) {
  const { isFound } = useGame()
  const compactDevice = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
  return (
    <div
      className="archive-canvas investigation-25d"
      style={{ '--investigation-art': `url("${investigationArtworkUrl}")` }}
      aria-label="Interactive illustrated Investigation Room"
    >
      <img
        className="investigation-artwork"
        src={investigationArtworkUrl}
        alt=""
        aria-hidden="true"
      />
      {!reducedMotion && (
        <div className="investigation-atmosphere" aria-hidden="true">
          <div className="window-rain" />
          <div className="desk-candle-glow" />
        </div>
      )}
      <div className="investigation-hotspots" aria-label="Investigation Room objects">
        <button type="button" className={`archive-hotspot investigation-hotspot case-wall ${isFound('case-wall') ? 'is-found' : ''}`} aria-label="The Case Wall" title="The Case Wall" onClick={() => onSelect('case-wall')}>
          <span aria-hidden="true" />The Case Wall
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot policy-ledger ${isFound('policy-ledger') ? 'is-found' : ''}`} aria-label="The Policy Ledger" title="The Policy Ledger" onClick={() => onSelect('policy-ledger')}>
          <span aria-hidden="true" />The Policy Ledger
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot quality-dossier ${isFound('quality-dossier') ? 'is-found' : ''}`} aria-label="The Quality Dossier" title="The Quality Dossier" onClick={() => onSelect('quality-dossier')}>
          <span aria-hidden="true" />The Quality Dossier
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot intelligence-desk ${isFound('intelligence-desk') ? 'is-found' : ''}`} aria-label="The Intelligence Desk" title="The Intelligence Desk" onClick={() => onSelect('intelligence-desk')}>
          <span aria-hidden="true" />The Intelligence Desk
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot ai-governance ${isFound('ai-governance') ? 'is-found' : ''}`} aria-label="The AI Governance File" title="The AI Governance File" onClick={() => onSelect('ai-governance')}>
          <span aria-hidden="true" />The AI Governance File
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot sulli-bulli ${isFound('sulli-bulli') ? 'is-found' : ''}`} aria-label="Sulli Deals / Bulli Bai" title="Sulli Deals / Bulli Bai" onClick={() => onSelect('sulli-bulli')}>
          <span aria-hidden="true" />Sulli Deals / Bulli Bai
        </button>
        <button type="button" className={`archive-hotspot investigation-hotspot tj-actions ${isFound('tj-actions') ? 'is-found' : ''}`} aria-label="tj-actions" title="tj-actions" onClick={() => onSelect('tj-actions')}>
          <span aria-hidden="true" />tj-actions
        </button>
      </div>
      <SafeCanvas
        shadows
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
