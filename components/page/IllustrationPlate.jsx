import React from 'react';

/**
 * IllustrationPlate — a framed pen-and-ink engraving with a small-caps caption,
 * in the manner of a naturalist's plate. Point `src` at one of the codex's ink
 * illustrations.
 */
export function IllustrationPlate({
  src,
  alt = '',
  caption,
  width = 200,
  frame = true,
  style,
  ...rest
}) {
  return (
    <figure
      style={{
        margin: 0,
        width,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-2)',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          padding: frame ? 'var(--space-3)' : 0,
          border: frame ? 'var(--border-frame)' : 'none',
          borderColor: 'var(--ink-sepia-soft)',
          background: frame
            ? 'linear-gradient(180deg, rgba(243,234,210,0.5), rgba(205,180,134,0.18))'
            : 'transparent',
          boxShadow: frame ? 'inset 0 0 0 1px rgba(138,106,62,0.4)' : 'none',
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ display: 'block', width: '100%', height: 'auto', mixBlendMode: 'multiply' }}
        />
      </div>
      {caption ? (
        <figcaption
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'var(--fs-caption)',
            letterSpacing: 'var(--ls-caption)',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            textAlign: 'center',
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
