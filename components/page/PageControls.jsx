import React from 'react';

/**
 * PageControls — the folio indicator at the head of the codex: « ← 1 → ».
 * Arrows call onPrev / onNext; disabled at the ends.
 */
export function PageControls({
  page = 1,
  total = 3,
  onPrev,
  onNext,
  style,
  ...rest
}) {
  const atStart = page <= 1;
  const atEnd = page >= total;

  const arrow = (disabled) => ({
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--fs-symbol)',
    lineHeight: 1,
    background: 'none',
    border: 'none',
    cursor: disabled ? 'default' : 'pointer',
    color: disabled ? 'var(--text-faded)' : 'var(--bordeaux-700)',
    opacity: disabled ? 0.4 : 1,
    padding: '0 var(--space-3)',
    transition: 'color var(--dur-fade) var(--ease-soft), transform 180ms var(--ease-soft)',
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        fontFamily: 'var(--font-serif)',
        letterSpacing: 'var(--ls-caption)',
        color: 'var(--text-muted)',
        ...style,
      }}
      {...rest}
    >
      <button
        type="button"
        aria-label="Page précédente"
        style={arrow(atStart)}
        disabled={atStart}
        onClick={onPrev}
      >
        ←
      </button>
      <span style={{ fontSize: 'var(--fs-folio)', minWidth: '3.5ch', textAlign: 'center' }}>
        {page}<span style={{ opacity: 0.5 }}> / {total}</span>
      </span>
      <button
        type="button"
        aria-label="Page suivante"
        style={arrow(atEnd)}
        disabled={atEnd}
        onClick={onNext}
      >
        →
      </button>
    </div>
  );
}
