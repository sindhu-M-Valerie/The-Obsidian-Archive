import { useEffect, useState } from 'react'
import { Eye, EyeOff, FileText, Menu, X } from 'lucide-react'
import { CaseMeter, GuardianButton } from '../game/GameUI'
import { roomProgress, useGame } from '../game/GameContext'
import { archiveObjects, environments, investigationObjects } from '../data/archiveObjects'
const investigatorPortraitUrl = `${import.meta.env.BASE_URL}assets/winter/portrait.jpg`
const nocturneExpressUrl = `${import.meta.env.BASE_URL}assets/winter/room3-lantern-road.jpg`
const grandLibraryUrl = `${import.meta.env.BASE_URL}assets/winter/chapter-map-wardrobe.jpg`

export default function Interface({ selected, onClose, reducedMotion, onToggleMotion, scene, onNavigate, onOpenBoard, onOpenDossier }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { found } = useGame()

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        setMenuOpen(false)
      }
      if (event.key === 'm') setMenuOpen((value) => !value)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const content = selected
    ? (scene === 'archive' ? archiveObjects[selected] : investigationObjects[selected])
    : null
  const sceneName = scene === 'archive'
    ? 'Wardrobe Room · I'
    : scene === 'investigation'
      ? 'Frozen Library · II'
      : scene === 'nocturne'
        ? 'Lantern Road · III'
        : scene === 'laboratory'
          ? 'Rune Ruins · IV'
          : 'Ice Palace · V'

  const roomScene = {
    'The Wardrobe Room': 'archive',
    'The Frozen Library': 'investigation',
    'The Lantern Road': 'nocturne',
    'The Rune Ruins': 'laboratory',
    'The Ice Palace': 'observatory',
  }

  const navigateRoom = (room) => {
    setMenuOpen(false)
    if (room.name === 'The Wardrobe Room') onNavigate('archive')
    if (room.name === 'The Frozen Library') onNavigate('investigation')
    if (room.name === 'The Lantern Road') onNavigate('nocturne')
    if (room.name === 'The Rune Ruins') onNavigate('laboratory')
    if (room.name === 'The Ice Palace') onNavigate('observatory')
  }

  return (
    <>
      <header className="archive-header">
        <div className="archive-brand">
          <span className="brand-seal">OA</span>
          <div>
            <b>The Obsidian Archive</b>
            <small>{sceneName}</small>
          </div>
        </div>
        <CaseMeter onOpen={onOpenBoard} />
        <div className="header-actions">
        <GuardianButton scene={scene} />
        <button className="menu-button dossier-button" type="button" onClick={onOpenDossier} aria-label="Read the dossier">
          <FileText size={16} />
          <span>Read the dossier</span>
        </button>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Archive rooms"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
          <span>Archive rooms</span>
        </button>
        </div>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="room-menu-backdrop"
          aria-label="Close archive rooms"
          onClick={() => setMenuOpen(false)}
        />
      )}


      <aside className={`room-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <p className="menu-label">Five chambers</p>
        <nav>
          {environments.map((room, index) => (
            <button
              type="button"
              key={room.name}
              className={`${room.status === 'open' ? 'active' : ''} ${roomScene[room.name] === scene ? 'is-current' : ''}`}
              aria-current={roomScene[room.name] === scene ? 'location' : undefined}
              disabled={room.status !== 'open'}
              onClick={() => navigateRoom(room)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{room.name}</b>
              <small>
                {room.status !== 'open'
                  ? 'Sealed for next chapter'
                  : roomScene[room.name] === scene
                    ? `You are here · ${roomProgress(found, roomScene[room.name]).found}/${roomProgress(found, roomScene[room.name]).total} clues`
                    : `${roomProgress(found, roomScene[room.name]).found}/${roomProgress(found, roomScene[room.name]).total} clues`}
              </small>
              {room.name === 'The Lantern Road' && (
                <div
                  className="room-preview"
                  style={{ backgroundImage: `url("${nocturneExpressUrl}")` }}
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </nav>
        <button className="motion-toggle" type="button" onClick={onToggleMotion}>
          {reducedMotion ? <Eye size={16} /> : <EyeOff size={16} />}
          {reducedMotion ? 'Reduced motion on' : 'Reduce motion'}
        </button>
      </aside>

      {content && (
        <section
          className={`object-panel ${
            scene === 'archive' && selected === 'journal'
              ? 'investigator-panel'
              : scene === 'archive' && selected === 'letter'
                ? 'library-panel'
                : scene === 'investigation'
                  ? 'investigation-panel'
                : ''
          }`}
          style={
            scene === 'archive' && selected === 'journal'
              ? { '--investigator-art': `url("${investigatorPortraitUrl}")` }
              : scene === 'archive' && selected === 'letter'
                ? { '--library-art': `url("${grandLibraryUrl}")` }
                : undefined
          }
          role="dialog"
          aria-modal="false"
          aria-label={content.title}
        >
          <button className="panel-close" type="button" onClick={onClose} aria-label="Close panel">
            <X size={18} />
          </button>
          {scene === 'archive' && selected === 'journal' && (
            <img className="panel-portrait" src={investigatorPortraitUrl} alt="Portrait of Sindhu Marpureddy" />
          )}
          <p>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          {content.intro && <p className="panel-intro">{content.intro}</p>}
          <div className="panel-rule" />
          {content.sections ? (
            <div className="panel-sections">
              {content.sections.map((section) => (
                <section key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.text}</p>
                </section>
              ))}
            </div>
          ) : (
            <p className="panel-copy">{content.text}</p>
          )}
        </section>
      )}
    </>
  )
}
