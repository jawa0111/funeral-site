import Reveal from './Reveal'

const posts = [
  {
    tag: 'Grief',
    date: 'June 12, 2026',
    title: 'Finding your way through the first year',
    img: 'photo-1595062584313-47018e0ee5cb',
  },
  {
    tag: 'Traditions',
    date: 'May 28, 2026',
    title: 'How cultures around the world celebrate a life',
    img: 'photo-1522752622479-65eefd320386',
  },
  {
    tag: 'Planning',
    date: 'May 03, 2026',
    title: 'A gentle guide to pre-arranging your wishes',
    img: 'photo-1553605379-9221b132f0ac',
  },
]

export default function Journal() {
  return (
    <section id="journal" className="section journal">
      <div className="container">
        <div className="journal-head">
          <div>
            <Reveal><span className="eyebrow">From the Journal</span></Reveal>
            <Reveal delay={0.05} as="h2" className="section-title">
              Words of <em>comfort</em> &amp; guidance
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a href="#journal" className="btn">Read all articles</a>
          </Reveal>
        </div>

        <div className="journal-grid">
          {posts.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.1}
              className={`journal-card ${i === 0 ? 'featured' : ''}`}
            >
              <div
                className="journal-img"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=900&q=80)`,
                }}
              />
              <span className="journal-tag">{p.tag}</span>
              <div className="journal-content">
                <span className="journal-date">{p.date}</span>
                <h3>{p.title}</h3>
                <a href="#journal" className="journal-link">Continue reading →</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
