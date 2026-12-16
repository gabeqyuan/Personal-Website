import { useContext } from 'react'
import { Appearance } from '../../appearance'
import Scene from './scene'
import portrait from '../../assets/portfolio-headshot.jpg'
import postmark from '../../assets/boston-postmark.webp'
import github from '../../assets/github.svg'
import linkedin from '../../assets/linkedin.png'

export function ContactLinks() {
  return (
    <div className="contact-links" id="contact">
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/gabrielyuan">
        <img src={linkedin} alt="" width="20" height="20" />LinkedIn
      </a>
      <a aria-label="GitHub" href="https://github.com/gabeqyuan">
        <img src={github} alt="" width="20" height="20" />GitHub
      </a>
      <a className="resume-link" href="/Gabe_Yuan_Resume.pdf" target="_blank" rel="noopener noreferrer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6" />
        </svg>
        Résumé
      </a>
      <a className="email" href="mailto:gabeyuan7@gmail.com" aria-label="Email me at gabeyuan7@gmail.com">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        Email me
      </a>
    </div>
  )
}

function Profile() {
  const { scene } = useContext(Appearance)
  return (
    <>
      <section className="profile page-width" id="about" aria-labelledby="profile-heading">
        <div className="profile-copy">
          <h1 id="profile-heading">Gabriel <em>Yuan</em></h1>
          <p className="specialty">Software Engineering &amp; Machine Learning</p>
          <p className="bio">
            I study Computer Science and Business at Boston University.
            I’ve worked on backend AI monitoring, algorithms for medical imaging research,
            sports machine learning analysis, and <span className="nowrap">web-dev</span> music discovery. Now I want to explore iOS development.
          </p>
          <ContactLinks />
        </div>
        <div className="portrait">
          {scene === 'music' && <div className="vinyl" aria-hidden="true" />}
          {scene === 'editor' && <div className="file-name" aria-hidden="true">gabriel.jpg</div>}
          <div className="photo-print">
            <img src={portrait} alt="Gabriel Yuan" width="800" height="1200" />
          </div>
          {scene === 'scoreboard' && <div className="jersey" aria-hidden="true">GY</div>}
          {scene === 'boston' && <img className="postmark" src={postmark} alt="" width="640" height="320" />}
        </div>
      </section>
      <Scene />
    </>
  )
}

export default Profile
