import React from 'react';

export type AlchemicalGlyph =
  | 'sun' | 'moon' | 'mercury' | 'saturn' | 'jupiter' | 'sulphur'
  | 'salt' | 'fire' | 'water' | 'air' | 'earth' | 'ouroboros' | 'serpent';

export interface AlchemicalSymbolProps {
  /** Which glyph to draw. @default "mercury" */
  name?: AlchemicalGlyph;
  /** Pixel size (square). @default 24 */
  size?: number;
  /** Stroke color. @default "var(--margin-symbol)" */
  color?: string;
  strokeWidth?: number;
  /** Accessible label / tooltip. */
  title?: string;
  style?: React.CSSProperties;
}

/**
 * A single engraved alchemical / planetary glyph for margins, rules and seals.
 * @startingPoint section="Codex" subtitle="Engraved alchemical glyph" viewport="240x240"
 */
export function AlchemicalSymbol(props: AlchemicalSymbolProps): JSX.Element;
