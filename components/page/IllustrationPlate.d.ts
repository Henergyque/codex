import React from 'react';

export interface IllustrationPlateProps {
  /** Path to a pen-and-ink illustration (SVG/PNG). */
  src: string;
  alt?: string;
  /** Small-caps italic caption beneath the plate. */
  caption?: React.ReactNode;
  /** Plate width in px or any CSS length. @default 200 */
  width?: number | string;
  /** Draw the double-rule engraving frame. @default true */
  frame?: boolean;
  style?: React.CSSProperties;
}

/**
 * A framed pen-and-ink engraving with a small-caps caption, like a naturalist's plate.
 * @startingPoint section="Codex" subtitle="Framed ink illustration plate" viewport="280x320"
 */
export function IllustrationPlate(props: IllustrationPlateProps): JSX.Element;
