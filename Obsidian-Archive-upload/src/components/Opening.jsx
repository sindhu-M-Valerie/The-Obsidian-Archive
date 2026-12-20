import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Opening({ onEnter, onSkip, reducedMotion }) {
  const root = useRef(null)
  const [isEntering, setIsEntering] = useState(false)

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
    gsap.timeline()
      .to('.opening-atmosphere', { scale: 1.035, duration: 1.25, ease: 'power2.inOut' })
      .to('.opening-portal', { scaleX: 1.08, opacity: 0.96, duration: 0.55, ease: 'power2.inOut' }, '-=.2')
      .to('.door-left', { xPercent: -105, duration: 1.05, ease: 'power2.inOut' }, '-=.15')
      .to('.door-right', { xPercent: 105, duration: 1.05, ease: 'power2.inOut' }, '<')
      .to('.opening-content', { opacity: 0, duration: 0.45 }, '-=.45')
      .to('.opening', { opacity: 0, duration: 0.45 }, '-=.15')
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
      style={{ '--opening-art': `url("${import.meta.env.BASE_URL}assets/backgrounds/obsidian-opening.png")` }}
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
      <div className="opening-portal" aria-hidden="true">
        <div className="opening-door door-left" />
        <div className="opening-door door-right" />
      </div>
      <button className="skip-intro" type="button" onClick={onSkip}>Skip intro</button>
      <div className="opening-content">
        <div className="opening-copy">
          <p className="opening-eyebrow">A gothic mystery investigation</p>
          <h1 className="opening-title">
            <span>The Obsidian</span>
            <span>Archive</span>
          </h1>
          <p className="opening-tagline">
            “Where every mystery has a story, and every story leaves a trace.”
          </p>
          <div className="opening-narrative">
            <p>An invitation has arrived. Beyond these doors, every shadow conceals a clue.</p>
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
