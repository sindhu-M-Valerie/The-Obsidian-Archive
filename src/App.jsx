import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ArchiveExperience from './components/ArchiveExperience'
import InvestigationExperience from './components/InvestigationExperience'
import NocturneExperience from './components/NocturneExperience'
import LaboratoryExperience from './components/LaboratoryExperience'
import ObservatoryExperience from './components/ObservatoryExperience'
import Opening from './components/Opening'
import Interface from './components/Interface'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const [selected, setSelected] = useState(null)
  const [scene, setScene] = useState('archive')
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const experienceRef = useRef(null)

  const enterArchive = () => {
    setShowIntro(false)
    setOpened(true)
  }

  const navigate = (destination) => {
    setSelected(null)
    if (!reducedMotion && experienceRef.current) {
      gsap.to(experienceRef.current, {
        opacity: 0,
        duration: 0.35,
        onComplete: () => {
          setScene(destination)
          gsap.to(experienceRef.current, { opacity: 1, duration: 0.75 })
        },
      })
    } else {
      setScene(destination)
    }
  }

  useEffect(() => {
    if (opened && experienceRef.current) {
      gsap.fromTo(
        experienceRef.current,
        { opacity: 0 },
        { opacity: 1, duration: reducedMotion ? 0.01 : 1.8, ease: 'power2.out' },
      )
    }
  }, [opened, reducedMotion])

  return (
    <main className="app-shell">
      {showIntro && (
        <Opening
          reducedMotion={reducedMotion}
          onEnter={enterArchive}
          onSkip={() => enterArchive()}
        />
      )}
      {opened && (
        <div ref={experienceRef} className="experience">
          {scene === 'archive' && (
            <ArchiveExperience reducedMotion={reducedMotion} onSelect={setSelected} />
          )}
          {scene === 'investigation' && (
            <InvestigationExperience reducedMotion={reducedMotion} onSelect={setSelected} />
          )}
          {scene === 'nocturne' && (
            <NocturneExperience reducedMotion={reducedMotion} onNavigateArchive={() => navigate('archive')} />
          )}
          {scene === 'laboratory' && (
            <LaboratoryExperience reducedMotion={reducedMotion} onNavigateArchive={() => navigate('archive')} />
          )}
          {scene === 'observatory' && (
            <ObservatoryExperience reducedMotion={reducedMotion} onNavigate={navigate} />
          )}
          <Interface
            selected={selected}
            onClose={() => setSelected(null)}
            reducedMotion={reducedMotion}
            onToggleMotion={() => setReducedMotion((value) => !value)}
            scene={scene}
            onNavigate={navigate}
          />
        </div>
      )}
    </main>
  )
}
