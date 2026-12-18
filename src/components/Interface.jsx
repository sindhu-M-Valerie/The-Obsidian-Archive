import { useEffect, useState } from 'react'
import { Eye, EyeOff, Menu, X } from 'lucide-react'
import { archiveObjects, environments, investigationObjects } from '../data/archiveObjects'
const investigatorPortraitUrl = `${import.meta.env.BASE_URL}assets/concept-art/525fc678-d13e-4f01-9c88-a858f0f61571.png`
const nocturneExpressUrl = `${import.meta.env.BASE_URL}assets/concept-art/fe773d46-2fa9-4163-945f-8db98999a417.png`
const grandLibraryUrl = `${import.meta.env.BASE_URL}assets/concept-art/TKUSRIryHpHAiynui5CDr2VbGcUw8NWkYFntYQ9Wie2PKoF4IkSNf3fEvdWNO6lQ9UXC2i2a7ubfa3x6Bki_S-MhxpTr_k7wddXk19nOF4LdxVF2p948dvOI8x_R6vPtpV5LtTuRuTEyd_Gz7NSkpIhpY6dLCvmIC75SHscAO-VDhAkyYJkekf4NNs7I4GXp.jpeg`

export default function Interface({ selected, onClose, reducedMotion, onToggleMotion, scene, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)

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
    ? 'Grand Archive · I'
    : scene === 'investigation'
      ? 'Investigation Room · II'
      : scene === 'nocturne'
        ? 'Nocturne Express · III'
        : scene === 'laboratory'
          ? "Alchemist's Laboratory · IV"
          : 'Observatory · V'

  const navigateRoom = (room) => {
    setMenuOpen(false)
    if (room.name === 'The Grand Archive') onNavigate('archive')
    if (room.name === 'The Investigation Room') onNavigate('investigation')
    if (room.name === 'The Nocturne Express') onNavigate('nocturne')
    if (room.name === "The Alchemist's Laboratory") onNavigate('laboratory')
    if (room.name === 'The Observatory') onNavigate('observatory')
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
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
          <span>Archive rooms</span>
        </button>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="room-menu-backdrop"
          aria-label="Close archive rooms"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {hintVisible && (
        <div className="explore-hint">
          <span>Move to look · select objects to investigate</span>
          <button type="button" aria-label="Dismiss hint" onClick={() => setHintVisible(false)}>
            <X size={14} />
          </button>
        </div>
      )}

      <aside className={`room-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <p className="menu-label">Five chambers</p>
        <nav>
          {environments.map((room, index) => (
            <button
              type="button"
              key={room.name}
              className={room.status === 'open' ? 'active' : ''}
              disabled={room.status !== 'open'}
              onClick={() => navigateRoom(room)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{room.name}</b>
              <small>{room.status === 'open' ? 'Currently exploring' : 'Sealed for next chapter'}</small>
              {room.name === 'The Nocturne Express' && (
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
