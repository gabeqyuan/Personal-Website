import { useEffect, useState } from 'react'
import Chat from '../chat/chat'
import './editor.css'

const files = {
  'profile.py': [
    <><b>class</b> <i>GabeYuan</i>:</>,
    <>    school = <em>&quot;Boston University&quot;</em></>,
    <>    major = <em>&quot;Computer Science&quot;</em></>,
    <>    language = <em>&quot;Python, Java, TypeScript, Go, JavaScript&quot;</em></>,
    <>    focus = <em>&quot;Software Engineering, Machine Learning&quot;</em></>,
    <>    exploring = <em>&quot;iOS development&quot;</em></>,
    <>    looking for = <em>&quot;Internships&quot;</em></>,
  ],
  'interests.py': [
    <><b>def</b> <i>after_hours</i>():</>,
    <>    <b>return</b> {'{'}</>,
    <>        <em>&quot;sports&quot;</em>: <em>&quot;All of them (former hockey, tennis, baseball player)&quot;</em>,</>,
    <>        <em>&quot;team&quot;</em>: <em>&quot;Patriots, <span>Red Sox</span>, Celtics, Bruins&quot;</em>,</>,
    <>        <em>&quot;music&quot;</em>: <em>&quot;Guitar, Piano, Trumpet&quot;</em>,</>,
    <>        <em>&quot;hobbies&quot;</em>: <em>&quot;Working Out, Traveling, Eating&quot;</em></>,
    <>    {'}'}</>,
  ],
}

const compactLayout = window.matchMedia('(max-width: 57rem)')

function Editor() {
  const [compact, setCompact] = useState(compactLayout.matches)
  useEffect(() => {
    function sync() { setCompact(compactLayout.matches) }
    compactLayout.addEventListener('change', sync)
    return () => compactLayout.removeEventListener('change', sync)
  }, [])
  const [file, setFile] = useState('profile.py')
  const [showChat, setShowChat] = useState(true)
  return (
    <section className="editor page-width" aria-label="Python editor and Gabe AI" data-chat={showChat}>
      <div className="editor-bar">
        <span className="window-dots" aria-hidden="true" />
        {Object.keys(files).map(name => (
          <button type="button" key={name} aria-controls="code-panel" aria-pressed={name === file && !(compact && showChat)}
            onClick={() => {
              setFile(name)
              if (compact) setShowChat(false)
            }}>
            <span aria-hidden="true">#</span>{name}
          </button>
        ))}
        <button className="chat-tab" type="button" aria-controls="gabe-ai"
          aria-pressed={showChat} onClick={() => setShowChat(true)}>Gabe AI</button>
      </div>
      <div id="code-panel" className="editor-body">
        <pre aria-label={file} aria-live="polite"><code>{files[file].map((line, index) => (
          <span key={index}>{line}{'\n'}</span>
        ))}</code></pre>
        <div className="minimap" aria-hidden="true">
          {Array.from({length: 37}, (_, i) => <span key={i} style={{width: (i * 47 % 79 + 12) + '%'}} />)}
        </div>
      </div>
      <Chat />
      <div className="editor-status" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="5" cy="4" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="15" cy="6" r="2"/>
          <path d="M5 6v8m10-6c0 6-10 1-10 6"/>
        </svg>
        main <span>UTF-8</span> Python
      </div>
    </section>
  )
}

export default Editor
