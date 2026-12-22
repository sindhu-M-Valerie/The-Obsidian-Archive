import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import NocturneExperience from './components/NocturneExperience'
import LaboratoryExperience from './components/LaboratoryExperience'
import ObservatoryExperience from './components/ObservatoryExperience'
import Opening from './components/Opening'
import Interface from './components/Interface'
import Dossier from './components/Dossier'
import Snowfall from './components/Snowfall'
import { GameProvider, useGame } from './game/GameContext'
import { CaseBoard, ChapterCard, ClueStamp, GuardianNote, LensCursor, Narrator, useParallax } from './game/GameUI'

// The two 3D rooms pull in three.js; load them after the opening screen so it appears fast.
const ArchiveExperience = lazy(() => import('./components/ArchiveExperience'))
const InvestigationExperience = lazy(() => import('./components/InvestigationExperience'))

const CARD_SWAP_MS = 650
const COMPACT_QUERY = '(max-width: 700px)'
const SELF_INTRODUCED_ROOMS = ['nocturne', 'laboratory', 'observatory']
const CARD_TOTAL_MS = 1900

function Game() {
  const { discover, hint } = useGame()
  const [opened, setOpened] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [selected, setSelected] = useState(null)
  const [scene, setScene] = useState('archive')
  const [cardKey, setCardKey] = useState(0)
  const [cardScene, setCardScene] = useState('archive')
  const [boardOpen, setBoardOpen] = useState(false)
  const [sealedView, setSealedView] = useState(false)
  const [dossierOpen, setDossierOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT_QUERY).matches)
  const experienceRef = useRef(null)
  const timers = useRef([])
  useParallax(experienceRef, reducedMotion)

  useEffect(() => {
    const query = window.matchMedia(COMPACT_QUERY)
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    // Warm the 3D rooms while the visitor reads the opening screen.
    import('./components/ArchiveExperience')
    import('./components/InvestigationExperience')
    return () => timers.current.forEach(window.clearTimeout)
  }, [])

  const later = (fn, ms) => timers.current.push(window.setTimeout(fn, ms))

  const showChapterCard = (destination) => {
    if (reducedMotion) return
    setCardScene(destination)
    setCardKey((key) => key + 1)
    later(() => setCardKey(0), CARD_TOTAL_MS)
  }

  const enterArchive = () => {
    setShowIntro(false)
    setOpened(true)
    showChapterCard('archive')
  }

  const navigate = useCallback((destination) => {
    setSelected(null)
    setSealedView(false)
    if (destination === scene) return
    if (reducedMotion) {
      setScene(destination)
      return
    }
    showChapterCard(destination)
    later(() => setScene(destination), CARD_SWAP_MS)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, reducedMotion])

  const inspect = (id) => {
    setSelected(id)
    discover(id)
  }

  useEffect(() => {
    if (opened && experienceRef.current) {
      gsap.fromTo(
        experienceRef.current,
        { opacity: 0 },
        { opacity: 1, duration: reducedMotion ? 0.01 : 1.2, ease: 'power2.out' },
      )
    }
    // only on first entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened])

  return (
    <main className={`app-shell ${reducedMotion ? 'is-reduced-motion' : ''}`}>
      {showIntro && (
        <Opening
          reducedMotion={reducedMotion}
          onEnter={enterArchive}
          onSkip={() => enterArchive()}
        />
      )}
      {opened && (
        <div ref={experienceRef} className={`experience scene-${scene}`}>
          <Suspense fallback={<div className="archive-canvas" aria-busy="true" />}>
            {scene === 'archive' && (
              <ArchiveExperience reducedMotion={reducedMotion} onSelect={inspect} />
            )}
            {scene === 'investigation' && (
              <InvestigationExperience reducedMotion={reducedMotion} onSelect={inspect} />
            )}
          </Suspense>
          {scene === 'nocturne' && (
            <NocturneExperience reducedMotion={reducedMotion} onNavigateArchive={() => navigate('archive')} />
          )}
          {scene === 'laboratory' && (
            <LaboratoryExperience reducedMotion={reducedMotion} onNavigateArchive={() => navigate('archive')} />
          )}
          {scene === 'observatory' && (
            <ObservatoryExperience reducedMotion={reducedMotion} onNavigate={navigate} onSeal={setSealedView} />
          )}
          <Interface
            selected={selected}
            onClose={() => setSelected(null)}
            reducedMotion={reducedMotion}
            onToggleMotion={() => setReducedMotion((value) => !value)}
            scene={scene}
            onNavigate={navigate}
            onOpenBoard={() => setBoardOpen(true)}
            onOpenDossier={() => setDossierOpen(true)}
          />
          {!selected && !sealedView && hint?.scene === scene && (
            <GuardianNote scene={scene} reducedMotion={reducedMotion} />
          )}
          {!selected && !sealedView && hint?.scene !== scene && (
            <Narrator
              key={scene}
              scene={scene}
              reducedMotion={reducedMotion}
              onNavigate={navigate}
              delay={cardKey ? 1500 : 500}
              quiet={compact && SELF_INTRODUCED_ROOMS.includes(scene)}
            />
          )}
          <Snowfall reducedMotion={reducedMotion} density={scene === 'observatory' ? 0.7 : 1} />
          <ClueStamp />
          <ChapterCard scene={cardScene} cardKey={cardKey} />
          <CaseBoard open={boardOpen} onClose={() => setBoardOpen(false)} onNavigate={navigate} scene={scene} />
          <Dossier open={dossierOpen} onClose={() => setDossierOpen(false)} />
        </div>
      )}
      <LensCursor reducedMotion={reducedMotion} />
      <div className="rotate-notice" role="alert">
        <div className="rotate-phone" aria-hidden="true"><i /></div>
        <p>Turn your phone upright</p>
        <span>The archive is explored in portrait. Rotate your device to continue the investigation.</span>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  )
}
