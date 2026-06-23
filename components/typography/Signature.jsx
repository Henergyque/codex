import React from 'react';

/**
 * Signature — calligraphic flourish line, used for names and dedications at the
 * foot of a page (e.g. "Alexia & Lily").
 */
export function Signature({ children, align = 'right', size = 'lg', style, ...rest }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-script)',
        fontWeight: 700,
        color: 'var(--ink-sepia)',
        fontSize: size === 'sm' ? '2.1rem' : 'var(--fs-signature)',
        lineHeight: 1,
        textAlign: align,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
