import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Snowfall from './Snowfall'

const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`
const GATE_ART = asset('backgrounds/elven-gate.jpg')
const GATE_GLOW = asset('backgrounds/elven-gate-glow.webp')
const FIRST_ROOM_ART = asset('winter/room1-wardrobe.jpg')

export default function Opening({ onEnter, onSkip, reducedMotion }) {
  const root = useRef(null)
  const [isEntering, setIsEntering] = useState(false)

  useEffect(() => {
    // Fetch the gate while the visitor reads the title screen, so it opens without a blink.
    ;[GATE_ART, GATE_GLOW, FIRST_ROOM_ART].forEach((src) => { const image = new Image(); image.src = src })
  }, [])

  useEffect(() => {
    const handleKeys = (event) => {
      if (event.key === 'Escape') {
        onSkip()
        return
      }
      if (event.key === 'Enter' && !isEntering) enter()
    }
    window.addEventListener('keydown', handleKeys)
    return () => window.removeEventListener('keydown', handleKeys)
  }, [isEntering, onSkip])

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.timeline({ delay: 0.15 })
        .from('.opening', { opacity: 0, duration: 1.8, ease: 'power2.out' })
        .from('.opening-atmosphere', { scale: 1.06, opacity: 0, duration: 2.2, ease: 'power2.out' }, '<')
        .from('.opening-eyebrow', { y: 10, opacity: 0, duration: 0.7 }, '-=1.35')
        .from('.opening-title', { y: 24, opacity: 0, duration: 1.1, ease: 'power3.out' }, '-=.45')
        .from('.opening-tagline, .opening-narrative, .opening-actions', { y: 16, opacity: 0, stagger: 0.12, duration: 0.75 }, '-=.5')
    }, root)
    return () => ctx.revert()
  }, [reducedMotion])

  const enter = () => {
    if (isEntering) return
    setIsEntering(true)
    if (reducedMotion) {
      onEnter()
      return
    }
    // The Elvish gate: it appears, its carvings and runes kindle, the two
    // leaves swing inward on golden light, and we pass through into Room I.
    gsap.timeline({ defaults: { ease: 'power2.inOut' } })
      .to('.opening-content, .skip-intro', { opacity: 0, duration: 0.45 })
      .set('.elven-gate', { visibility: 'visible' }, '<')
      .fromTo('.elven-gate', { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out' }, '<')
      .fromTo('.gate-camera', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, '<')
      .fromTo('.gate-glow', { opacity: 0 }, { opacity: 1, duration: 1.3, stagger: 0.04 }, '-=1.5')
      .fromTo('.gate-seam', { opacity: 0.25, scaleX: 1 }, { opacity: 1, scaleX: 2.4, duration: 0.9 }, '<+.4')
      .to('.gate-leaf-left', { rotateY: 82, duration: 1.7, ease: 'power3.inOut' }, '-=.15')
      .to('.gate-leaf-right', { rotateY: -82, duration: 1.7, ease: 'power3.inOut' }, '<')
      .to('.gate-leaf-shade', { opacity: 0.75, duration: 1.7 }, '<')
      .to('.gate-seam', { opacity: 0, duration: 0.6 }, '<+.35')
      .fromTo('.gate-beyond-light', { opacity: 0.95 }, { opacity: 0.35, duration: 1.8 }, '<')
      .to('.gate-camera', { scale: 3.4, duration: 1.7, ease: 'power2.in' }, '-=.75')
      .to('.gate-flash', { opacity: 1, duration: 0.55, ease: 'power1.in' }, '-=.5')
      .to('.opening', { opacity: 0, duration: 0.5 })
      .call(onEnter)
  }

  const handlePointerMove = (event) => {
    if (reducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--opening-x', x.toFixed(3))
    event.currentTarget.style.setProperty('--opening-y', y.toFixed(3))
  }

  return (
    <section
      ref={root}
      className={`opening ${isEntering ? 'is-entering' : ''}`}
      aria-label="Opening title sequence"
      onPointerMove={handlePointerMove}
      style={{ '--opening-art': `url("${import.meta.env.BASE_URL}assets/winter/title-castle.jpg")` }}
    >
      <div className="opening-atmosphere" aria-hidden="true">
        <div className="opening-moon" />
        <div className="opening-fog fog-one" />
        <div className="opening-fog fog-two" />
        <div className="opening-dust">
          {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
        </div>
      </div>
      <div className="opening-vignette" />
      <Snowfall reducedMotion={reducedMotion} density={1.2} />
      <div
        className="elven-gate"
        aria-hidden="true"
        style={{
          '--gate-art': `url("${GATE_ART}")`,
          '--gate-glow': `url("${GATE_GLOW}")`,
          '--first-room-art': `url("${FIRST_ROOM_ART}")`,
        }}
      >
        <div className="gate-stage">
          <div className="gate-camera">
            <div className="gate-art" />
            <div className="gate-glow gate-glow-frame" />
            <div className="gate-beyond">
              <div className="gate-beyond-room" />
              <div className="gate-beyond-light" />
              <div className="gate-motes">{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</div>
            </div>
            {['left', 'right'].map((side) => (
              <div key={side} className={`gate-leaf gate-leaf-${side}`}>
                <div className="gate-leaf-art" />
                <div className="gate-leaf-art gate-glow" />
                <div className="gate-leaf-shade" />
              </div>
            ))}
            <div className="gate-seam" />
          </div>
        </div>
        <div className="gate-flash" />
      </div>
      <button className="skip-intro" type="button" onClick={onSkip}>Skip intro</button>
      <div className="opening-content">
        <div className="opening-copy">
          <p className="opening-eyebrow">A winter mystery investigation</p>
          <h1 className="opening-title">
            <span>The Obsidian</span>
            <span>Archive</span>
          </h1>
          <p className="opening-tagline">
            “Where every mystery has a story, and every story leaves a trace.”
          </p>
          <div className="opening-narrative">
            <p>An invitation has arrived. Beyond the old gate, every snowfall hides a clue.</p>
          </div>
          <div className="opening-actions">
            <button className="enter-button" type="button" onClick={enter}>
              <span className="enter-ornament" aria-hidden="true">✦</span>
              <span>Enter the Archive</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
