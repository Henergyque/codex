import React from 'react';

/**
 * Parchment — an aged page surface: ivory-to-brown field, time stains, a soft
 * inner vignette and a darkened, irregular worn edge. Use as the writing surface
 * of a page. `side` deepens the shadow toward the central binding.
 */
export function Parchment({
  side = 'right',        // 'left' | 'right' — which side of the spine
  children,
  style,
  contentStyle,
  ...rest
}) {
  const spineShadow =
    side === 'left'
      ? 'inset -26px 0 44px -26px rgba(46,32,19,0.55)'
      : 'inset 26px 0 44px -26px rgba(46,32,19,0.55)';

  return (
    <div
      style={{
        position: 'relative',
        background:
          'radial-gradient(120% 90% at 30% 18%, var(--parchment-100) 0%, var(--parchment-200) 42%, var(--parchment-300) 100%)',
        color: 'var(--text-body)',
        boxShadow: `${spineShadow}, var(--shadow-inset-page)`,
        borderRadius: 'var(--radius-page)',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {/* time stains */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(60px 40px at 18% 82%, rgba(124,74,28,0.16), transparent 70%),' +
            'radial-gradient(90px 60px at 84% 24%, rgba(124,74,28,0.13), transparent 72%),' +
            'radial-gradient(40px 30px at 70% 88%, rgba(92,58,28,0.14), transparent 70%)',
        }}
      />
      {/* darkened worn edge */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 0 1px rgba(138,106,62,0.45), inset 0 0 30px rgba(92,58,28,0.30)',
          borderRadius: 'var(--radius-page)',
        }}
      />
      <div style={{ position: 'relative', padding: 'var(--page-margin)', ...contentStyle }}>
        {children}
      </div>
    </div>
  );
}
