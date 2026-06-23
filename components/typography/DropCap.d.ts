import React from 'react';

export interface DropCapProps {
  /** A single initial letter. */
  children: React.ReactNode;
  /** Render the illuminated gold frame. @default true */
  gilt?: boolean;
  style?: React.CSSProperties;
}

/** Illuminated initial (lettrine) that floats at the start of a paragraph. */
export function DropCap(props: DropCapProps): JSX.Element;
