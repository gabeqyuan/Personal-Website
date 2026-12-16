import { useEffect, useState, useContext } from 'react'
import Navbar from './components/navbar/navbar'
import { ContactLinks } from './components/profile/profile'
import { experiences } from './experience'
import { currentPage } from './pages'
import { Appearance, readAppearance, withAppearance } from './appearance'
import './App.css'

function followAnchor() {
  const id = window.location.hash.slice(1)
  if (!id) return

  // Bookmarks from the single-page portfolio now lead to the dedicated pages.
  if (currentPage?.href === '/') {
    if (id === 'exp' || id === 'projects') {
      window.location.replace(withAppearance(id === 'exp' ? '/experience' : '/projects', readAppearance()))
      return
    }
    if (experiences.some(experience => experience.id === id)) {
      window.location.replace(withAppearance(`/experience#${id}`, readAppearance()))
      return
    }
  }

  const target = document.getElementById(id)
  if (target instanceof HTMLDetailsElement) target.open = true
  target?.scrollIntoView()
}

function PageNotFound() {
  const appearance = useContext(Appearance)
  return <p>Check the address or <a href={withAppearance('/', appearance)}>go back home</a>.</p>
}

function App() {
  const [appearance, setAppearance] = useState(readAppearance)
  const Page = currentPage?.component ?? PageNotFound
  const title = currentPage?.label ?? 'Page not found'
  const isHome = currentPage?.href === '/'

  function changeAppearance(update) {
    const next = { ...appearance, ...update }
    window.history.replaceState(null, '', withAppearance(window.location.href, next))
    setAppearance(next)
  }

  useEffect(() => {
    const sync = () => setAppearance(readAppearance())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    document.title = isHome ? 'Gabriel Yuan' : `${title} | Gabriel Yuan`
    followAnchor()
    window.addEventListener('hashchange', followAnchor)
    return () => window.removeEventListener('hashchange', followAnchor)
  }, [isHome, title])

  return (
    <Appearance.Provider value={{ ...appearance, isHome, changeAppearance }}>
      <div className="site" data-mode={appearance.mode} data-palette={appearance.palette}
        data-scene={isHome ? appearance.scene : undefined}>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" className={isHome ? 'home-page' : 'work-page page-width'} tabIndex={-1}>
          {!currentPage && <h1 className="page-title">{title}</h1>}
          <Page />
        </main>
        {!isHome && (
          <footer className="work-footer page-width">
            <ContactLinks />
          </footer>
        )}
      </div>
    </Appearance.Provider>
  )
}

export default App
