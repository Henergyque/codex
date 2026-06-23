/* Codex de Résurrection — page CONTENT (6 pages = 3 double-pages).
   Layout mirrors a Renaissance alchemical grimoire: text page + diagram page.
   Mechanics live in Codex.jsx. Exposes window.CodexPages. */
(function () {
  const NS = window.CodexDeRSurrectionDesignSystem_6d817d;
  const { GothicTitle, DropCap, Signature, IlluminatedRule, IllustrationPlate } = NS;
  const A = '../../assets/illustrations/';

  /* compact, justified quill-serif body */
  const P = ({ children, style }) => (
    <p style={{
      fontFamily: 'var(--font-hand)', fontStyle: 'italic',
      fontSize: 'var(--fs-body)', lineHeight: 'var(--lh-body)',
      color: 'var(--ink-sepia)', margin: '0 0 0.7em',
      textAlign: 'justify', hyphens: 'auto', WebkitHyphens: 'auto',
      ...style,
    }}>{children}</p>
  );
  const Lead = ({ children, style }) => (
    <p style={{
      fontFamily: 'var(--font-hand)', fontStyle: 'italic',
      fontSize: 'var(--fs-lead)', lineHeight: 'var(--lh-lead)',
      color: 'var(--ink-deep)', margin: '0 0 0.7em',
      textAlign: 'justify', hyphens: 'auto', WebkitHyphens: 'auto',
      ...style,
    }}>{children}</p>
  );

  /* italic sub-heading with gilt diamond flanks (like the reference) */
  const SubHead = ({ children, style }) => {
    const flank = { display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold-700)' };
    const rule = { width: 22, height: 1, background: 'linear-gradient(90deg, transparent, var(--gold-700))' };
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '4px 0 14px', ...style }}>
        <span style={flank}><span style={rule} /><span style={{ fontSize: 11 }}>✦</span></span>
        <span style={{
          fontFamily: 'var(--font-serif)', fontStyle: 'italic',
          fontSize: 'var(--fs-title-sm)', color: 'var(--ink-sepia)', whiteSpace: 'nowrap',
        }}>{children}</span>
        <span style={flank}><span style={{ fontSize: 11 }}>✦</span><span style={{ ...rule, transform: 'scaleX(-1)' }} /></span>
      </div>
    );
  };

  const Caption = ({ children, style }) => (
    <div style={{
      fontFamily: 'var(--font-serif)', fontStyle: 'italic',
      fontSize: 'var(--fs-caption)', color: 'var(--ink-sepia-soft)',
      textAlign: 'center', marginTop: 4, whiteSpace: 'nowrap', ...style,
    }}>{children}</div>
  );

  /* ---- the ritual circle: offerings arranged around the coiled piano string ---- */
  function RitualCircle() {
    const W = 360, H = 404, cx = 180, cy = 182, R = 128;
    const nodes = [
      { a: 0,   src: 'durian.svg',      cap: 'le durian' },
      { a: 72,  src: 'citron.svg',      cap: 'le citron' },
      { a: 144, src: 'quartz-rose.svg', cap: 'le quartz rose' },
      { a: 216, src: 'hair.svg',        cap: 'le cheveu de Leo' },
      { a: 288, src: 'shrimp-pair.svg', cap: 'les deux crevettes' },
    ].map(n => {
      const r = (n.a - 90) * Math.PI / 180; // start at top
      return { ...n, x: cx + Math.cos(r) * R, y: cy + Math.sin(r) * R };
    });
    // recompute from top clockwise (use sin/cos with top origin)
    nodes.forEach((n, i) => {
      const ang = (i * 72) * Math.PI / 180;
      n.x = cx + Math.sin(ang) * R;
      n.y = cy - Math.cos(ang) * R;
    });
    const pts = nodes.map(n => `${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(' ');

    return (
      <div style={{ position: 'relative', width: W, height: H, margin: '0 auto' }}>
        {/* radial lines + red-thread pentagon */}
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} fill="none">
          {nodes.map((n, i) => (
            <line key={i} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="var(--ink-faded)" strokeWidth="0.6" strokeDasharray="2 3" />
          ))}
          <polygon points={pts} stroke="var(--blood-red)" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
        </svg>

        {/* zodiac ring + coiled piano string at center */}
        <img src={A + 'zodiac-ring.svg'} alt="" aria-hidden="true" style={{ position: 'absolute', left: cx - 112, top: cy - 112, width: 224, mixBlendMode: 'multiply' }} />
        <img src={A + 'piano-string.svg'} alt="La corde de piano" style={{ position: 'absolute', left: cx - 62, top: cy - 58, width: 124, mixBlendMode: 'multiply' }} />
        <Caption style={{ position: 'absolute', left: 0, right: 0, top: cy + 50 }}>la corde de piano, enroulée</Caption>

        {/* offering nodes */}
        {nodes.map((n, i) => (
          <div key={i} style={{ position: 'absolute', left: n.x, top: n.y, transform: 'translate(-50%,-50%)', width: 104, textAlign: 'center' }}>
            <img src={A + n.src} alt={n.cap} style={{ width: n.src === 'shrimp-pair.svg' ? 96 : 66, height: 66, objectFit: 'contain', mixBlendMode: 'multiply' }} />
            <Caption>{n.cap}</Caption>
          </div>
        ))}
      </div>
    );
  }

  function renderPage(i) {
    switch (i) {

      /* ---------- SPREAD 1 — PRÉSENTATION ---------- */
      case 0: return (
        <>
          <GothicTitle size="lg" align="center">À celles qui<br />ouvrent ce livre</GothicTitle>
          <SubHead>Le dernier souhait de deux âmes</SubHead>
          <P style={{ marginBottom: '0.7em' }}>
            <DropCap>V</DropCap>ous tenez entre vos mains le dernier souhait de deux âmes&nbsp;:
            Alexia et Lily. Rien ici n'est écrit au hasard. Chaque page a été pensée avec amour,
            et scellée pour traverser les siècles.
          </P>
          <P>
            Ce livre renferme un unique rituel&nbsp;: celui de notre résurrection. Quand ces mots
            seront lus, quatre à cinq siècles auront passé, et nous ne serons plus que poussière
            et souvenir.
          </P>
        </>
      );

      case 1: return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <SubHead>L'amour ne meurt pas</SubHead>
          <Lead>Mais l'amour, lui, ne meurt pas. Il attend.</Lead>
          <P>
            Si le hasard vous a menées jusqu'ici, lisez avec lenteur, et n'accomplissez le rituel
            que si le monde est encore digne d'être aimé.
          </P>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0 4px' }}>
            <IllustrationPlate src={A + 'ouroboros.svg'} caption="le fil qui nous relie" width={150} frame={false} />
          </div>
          <div style={{ flex: 1 }} />
          <IlluminatedRule symbol="sun" style={{ marginBottom: 14 }} />
          <Signature>Alexia &amp; Lily</Signature>
        </div>
      );

      /* ---------- SPREAD 2 — LE RITUEL / LES OFFRANDES ---------- */
      case 2: return (
        <>
          <GothicTitle size="lg" align="center">Le Rituel de<br />Résurrection</GothicTitle>
          <SubHead>Réunir les offrandes</SubHead>
          <P>
            <DropCap>Q</DropCap>ue celle qui accomplit ce rituel le fasse avec soin et avec cœur,
            car chaque offrande porte un fragment de ce que nous fûmes.
          </P>
          <P>
            Cinq offrandes&nbsp;: un <em>durian</em> pour le rire et nos travers assumés&nbsp;; un
            <em> citron</em> pour toutes les grimaces partagées&nbsp;; un <em>quartz rose</em> pour
            l'amour qui nous liait&nbsp;; un <em>cheveu</em> de notre doudou girafe, Leo, pour la
            tendresse&nbsp;; et <em>deux crevettes</em> séchées, côte à côte — l'une pour Alexia,
            l'autre pour Lily.
          </P>
        </>
      );

      case 3: return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <SubHead>Disposer les offrandes en cercle</SubHead>
          <RitualCircle />
        </div>
      );

      /* ---------- SPREAD 3 — L'INCANTATION ---------- */
      case 4: return (
        <>
          <GothicTitle size="lg" align="center">L'Incantation</GothicTitle>
          <SubHead>Les premières mesures</SubHead>
          <P>
            <DropCap>D</DropCap>isposez les offrandes en cercle autour d'une corde de piano enroulée
            en son centre. Puis, sur un piano, jouez les premières mesures de la
            <em> Gnossienne n°1</em> d'Erik Satie.
          </P>
          <div style={{ margin: '6px 0' }}>
            <IllustrationPlate src={A + 'gnossienne-staff.svg'} caption="Gnossienne n°1 — Erik Satie" width="100%" frame={false} />
          </div>
        </>
      );

      case 5: return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <SubHead>Le réveil</SubHead>
          <P>
            Alors, si le rituel est juste, le fil rouge se tendra de nouveau. Deux âmes endormies
            depuis tant de siècles rouvriront les yeux — ensemble, comme elles l'ont toujours été.
          </P>
          <Lead>Ne nous réveillez que si le monde est encore digne d'être aimé.</Lead>
          <div style={{ flex: 1 }} />
          <IlluminatedRule symbol="ouroboros" style={{ marginBottom: 14 }} />
          <Signature>Alexia &amp; Lily</Signature>
        </div>
      );

      default: return null;
    }
  }

  window.CodexPages = { renderPage, SPREADS: [[0, 1], [2, 3], [4, 5]], TOTAL: 3 };
})();
