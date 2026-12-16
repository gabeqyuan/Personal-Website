import { useContext } from 'react'
import { Appearance, withAppearance } from '../../appearance'
import skyline from '../../assets/boston-river.webp'
import Editor from './editor'
import './scene.css'

// Reflect the stands to keep the scoreboard at midfield.
function Stadium() {
  const appearance = useContext(Appearance)
  return (
    <div className="stadium">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="crowd" width="12" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 4h3v4H0zm6-4h3v4H6z" fill="currentColor" />
          </pattern>
          <pattern id="lights" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="4" fill="currentColor" />
          </pattern>
          <g id="lamp" stroke="currentColor">
            <path d="M-6 0v150m12 0V0M-6 20l12 20-12 20 12 20-12 20 12 20" fill="none" strokeWidth="3"/>
            <rect x="-55" y="-33" width="110" height="55" fill="url(#lights)" strokeWidth="5"/>
          </g>
          <g id="stands">
            <use href="#lamp" transform="translate(178 58) rotate(-7)"/>
            <use href="#lamp" transform="translate(430 128) scale(.57) rotate(-5)"/>
            <path d="M0 79Q320 175 720 175V240H0Z" fill="var(--paper)"/>
            <path d="M0 79Q320 175 720 175V240H0Z" fill="url(#crowd)" opacity=".55"/>
            <path d="M0 70Q320 166 720 166M0 125Q320 195 720 195M0 186Q320 222 720 222" stroke="currentColor" strokeWidth="7" fill="none"/>
            <path d="M15 80 153 229m72-91 99 91m62-66 68 66" stroke="var(--paper)" strokeWidth="12"/>
            <path d="M0 227H720V300H0Z" fill="currentColor" />
            <path d="M0 244H720M0 284H720M40 244 0 247m190-3L0 273m329-29L91 300m369-56L298 300m292-56-84 56m214-56v56" fill="none" stroke="var(--paper)" strokeWidth="3" />
          </g>
        </defs>
        <use href="#stands"/><use href="#stands" transform="translate(1440) scale(-1 1)"/>
      </svg>
      <a className="scoreboard" href={withAppearance('/projects#patriots-win-predictor', appearance)}>
        <span>Patriots Win Predictor ↗</span>
        <strong>NE <em>62%</em><em>38%</em> BUF</strong>
        <small>Sample win probabilities</small>
      </a>
    </div>
  )
}

function Music() {
  const appearance = useContext(Appearance)
  return (
    <div className="sound">
      <svg viewBox="0 0 1440 275" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({length: 42}, (_, i) => (
          <path key={i} fill="none" stroke="currentColor" strokeWidth="1.45"
            d={`M-5 ${160 - i * 3.2} C180 ${-200 + i * 13},280 ${400 - i * 6},490 ${178 + i * 1.8}
              S810 ${143 + i * 2.8},980 ${190 + i * 1.8} S1270 ${-200 + i * 13},1450 ${154 - i * 3.1}`}/>
        ))}
      </svg>
      <a href={withAppearance('/projects#discoverworldly', appearance)}>
        <span aria-hidden="true">♫</span> DiscoverWorldly ↗
      </a>
    </div>
  )
}

export default function Scene() {
  const { scene } = useContext(Appearance)
  if (scene === 'editor') return <Editor />
  if (scene === 'scoreboard') return <Stadium />
  if (scene === 'music') return <Music />
  return (
    <div className="waterfront">
      <img src={skyline} alt="" width="2172" height="724" />
    </div>
  )
}
