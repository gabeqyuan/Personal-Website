import Profile from './components/profile/profile'
import Experiences from './components/experiences/experiences'
import Projects from './components/projects/projects'

export const pages = [
  { label: 'Home', href: '/', component: Profile },
  { label: 'Experience', href: '/experience', component: Experiences },
  { label: 'Projects', href: '/projects', component: Projects },
]

const path = window.location.pathname.replace(/\/+$/, '') || '/'
export const currentPage = pages.find(page => page.href === path)
