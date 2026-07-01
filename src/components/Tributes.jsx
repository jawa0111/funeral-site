import Reveal from './Reveal'

const tributes = [
  { name: 'Eleanor Whitmore', years: '1938 — 2024', role: 'Schoolteacher & poet', img: 'photo-1679838396671-2bad0de216b3' },
  { name: 'Arthur Bennett', years: '1945 — 2024', role: 'Master carpenter', img: 'photo-1728932976150-7e81ef17e734' },
  { name: 'Rosa Delgado', years: '1951 — 2023', role: 'Community nurse', img: 'photo-1591727884968-cc11135a19b3' },
]

export default function Tributes() {
  return (
    <section id="tributes" className="section tributes">
      <div className="container">
        <div className="tributes-head">
          <Reveal><span className="eyebrow">In Loving Memory</span></Reveal>
          <Reveal delay={0.05} as="h2" className="section-title">
            Lives we were <em>honored</em> to remember
          </Reveal>
        </div>

        <div className="tributes-grid">
          {tributes.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="tribute-card">
              <div
                className="tribute-photo"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${t.img}?auto=format&fit=crop&w=700&q=80)`,
                }}
              />
              <div className="tribute-body">
                <span className="tribute-years">{t.years}</span>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
                <a href="#tributes" className="tribute-link">Light a candle →</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
