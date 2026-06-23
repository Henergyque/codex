import React from 'react';
import { AlchemicalGlyph } from './AlchemicalSymbol';

export interface IlluminatedRuleProps {
  /** Centered glyph. @default "sun" */
  symbol?: AlchemicalGlyph;
  color?: string;
  width?: string | number;
  style?: React.CSSProperties;
}

/** Decorative divider: two gilt hairlines flanking a centered alchemical glyph. */
export function IlluminatedRule(props: IlluminatedRuleProps): JSX.Element;
