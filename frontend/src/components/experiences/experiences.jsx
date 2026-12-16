import { useRef, useState } from 'react'
import { experiences } from '../../experience'
import './experiences.css'

function renderExperience({ id, company, title, dates, technologies, bullets }, initiallyOpen, onToggle) {
  return (
    <details className="experience" id={id} open={initiallyOpen} onToggle={onToggle}>
      <summary>
        <span className="experience-dates">{dates}</span>
        <span className="timeline-node" aria-hidden="true" />
        <span className="experience-heading">
          <span className="company">{company}</span>
          <span className="role">{title}</span>
        </span>
        <span className="disclosure-icon" aria-hidden="true" />
      </summary>
      <div className="experience-body">
        <ul className="highlights">
          {bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
        </ul>
        {technologies.length > 0 && (
          <div className="tools">
            <h2>Technologies</h2>
            <ul className="technologies">
              {technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
          </div>
        )}
      </div>
    </details>
  )
}

function Experiences() {
  const list = useRef(null)
  const [allOpen, setAllOpen] = useState(false)
  const [initialId] = useState(() => window.location.hash.slice(1) ||
    (window.matchMedia('(min-width: 48.01rem)').matches ? experiences[0]?.id : null))

  function syncOpenState() {
    setAllOpen(!list.current.querySelector('details:not([open])'))
  }

  function toggleAll() {
    for (const entry of list.current.querySelectorAll('details')) entry.open = !allOpen
  }

  return (
    <>
      <div className="work-heading">
        <h1 className="page-title">Experience</h1>
        <button type="button" className="toggle-all" aria-controls="timeline" onClick={toggleAll}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <ol className="experience-list" id="timeline" ref={list}>
        {experiences.map(experience => (
          <li key={experience.id}>
            {renderExperience(experience, experience.id === initialId, syncOpenState)}
          </li>
        ))}
      </ol>
    </>
  )
}

export default Experiences
