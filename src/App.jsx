import { useEffect, useRef, useState } from 'react'
import { Sparkles, CalendarDays, MapPin, Clock3, ChevronRight, Code2, Rocket, Music2, Check, Maximize, Minimize } from 'lucide-react'
import Celebration from './components/Celebration.jsx'
import Logo from './components/common/Logo/Logo.jsx'
import ribbon from './assets/images/hero-ribbon-1990.webp'
const vibes = [
  { id:'code', title:'THE THINKER', subtitle:'Code. Decode. Conquer.', events:'Code Trace · Algo Arena · Cryptic Hunt', Icon:Code2 },
  { id:'build', title:'THE BUILDER', subtitle:'Big ideas. Real possibilities.', events:'Hackathon · Web Wizards', Icon:Rocket },
  { id:'stage', title:'THE SPOTLIGHT', subtitle:'Your energy. Your stage.', events:'Cultivo · Open Mic · Content Crafters', Icon:Music2 },
]
const lastStep = 5
function Stars() {
  return <div className="stars" aria-hidden="true">
    {[0, 1].map(layer => <div className="star-layer" key={layer}>
      {Array.from({ length: 44 }, (_, i) => <i key={i} style={{
        left: `${(i * 67 + layer * 11) % 101}%`,
        top: '102%',
        '--glow': .45 + (i % 5) * .12,
        '--flight': `${(layer ? 6 : 10) + i % 7 * .85}s`,
        '--phase': `-${i * 1.79 + layer * 2.3}s`,
        '--sway': `${((i * 13) % 9 - 4) * 13}px`,
        '--rest': `${(i * 31 + layer * 29) % 100}%`,
        width: i % 7 === 0 ? 3 : 2,
        height: i % 7 === 0 ? 3 : 2,
      }}/>)}
    </div>)}
  </div>
}
export default function App(){
  const [step,setStep]=useState(0),[name,setName]=useState(''),[vibe,setVibe]=useState('build'),[full,setFull]=useState(false),[notice,setNotice]=useState('')
  const titleRef=useRef(null), selected=vibes.find(v=>v.id===vibe)
  const direction = useRef(null), touchStart = useRef(null), wheel = useRef(null)
  useEffect(() => { titleRef.current?.focus({preventScroll:true}) }, [step])
  useEffect(()=>{const change=()=>setFull(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',change);return()=>document.removeEventListener('fullscreenchange',change)},[])
  function go(target) {
    const destination = Math.max(0, Math.min(lastStep, target))
    if (destination === step) return
    direction.current = destination > step ? 'forward' : 'backward'
    setStep(destination)
    window.scrollTo(0, 0)
  }
  function next() { go(step + 1) }
  function restart() {
    setName('')
    setVibe('build')
    go(0)
  }
  function handleKeys(event) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('input, textarea, select, [contenteditable]')) return
    const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!offset) return
    event.preventDefault()
    go(step + offset)
  }
  function handleWheel(event) {
    const now = performance.now()
    const previous = wheel.current
    wheel.current = now
    if (previous !== null && now - previous < 220) return
    if (Math.abs(event.deltaY) > 8 && document.documentElement.scrollHeight <= innerHeight + 1) {
      go(step + Math.sign(event.deltaY))
    }
  }
  function endSwipe(event) {
    const start = touchStart.current
    touchStart.current = null
    if (!start || event.changedTouches.length !== 1) return
    const dx = start.clientX - event.changedTouches[0].clientX
    const dy = start.clientY - event.changedTouches[0].clientY
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) go(step + Math.sign(dx))
  }
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{setNotice('Use your browser’s full-screen option for recording.')}}
  return <div className={`demo step-${step}`} data-direction={direction.current} onKeyDown={handleKeys} onWheel={handleWheel}><Stars/><div className="atmosphere" aria-hidden="true"/><img className="energy-ribbon" src={ribbon} alt=""/>
    <header className="header"><a className="brand" href="#" onClick={e=>{e.preventDefault();restart()}} aria-label="Restart Zeitgeist demo"><Logo title=""/><span>ZEITGEIST<span>’26</span></span></a><span className="header-caption">CSE · UCEK · JNTUK</span><button className="icon-button fullscreen" aria-label={full?'Exit full screen':'Enter full screen'} onClick={fullscreen}>{full?<Minimize size={18}/>:<Maximize size={18}/>}</button></header>
    <main className="main" onTouchStart={event => { touchStart.current = event.touches.length === 1 && !event.target.closest('input') ? event.touches[0] : null }} onTouchEnd={endSwipe} onTouchCancel={() => { touchStart.current = null }}><div className="scene" key={step}>
    {step===0&&<section className="intro"><div className="intro-art"><Logo className="hero-shield" title="Zeitgeist shield"/></div><p className="eyebrow">A NATIONAL-LEVEL TECHNICAL CARNIVAL</p><h1 ref={titleRef} tabIndex={-1}>BEYOND<br/>THE <span className="accent">ORDINARY.</span></h1><p className="subtitle">Two days. Infinite possibilities.<br/>One experience that stays with you.</p><button className="button primary" onClick={next}>Enter the experience <ChevronRight size={19}/></button><div className="intro-date"><span>22 — 23 DEC 2026</span><span className="divider"/><span>JNTUK, KAKINADA</span></div></section>}
    {step===1&&<section className="date-screen"><p className="eyebrow"><Sparkles size={13}/> SOMETHING EXTRAORDINARY IS COMING</p><h1 ref={titleRef} tabIndex={-1}>SAVE<br/><span className="accent">THE DATE.</span></h1><div className="facts"><div><CalendarDays/><p><small>THE DATES</small><strong>22 & 23 DECEMBER 2026</strong><span>TUESDAY & WEDNESDAY</span></p></div><div><MapPin/><p><small>THE PLACE</small><strong>UCEK, JNTUK</strong><span>KAKINADA, ANDHRA PRADESH</span></p></div><div><Clock3/><p><small>THE EXPERIENCE</small><strong>TECH. CULTURE. CONNECTION.</strong><span>12 ACTIVITIES. ONE CARNIVAL.</span></p></div></div><p className="aside">Clear your calendar. Bring your curiosity.</p><button className="button primary" onClick={next}>Count me in <ChevronRight size={19}/></button></section>}
    {step===2&&<section className="form-screen"><div className="chapter-icon"><Sparkles size={25}/></div><p className="eyebrow">EVERY GREAT STORY STARTS WITH YOU</p><h1 ref={titleRef} tabIndex={-1}>OKAY,<br/><span className="accent">WHO’S THIS?</span></h1><p className="subtitle">A name. A little curiosity.<br/>That’s all you need to begin.</p><form onSubmit={e=>{e.preventDefault();next()}}><label htmlFor="name">YOUR NAME</label><input id="name" value={name} onChange={e=>setName(e.target.value)} placeholder="What should we call you?" required maxLength={40} autoComplete="off"/><button className="button primary" type="submit">Let’s make it memorable <ChevronRight size={19}/></button><p className="privacy-note">Just a demo. Nothing is submitted or stored.</p></form></section>}
    {step===3&&<section className="vibe-screen"><p className="eyebrow">ONE LAST THING</p><h1 ref={titleRef} tabIndex={-1}>WHAT’S<br/><span className="accent">YOUR VIBE?</span></h1><p className="subtitle">Different passions. Same electric energy.<br/>Find your kind of extraordinary.</p><div className="vibe-list" role="radiogroup" aria-label="Choose your festival vibe">{vibes.map(({id,title,subtitle,Icon})=><label key={id} className={`vibe ${vibe===id?'selected':''}`}><input type="radio" name="vibe" value={id} checked={vibe===id} onChange={()=>setVibe(id)}/><span className="vibe-icon"><Icon size={25}/></span><span className="vibe-copy"><strong>{title}</strong><small>{subtitle}</small></span><span className="radio-mark" aria-hidden="true">{vibe===id&&<Check size={14}/>}</span></label>)}</div><button className="button primary" onClick={next}>This is my moment <Sparkles size={18}/></button></section>}
    {step===4&&<section className="success-screen"><div className="success-emblem"><Logo title=""/><span><Check size={17}/></span></div><p className="eyebrow">THE NEXT CHAPTER IS YOURS</p><h1 ref={titleRef} tabIndex={-1}>YOU’RE<br/><span className="accent">IN.</span></h1><p className="subtitle">{name.trim()||'Dreamer'}, welcome to Zeitgeist’26.<br/>Your kind of people. Your kind of magic.</p><div className="pass"><div className="pass-top"><span>ZEITGEIST’26</span><span>DEMO PASS</span></div><div className="pass-body"><div><small>THE EXPERIENCE</small><strong>{selected.title}</strong><p>{selected.events}</p></div><selected.Icon size={36} strokeWidth={1.2}/></div><div className="pass-bottom"><span>22—23 DEC 2026</span><span>UCEK · JNTUK</span></div></div><p className="closing">BEYOND CLASSROOMS. INTO EXPERIENCES.</p><button className="button primary" onClick={next}>Let’s celebrate <Sparkles size={18}/></button><p className="privacy-note">Promotional demo only · Not a registration or entry pass</p></section>}
    {step===5&&<Celebration titleRef={titleRef}/>}
    </div></main>
    {notice&&<p className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>Dismiss</button></p>}
  </div>
}
