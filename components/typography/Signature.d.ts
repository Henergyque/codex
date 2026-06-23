import React from 'react';

export interface SignatureProps {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  /** @default "lg" */
  size?: 'sm' | 'lg';
  style?: React.CSSProperties;
}

/** Calligraphic flourish line for names and dedications. */
export function Signature(props: SignatureProps): JSX.Element;
