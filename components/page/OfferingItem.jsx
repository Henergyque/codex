import React from 'react';

/**
 * OfferingItem — one ingredient of the ritual: a small ink illustration beside
 * its name and the reason it is offered. Rows of these compose the offerings list.
 */
export function OfferingItem({
  src,
  alt = '',
  name,
  purpose,
  symbol,           // optional AlchemicalSymbol element rendered as a bullet
  style,
  ...rest
}) {
  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-5)',
        listStyle: 'none',
        padding: 'var(--space-3) 0',
        borderBottom: '1px solid var(--rule-line)',
        ...style,
      }}
      {...rest}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: 76,
          height: 76,
          objectFit: 'contain',
          flex: 'none',
          mixBlendMode: 'multiply',
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 'var(--space-2)',
            fontFamily: 'var(--font-hand)',
            fontSize: 'var(--fs-body)',
            color: 'var(--ink-deep)',
          }}
        >
          {symbol}
          <span style={{ fontWeight: 700 }}>{name}</span>
        </div>
        {purpose ? (
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'var(--fs-body-sm)',
              color: 'var(--text-muted)',
              lineHeight: 1.5,
            }}
          >
            {purpose}
          </div>
        ) : null}
      </div>
    </li>
  );
}
