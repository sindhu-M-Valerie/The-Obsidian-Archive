import { useEffect, useState } from 'react'
import { useGame } from '../game/GameContext'

export const exhibits = {
  expertise: {
    title: 'Professional Expertise',
    kicker: 'The Frost Map',
    items: [
      'Trust & Safety Operations',
      'Policy Implementation and Enforcement',
      'Quality Assurance and Calibration',
      'Incident Management and Escalation',
      'OSINT and Threat Intelligence',
      'Abuse Investigations',
      'AI Governance and AI Operations',
      'Cross-functional Stakeholder Management',
      'Operational Risk Mitigation',
      'Program Management and Process Improvement',
    ],
  },
  tools: {
    title: 'Tools and Technologies',
    kicker: "The Keeper's Ledger",
    items: ['Zendesk', 'Salesforce', 'Tableau', 'GitHub', 'GitHub Copilot', 'GitHub Spark', 'AI-assisted workflows', 'OSINT monitoring and research tools'],
  },
  languages: {
    title: 'Languages',
    kicker: 'The Aurora of Languages',
    items: ['Hindi — Native', 'Odia — Native', 'Telugu — Native', 'English — Full Professional Proficiency', 'Bengali — Conversational / comprehension'],
  },
  connect: {
    title: 'Connect',
    kicker: 'The Beacon',
    items: [],
  },
}

export default function ObservatoryExperience({ reducedMotion, onNavigate, onSeal }) {
  const [activeId, setActiveId] = useState(null)
  const [sealed, setSealed] = useState(false)
  const active = activeId ? exhibits[activeId] : null
  const { discover, isFound, isHinted, found, total } = useGame()

  useEffect(() => {
    if (activeId) discover(activeId)
  }, [activeId, discover])

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveId(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const sealArchive = () => {
    setActiveId(null)
    setSealed(true)
    onSeal?.(true)
  }

  return (
    <div
      className={`observatory-experience ${reducedMotion ? 'reduced-motion' : ''}`}
      style={{ '--observatory-art': `url("${import.meta.env.BASE_URL}assets/winter/room5-ice-palace.jpg")` }}
    >
      <div className="observatory-background" aria-hidden="true" />
      <div className="observatory-vignette" aria-hidden="true" />
      <div className="observatory-stars" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
      </div>
      {!sealed ? (
        <>
          <header className="observatory-title">
            <p>Room V · The Ice Palace</p>
          <img className="palace-guardian" src={`${import.meta.env.BASE_URL}assets/winter/guardian-avatar.jpg`} alt="The lion guardian of the palace" />
            <h1>Every discovery reveals a new horizon.</h1>
          </header>
          <nav className="observatory-exhibits" aria-label="Ice Palace treasures">
            <button type="button" className={`observatory-exhibit exhibit-map ${isFound('expertise') ? 'is-found' : ''} ${isHinted('expertise') ? 'is-hinted' : ''}`} onClick={() => setActiveId('expertise')}>
              <span aria-hidden="true">✦</span><b>Frost Map</b><small>Professional Expertise</small>
            </button>
            <button type="button" className={`observatory-exhibit exhibit-ledger ${isFound('tools') ? 'is-found' : ''} ${isHinted('tools') ? 'is-hinted' : ''}`} onClick={() => setActiveId('tools')}>
              <span aria-hidden="true">≋</span><b>Keeper's Ledger</b><small>Tools and Technologies</small>
            </button>
            <button type="button" className={`observatory-exhibit exhibit-languages ${isFound('languages') ? 'is-found' : ''} ${isHinted('languages') ? 'is-hinted' : ''}`} onClick={() => setActiveId('languages')}>
              <span aria-hidden="true">✧</span><b>Aurora</b><small>Languages</small>
            </button>
            <button type="button" className={`observatory-exhibit exhibit-connect ${isFound('connect') ? 'is-found' : ''} ${isHinted('connect') ? 'is-hinted' : ''}`} onClick={() => setActiveId('connect')}>
              <span aria-hidden="true">⌁</span><b>Beacon</b><small>Connect</small>
            </button>
          </nav>
          <div className="observatory-actions">
            <button type="button" onClick={() => onNavigate('archive')}>Return to archive</button>
            <button type="button" className="seal-button" onClick={sealArchive}>Seal the Archive</button>
          </div>
        </>
      ) : (
        <section className="archive-sealed" role="dialog" aria-modal="false" aria-label="Archive sealed">
          <div className="sealed-guardian" style={{ '--guardian-art': `url("${import.meta.env.BASE_URL}assets/winter/guardian-lion.jpg")` }} aria-hidden="true" />
          <p>The guardian of the archive</p>
          <div className={`sealed-verdict ${found.size === total ? 'is-closed' : ''}`} aria-hidden="true">
            {found.size === total ? 'Case closed' : `${found.size} / ${total}`}
          </div>
          <h1>Every mystery leaves a trace. Every journey begins with a question.</h1>
          <p className="closing-message">
            {found.size === total
              ? 'You uncovered every clue in the archive. A fine piece of detective work.'
              : `You uncovered ${found.size} of ${total} clues. The rest are still waiting in the rooms below.`}
          </p>
          <p className="closing-message">Thank you for travelling through the archive. The next investigation may begin with you.</p>
          <nav aria-label="Revisit rooms">
            <button type="button" onClick={() => onNavigate('archive')}>Wardrobe Room</button>
            <button type="button" onClick={() => onNavigate('investigation')}>Frozen Library</button>
            <button type="button" onClick={() => onNavigate('nocturne')}>Lantern Road</button>
            <button type="button" onClick={() => onNavigate('laboratory')}>Rune Ruins</button>
            <button type="button" onClick={() => { setSealed(false); onSeal?.(false) }}>Ice Palace</button>
          </nav>
        </section>
      )}
      {active && (
        <section className="observatory-dossier" role="dialog" aria-modal="false" aria-label={active.title}>
          <button type="button" className="observatory-close" onClick={() => setActiveId(null)} aria-label="Close dossier">×</button>
          <p>{active.kicker}</p>
          <h2>{active.title}</h2>
          {activeId === 'connect' ? (
            <div className="contact-links">
              <a href="mailto:marpureddysindhu@gmail.com">Email · marpureddysindhu@gmail.com ↗</a>
              <a href="https://www.linkedin.com/in/sindhu-marpureddy-11a67249/" target="_blank" rel="noreferrer">LinkedIn · sindhu-marpureddy-11a67249 ↗</a>
              <a href="https://github.com/sindhu-M-Valerie" target="_blank" rel="noreferrer">GitHub · sindhu-M-Valerie ↗</a>
            </div>
          ) : (
            <ul>{active.items.map((item) => <li key={item}>{item}</li>)}</ul>
          )}
          {activeId === 'connect' && (
            <p className="closing-message">Thank you for travelling through the archive. The next investigation may begin with you.</p>
          )}
        </section>
      )}
    </div>
  )
}
