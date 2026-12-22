import { useEffect, useState } from 'react'
import { useGame } from '../game/GameContext'
const nocturneArtworkUrl = `${import.meta.env.BASE_URL}assets/winter/room3-lantern-road.jpg`

export const carriages = [
  {
    id: 'google',
    number: 'I',
    name: 'Google',
    chapter: 'The First Clue',
    dates: 'November 2012 – April 2015',
    role: 'Process Associate, Geo Operations',
    type: 'Cartography & navigation',
    responsibilities: [
      'Supported Google Maps and Street View quality and privacy work.',
      'Worked on geo-content enforcement and operational improvements.',
      'Developed and used training materials.',
    ],
  },
  {
    id: 'meta',
    number: 'II',
    name: 'Meta',
    chapter: 'The Human Signal',
    dates: 'May 2015 – April 2021',
    role: 'Trust & Safety Quality Analyst',
    type: 'Human signals & quality ledgers',
    responsibilities: [
      'Supported quality and market consistency for a multilingual team of 108 reviewers.',
      'Provided calibration, auditing and coaching.',
      'Improved review accuracy by 25%.',
      'Reduced high-risk turnaround time by 20%.',
    ],
  },
  {
    id: 'github',
    number: 'III',
    name: 'GitHub / Microsoft',
    chapter: 'The Codebreaker',
    dates: 'April 2021 – January 2026',
    role: 'Trust & Safety Specialist II',
    type: 'Code manuscripts & security evidence',
    responsibilities: [
      'Coordinated abuse, account takeover, malware, phishing and impersonation investigations.',
      'Developed policy and playbooks.',
      'Collaborated across Engineering, Product, Policy, Legal and Support.',
      'Worked on the Sulli Deals/Bulli Bai investigations and led the incident response to the tj-actions supply-chain compromise affecting approximately 23,000 repositories.',
      'Reduced operational resolution time by 30%.',
    ],
  },
  {
    id: 'alice',
    number: 'IV',
    name: 'ALICE',
    chapter: 'The Intelligence Passage',
    dates: 'March 2026 – April 2026',
    role: 'Senior Intelligence Consultant (Freelance)',
    type: 'Intelligence maps & threat reports',
    responsibilities: [
      'Performed OSINT and threat hunting.',
      'Supported rapid-alert intelligence.',
      'Performed misinformation monitoring.',
      'Produced actionable intelligence reporting.',
    ],
  },
  {
    id: 'crowdstrike',
    number: 'V',
    name: 'CrowdStrike',
    chapter: 'The Governance Protocol',
    dates: 'June 2026 – October 2026',
    role: 'Legal Shared Services Analyst — AI Governance & Legal Operations',
    type: 'Governance documents & compliance ledgers',
    responsibilities: [
      'Evaluated AI-agent output for accuracy and compliance.',
      'Worked with Salesforce workflows.',
      'Produced audit-ready documentation.',
      'Built an AI-assisted policy tool.',
    ],
  },
]

export default function NocturneExperience({ reducedMotion, onNavigateArchive }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const { discover, isFound, isHinted } = useGame()

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (activeIndex === null) return
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % carriages.length)
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + carriages.length) % carriages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIndex])

  const active = activeIndex === null ? null : carriages[activeIndex]

  useEffect(() => {
    if (active) discover(active.id)
  }, [active, discover])

  return (
    <div
      className={`nocturne-experience ${reducedMotion ? 'reduced-motion' : ''}`}
      style={{ '--nocturne-art': `url("${nocturneArtworkUrl}")` }}
    >
      <div className="nocturne-artwork" aria-hidden="true" />
      <div className="nocturne-vignette" aria-hidden="true" />
      <div className="nocturne-fog fog-a" aria-hidden="true" />
      <div className="nocturne-fog fog-b" aria-hidden="true" />

      {active ? (
        <section className="carriage-compartment" role="dialog" aria-modal="false" aria-label={`${active.name} career dossier`}>
          <div className={`compartment-theme theme-${active.id}`} aria-hidden="true" />
          <button type="button" className="corridor-return" onClick={() => setActiveIndex(null)}>
            ← Return to the road
          </button>
          <p className="carriage-progress">Lantern {active.number} of V · Journey progress {(activeIndex + 1) * 20}%</p>
          <div className="progress-track" aria-hidden="true">
            <span style={{ width: `${(activeIndex + 1) * 20}%` }} />
          </div>
          <div className="dossier-heading">
            <p>{active.type}</p>
            <h1>{active.name}</h1>
            <h2>{active.chapter}</h2>
            <div className="dossier-meta">
              <span>{active.dates}</span>
              <b>{active.role}</b>
            </div>
          </div>
          <div className="dossier-scroll">
            <h3>Career dossier</h3>
            <ul>
              {active.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <nav className="carriage-navigation" aria-label="Lantern navigation">
            <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + carriages.length) % carriages.length)}>
              ← Previous lantern
            </button>
            <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % carriages.length)}>
              Next lantern →
            </button>
          </nav>
        </section>
      ) : (
        <main className="train-corridor">
          <header className="train-title">
            <p>The winter wood · Room III</p>
            <h1>The Lantern Road</h1>
            <div>
              <span>Wayfarer’s journal</span>
              <p>Five lanterns trace a journey through trust, intelligence and governance.</p>
            </div>
          </header>
          <div className="carriage-row" aria-label="Career lanterns">
            {carriages.map((carriage, index) => (
              <button
                type="button"
                className={`carriage-sign sign-${carriage.id} ${isFound(carriage.id) ? 'is-found' : ''} ${isHinted(carriage.id) ? 'is-hinted' : ''}`}
                key={carriage.id}
                onClick={() => setActiveIndex(index)}
              >
                <span className="sign-number">{carriage.number}</span>
                <b>{carriage.name}</b>
                <small>{carriage.chapter}</small>
              </button>
            ))}
          </div>
          <button type="button" className="archive-return" onClick={onNavigateArchive}>Return to the archive</button>
        </main>
      )}
    </div>
  )
}
