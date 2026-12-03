import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DRAFTS, draftSrc } from './drafts.js';

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Poster image by default; on hover (mouse only) a live, scaled-down copy of the page fades in.
function Preview({ draft, live }) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(0.4);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1440));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => { if (!live) setReady(false); }, [live]);

  return (
    <div className="preview" ref={frameRef}>
      <img src={`/posters/${draft.id}.jpg`} alt={`${draft.name} draft, homepage`} loading="lazy" width="1200" height="750" />
      {live && (
        <iframe
          title={`${draft.name} live preview`}
          src={draftSrc(draft.id)}
          tabIndex={-1}
          aria-hidden="true"
          className={ready ? 'is-ready' : ''}
          style={{ transform: `scale(${scale})` }}
          onLoad={() => setTimeout(() => setReady(true), 350)}
        />
      )}
      <span className="live-dot" data-on={live && ready ? '1' : '0'}>Live</span>
    </div>
  );
}

function Card({ draft, index, feature }) {
  const [live, setLive] = useState(false);
  const timer = useRef(0);
  const enter = () => { if (!canHover()) return; clearTimeout(timer.current); timer.current = setTimeout(() => setLive(true), 220); };
  const leave = () => { clearTimeout(timer.current); setLive(false); };

  return (
    <Link
      to={`/${draft.id}`}
      className={`card${feature ? ' card--feature' : ''}`}
      style={{ '--accent': draft.accent }}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
    >
      <Preview draft={draft} live={live} />
      <div className="card-body">
        <div className="card-meta mono">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="tag">{draft.tag}</span>
        </div>
        <h2>{draft.name}</h2>
        <p>{draft.blurb}</p>
        <div className="card-foot">
          <ul className="fonts mono" aria-label="Typefaces">
            {draft.fonts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <span className="open mono">Open <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </Link>
  );
}

export default function Gallery() {
  useEffect(() => { document.title = 'Shane Lee — Portfolio drafts'; }, []);
  const [first, ...rest] = DRAFTS;

  return (
    <main className="gallery">
      <header className="g-top mono">
        <span>Shane Lee</span>
        <span>Portfolio drafts · {DRAFTS.length}</span>
      </header>

      <section className="g-intro">
        <h1>Five takes on <em>the same portfolio.</em></h1>
        <p>
          Every direction from the redesign, still live. Open one to see it full screen, then hop between
          the rest from the bar at the bottom.
        </p>
      </section>

      <section className="g-grid" aria-label="Drafts">
        <Card draft={first} index={0} feature />
        {rest.map((d, i) => <Card key={d.id} draft={d} index={i + 1} />)}
      </section>

      <footer className="g-foot mono">
        <span>Built in Singapore</span>
        <span>Hover a card for a live preview</span>
      </footer>
    </main>
  );
}
