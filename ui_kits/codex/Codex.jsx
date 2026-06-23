/* Codex de Résurrection — interactive book shell + realistic 3D page-flip.
   Content comes from window.CodexPages. Exposes window.CodexApp. */
(function () {
  const NS = window.CodexDeRSurrectionDesignSystem_6d817d;
  const { Parchment, PageControls, AlchemicalSymbol, RedThread } = NS;
  const { renderPage, SPREADS, TOTAL } = window.CodexPages;
  const A = '../../assets/illustrations/';

  const PAGE_W = 460, PAGE_H = 648, BIND = 26;
  const BOOK_W = PAGE_W * 2, COVER_W = BOOK_W + BIND * 2, COVER_H = PAGE_H + BIND * 2;
  const FLIP_MS = 1100;

  const MARGIN_GLYPHS = {
    left: ['mercury', 'saturn', 'moon'],
    right: ['sun', 'jupiter', 'salt'],
  };

  /* ---- one page surface (parchment + margin chrome + optional turn corner) ---- */
  function PageSurface({ pageIndex, side, corner, onCorner }) {
    const outer = side === 'left' ? 'left' : 'right';
    const glyphs = MARGIN_GLYPHS[side] || MARGIN_GLYPHS.right;
    const pad = side === 'left'
      ? '56px 46px 52px 60px'
      : '56px 60px 52px 46px';

    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        <Parchment side={side} style={{ width: '100%', height: '100%', borderRadius: 0 }} contentStyle={{ padding: pad, height: '100%', boxSizing: 'border-box' }}>
          {renderPage(pageIndex)}
        </Parchment>

        {/* ornamental gilt rules, top & bottom */}
        <img src={A + 'rule-ornate.svg'} alt="" aria-hidden="true" style={{
          position: 'absolute', top: 26, left: '50%', transform: 'translateX(-50%)',
          width: '64%', opacity: 0.9, pointerEvents: 'none',
        }} />
        <img src={A + 'rule-ornate.svg'} alt="" aria-hidden="true" style={{
          position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%) scaleY(-1)',
          width: '64%', opacity: 0.9, pointerEvents: 'none',
        }} />

        {/* margin alchemical symbols on the outer edge */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, bottom: 0, [outer]: 16,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          gap: 38, pointerEvents: 'none',
        }}>
          {glyphs.map((g, k) => (
            <AlchemicalSymbol key={k} name={g} size={22} color="var(--margin-symbol)" />
          ))}
        </div>

        {/* corner volute */}
        <img src={A + 'volute-corner.svg'} alt="" aria-hidden="true" style={{
          position: 'absolute', top: 8, [outer]: 8, width: 64, opacity: 0.45,
          mixBlendMode: 'multiply', pointerEvents: 'none',
          transform: outer === 'right' ? 'scaleX(-1)' : 'none',
        }} />

        {/* turn-the-page corner affordance */}
        {corner ? (
          <button
            type="button"
            aria-label={corner === 'next' ? 'Page suivante' : 'Page précédente'}
            onClick={onCorner}
            className={'pageCorner ' + corner}
          />
        ) : null}
      </div>
    );
  }

  function StaticPage({ pageIndex, side, corner, onCorner }) {
    return (
      <div style={{
        position: 'absolute', top: 0, width: PAGE_W, height: PAGE_H,
        left: side === 'left' ? 0 : PAGE_W,
        boxShadow: side === 'left'
          ? 'inset -22px 0 40px -24px rgba(20,12,6,.6)'
          : 'inset 22px 0 40px -24px rgba(20,12,6,.6)',
      }}>
        <PageSurface pageIndex={pageIndex} side={side} corner={corner} onCorner={onCorner} />
      </div>
    );
  }

  /* ---- the turning leaf (two faces) — driven by a CSS keyframe animation ---- */
  function Leaf({ dir, frontIdx, backIdx, onEnd }) {
    const forward = dir === 'next';
    const originX = forward ? 0 : PAGE_W;        // spine side
    const left = forward ? PAGE_W : 0;

    const faceCurl = (toward) =>
      `linear-gradient(${toward}deg, rgba(20,12,6,.22), rgba(20,12,6,0) 32%)`;

    return (
      <div
        onAnimationEnd={(e) => { if (String(e.animationName).indexOf('codex-flip') === 0) onEnd(); }}
        style={{
          position: 'absolute', top: 0, left, width: PAGE_W, height: PAGE_H,
          transformStyle: 'preserve-3d',
          transformOrigin: `${originX}px 50%`,
          transform: 'rotateY(0deg)',
          zIndex: 30,
          filter: 'drop-shadow(0 20px 32px rgba(0,0,0,.5))',
          animation: `codex-flip-${dir} ${FLIP_MS}ms var(--ease-page) forwards`,
        }}
      >
        {/* front face */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
          <PageSurface pageIndex={frontIdx} side={forward ? 'right' : 'left'} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: faceCurl(forward ? 90 : 270) }} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'rgba(20,12,6,1)', animation: `codex-leaf-shade ${FLIP_MS}ms var(--ease-page) forwards` }} />
        </div>
        {/* back face */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <PageSurface pageIndex={backIdx} side={forward ? 'left' : 'right'} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: faceCurl(forward ? 270 : 90) }} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'rgba(20,12,6,1)', animation: `codex-leaf-shade ${FLIP_MS}ms var(--ease-page) forwards` }} />
        </div>
      </div>
    );
  }

  /* ---- the book ---- */
  function Book({ spread, flip, onCorner, onLeafEnd }) {
    let underLeft, underRight, leaf = null;

    if (!flip) {
      underLeft = SPREADS[spread][0];
      underRight = SPREADS[spread][1];
    } else if (flip.dir === 'next') {
      underLeft = SPREADS[spread][0];
      underRight = SPREADS[spread + 1][1];
      leaf = { dir: 'next', frontIdx: SPREADS[spread][1], backIdx: SPREADS[spread + 1][0] };
    } else {
      underLeft = SPREADS[spread - 1][0];
      underRight = SPREADS[spread][1];
      leaf = { dir: 'prev', frontIdx: SPREADS[spread][0], backIdx: SPREADS[spread - 1][1] };
    }

    const canPrev = spread > 0, canNext = spread < TOTAL - 1;

    return (
      <div style={{ position: 'relative', width: COVER_W, height: COVER_H }}>
        {/* leather cover */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '10px 14px 14px 10px',
          background: 'linear-gradient(135deg, var(--leather-600), var(--leather-800) 60%, var(--leather-900))',
          boxShadow: 'var(--shadow-book), inset 0 0 0 2px rgba(122,94,34,.25), inset 0 0 40px rgba(0,0,0,.6)',
        }} />
        {/* cover stitch border */}
        <div style={{ position: 'absolute', inset: 12, borderRadius: 6, border: '1.5px dashed rgba(194,160,74,.4)', pointerEvents: 'none' }} />

        {/* the open pages */}
        <div style={{ position: 'absolute', top: BIND, left: BIND, width: BOOK_W, height: PAGE_H, perspective: 2400, perspectiveOrigin: '50% 40%' }}>
          <StaticPage pageIndex={underLeft} side="left" corner={!flip && canPrev ? 'prev' : null} onCorner={() => onCorner('prev')} />
          <StaticPage pageIndex={underRight} side="right" corner={!flip && canNext ? 'next' : null} onCorner={() => onCorner('next')} />
          {leaf ? (
            <Leaf key={flip.dir + '-' + spread} dir={leaf.dir} frontIdx={leaf.frontIdx} backIdx={leaf.backIdx} onEnd={onLeafEnd} />
          ) : null}

          {/* spine: central stitched seam + shadow */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: 0, bottom: 0, left: PAGE_W - 1, width: 2, zIndex: 35,
            background: 'linear-gradient(180deg, rgba(46,32,19,.0), rgba(46,32,19,.55) 12%, rgba(46,32,19,.55) 88%, rgba(46,32,19,0))',
          }} />
          {/* red thread of fate at the spine */}
          <div aria-hidden="true" style={{ position: 'absolute', top: -BIND, bottom: -BIND, left: PAGE_W - 1, width: 2, zIndex: 36 }}>
            <RedThread orientation="vertical" thickness={2} style={{ height: '100%' }} />
          </div>
        </div>
      </div>
    );
  }

  function CodexApp() {
    const [spread, setSpread] = React.useState(() => {
      const v = parseInt(localStorage.getItem('codex-spread') || '0', 10);
      return Number.isFinite(v) && v >= 0 && v < TOTAL ? v : 0;
    });
    const [flip, setFlip] = React.useState(null);
    const busy = React.useRef(false);

    React.useEffect(() => { localStorage.setItem('codex-spread', String(spread)); }, [spread]);

    const start = React.useCallback((dir) => {
      if (busy.current) return;
      if (dir === 'next' && spread >= TOTAL - 1) return;
      if (dir === 'prev' && spread <= 0) return;
      busy.current = true;
      setFlip({ dir });
    }, [spread]);

    const onLeafEnd = React.useCallback(() => {
      setFlip((f) => {
        if (f) setSpread((s) => (f.dir === 'next' ? s + 1 : s - 1));
        return null;
      });
      busy.current = false;
    }, []);

    React.useEffect(() => {
      const onKey = (e) => {
        if (e.key === 'ArrowRight') start('next');
        else if (e.key === 'ArrowLeft') start('prev');
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [start]);

    // fit-to-viewport scaling
    const stageRef = React.useRef(null);
    const [scale, setScale] = React.useState(1);
    React.useLayoutEffect(() => {
      const fit = () => {
        const vw = window.innerWidth, vh = window.innerHeight;
        const s = Math.min((vw - 64) / COVER_W, (vh - 150) / COVER_H, 1.05);
        setScale(Math.max(0.3, s));
      };
      fit();
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }, []);

    const displayPage = flip ? (flip.dir === 'next' ? spread + 2 : spread) : spread + 1;

    return (
      <div style={{ position: 'fixed', inset: 0, background: 'var(--bg-room)', overflow: 'hidden' }}>
        {/* candle glow */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'var(--glow-candle)', pointerEvents: 'none' }} />
        {/* warm wood/stone texture */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(140% 120% at 50% -10%, rgba(120,76,30,.16), transparent 55%), radial-gradient(100% 80% at 50% 120%, rgba(0,0,0,.6), transparent 60%)' }} />

        {/* folio indicator */}
        <div style={{ position: 'absolute', top: 26, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 50 }}>
          <div style={{
            background: 'rgba(20,12,6,.55)', border: '1px solid rgba(194,160,74,.3)', borderRadius: 999,
            padding: '6px 14px', backdropFilter: 'blur(2px)',
          }}>
            <PageControls
              page={spread + 1}
              total={TOTAL}
              onPrev={() => start('prev')}
              onNext={() => start('next')}
              style={{ color: 'var(--gold-300)' }}
            />
          </div>
        </div>

        {/* book stage */}
        <div ref={stageRef} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
            <Book spread={spread} flip={flip} onCorner={start} onLeafEnd={onLeafEnd} />
          </div>
        </div>
      </div>
    );
  }

  window.CodexApp = CodexApp;
})();
