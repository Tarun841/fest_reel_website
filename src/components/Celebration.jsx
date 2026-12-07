import poster from '../assets/images/festival-poster.webp'

export default function Celebration({ titleRef }) {
  return <section className="celebration-screen" aria-labelledby="finale-title">
    <h1 className="visually-hidden" id="finale-title" ref={titleRef} tabIndex={-1}>Celebrate Zeitgeist ?26</h1>
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => <i key={i} style={{
        '--travel': `${(i % 2 ? 1 : -1) * (25 + i % 6 * 9)}px`,
        '--spin': `${150 + i * 23}deg`,
        left: i % 2 ? 'calc(100% - 15px)' : '15px',
        top: `${12 + (i * 17) % 73}%`,
        animationDelay: `${.16 + i % 8 * .035}s`,
        background: i % 3 ? '#ffc45f' : '#f64b9b',
      }}/>)}
    </div>
    <a className="poster-link" href="https://zeitgeist2k26.tech" aria-label="Register for Zeitgeist ?26 at zeitgeist2k26.tech">
      <img width="1440" height="2146" src={poster} alt="Zeitgeist ?26 National-Level Technical Carnival. Flagship hackathon, contests, and Cultivo. 22?23 December at JNTUK Kakinada."/>
    </a>
  </section>
}
