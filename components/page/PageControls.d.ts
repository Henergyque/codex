import React from 'react';

export interface PageControlsProps {
  /** Current 1-based page. @default 1 */
  page?: number;
  /** Total pages. @default 3 */
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
  style?: React.CSSProperties;
}

/** Folio indicator « ← 1 → » with prev/next arrows, disabled at the ends. */
export function PageControls(props: PageControlsProps): JSX.Element;
