import React from 'react';

export interface ParchmentProps {
  /** Which side of the spine — deepens the binding shadow. @default "right" */
  side?: 'left' | 'right';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  /** Style for the inner padded content wrapper. */
  contentStyle?: React.CSSProperties;
}

/**
 * Aged page surface: ivory-to-brown field, time stains, inner vignette and a worn edge.
 * @startingPoint section="Codex" subtitle="Aged parchment writing surface" viewport="520x640"
 */
export function Parchment(props: ParchmentProps): JSX.Element;
