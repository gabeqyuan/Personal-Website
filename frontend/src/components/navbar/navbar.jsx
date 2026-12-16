import { useContext, useEffect, useRef } from 'react'
import { currentPage, pages } from '../../pages'
import { Appearance, palettes, scenes, withAppearance } from '../../appearance'
import './appearance.css'

const icons = {
  light: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  dark: <path d="M20.8 13.2A9 9 0 0 1 10.8 3.2a9 9 0 1 0 10 10Z" />,
  boston: <path d="M2 21h20M4 21V10h5v11m0-14 4-4 4 4v14M13 3V1m4 11h4v9M13 9v1m0 4v1" />,
  editor: <path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 3l-4 18" />,
  scoreboard: <><rect x="2" y="4" width="20" height="15" rx="2"/><path d="M12 4v15M7 9v5m9-5h2v5h-2z"/></>,
  music: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0 1 7-7m7 7a7 7 0 0 1-7 7"/></>,
}

function icon(name) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

function StylePicker() {
  const appearance = useContext(Appearance)
  const picker = useRef(null)

  useEffect(() => {
    const node = picker.current
    function closeOutside(event) {
      if (!node.contains(event.target)) node.open = false
    }
    function closeOnEscape(event) {
      if (node.open && event.key === 'Escape') {
        node.open = false
        node.querySelector('summary').focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <details className="picker" ref={picker}>
      <summary aria-label="Style and appearance" title="Customize appearance">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M2 7h4m5 0h11M2 17h11m5 0h4" strokeLinecap="round" />
          <circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>
        </svg>
        <span>Style</span>
      </summary>
      <div className="style-menu">
        <div className="mode-options" role="group" aria-label="Color mode">
          {['light', 'dark'].map(mode => (
            <button key={mode} type="button" aria-pressed={appearance.mode === mode}
              onClick={() => appearance.changeAppearance({ mode })}>
              {icon(mode)}
              {mode === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </div>
        {appearance.isHome && (
          <fieldset>
            <legend>Home background</legend>
            {Object.entries(scenes).map(([scene, label]) => (
              <button key={scene} type="button" aria-pressed={appearance.scene === scene}
                onClick={() => appearance.changeAppearance({ scene })}>
                {icon(scene)}
                {label}
              </button>
            ))}
          </fieldset>
        )}
        <fieldset>
          <legend>Colors</legend>
          {Object.entries(palettes).map(([palette, label]) => (
            <button key={palette} type="button" aria-pressed={appearance.palette === palette}
              onClick={() => appearance.changeAppearance({ palette })}>
              <span className="swatch" data-palette={palette} data-mode={appearance.mode} aria-hidden="true" />
              {label[appearance.mode]}
            </button>
          ))}
        </fieldset>
      </div>
    </details>
  )
}

function Navbar() {
  const appearance = useContext(Appearance)
  const nextMode = appearance.mode === 'light' ? 'dark' : 'light'
  const modeLabel = `Switch to ${nextMode} mode`
  return (
    <header className="site-header page-width" id="top">
      <a className="wordmark" href={withAppearance('/', appearance)} aria-label="Gabriel Yuan home">GY<span>.</span></a>
      <nav aria-label="Main navigation">
        {pages.map(({ label, href }) => (
          <a key={href} href={withAppearance(href, appearance)} aria-current={currentPage?.href === href ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="appearance-controls">
        <button className="mode-toggle" type="button" aria-label={modeLabel} title={modeLabel}
          onClick={() => appearance.changeAppearance({ mode: nextMode })}>
          {icon(nextMode)}
        </button>
        <StylePicker />
      </div>
    </header>
  )
}

export default Navbar
