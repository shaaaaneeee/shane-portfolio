import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { DRAFTS, byId, draftSrc } from './drafts.js';

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v === '1'; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* storage unavailable */ } },
};

export default function Viewer() {
  const { id } = useParams();
  const draft = byId(id);
  const navigate = useNavigate();
  const frameRef = useRef(null);
  const tabsRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState(() => store.get('dock-collapsed', false));
  const [pill, setPill] = useState({ x: 0, w: 0 });

  const idx = DRAFTS.findIndex((d) => d.id === id);
  const go = useCallback((step) => {
    const next = DRAFTS[(idx + step + DRAFTS.length) % DRAFTS.length];
    navigate(`/${next.id}`);
  }, [idx, navigate]);

  useEffect(() => { if (draft) { document.title = `${draft.name} — Shane Lee drafts`; setLoading(true); } }, [draft]);
  useEffect(() => { store.set('dock-collapsed', collapsed); }, [collapsed]);

  // Sliding highlight under the active tab.
  const measure = useCallback(() => {
    const el = tabsRef.current?.querySelector('[aria-current="page"]');
    if (el) {
      setPill({ x: el.offsetLeft, w: el.offsetWidth });
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, []);
  useLayoutEffect(measure, [id, collapsed, measure]);
  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // [ and ] switch drafts, Esc goes back to the gallery. Also listens inside the (same-origin) frame.
  const onKey = useCallback((e) => {
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ']') go(1);
    else if (e.key === '[') go(-1);
    else if (e.key === 'Escape') {
      // A draft's case-study sheet uses Esc to close itself; only leave when none is open.
      let sheetOpen = false;
      try { sheetOpen = !!frameRef.current?.contentDocument?.querySelector('.cs.is-open'); } catch { /* cross-origin */ }
      if (!sheetOpen) navigate('/');
    }
  }, [go, navigate]);
  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  const onFrameLoad = () => {
    setLoading(false);
    try { frameRef.current.contentWindow.addEventListener('keydown', onKey); } catch { /* cross-origin */ }
  };

  if (!draft) return <Navigate to="/" replace />;

  return (
    <main className="viewer" style={{ '--accent': draft.accent }}>
      <iframe
        key={draft.id}
        ref={frameRef}
        className="viewer-frame"
        title={`${draft.name} draft`}
        src={draftSrc(draft.id)}
        allow="clipboard-write; fullscreen"
        onLoad={onFrameLoad}
      />

      <div className={`curtain${loading ? ' is-on' : ''}`} aria-hidden={!loading}>
        <span className="curtain-name">{draft.name}</span>
        <span className="curtain-bar" />
      </div>

      <nav className={`dock${collapsed ? ' is-collapsed' : ''}`} aria-label="Switch draft">
        <Link to="/" className="dock-btn" title="All drafts (Esc)" aria-label="All drafts">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" fill="currentColor" /></svg>
        </Link>

        <div className="dock-tabs" ref={tabsRef}>
          <span className="dock-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />
          {DRAFTS.map((d) => (
            <Link key={d.id} to={`/${d.id}`} className="dock-tab" aria-current={d.id === id ? 'page' : undefined} style={{ '--dot': d.accent }}>
              <i aria-hidden="true" />{d.name}
            </Link>
          ))}
        </div>

        <span className="dock-sep" aria-hidden="true" />
        <button type="button" className="dock-btn" onClick={() => go(-1)} title="Previous ( [ )" aria-label="Previous draft">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="dock-btn" onClick={() => go(1)} title="Next ( ] )" aria-label="Next draft">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <a className="dock-btn" href={draftSrc(draft.id)} target="_blank" rel="noreferrer" title="Open on its own" aria-label="Open this draft in a new tab">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <button type="button" className="dock-btn dock-hide" onClick={() => setCollapsed(true)} title="Hide bar" aria-label="Hide draft bar">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </nav>

      <button type="button" className={`dock-peek${collapsed ? ' is-on' : ''}`} onClick={() => setCollapsed(false)} aria-label="Show draft bar" tabIndex={collapsed ? 0 : -1}>
        <i aria-hidden="true" /> {draft.name} <span className="mono">{idx + 1}/{DRAFTS.length}</span>
      </button>
    </main>
  );
}
