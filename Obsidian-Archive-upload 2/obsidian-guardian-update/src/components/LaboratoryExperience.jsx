import { useEffect, useState } from 'react'
import { useGame } from '../game/GameContext'

export const exhibits = [
  {
    id: 'argus',
    name: 'Argus',
    title: 'The Argus Observatory',
    type: 'Independent civic risk intelligence dashboard',
    description: "A real-time civic risk intelligence platform that detects emerging misinformation campaigns, coordinated hate activity and online exploitation risks across India's digital ecosystem.",
    features: ['Aggregates publicly available data, verified reports and trend signals', 'Organizes emerging risk patterns across 15 categories', 'Prioritizes behavioral and ecosystem-level analysis'],
    link: 'https://sindhu-m-valerie.github.io/Argus/',
    image: 'argus.png',
  },
  {
    id: 'reflectocat',
    name: 'ReflectoCat',
    title: 'The Reflecting Mirror',
    type: 'AI-powered communication self-reflection',
    description: 'An AI-assisted communication intelligence tool that analyzes how GitHub communication may come across, looking at tone, style, patterns and behavioral signals.',
    features: ['Tone, style and behavioral pattern reflection', 'Built for self-awareness rather than judgment', 'Built independently with GitHub Copilot and Codespaces'],
    link: 'https://sindhu-m-valerie.github.io/reflectocat/',
    image: 'reflectocat-readme.png',
  },
  {
    id: 'octomask',
    name: 'OctoMask',
    title: 'The Masking Cabinet',
    type: 'Privacy-focused developer tooling',
    description: 'A privacy-focused developer tool exploring ways to make public developer profiles safer by reducing unnecessary exposure of identity and personal information.',
    features: ['Safer, more intentional developer profiles', 'Explores reduced exposure of identity and personal information', 'Built independently in TypeScript'],
    link: 'https://sindhu-M-Valerie.github.io/OctoMask/',
    image: 'octomask-readme.png',
  },
  {
    id: 'fatigat',
    name: 'FatiGat',
    title: 'The Experimental Bench',
    type: 'Fatigue and quality-awareness tool',
    description: 'A fatigue-awareness tool designed to surface patterns that can indicate cognitive overload or review fatigue.',
    features: ['Surfaces fatigue and cognitive-load patterns', 'Helps people step back before quality drops'],
    link: 'https://sindhu-m-valerie.github.io/FatiGat/',
    image: 'fatigat-readme.png',
  },
  {
    id: 'episkoai',
    name: 'EpiskoAI',
    title: 'The Career Lens',
    type: 'Semantic job-matching tool',
    description: 'A semantic job-matching tool that evaluates role fit across domain experience, seniority, transferable skills and context.',
    features: ['Role fit assessed on substance rather than only keywords', 'Considers domain experience, seniority, transferable skills and context'],
    link: 'https://sindhu-m-valerie.github.io/EpiskoAI/',
    image: 'episkoai-readme.png',
  },
  {
    id: 'sage',
    name: 'Sage',
    title: 'The Policy Librarian',
    type: 'Internal legal policy virtual librarian',
    description: 'A virtual librarian for a legal content policy library that answers policy, ownership and review-date questions grounded in the policy library.',
    features: ['Built with Google Apps Script', 'Answers policy gist, ownership and update timing', 'Internal company project; demo not available'],
    status: 'Internal company project · demo not available',
    image: 'sage.png',
  },
  {
    id: 'jarvis',
    name: 'Jarvis',
    title: 'The Golden Measure',
    type: 'Internal legal AI evaluation workflow',
    description: 'An evaluation workflow for testing a legal-question AI agent against a golden set of reference answers.',
    features: ['Human review for accuracy, hallucinations and policy compliance', 'Categorizes recurring errors', 'Internal company project; demo not available'],
    status: 'Internal company project · demo not available',
    image: 'jarvis.png',
  },
  {
    id: 'groundtruth',
    name: 'Ground Truth',
    title: 'The Cartographer',
    type: 'Early-career Google Maps quality case',
    description: 'At Google Maps (via Minvesta), 2012–2015, quality-controlled 2D and 3D mapping workflows and fed escalation findings back to improve an internal modelling tool.',
    features: ['Quality control, calibration and escalation analysis', 'Performance grids, mentoring and training material', 'Early career · 2012 to 2015'],
    status: 'Early career · 2012 to 2015',
    image: 'GroundTruth.png',
  },
]

export default function LaboratoryExperience({ reducedMotion, onNavigateArchive }) {
  const [activeId, setActiveId] = useState(null)
  const active = exhibits.find((exhibit) => exhibit.id === activeId)
  const { discover, isFound, isHinted } = useGame()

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

  return (
    <div
      className={`laboratory-experience ${reducedMotion ? 'reduced-motion' : ''}`}
      style={{ '--laboratory-art': `url("${import.meta.env.BASE_URL}assets/winter/room4-rune-ruins.jpg")` }}
    >
      <div className="laboratory-background" aria-hidden="true" />
      <div className="laboratory-vignette" aria-hidden="true" />
      <div className="laboratory-atmosphere" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <i key={index} />)}
      </div>
      <header className="laboratory-title">
        <p>Room IV · The Rune Ruins</p>
        <h1>Where ideas become discoveries</h1>
        <button type="button" className="laboratory-return" onClick={onNavigateArchive}>
          Return to the archive
        </button>
      </header>
      <main className="laboratory-exhibits" aria-label="Rune Ruins project relics">
        {exhibits.map((exhibit) => (
          <button
            type="button"
            key={exhibit.id}
            className={`laboratory-exhibit exhibit-${exhibit.id} ${activeId === exhibit.id ? 'is-active' : ''} ${isFound(exhibit.id) ? 'is-found' : ''} ${isHinted(exhibit.id) ? 'is-hinted' : ''}`}
            onClick={() => setActiveId(exhibit.id)}
            aria-expanded={activeId === exhibit.id}
          >
            <img className="exhibit-object" src={`${import.meta.env.BASE_URL}assets/projects/${exhibit.image}`} alt="" aria-hidden="true" />
            <span className="exhibit-label">{exhibit.title}</span>
          </button>
        ))}
      </main>
      {active && (
        <section className="project-dossier" role="dialog" aria-modal="false" aria-label={`${active.name} project dossier`}>
          <button type="button" className="dossier-close" onClick={() => setActiveId(null)} aria-label="Close project dossier">×</button>
          <p className="dossier-kicker">Independent project exhibit</p>
          {active.status && <p className="dossier-status">{active.status}</p>}
          <h2>{active.title}</h2>
          <h3>{active.name}</h3>
          <p className="dossier-type">{active.type}</p>
          <p className="dossier-description">{active.description}</p>
          <h4>Available features</h4>
          <ul>{active.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          {active.link && (
            <a href={active.link} target="_blank" rel="noreferrer">Open project ↗</a>
          )}
        </section>
      )}
    </div>
  )
}
