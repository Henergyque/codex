import React from 'react';

export interface RedThreadProps {
  /** @default "horizontal" */
  orientation?: 'horizontal' | 'vertical';
  /** Line thickness in px. @default 2 */
  thickness?: number;
  /** Softly quiver + glow. @default true */
  shimmer?: boolean;
  style?: React.CSSProperties;
}

/** The fine red thread of fate that runs through the codex; can quiver softly. */
export function RedThread(props: RedThreadProps): JSX.Element;
