import React from 'react';

/**
 * GothicTitle — blackletter page/section title in deep bordeaux, with an
 * optional gilt edge. The voice of the codex's headings.
 */
export function GothicTitle({
  children,
  size = 'lg',          // 'sm' | 'lg' | 'xl'
  gilt = false,         // add antique-gold illuminated edge
  align = 'left',
  as: Tag = 'h2',
  style,
  ...rest
}) {
  const fs =
    size === 'sm' ? 'var(--fs-title-sm)' :
    size === 'xl' ? 'calc(var(--fs-title) * 1.28)' :
    'var(--fs-title)';

  return (
    <Tag
      style={{
        fontFamily: 'var(--font-gothic)',
        fontWeight: 'var(--fw-title)',
        fontSize: fs,
        lineHeight: 'var(--lh-title)',
        letterSpacing: 'var(--ls-gothic)',
        color: 'var(--title-color)',
        textAlign: align,
        margin: 0,
        textWrap: 'balance',
        textShadow: gilt
          ? '0 1px 0 var(--gold-300), 0 2px 1px rgba(74,18,18,0.35)'
          : '0 1px 0 rgba(243,227,171,0.25)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
