import React from 'react';

/**
 * DropCap — illuminated initial (lettrine enluminée). Place at the start of a
 * paragraph; pass a single letter as the child. The text flows around it.
 */
export function DropCap({ children, gilt = true, style, ...rest }) {
  return (
    <span
      style={{
        float: 'left',
        fontFamily: 'var(--font-dropcap)',
        color: 'var(--dropcap-fill)',
        fontSize: 'var(--fs-dropcap)',
        lineHeight: 0.74,
        marginRight: '0.14em',
        marginTop: '0.06em',
        marginBottom: '-0.04em',
        padding: gilt ? '0.10em 0.14em 0.04em' : 0,
        background: gilt
          ? 'linear-gradient(135deg, rgba(224,197,115,0.42), rgba(140,36,32,0.10))'
          : 'transparent',
        border: gilt ? '1.5px solid var(--gold-700)' : 'none',
        boxShadow: gilt
          ? 'inset 0 0 0 3px rgba(243,227,171,0.45), 0 1px 3px rgba(74,18,18,0.25)'
          : 'none',
        textShadow: '0 1px 0 var(--gold-300)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
