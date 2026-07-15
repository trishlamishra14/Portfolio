import Reveal from '../Reveal';
import { writing } from '@/data/writing';

// Repurposed for the AI/GenAI portfolio: this section now showcases
// engineering writing instead of freelance offers. Kept the component file
// name so the page.tsx import path stays stable; the CSS classes are reused
// as-is (offer-grid / offer-card / offer-num / offer-icon).
export default function FirstClientOffer() {
  return (
    <Reveal as="section" id="writing" className="content">
      <div className="section-eyebrow">Writing &amp; deep-dives</div>
      <h2 className="section-title">
        Notes from <span className="grad">shipping AI systems.</span>
      </h2>
      <p
        style={{
          color: 'var(--muted)',
          maxWidth: 660,
          margin: '-40px 0 56px',
          lineHeight: 1.7,
          fontSize: 16,
        }}
      >
        Short essays and architecture teardowns from production GenAI work —
        what the agent looked like the day before launch, why RAG without
        citations is a liability, and the prompt patterns that hold up under
        real load.
      </p>

      <div className="offer-grid">
        {writing.map((post) => {
          const card = (
            <>
              <div className="offer-num">{post.num}</div>
              <div
                className={`offer-icon ${post.iconClass}`}
                aria-hidden="true"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <path d={post.iconSvg} />
                </svg>
              </div>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
              >
                {post.tag === 'deep-dive'
                  ? '📐 Deep-dive'
                  : post.tag === 'note'
                    ? '📝 Note'
                    : '🎤 Talk'}{' '}
                · coming soon
              </div>
            </>
          );

          return post.href ? (
            <a
              key={post.num}
              href={post.href}
              className="offer-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {card}
            </a>
          ) : (
            <div key={post.num} className="offer-card">
              {card}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: 48 }}>
        <a
          href="#contact"
          className="btn-primary"
          style={{ display: 'inline-flex' }}
        >
          Want a deeper write-up? Ask me →
        </a>
        <div
          style={{
            marginTop: 16,
            fontSize: 12,
            color: 'var(--muted)',
            letterSpacing: '0.1em',
          }}
        >
          LONG-FORM POSTS LANDING ON THE BLOG SOON
        </div>
      </div>
    </Reveal>
  );
}
