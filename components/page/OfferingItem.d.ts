import React from 'react';

export interface OfferingItemProps {
  /** Path to the ingredient's ink illustration. */
  src: string;
  alt?: string;
  /** Ingredient name (handwritten). */
  name: React.ReactNode;
  /** Why it is offered (italic serif). */
  purpose?: React.ReactNode;
  /** Optional glyph element used as a bullet (e.g. <AlchemicalSymbol/>). */
  symbol?: React.ReactNode;
  style?: React.CSSProperties;
}

/** One ritual ingredient: a small ink illustration beside its name and purpose. */
export function OfferingItem(props: OfferingItemProps): JSX.Element;
