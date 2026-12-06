import { CalendarDays, MapPin, RotateCcw } from 'lucide-react'

function Students() {
  const students = [
    { x: 56, y: 48, color: '#ad7aff', skin: '#b97049', hair: '#24152c', tilt: -9 },
    { x: 152, y: 18, color: '#62d8df', skin: '#d99160', hair: '#211524', tilt: 7 },
    { x: 254, y: 38, color: '#ff8aca', skin: '#9e583b', hair: '#25192b', tilt: -5 },
    { x: 356, y: 12, color: '#ffcf70', skin: '#c88459', hair: '#24192e', tilt: 8 },
    { x: 452, y: 48, color: '#8d9bff', skin: '#e0a779', hair: '#302035', tilt: -7 },
  ]
  return <svg className="celebration-students" viewBox="0 0 540 270" role="img" aria-label="Five happy students cheering together with their hands in the air">
    {students.map(({ x, y, color, skin, hair, tilt }) => <g key={x} transform={`translate(${x} ${y}) rotate(${tilt} 15 130)`}>
      <path d="M-6 140 Q-42 115 -53 64 M38 140 Q70 110 77 58" fill="none" stroke={color} strokeWidth="23" strokeLinecap="round"/>
      <path d="M-53 65 l-6 -22 m136 16 5 -23" fill="none" stroke={skin} strokeWidth="15" strokeLinecap="round"/>
      <path d="M-22 260 L-17 153 Q-16 126 15 126 Q46 126 48 153 L57 260Z" fill={color}/>
      <path d="M7 114 v19 q9 11 18 0 v-19" fill={skin}/>
      <path d="M-10 83 Q-16 47 15 46 Q50 46 44 87 L44 121 H-10Z" fill={hair}/>
      <rect x="-6" y="63" width="44" height="58" rx="22" fill={skin}/>
      <path d="M-8 80 Q-15 48 16 48 Q45 46 42 78 Q18 73 9 61 Q4 76 -8 80" fill={hair}/>
      <path d="M2 87 q4 -5 8 0 m13 0 q4 -5 8 0" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M7 98 Q16 116 27 98Z" fill="#fff5eb"/>
      <path d="M3 143 l13 29 14 -29" fill="none" stroke="#ffffff90" strokeWidth="2"/>
      <rect x="9" y="169" width="16" height="22" rx="3" fill="#fff4ee" transform="rotate(-8 17 180)"/>
    </g>)}
  </svg>
}

export default function Celebration({ titleRef, restart }) {
  return <section className="celebration-screen">
    <div className="festival-banner">
      <div className="confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--i': i, left: `${(i * 37 + 7) % 100}%`, top: `${(i * 19 + 3) % 80}%`, background: ['#76e7e6', '#e59cff', '#ffce78', '#ff85c6'][i % 4] }}/>)}</div>
      <p className="eyebrow">THE CAMPUS. THE PEOPLE. THE MEMORIES.</p>
      <p className="festival-kicker">LET’S CELEBRATE</p>
      <h1 ref={titleRef} tabIndex={-1}>ZEITGEIST<span>FEST ’26</span></h1>
      <p className="festival-message">Big smiles. Louder cheers.<br/>Two days we’ll never forget.</p>
      <div className="festival-date"><CalendarDays size={20}/><span>22–23 <strong>DECEMBER 2026</strong></span></div>
      <p className="festival-venue"><MapPin size={14}/> UCEK · JNTUK · KAKINADA</p>
      <Students/>
      <div className="festival-strip">COME FOR THE FEST. LEAVE WITH THE MEMORIES.</div>
    </div>
    <button className="button secondary" onClick={restart}><RotateCcw size={16}/> Experience it again</button>
  </section>
}
