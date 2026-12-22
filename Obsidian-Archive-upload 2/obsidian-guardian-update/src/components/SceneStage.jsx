import { useCallback, useEffect, useRef, useState } from 'react'
import { useGame } from '../game/GameContext'

// Holds a room's painting at its own proportions so clue markers, placed in
// the picture's percentages, stay on their objects at every screen size.
// Desktop: the painting covers the screen. Phones: the painting fills the
// height and can be swiped sideways; edge arrows count the unfound clues that
// are off-screen, and a guardian hint slides the room to its clue.
export default function SceneStage({ art, ratio, focus = 50, label, markers = [], fit = 'cover', children }) {
  const viewport = useRef(null)
  const [hinted, setHinted] = useState(false)
  const [offscreen, setOffscreen] = useState({ left: [], right: [] })
  const { found, hint } = useGame()

  const measure = useCallback(() => {
    const node = viewport.current
    if (!node || node.scrollWidth <= node.clientWidth + 2) {
      setOffscreen({ left: [], right: [] })
      return
    }
    const from = (node.scrollLeft / node.scrollWidth) * 100
    const to = ((node.scrollLeft + node.clientWidth) / node.scrollWidth) * 100
    const missing = markers.filter((marker) => !found.has(marker.id))
    setOffscreen({
      left: missing.filter((marker) => marker.x < from + 3).sort((a, b) => b.x - a.x),
      right: missing.filter((marker) => marker.x > to - 3).sort((a, b) => a.x - b.x),
    })
  }, [markers, found])

  const slideTo = useCallback((x) => {
    const node = viewport.current
    if (!node) return
    const left = (node.scrollWidth * x) / 100 - node.clientWidth / 2
    node.scrollTo({ left, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const node = viewport.current
    if (!node) return undefined
    // Start phones looking at the painting's focal point.
    const centre = () => {
      const max = node.scrollWidth - node.clientWidth
      if (max > 0) node.scrollLeft = (max * focus) / 100
      measure()
    }
    centre()
    const seen = () => setHinted(true)
    const timer = window.setTimeout(seen, 6000)
    window.addEventListener('resize', centre)
    node.addEventListener('scroll', seen, { once: true, passive: true })
    node.addEventListener('scroll', measure, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', centre)
      node.removeEventListener('scroll', seen)
      node.removeEventListener('scroll', measure)
    }
  }, [focus, measure])

  useEffect(() => { measure() }, [measure])

  useEffect(() => {
    const target = markers.find((marker) => marker.id === hint?.id)
    if (target) slideTo(target.x)
  }, [hint, markers, slideTo])

  return (
    <>
      <div
        ref={viewport}
        className={`scene-viewport fit-${fit}`}
        style={{ '--scene-art': `url("${art}")` }}
        aria-label={label}
      >
        <div className="scene-stage" style={{ '--scene-ratio': ratio }}>
          <img className="scene-art" src={art} alt="" aria-hidden="true" draggable="false" />
          {children}
        </div>
      </div>
      <div className={`swipe-hint ${hinted ? 'is-gone' : ''}`} aria-hidden="true">
        <span>⟵</span> Swipe to look around <span>⟶</span>
      </div>
      {offscreen.left.length > 0 && (
        <button
          type="button"
          className="edge-clues edge-left"
          onClick={() => slideTo(offscreen.left[0].x)}
          aria-label={`${offscreen.left.length} more ${offscreen.left.length === 1 ? 'clue' : 'clues'} to the left`}
        >
          <span aria-hidden="true">‹</span>
          <b>{offscreen.left.length}</b>
        </button>
      )}
      {offscreen.right.length > 0 && (
        <button
          type="button"
          className="edge-clues edge-right"
          onClick={() => slideTo(offscreen.right[0].x)}
          aria-label={`${offscreen.right.length} more ${offscreen.right.length === 1 ? 'clue' : 'clues'} to the right`}
        >
          <b>{offscreen.right.length}</b>
          <span aria-hidden="true">›</span>
        </button>
      )}
    </>
  )
}
