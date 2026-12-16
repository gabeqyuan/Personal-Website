import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../../projects'
import './projects.css'

function projectFromHash() {
  const index = projects.findIndex(project => project.id === window.location.hash.slice(1))
  return Math.max(index, 0)
}

// Keep the page at its current vertical position when navigating the timeline.
function reveal(rail, index, behavior = 'instant') {
  const card = rail.children[index]
  if (!card) return
  const inset = rail.firstElementChild.offsetLeft
  const left = card.offsetLeft - inset
  const right = card.offsetLeft + card.offsetWidth + inset - rail.clientWidth
  const target = Math.max(right, Math.min(left, rail.scrollLeft))
  rail.scrollTo({ left: target, behavior })
}

function projectCard(project) {
  const { name, description, github, live, cover, coverAlt, coverLabel, technologies, bullets } = project
  return (
    <div className="project-card">
      <figure className="project-media">
        <img src={cover} alt={coverAlt} draggable="false" />
        {coverLabel && <figcaption>{coverLabel}</figcaption>}
      </figure>
      <div className="project-copy">
        <h2>{name}</h2>
        <p className="project-description">{description}</p>
        <ul className="technologies" aria-label="Technologies">
          {technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="project-links">
          {live && <a href={live} aria-label={`Open the live ${name} site`}>Live site <span aria-hidden="true">↗</span></a>}
          <a href={github} aria-label={`View ${name} source code on GitHub`}>Source code <span aria-hidden="true">↗</span></a>
        </div>
        {bullets?.length > 0 && (
          <details className="project-details">
            <summary aria-label={`What I built for ${name}`}>
              What I built
              <span className="disclosure-icon" aria-hidden="true" />
            </summary>
            <ul className="highlights">
              {bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
            </ul>
          </details>
        )}
      </div>
    </div>
  )
}

function Projects() {
  const [index, setIndex] = useState(projectFromHash)
  const deck = useRef(null)
  const drag = useRef(null)
  const count = projects.length
  const current = projects[index]

  useLayoutEffect(() => {
    const rail = deck.current
    if (!rail) return
    const align = () => reveal(rail, projectFromHash())
    const observer = new ResizeObserver(align)
    observer.observe(rail)
    align()
    function followHash() {
      setIndex(projectFromHash())
      align()
    }
    window.addEventListener('hashchange', followHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', followHash)
    }
  }, [])

  function select(next) {
    setIndex(next)
    const hash = '#' + projects[next].id
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
  }

  // After a native swipe or trackpad scroll, follow the nearest card in view.
  useEffect(() => {
    const rail = deck.current
    if (!rail) return
    let timer
    function syncSelection() {
      const bounds = rail.getBoundingClientRect()
      const visible = Array.from(rail.children, card => {
        const rect = card.getBoundingClientRect()
        return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1
      })
      if (visible[index]) return
      const first = visible.indexOf(true)
      const next = first > index ? first : visible.lastIndexOf(true)
      if (next >= 0) select(next)
    }
    if ('onscrollend' in rail) {
      rail.addEventListener('scrollend', syncSelection)
      return () => rail.removeEventListener('scrollend', syncSelection)
    }
    function onScroll() {
      clearTimeout(timer)
      timer = setTimeout(syncSelection, 120)
    }
    rail.addEventListener('scroll', onScroll)
    return () => {
      clearTimeout(timer)
      rail.removeEventListener('scroll', onScroll)
    }
  }, [index])

  function goTo(next) {
    select(next)
    const animate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    reveal(deck.current, next, animate ? 'smooth' : 'instant')
  }

  function move(step) {
    const next = (index + step + count) % count
    if (index === next) return
    if (deck.current.contains(document.activeElement)) {
      deck.current.children[next].querySelector('.project-period').focus({ preventScroll: true })
    }
    goTo(next)
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  // Touch uses native scroll snapping. Keep mouse drags on the artwork so text stays selectable.
  function startDrag(event) {
    if (count < 2 || event.pointerType !== 'mouse' || event.button !== 0 || !event.target.closest('figure')) return
    drag.current = event.clientX
  }

  function trackDrag(event) {
    if (drag.current === null || Math.abs(event.clientX - drag.current) < 6) return
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function finishDrag(event) {
    if (drag.current === null) return
    const distance = event.clientX - drag.current
    drag.current = null
    if (event.type === 'pointerup' && Math.abs(distance) > 50) move(distance < 0 ? 1 : -1)
  }

  if (!current) return <h1 className="page-title">Projects</h1>

  return (
    <section className="project-gallery" aria-label="Project timeline" onKeyDown={onKeyDown}>
      <div className="work-heading">
        <h1 className="page-title">Projects</h1>
        {count > 1 && (
          <div className="deck-controls">
            <span className="position" aria-live="polite" aria-atomic="true">
              <span className="sr-only">{current.name}, project </span>
              <span className="digit">{index + 1}</span>
              <span aria-hidden="true">/</span><span className="sr-only"> of </span>
              <span className="digit">{count}</span>
            </span>
            <button type="button" aria-label="Previous project" onClick={() => move(-1)}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8"/></svg>
            </button>
            <button type="button" aria-label="Next project" onClick={() => move(1)}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"/></svg>
            </button>
          </div>
        )}
      </div>
      <div ref={deck} className="deck" role="group" aria-label="Project cards" style={{ '--count': count }}
        onPointerDown={startDrag} onPointerMove={trackDrag} onPointerUp={finishDrag}
        onPointerCancel={finishDrag} onLostPointerCapture={finishDrag} onPointerLeave={finishDrag}>
        {projects.map((project, i) => (
          <article key={project.id} className={i === index ? 'project current' : 'project'}
            aria-label={project.name} data-project={project.id}
            onFocus={event => { if (event.target.matches(':focus-visible')) goTo(i) }}
            onClick={() => goTo(i)}>
            <button type="button" className="project-period" aria-current={i === index ? 'true' : undefined}>
              <span className="sr-only">{project.name}, </span>
              {project.period}
            </button>
            {projectCard(project)}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
