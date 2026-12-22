import { useEffect, useRef, useState } from 'react'

// Holds a room's painting at its own proportions so clue markers, placed in
// the picture's percentages, stay on their objects at every screen size.
// Desktop: the painting covers the screen. Phones: the painting fills the
// height and can be swiped sideways to look around the room.
export default function SceneStage({ art, ratio, focus = 50, label, children }) {
  const viewport = useRef(null)
  const [hinted, setHinted] = useState(false)

  useEffect(() => {
    const node = viewport.current
    if (!node) return
    // Start phones looking at the painting's focal point.
    const centre = () => {
      const max = node.scrollWidth - node.clientWidth
      if (max > 0) node.scrollLeft = (max * focus) / 100
    }
    centre()
    const seen = () => setHinted(true)
    const timer = window.setTimeout(seen, 6000)
    window.addEventListener('resize', centre)
    node.addEventListener('scroll', seen, { once: true, passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', centre)
      node.removeEventListener('scroll', seen)
    }
  }, [focus])

  return (
    <>
    <div ref={viewport} className="scene-viewport" aria-label={label}>
      <div className="scene-stage" style={{ '--scene-ratio': ratio }}>
        <img className="scene-art" src={art} alt="" aria-hidden="true" draggable="false" />
        {children}
      </div>
    </div>
    <div className={`swipe-hint ${hinted ? 'is-gone' : ''}`} aria-hidden="true">
      <span>⟵</span> Swipe to look around <span>⟶</span>
    </div>
    </>
  )
}
