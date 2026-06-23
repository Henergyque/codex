import React from 'react';
import { AlchemicalSymbol } from './AlchemicalSymbol.jsx';

/**
 * IlluminatedRule — a decorative divider: two gilt hairlines flanking a centered
 * alchemical glyph. Used between stanzas and to close a passage.
 */
export function IlluminatedRule({
  symbol = 'sun',
  color = 'var(--accent-gilt)',
  width = '100%',
  style,
  ...rest
}) {
  const line = {
    flex: 1,
    height: 1,
    background:
      'linear-gradient(90deg, transparent, var(--gold-700) 40%, var(--gold-500) 100%)',
  };
  return (
    <div
      role="separator"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        width,
        color,
        ...style,
      }}
      {...rest}
    >
      <span style={{ ...line }} />
      <AlchemicalSymbol name={symbol} size={26} color={color} strokeWidth={1.3} />
      <span style={{ ...line, transform: 'scaleX(-1)' }} />
    </div>
  );
}
