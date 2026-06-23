import React from 'react';

/* Engraved alchemical glyphs, drawn as inline strokes (24×24) so they share the
   pen-and-ink weight of the codex and never fall back to tofu. */
const GLYPHS = {
  sun:     <g><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" /></g>,
  moon:    <path d="M15.5 4a8 8 0 1 0 0 16 6.2 7.5 0 0 1 0-16z" />,
  mercury: <g><circle cx="12" cy="11.5" r="4.2" /><path d="M8.4 5.5a4 4 0 0 0 7.2 0" /><path d="M12 15.7v5.6 M9 18.5h6" /></g>,
  saturn:  <g><path d="M7.5 6.5c3.6.4 3.4 5 3.4 8.2 0 2.4-.2 4.6-.2 6.3" /><path d="M10.9 9.2c.2-3 3-3.7 5-1.6" /><path d="M5 12.4h6.8" /></g>,
  jupiter: <g><path d="M6 8.2c4.6-3.2 6.6 1.4 4 5.6-1.8 2.8-2.6 4-2.6 7.4" /><path d="M5 18.2h7.6" /></g>,
  sulphur: <g><path d="M12 4 5 13.5h14z" /><path d="M12 13.5v7.5 M9 17.6h6" /></g>,
  salt:    <g><circle cx="12" cy="12" r="8" /><path d="M4 12h16" /></g>,
  fire:    <path d="M12 4.5 4 19h16z" />,
  water:   <path d="M12 19.5 4 5h16z" />,
  air:     <g><path d="M12 4.5 4 19h16z" /><path d="M7.2 14h9.6" /></g>,
  earth:   <g><path d="M12 19.5 4 5h16z" /><path d="M7.2 9.5h9.6" /></g>,
  ouroboros: <g><path d="M19.5 8.5A8 8 0 1 0 20.5 14.5" /><path d="M18.2 6.2c1.8.3 3.1 1.4 3.1 2.6 0 1.3-1.4 2-2.8 1.7" /><circle cx="20.4" cy="7.6" r="1" fill="currentColor" stroke="none" /></g>,
  serpent: <path d="M5 18c4-1 3-6 7-6s3 5 7 4" />,
};

/**
 * AlchemicalSymbol — a single engraved alchemical / planetary glyph for use in
 * margins, rules and seals.
 */
export function AlchemicalSymbol({
  name = 'mercury',
  size = 24,
  color = 'var(--margin-symbol)',
  strokeWidth = 1.4,
  title,
  style,
  ...rest
}) {
  const glyph = GLYPHS[name] || GLYPHS.mercury;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title || name}
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {glyph}
    </svg>
  );
}

AlchemicalSymbol.names = Object.keys(GLYPHS);
