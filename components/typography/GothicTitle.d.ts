import React from 'react';

export interface GothicTitleProps {
  children: React.ReactNode;
  /** Type scale. @default "lg" */
  size?: 'sm' | 'lg' | 'xl';
  /** Add an antique-gold illuminated edge. @default false */
  gilt?: boolean;
  align?: 'left' | 'center' | 'right';
  /** Heading element to render. @default "h2" */
  as?: keyof JSX.IntrinsicElements;
  style?: React.CSSProperties;
}

/**
 * Blackletter page/section title in deep bordeaux with an optional gilt edge.
 * @startingPoint section="Codex" subtitle="Gothic blackletter heading" viewport="640x180"
 */
export function GothicTitle(props: GothicTitleProps): JSX.Element;
