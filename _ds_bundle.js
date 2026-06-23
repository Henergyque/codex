/* @ds-bundle: {"format":3,"namespace":"CodexDeRSurrectionDesignSystem_6d817d","components":[{"name":"AlchemicalSymbol","sourcePath":"components/ornament/AlchemicalSymbol.jsx"},{"name":"IlluminatedRule","sourcePath":"components/ornament/IlluminatedRule.jsx"},{"name":"RedThread","sourcePath":"components/ornament/RedThread.jsx"},{"name":"IllustrationPlate","sourcePath":"components/page/IllustrationPlate.jsx"},{"name":"OfferingItem","sourcePath":"components/page/OfferingItem.jsx"},{"name":"PageControls","sourcePath":"components/page/PageControls.jsx"},{"name":"Parchment","sourcePath":"components/page/Parchment.jsx"},{"name":"DropCap","sourcePath":"components/typography/DropCap.jsx"},{"name":"GothicTitle","sourcePath":"components/typography/GothicTitle.jsx"},{"name":"Signature","sourcePath":"components/typography/Signature.jsx"}],"sourceHashes":{"components/ornament/AlchemicalSymbol.jsx":"88c9e90deb64","components/ornament/IlluminatedRule.jsx":"bbd2ea8a854a","components/ornament/RedThread.jsx":"d0e9d1c29cdf","components/page/IllustrationPlate.jsx":"c619283544f3","components/page/OfferingItem.jsx":"53dbc988fde1","components/page/PageControls.jsx":"732aca6fec1e","components/page/Parchment.jsx":"436853eab854","components/typography/DropCap.jsx":"50a960efdde1","components/typography/GothicTitle.jsx":"9224350e886e","components/typography/Signature.jsx":"23ed2ebb5cdd","ui_kits/codex/Codex.jsx":"dd91f9197292","ui_kits/codex/pages.jsx":"8b5a341c162a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CodexDeRSurrectionDesignSystem_6d817d = window.CodexDeRSurrectionDesignSystem_6d817d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/ornament/AlchemicalSymbol.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Engraved alchemical glyphs, drawn as inline strokes (24×24) so they share the
   pen-and-ink weight of the codex and never fall back to tofu. */
const GLYPHS = {
  sun: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.7",
    fill: "currentColor",
    stroke: "none"
  })),
  moon: /*#__PURE__*/React.createElement("path", {
    d: "M15.5 4a8 8 0 1 0 0 16 6.2 7.5 0 0 1 0-16z"
  }),
  mercury: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "11.5",
    r: "4.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.4 5.5a4 4 0 0 0 7.2 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 15.7v5.6 M9 18.5h6"
  })),
  saturn: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M7.5 6.5c3.6.4 3.4 5 3.4 8.2 0 2.4-.2 4.6-.2 6.3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10.9 9.2c.2-3 3-3.7 5-1.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 12.4h6.8"
  })),
  jupiter: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M6 8.2c4.6-3.2 6.6 1.4 4 5.6-1.8 2.8-2.6 4-2.6 7.4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 18.2h7.6"
  })),
  sulphur: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 4 5 13.5h14z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 13.5v7.5 M9 17.6h6"
  })),
  salt: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 12h16"
  })),
  fire: /*#__PURE__*/React.createElement("path", {
    d: "M12 4.5 4 19h16z"
  }),
  water: /*#__PURE__*/React.createElement("path", {
    d: "M12 19.5 4 5h16z"
  }),
  air: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 4.5 4 19h16z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7.2 14h9.6"
  })),
  earth: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 19.5 4 5h16z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7.2 9.5h9.6"
  })),
  ouroboros: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M19.5 8.5A8 8 0 1 0 20.5 14.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18.2 6.2c1.8.3 3.1 1.4 3.1 2.6 0 1.3-1.4 2-2.8 1.7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20.4",
    cy: "7.6",
    r: "1",
    fill: "currentColor",
    stroke: "none"
  })),
  serpent: /*#__PURE__*/React.createElement("path", {
    d: "M5 18c4-1 3-6 7-6s3 5 7 4"
  })
};

/**
 * AlchemicalSymbol — a single engraved alchemical / planetary glyph for use in
 * margins, rules and seals.
 */
function AlchemicalSymbol({
  name = 'mercury',
  size = 24,
  color = 'var(--margin-symbol)',
  strokeWidth = 1.4,
  title,
  style,
  ...rest
}) {
  const glyph = GLYPHS[name] || GLYPHS.mercury;
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    role: "img",
    "aria-label": title || name,
    style: {
      display: 'inline-block',
      verticalAlign: 'middle',
      ...style
    }
  }, rest), title ? /*#__PURE__*/React.createElement("title", null, title) : null, glyph);
}
AlchemicalSymbol.names = Object.keys(GLYPHS);
Object.assign(__ds_scope, { AlchemicalSymbol });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ornament/AlchemicalSymbol.jsx", error: String((e && e.message) || e) }); }

// components/ornament/IlluminatedRule.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IlluminatedRule — a decorative divider: two gilt hairlines flanking a centered
 * alchemical glyph. Used between stanzas and to close a passage.
 */
function IlluminatedRule({
  symbol = 'sun',
  color = 'var(--accent-gilt)',
  width = '100%',
  style,
  ...rest
}) {
  const line = {
    flex: 1,
    height: 1,
    background: 'linear-gradient(90deg, transparent, var(--gold-700) 40%, var(--gold-500) 100%)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "separator",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      width,
      color,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      ...line
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.AlchemicalSymbol, {
    name: symbol,
    size: 26,
    color: color,
    strokeWidth: 1.3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...line,
      transform: 'scaleX(-1)'
    }
  }));
}
Object.assign(__ds_scope, { IlluminatedRule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ornament/IlluminatedRule.jsx", error: String((e && e.message) || e) }); }

// components/ornament/RedThread.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.textContent = '@keyframes codex-thread-quiver{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-1px) scaleY(1.04)}}' + '@keyframes codex-thread-glow{0%,100%{opacity:.85}50%{opacity:1}}';
  document.head.appendChild(s);
}

/**
 * RedThread — the fine red thread of fate that runs through the codex. Renders a
 * thin gradient line that can quiver softly. Drop it into a relatively/absolutely
 * positioned container and place with `style`.
 */
function RedThread({
  orientation = 'horizontal',
  thickness = 2,
  shimmer = true,
  style,
  ...rest
}) {
  inject();
  const horizontal = orientation === 'horizontal';
  const grad = `linear-gradient(${horizontal ? '90deg' : '180deg'},
    transparent 0%,
    var(--accent-thread) 12%,
    var(--accent-thread-lit) 50%,
    var(--accent-thread) 88%,
    transparent 100%)`;
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: 'block',
      width: horizontal ? '100%' : `${thickness}px`,
      height: horizontal ? `${thickness}px` : '100%',
      background: grad,
      borderRadius: thickness,
      boxShadow: '0 0 4px rgba(168,35,27,0.55)',
      transformOrigin: 'center',
      animation: shimmer ? 'codex-thread-quiver var(--dur-thread) var(--ease-soft) infinite, codex-thread-glow var(--dur-thread) ease-in-out infinite' : 'none',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { RedThread });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ornament/RedThread.jsx", error: String((e && e.message) || e) }); }

// components/page/IllustrationPlate.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IllustrationPlate — a framed pen-and-ink engraving with a small-caps caption,
 * in the manner of a naturalist's plate. Point `src` at one of the codex's ink
 * illustrations.
 */
function IllustrationPlate({
  src,
  alt = '',
  caption,
  width = 200,
  frame = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      width,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-2)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: frame ? 'var(--space-3)' : 0,
      border: frame ? 'var(--border-frame)' : 'none',
      borderColor: 'var(--ink-sepia-soft)',
      background: frame ? 'linear-gradient(180deg, rgba(243,234,210,0.5), rgba(205,180,134,0.18))' : 'transparent',
      boxShadow: frame ? 'inset 0 0 0 1px rgba(138,106,62,0.4)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      display: 'block',
      width: '100%',
      height: 'auto',
      mixBlendMode: 'multiply'
    }
  })), caption ? /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-caption)',
      letterSpacing: 'var(--ls-caption)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      textAlign: 'center'
    }
  }, caption) : null);
}
Object.assign(__ds_scope, { IllustrationPlate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/page/IllustrationPlate.jsx", error: String((e && e.message) || e) }); }

// components/page/OfferingItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * OfferingItem — one ingredient of the ritual: a small ink illustration beside
 * its name and the reason it is offered. Rows of these compose the offerings list.
 */
function OfferingItem({
  src,
  alt = '',
  name,
  purpose,
  symbol,
  // optional AlchemicalSymbol element rendered as a bullet
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("li", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)',
      listStyle: 'none',
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--rule-line)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: 76,
      height: 76,
      objectFit: 'contain',
      flex: 'none',
      mixBlendMode: 'multiply'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-2)',
      fontFamily: 'var(--font-hand)',
      fontSize: 'var(--fs-body)',
      color: 'var(--ink-deep)'
    }
  }, symbol, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, name)), purpose ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-muted)',
      lineHeight: 1.5
    }
  }, purpose) : null));
}
Object.assign(__ds_scope, { OfferingItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/page/OfferingItem.jsx", error: String((e && e.message) || e) }); }

// components/page/PageControls.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PageControls — the folio indicator at the head of the codex: « ← 1 → ».
 * Arrows call onPrev / onNext; disabled at the ends.
 */
function PageControls({
  page = 1,
  total = 3,
  onPrev,
  onNext,
  style,
  ...rest
}) {
  const atStart = page <= 1;
  const atEnd = page >= total;
  const arrow = disabled => ({
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--fs-symbol)',
    lineHeight: 1,
    background: 'none',
    border: 'none',
    cursor: disabled ? 'default' : 'pointer',
    color: disabled ? 'var(--text-faded)' : 'var(--bordeaux-700)',
    opacity: disabled ? 0.4 : 1,
    padding: '0 var(--space-3)',
    transition: 'color var(--dur-fade) var(--ease-soft), transform 180ms var(--ease-soft)'
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      fontFamily: 'var(--font-serif)',
      letterSpacing: 'var(--ls-caption)',
      color: 'var(--text-muted)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Page pr\xE9c\xE9dente",
    style: arrow(atStart),
    disabled: atStart,
    onClick: onPrev
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-folio)',
      minWidth: '3.5ch',
      textAlign: 'center'
    }
  }, page, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.5
    }
  }, " / ", total)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Page suivante",
    style: arrow(atEnd),
    disabled: atEnd,
    onClick: onNext
  }, "\u2192"));
}
Object.assign(__ds_scope, { PageControls });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/page/PageControls.jsx", error: String((e && e.message) || e) }); }

// components/page/Parchment.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Parchment — an aged page surface: ivory-to-brown field, time stains, a soft
 * inner vignette and a darkened, irregular worn edge. Use as the writing surface
 * of a page. `side` deepens the shadow toward the central binding.
 */
function Parchment({
  side = 'right',
  // 'left' | 'right' — which side of the spine
  children,
  style,
  contentStyle,
  ...rest
}) {
  const spineShadow = side === 'left' ? 'inset -26px 0 44px -26px rgba(46,32,19,0.55)' : 'inset 26px 0 44px -26px rgba(46,32,19,0.55)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      background: 'radial-gradient(120% 90% at 30% 18%, var(--parchment-100) 0%, var(--parchment-200) 42%, var(--parchment-300) 100%)',
      color: 'var(--text-body)',
      boxShadow: `${spineShadow}, var(--shadow-inset-page)`,
      borderRadius: 'var(--radius-page)',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(60px 40px at 18% 82%, rgba(124,74,28,0.16), transparent 70%),' + 'radial-gradient(90px 60px at 84% 24%, rgba(124,74,28,0.13), transparent 72%),' + 'radial-gradient(40px 30px at 70% 88%, rgba(92,58,28,0.14), transparent 70%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      boxShadow: 'inset 0 0 0 1px rgba(138,106,62,0.45), inset 0 0 30px rgba(92,58,28,0.30)',
      borderRadius: 'var(--radius-page)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: 'var(--page-margin)',
      ...contentStyle
    }
  }, children));
}
Object.assign(__ds_scope, { Parchment });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/page/Parchment.jsx", error: String((e && e.message) || e) }); }

// components/typography/DropCap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DropCap — illuminated initial (lettrine enluminée). Place at the start of a
 * paragraph; pass a single letter as the child. The text flows around it.
 */
function DropCap({
  children,
  gilt = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      float: 'left',
      fontFamily: 'var(--font-dropcap)',
      color: 'var(--dropcap-fill)',
      fontSize: 'var(--fs-dropcap)',
      lineHeight: 0.74,
      marginRight: '0.14em',
      marginTop: '0.06em',
      marginBottom: '-0.04em',
      padding: gilt ? '0.10em 0.14em 0.04em' : 0,
      background: gilt ? 'linear-gradient(135deg, rgba(224,197,115,0.42), rgba(140,36,32,0.10))' : 'transparent',
      border: gilt ? '1.5px solid var(--gold-700)' : 'none',
      boxShadow: gilt ? 'inset 0 0 0 3px rgba(243,227,171,0.45), 0 1px 3px rgba(74,18,18,0.25)' : 'none',
      textShadow: '0 1px 0 var(--gold-300)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { DropCap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/DropCap.jsx", error: String((e && e.message) || e) }); }

// components/typography/GothicTitle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GothicTitle — blackletter page/section title in deep bordeaux, with an
 * optional gilt edge. The voice of the codex's headings.
 */
function GothicTitle({
  children,
  size = 'lg',
  // 'sm' | 'lg' | 'xl'
  gilt = false,
  // add antique-gold illuminated edge
  align = 'left',
  as: Tag = 'h2',
  style,
  ...rest
}) {
  const fs = size === 'sm' ? 'var(--fs-title-sm)' : size === 'xl' ? 'calc(var(--fs-title) * 1.28)' : 'var(--fs-title)';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-gothic)',
      fontWeight: 'var(--fw-title)',
      fontSize: fs,
      lineHeight: 'var(--lh-title)',
      letterSpacing: 'var(--ls-gothic)',
      color: 'var(--title-color)',
      textAlign: align,
      margin: 0,
      textWrap: 'balance',
      textShadow: gilt ? '0 1px 0 var(--gold-300), 0 2px 1px rgba(74,18,18,0.35)' : '0 1px 0 rgba(243,227,171,0.25)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { GothicTitle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/GothicTitle.jsx", error: String((e && e.message) || e) }); }

// components/typography/Signature.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Signature — calligraphic flourish line, used for names and dedications at the
 * foot of a page (e.g. "Alexia & Lily").
 */
function Signature({
  children,
  align = 'right',
  size = 'lg',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-script)',
      fontWeight: 700,
      color: 'var(--ink-sepia)',
      fontSize: size === 'sm' ? '2.1rem' : 'var(--fs-signature)',
      lineHeight: 1,
      textAlign: align,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Signature });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/Signature.jsx", error: String((e && e.message) || e) }); }

// ui_kits/codex/Codex.jsx
try { (() => {
/* Codex de Résurrection — interactive book shell + realistic 3D page-flip.
   Content comes from window.CodexPages. Exposes window.CodexApp. */
(function () {
  const NS = window.CodexDeRSurrectionDesignSystem_6d817d;
  const {
    Parchment,
    PageControls,
    AlchemicalSymbol,
    RedThread
  } = NS;
  const {
    renderPage,
    SPREADS,
    TOTAL
  } = window.CodexPages;
  const A = '../../assets/illustrations/';
  const PAGE_W = 460,
    PAGE_H = 648,
    BIND = 26;
  const BOOK_W = PAGE_W * 2,
    COVER_W = BOOK_W + BIND * 2,
    COVER_H = PAGE_H + BIND * 2;
  const FLIP_MS = 1100;
  const MARGIN_GLYPHS = {
    left: ['mercury', 'saturn', 'moon'],
    right: ['sun', 'jupiter', 'salt']
  };

  /* ---- one page surface (parchment + margin chrome + optional turn corner) ---- */
  function PageSurface({
    pageIndex,
    side,
    corner,
    onCorner
  }) {
    const outer = side === 'left' ? 'left' : 'right';
    const glyphs = MARGIN_GLYPHS[side] || MARGIN_GLYPHS.right;
    const pad = side === 'left' ? '44px 44px 40px 60px' : '44px 60px 40px 44px';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, /*#__PURE__*/React.createElement(Parchment, {
      side: side,
      style: {
        width: '100%',
        height: '100%',
        borderRadius: 0
      },
      contentStyle: {
        padding: pad,
        height: '100%',
        boxSizing: 'border-box'
      }
    }, renderPage(pageIndex)), /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        [outer]: 16,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 38,
        pointerEvents: 'none'
      }
    }, glyphs.map((g, k) => /*#__PURE__*/React.createElement(AlchemicalSymbol, {
      key: k,
      name: g,
      size: 22,
      color: "var(--margin-symbol)"
    }))), /*#__PURE__*/React.createElement("img", {
      src: A + 'volute-corner.svg',
      alt: "",
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: 8,
        [outer]: 8,
        width: 64,
        opacity: 0.45,
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
        transform: outer === 'right' ? 'scaleX(-1)' : 'none'
      }
    }), corner ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": corner === 'next' ? 'Page suivante' : 'Page précédente',
      onClick: onCorner,
      className: 'pageCorner ' + corner
    }) : null);
  }
  function StaticPage({
    pageIndex,
    side,
    corner,
    onCorner
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 0,
        width: PAGE_W,
        height: PAGE_H,
        left: side === 'left' ? 0 : PAGE_W,
        boxShadow: side === 'left' ? 'inset -22px 0 40px -24px rgba(20,12,6,.6)' : 'inset 22px 0 40px -24px rgba(20,12,6,.6)'
      }
    }, /*#__PURE__*/React.createElement(PageSurface, {
      pageIndex: pageIndex,
      side: side,
      corner: corner,
      onCorner: onCorner
    }));
  }

  /* ---- the turning leaf (two faces) ---- */
  function Leaf({
    dir,
    rotated,
    frontIdx,
    backIdx,
    onEnd
  }) {
    const forward = dir === 'next';
    const target = rotated ? forward ? -180 : 180 : 0;
    const originX = forward ? 0 : PAGE_W; // spine side
    const left = forward ? PAGE_W : 0;
    // shade overlay deepens as the page turns
    const shade = rotated ? 0.42 : 0;
    const faceCurl = toward => `linear-gradient(${toward}deg, rgba(20,12,6,.22), rgba(20,12,6,0) 32%)`;
    return /*#__PURE__*/React.createElement("div", {
      onTransitionEnd: e => {
        if (e.propertyName === 'transform') onEnd();
      },
      style: {
        position: 'absolute',
        top: 0,
        left,
        width: PAGE_W,
        height: PAGE_H,
        transformStyle: 'preserve-3d',
        transformOrigin: `${originX}px 50%`,
        transform: `rotateY(${target}deg)`,
        transition: `transform ${FLIP_MS}ms var(--ease-page)`,
        zIndex: 30,
        filter: rotated ? 'drop-shadow(0 24px 36px rgba(0,0,0,.5))' : 'drop-shadow(0 10px 18px rgba(0,0,0,.35))',
        transitionProperty: 'transform, filter'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(PageSurface, {
      pageIndex: frontIdx,
      side: forward ? 'right' : 'left'
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: faceCurl(forward ? 90 : 270)
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'rgba(20,12,6,1)',
        opacity: shade,
        transition: `opacity ${FLIP_MS}ms var(--ease-page)`
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)'
      }
    }, /*#__PURE__*/React.createElement(PageSurface, {
      pageIndex: backIdx,
      side: forward ? 'left' : 'right'
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: faceCurl(forward ? 270 : 90)
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'rgba(20,12,6,1)',
        opacity: shade,
        transition: `opacity ${FLIP_MS}ms var(--ease-page)`
      }
    })));
  }

  /* ---- the book ---- */
  function Book({
    spread,
    flip,
    onCorner,
    onLeafEnd
  }) {
    let underLeft,
      underRight,
      leaf = null;
    if (!flip) {
      underLeft = SPREADS[spread][0];
      underRight = SPREADS[spread][1];
    } else if (flip.dir === 'next') {
      underLeft = SPREADS[spread][0];
      underRight = SPREADS[spread + 1][1];
      leaf = {
        dir: 'next',
        frontIdx: SPREADS[spread][1],
        backIdx: SPREADS[spread + 1][0]
      };
    } else {
      underLeft = SPREADS[spread - 1][0];
      underRight = SPREADS[spread][1];
      leaf = {
        dir: 'prev',
        frontIdx: SPREADS[spread][0],
        backIdx: SPREADS[spread - 1][1]
      };
    }
    const canPrev = spread > 0,
      canNext = spread < TOTAL - 1;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: COVER_W,
        height: COVER_H
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        borderRadius: '10px 14px 14px 10px',
        background: 'linear-gradient(135deg, var(--leather-600), var(--leather-800) 60%, var(--leather-900))',
        boxShadow: 'var(--shadow-book), inset 0 0 0 2px rgba(122,94,34,.25), inset 0 0 40px rgba(0,0,0,.6)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 12,
        borderRadius: 6,
        border: '1.5px dashed rgba(194,160,74,.4)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: BIND,
        left: BIND,
        width: BOOK_W,
        height: PAGE_H,
        perspective: 2400,
        perspectiveOrigin: '50% 40%'
      }
    }, /*#__PURE__*/React.createElement(StaticPage, {
      pageIndex: underLeft,
      side: "left",
      corner: !flip && canPrev ? 'prev' : null,
      onCorner: () => onCorner('prev')
    }), /*#__PURE__*/React.createElement(StaticPage, {
      pageIndex: underRight,
      side: "right",
      corner: !flip && canNext ? 'next' : null,
      onCorner: () => onCorner('next')
    }), leaf ? /*#__PURE__*/React.createElement(Leaf, {
      dir: leaf.dir,
      rotated: flip.rot,
      frontIdx: leaf.frontIdx,
      backIdx: leaf.backIdx,
      onEnd: onLeafEnd
    }) : null, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: PAGE_W - 1,
        width: 2,
        zIndex: 35,
        background: 'linear-gradient(180deg, rgba(46,32,19,.0), rgba(46,32,19,.55) 12%, rgba(46,32,19,.55) 88%, rgba(46,32,19,0))'
      }
    }), /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: -BIND,
        bottom: -BIND,
        left: PAGE_W - 1,
        width: 2,
        zIndex: 36
      }
    }, /*#__PURE__*/React.createElement(RedThread, {
      orientation: "vertical",
      thickness: 2,
      style: {
        height: '100%'
      }
    }))));
  }
  function CodexApp() {
    const [spread, setSpread] = React.useState(() => {
      const v = parseInt(localStorage.getItem('codex-spread') || '0', 10);
      return Number.isFinite(v) && v >= 0 && v < TOTAL ? v : 0;
    });
    const [flip, setFlip] = React.useState(null);
    const busy = React.useRef(false);
    React.useEffect(() => {
      localStorage.setItem('codex-spread', String(spread));
    }, [spread]);
    const start = React.useCallback(dir => {
      if (busy.current) return;
      if (dir === 'next' && spread >= TOTAL - 1) return;
      if (dir === 'prev' && spread <= 0) return;
      busy.current = true;
      setFlip({
        dir,
        rot: false
      });
      requestAnimationFrame(() => requestAnimationFrame(() => {
        setFlip({
          dir,
          rot: true
        });
      }));
    }, [spread]);
    const onLeafEnd = React.useCallback(() => {
      setFlip(f => {
        if (!f) return null;
        setSpread(s => f.dir === 'next' ? s + 1 : s - 1);
        return null;
      });
      busy.current = false;
    }, []);
    React.useEffect(() => {
      const onKey = e => {
        if (e.key === 'ArrowRight') start('next');else if (e.key === 'ArrowLeft') start('prev');
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [start]);

    // fit-to-viewport scaling
    const stageRef = React.useRef(null);
    const [scale, setScale] = React.useState(1);
    React.useLayoutEffect(() => {
      const fit = () => {
        const vw = window.innerWidth,
          vh = window.innerHeight;
        const s = Math.min((vw - 64) / COVER_W, (vh - 150) / COVER_H, 1.05);
        setScale(Math.max(0.3, s));
      };
      fit();
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }, []);
    const displayPage = flip ? flip.dir === 'next' ? spread + 2 : spread : spread + 1;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'fixed',
        inset: 0,
        background: 'var(--bg-room)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        inset: 0,
        background: 'var(--glow-candle)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(140% 120% at 50% -10%, rgba(120,76,30,.16), transparent 55%), radial-gradient(100% 80% at 50% 120%, rgba(0,0,0,.6), transparent 60%)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 26,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'rgba(20,12,6,.55)',
        border: '1px solid rgba(194,160,74,.3)',
        borderRadius: 999,
        padding: '6px 14px',
        backdropFilter: 'blur(2px)'
      }
    }, /*#__PURE__*/React.createElement(PageControls, {
      page: spread + 1,
      total: TOTAL,
      onPrev: () => start('prev'),
      onNext: () => start('next'),
      style: {
        color: 'var(--gold-300)'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      ref: stageRef,
      style: {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: `scale(${scale})`,
        transformOrigin: 'center center'
      }
    }, /*#__PURE__*/React.createElement(Book, {
      spread: spread,
      flip: flip,
      onCorner: start,
      onLeafEnd: onLeafEnd
    }))));
  }
  window.CodexApp = CodexApp;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/codex/Codex.jsx", error: String((e && e.message) || e) }); }

// ui_kits/codex/pages.jsx
try { (() => {
/* Codex de Résurrection — page CONTENT (6 pages = 3 double-pages).
   Mechanics live in Codex.jsx. Exposes window.CodexPages. */
(function () {
  const NS = window.CodexDeRSurrectionDesignSystem_6d817d;
  const {
    GothicTitle,
    DropCap,
    Signature,
    IlluminatedRule,
    IllustrationPlate,
    OfferingItem,
    AlchemicalSymbol
  } = NS;
  const A = '../../assets/illustrations/';
  const P = ({
    children,
    style
  }) => /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--ink-sepia)',
      margin: '0 0 var(--space-5)',
      textWrap: 'pretty',
      ...style
    }
  }, children);
  const Lead = ({
    children
  }) => /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      color: 'var(--ink-deep)',
      margin: '0 0 var(--space-5)',
      textWrap: 'pretty'
    }
  }, children);

  // ---- the six pages ----
  function renderPage(i) {
    switch (i) {
      case 0:
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(GothicTitle, {
          size: "xl",
          gilt: true,
          style: {
            marginBottom: 'var(--space-6)'
          }
        }, "\xC0 celles qui", /*#__PURE__*/React.createElement("br", null), "ouvrent ce livre"), /*#__PURE__*/React.createElement(P, null, /*#__PURE__*/React.createElement(DropCap, null, "V"), "ous tenez entre vos mains le dernier souhait de deux \xE2mes\xA0: Alexia et Lily. Rien ici n'est \xE9crit au hasard. Chaque page a \xE9t\xE9 pens\xE9e avec amour, et scell\xE9e pour traverser les si\xE8cles."), /*#__PURE__*/React.createElement(P, null, "Ce livre renferme un unique rituel\xA0: celui de notre r\xE9surrection. Quand ces mots seront lus, quatre \xE0 cinq si\xE8cles auront pass\xE9, et nous ne serons plus que poussi\xE8re et souvenir."));
      case 1:
        return /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }
        }, /*#__PURE__*/React.createElement(Lead, null, "Mais l'amour, lui, ne meurt pas. Il attend."), /*#__PURE__*/React.createElement(P, null, "Si le hasard vous a men\xE9es jusqu'ici, lisez avec lenteur, et n'accomplissez le rituel que si le monde est encore digne d'\xEAtre aim\xE9."), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1
          }
        }), /*#__PURE__*/React.createElement(IlluminatedRule, {
          symbol: "ouroboros",
          style: {
            marginBottom: 'var(--space-6)'
          }
        }), /*#__PURE__*/React.createElement(Signature, null, "Alexia & Lily"));
      case 2:
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(GothicTitle, {
          size: "lg",
          gilt: true,
          style: {
            marginBottom: 'var(--space-6)'
          }
        }, "Le Rituel de", /*#__PURE__*/React.createElement("br", null), "R\xE9surrection"), /*#__PURE__*/React.createElement(P, null, /*#__PURE__*/React.createElement(DropCap, null, "Q"), "ue celle qui accomplit ce rituel le fasse avec soin et avec c\u0153ur, car chaque offrande porte un fragment de ce que nous f\xFBmes."), /*#__PURE__*/React.createElement(P, {
          style: {
            marginBottom: 'var(--space-6)'
          }
        }, "R\xE9unissez les offrandes suivantes, chacune accompagn\xE9e de son illustration \xE0 la plume."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            justifyContent: 'center'
          }
        }, /*#__PURE__*/React.createElement(IllustrationPlate, {
          src: A + 'ouroboros.svg',
          caption: "Le serpent qui se mord la queue",
          width: 188
        })));
      case 3:
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(GothicTitle, {
          size: "lg",
          style: {
            marginBottom: 'var(--space-4)'
          }
        }, "Les Offrandes"), /*#__PURE__*/React.createElement("ul", {
          style: {
            margin: 0,
            padding: 0
          }
        }, /*#__PURE__*/React.createElement(OfferingItem, {
          src: A + 'durian.svg',
          alt: "Durian",
          name: "Un durian",
          purpose: "pour le rire et nos travers assum\xE9s",
          symbol: /*#__PURE__*/React.createElement(AlchemicalSymbol, {
            name: "sulphur",
            size: 16
          })
        }), /*#__PURE__*/React.createElement(OfferingItem, {
          src: A + 'citron.svg',
          alt: "Citron",
          name: "Un citron",
          purpose: "pour toutes les grimaces partag\xE9es",
          symbol: /*#__PURE__*/React.createElement(AlchemicalSymbol, {
            name: "mercury",
            size: 16
          })
        }), /*#__PURE__*/React.createElement(OfferingItem, {
          src: A + 'quartz-rose.svg',
          alt: "Quartz rose",
          name: "Un quartz rose",
          purpose: "pour l'amour qui nous liait",
          symbol: /*#__PURE__*/React.createElement(AlchemicalSymbol, {
            name: "salt",
            size: 16
          })
        }), /*#__PURE__*/React.createElement(OfferingItem, {
          src: A + 'fur-lock.svg',
          alt: "Poil de Leo",
          name: "Un poil de Leo",
          purpose: "notre doudou girafe \u2014 pour la tendresse",
          symbol: /*#__PURE__*/React.createElement(AlchemicalSymbol, {
            name: "saturn",
            size: 16
          })
        }), /*#__PURE__*/React.createElement(OfferingItem, {
          src: A + 'shrimp-pair.svg',
          alt: "Deux crevettes",
          name: "Deux crevettes s\xE9ch\xE9es",
          purpose: "c\xF4te \xE0 c\xF4te \u2014 l'une pour Alexia, l'autre pour Lily",
          symbol: /*#__PURE__*/React.createElement(AlchemicalSymbol, {
            name: "water",
            size: 16
          }),
          style: {
            borderBottom: 'none'
          }
        })));
      case 4:
        return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(GothicTitle, {
          size: "lg",
          gilt: true,
          style: {
            marginBottom: 'var(--space-6)'
          }
        }, "L'Incantation"), /*#__PURE__*/React.createElement(P, null, /*#__PURE__*/React.createElement(DropCap, null, "D"), "isposez les offrandes en cercle autour d'une corde de piano enroul\xE9e en son centre."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            justifyContent: 'center',
            margin: 'var(--space-4) 0 var(--space-6)'
          }
        }, /*#__PURE__*/React.createElement(IllustrationPlate, {
          src: A + 'piano-string.svg',
          caption: "La corde, enroul\xE9e",
          width: 210
        })), /*#__PURE__*/React.createElement(P, null, "Puis, sur un piano, jouez les premi\xE8res mesures de la ", /*#__PURE__*/React.createElement("em", null, "Gnossienne n\xB01"), "\xA0d'Erik Satie."));
      case 5:
        return /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }
        }, /*#__PURE__*/React.createElement(P, null, "Alors, si le rituel est juste, le fil rouge se tendra de nouveau. Deux \xE2mes endormies depuis tant de si\xE8cles rouvriront les yeux \u2014 ensemble, comme elles l'ont toujours \xE9t\xE9."), /*#__PURE__*/React.createElement(Lead, null, "Ne nous r\xE9veillez que si le monde est encore digne d'\xEAtre aim\xE9."), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1
          }
        }), /*#__PURE__*/React.createElement(IllustrationPlate, {
          src: A + 'gnossienne-staff.svg',
          caption: "Gnossienne n\xB01 \u2014 Erik Satie",
          width: "100%",
          frame: false,
          style: {
            marginBottom: 'var(--space-4)'
          }
        }), /*#__PURE__*/React.createElement(IlluminatedRule, {
          symbol: "sun"
        }));
      default:
        return null;
    }
  }
  window.CodexPages = {
    renderPage,
    SPREADS: [[0, 1], [2, 3], [4, 5]],
    TOTAL: 3
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/codex/pages.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AlchemicalSymbol = __ds_scope.AlchemicalSymbol;

__ds_ns.IlluminatedRule = __ds_scope.IlluminatedRule;

__ds_ns.RedThread = __ds_scope.RedThread;

__ds_ns.IllustrationPlate = __ds_scope.IllustrationPlate;

__ds_ns.OfferingItem = __ds_scope.OfferingItem;

__ds_ns.PageControls = __ds_scope.PageControls;

__ds_ns.Parchment = __ds_scope.Parchment;

__ds_ns.DropCap = __ds_scope.DropCap;

__ds_ns.GothicTitle = __ds_scope.GothicTitle;

__ds_ns.Signature = __ds_scope.Signature;

})();
