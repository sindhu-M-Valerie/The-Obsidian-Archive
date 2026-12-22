import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { clues, narration, roomByScene, rooms } from './clues'
import { nextRoom, roomProgress, useGame } from './GameContext'

/* ---------- Case meter (top of screen) ---------- */
export function CaseMeter({ onOpen }) {
  const { found, total } = useGame()
  const percent = Math.round((found.size / total) * 100)
  return (
    <button type="button" className="case-meter" onClick={onOpen} aria-label={`Case board: ${found.size} of ${total} clues found`}>
      <Search size={14} aria-hidden="true" />
      <span className="case-meter-label">Case file</span>
      <span className="case-meter-count">{found.size}<small>/{total}</small></span>
      <span className="case-meter-track" aria-hidden="true"><i style={{ width: `${percent}%` }} /></span>
    </button>
  )
}

/* ---------- Wax-seal stamp when a clue is found ---------- */
export function ClueStamp() {
  const { notice, clearNotice, total } = useGame()
  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(clearNotice, notice.kind === 'clue' ? 2600 : 4200)
    return () => window.clearTimeout(timer)
  }, [notice, clearNotice])
  if (!notice) return null

  const heading = notice.kind === 'case' ? 'Case closed' : notice.kind === 'room' ? 'Chamber solved' : 'Clue found'
  const detail = notice.kind === 'case'
    ? 'Every clue in the archive has been uncovered.'
    : notice.kind === 'room'
      ? `${notice.room} is solved. Next: ${notice.next}.`
      : notice.label

  return (
    <div key={notice.key} className={`clue-stamp stamp-${notice.kind}`} role="status" aria-live="polite">
      <div className="stamp-seal" aria-hidden="true"><span>✦</span></div>
      <div>
        <b>{heading}</b>
        <p>{detail}</p>
        <small>{notice.count} of {total} clues</small>
      </div>
    </div>
  )
}

/* ---------- Typewriter narrator at the bottom of each room ---------- */
export function Narrator({ scene, reducedMotion, onNavigate, delay = 1200, quiet = false }) {
  const { found } = useGame()
  const progress = roomProgress(found, scene)
  const solved = progress.found === progress.total
  const upcoming = nextRoom(scene)
  const line = solved
    ? `This chamber is solved: ${progress.found} of ${progress.total} clues. The trail leads on to ${upcoming.name}.`
    : narration[scene]

  const [visible, setVisible] = useState(true)
  const [typed, setTyped] = useState(reducedMotion ? line : '')
  const [started, setStarted] = useState(reducedMotion)

  useEffect(() => {
    setVisible(true)
    if (reducedMotion) {
      setTyped(line)
      setStarted(true)
      return undefined
    }
    setTyped('')
    setStarted(false)
    const start = window.setTimeout(() => setStarted(true), delay)
    return () => window.clearTimeout(start)
    // delay only matters on room entry
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, line, reducedMotion])

  useEffect(() => {
    if (!started || typed.length >= line.length) return undefined
    const timer = window.setTimeout(() => setTyped(line.slice(0, typed.length + 1)), 24)
    return () => window.clearTimeout(timer)
  }, [started, typed, line])

  const done = started && typed.length >= line.length
  const [leaving, setLeaving] = useState(false)

  // Unsolved notes step aside after a few seconds so they never block the room.
  useEffect(() => {
    setLeaving(false)
    if (!done || solved) return undefined
    const fade = window.setTimeout(() => setLeaving(true), 6500)
    const hide = window.setTimeout(() => setVisible(false), 7400)
    return () => { window.clearTimeout(fade); window.clearTimeout(hide) }
  }, [done, solved])

  // On phones, rooms that already open with their own intro stay uncluttered
  // until they are solved; then the note returns with the way onward.
  if (!visible || !started || (quiet && !solved)) return null

  return (
    <div className={`narrator ${leaving ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <button
        type="button"
        className="narrator-text"
        onClick={() => setTyped(line)}
        aria-label={line}
      >
        <span aria-hidden="true">{typed}</span>
        {!done && <i className="narrator-caret" aria-hidden="true" />}
      </button>
      <span className="narrator-progress" aria-hidden="true">{progress.found}/{progress.total}</span>
      {solved && done && (
        <button type="button" className="narrator-next" onClick={() => onNavigate(upcoming.scene)}>
          {upcoming.name} →
        </button>
      )}
      <button type="button" className="narrator-close" aria-label="Dismiss note" onClick={() => setVisible(false)}>
        <X size={14} />
      </button>
    </div>
  )
}

/* ---------- Case board: every clue, pinned by room ---------- */
export function CaseBoard({ open, onClose, onNavigate, scene }) {
  const { found, total, reset } = useGame()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="case-board-backdrop" onClick={onClose}>
      <section
        className="case-board"
        role="dialog"
        aria-modal="true"
        aria-label="Case board"
        onClick={(event) => event.stopPropagation()}
      >
        <header>
          <div>
            <p>The case board</p>
            <h2>{found.size === total ? 'Case closed' : `${found.size} of ${total} clues uncovered`}</h2>
          </div>
          <button ref={closeRef} type="button" className="case-board-close" onClick={onClose} aria-label="Close case board">
            <X size={18} />
          </button>
        </header>
        <div className="case-board-rooms">
          {rooms.map((room) => {
            const progress = roomProgress(found, room.scene)
            const roomClues = clues.filter((clue) => clue.room === room.scene)
            return (
              <article key={room.scene} className={`board-room ${progress.found === progress.total ? 'is-solved' : ''}`}>
                <button
                  type="button"
                  className="board-room-title"
                  onClick={() => { onClose(); if (room.scene !== scene) onNavigate(room.scene) }}
                >
                  <span>Chapter {room.chapter}</span>
                  <b>{room.name}</b>
                  <small>{progress.found}/{progress.total}{progress.found === progress.total ? ' · solved' : ''}</small>
                </button>
                <ul>
                  {roomClues.map((clue, index) => (
                    <li
                      key={clue.id}
                      className={found.has(clue.id) ? 'is-found' : ''}
                      style={{ '--tilt': `${((index * 37) % 7) - 3}deg` }}
                    >
                      {found.has(clue.id) ? clue.label : 'Unfound clue'}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
        <footer>
          <span>Progress is kept in this browser only.</span>
          <button type="button" onClick={reset}>Start the case again</button>
        </footer>
      </section>
    </div>
  )
}

/* ---------- Chapter title card between rooms ---------- */
const CHAPTER_ART = {
  archive: 'chapter-wardrobe.jpg',
  investigation: 'chapter-golden-castle.jpg',
  nocturne: 'chapter-map-wardrobe.jpg',
  laboratory: 'chapter-sunset-castle.jpg',
  observatory: 'guardian-lion.jpg',
}
export function ChapterCard({ scene, cardKey }) {
  if (!cardKey) return null
  const room = roomByScene[scene]
  const art = `${import.meta.env.BASE_URL}assets/winter/${CHAPTER_ART[scene]}`
  return (
    <div key={cardKey} className="chapter-card" style={{ '--chapter-art': `url("${art}")` }} aria-hidden="true">
      <span className="chapter-rule" />
      <p>Chapter {room.chapter}</p>
      <h2>{room.name}</h2>
      <span className="chapter-rule" />
    </div>
  )
}

/* ---------- Magnifier lens that trails the pointer (mouse only) ---------- */
export function LensCursor({ reducedMotion }) {
  const ref = useRef(null)
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (reducedMotion || !finePointer || !ref.current) return undefined
    const lens = ref.current
    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let frame = 0
    const onMove = (event) => {
      tx = event.clientX
      ty = event.clientY
      const interactive = event.target.closest?.('button, a, [role="button"]')
      lens.classList.toggle('is-active', Boolean(interactive))
      lens.classList.add('is-visible')
    }
    const onLeave = () => lens.classList.remove('is-visible')
    const tick = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      lens.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reducedMotion])
  if (reducedMotion) return null
  return <div ref={ref} className="lens-cursor" aria-hidden="true"><i /></div>
}

/* ---------- Gentle parallax: the artwork drifts against the pointer ---------- */
export function useParallax(ref, reducedMotion) {
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (reducedMotion) {
      node.style.setProperty('--px', '0')
      node.style.setProperty('--py', '0')
      return undefined
    }
    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        node.style.setProperty('--px', ((event.clientX / window.innerWidth) - 0.5).toFixed(3))
        node.style.setProperty('--py', ((event.clientY / window.innerHeight) - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [ref, reducedMotion])
}

/* ---------- The guardian: hint button and the note he leaves ---------- */
const GUARDIAN_AVATAR = `${import.meta.env.BASE_URL}assets/winter/guardian-avatar.jpg`

export function GuardianButton({ scene }) {
  const { requestHint } = useGame()
  return (
    <button
      type="button"
      className="menu-button guardian-button"
      onClick={() => requestHint(scene)}
      aria-label="Ask the guardian for a hint"
      title="Ask the guardian for a hint"
    >
      <img src={GUARDIAN_AVATAR} alt="" aria-hidden="true" />
      <span>Ask the guardian</span>
    </button>
  )
}

export function GuardianNote({ scene, reducedMotion }) {
  const { hint, clearHint } = useGame()
  const [typed, setTyped] = useState('')
  const active = hint && hint.scene === scene ? hint : null

  useEffect(() => {
    if (!active) return undefined
    if (reducedMotion) { setTyped(active.text); return undefined }
    setTyped('')
    let index = 0
    const timer = window.setInterval(() => {
      index += 2
      setTyped(active.text.slice(0, index))
      if (index >= active.text.length) window.clearInterval(timer)
    }, 18)
    return () => window.clearInterval(timer)
  }, [active, reducedMotion])

  if (!active) return null
  return (
    <div key={active.key} className="narrator guardian-note" role="status" aria-live="polite">
      <img className="guardian-note-avatar" src={GUARDIAN_AVATAR} alt="" aria-hidden="true" />
      <div className="guardian-note-text">
        <b>The guardian</b>
        <span aria-label={active.text}><span aria-hidden="true">{typed}</span></span>
      </div>
      <button type="button" className="narrator-close" aria-label="Dismiss hint" onClick={clearHint}>
        <X size={14} />
      </button>
    </div>
  )
}
