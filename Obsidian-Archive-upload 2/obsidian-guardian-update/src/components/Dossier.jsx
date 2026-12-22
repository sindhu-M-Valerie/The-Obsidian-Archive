import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { carriages } from './NocturneExperience'
import { exhibits as projects } from './LaboratoryExperience'
import { exhibits as observatory } from './ObservatoryExperience'

// A plain, skimmable view of the whole archive for readers short on time.
// Everything here is drawn from the same data the rooms use.
export default function Dossier({ open, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  // Chronological, oldest first, matching the lanterns on the road.
  const experience = carriages

  return (
    <div className="dossier-backdrop" onClick={onClose}>
      <article
        className="dossier-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Sindhu Marpureddy, the dossier"
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="dossier-sheet-close" onClick={onClose} aria-label="Close dossier">
          <X size={18} />
        </button>
        <header>
          <img className="dossier-portrait" src={`${import.meta.env.BASE_URL}assets/winter/portrait.jpg`} alt="Portrait of Sindhu Marpureddy" />
          <p>The dossier · for readers short on time</p>
          <h1>Sindhu Marpureddy</h1>
          <h2>Trust &amp; Safety · Investigations · AI Governance</h2>
          <nav className="dossier-contact" aria-label="Contact">
            <a href="mailto:marpureddysindhu@gmail.com">marpureddysindhu@gmail.com</a>
            <a href="https://www.linkedin.com/in/sindhu-marpureddy-11a67249/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/sindhu-M-Valerie" target="_blank" rel="noreferrer">GitHub ↗</a>
          </nav>
        </header>

        <section>
          <h3>Experience</h3>
          {experience.map((job) => (
            <div key={job.id} className="dossier-job">
              <div className="dossier-job-head">
                <b>{job.name}</b>
                <span>{job.dates}</span>
              </div>
              <i>{job.role}</i>
              <ul>{job.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h3>Projects</h3>
          <ul className="dossier-projects">
            {projects.map((project) => (
              <li key={project.id}>
                {project.link
                  ? <a href={project.link} target="_blank" rel="noreferrer"><b>{project.name}</b> ↗</a>
                  : <b>{project.name}</b>}
                <span> · {project.type}</span>
                {project.status && <small> ({project.status})</small>}
              </li>
            ))}
          </ul>
        </section>

        <section className="dossier-columns">
          {['expertise', 'tools', 'languages'].map((key) => (
            <div key={key}>
              <h3>{observatory[key].title}</h3>
              <ul>{observatory[key].items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </section>

        <footer>
          <button type="button" onClick={onClose}>Return to the archive</button>
        </footer>
      </article>
    </div>
  )
}
