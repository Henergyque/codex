---
name: codex-de-resurrection-design
description: Use this skill to generate well-branded interfaces and assets for the Codex de Résurrection — an interactive Renaissance alchemical grimoire (aged parchment, leather binding, gothic red-and-gold calligraphy, sepia quill body text, pen-and-ink engravings, 3D page-turn). For production or throwaway prototypes/mocks. Contains the palette, typography, fonts, alchemical iconography, ink illustrations and page components.
user-invocable: true
---

Read `readme.md` in this skill first — it holds the content voice, visual
foundations and iconography rules — then explore the other files.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets
out of `assets/illustrations/` and write static HTML that links `styles.css` (or
inline the tokens). If working on production code, copy assets and read the rules
here to design fluently in this style.

**Quick map**
- `styles.css` → links the tokens (`tokens/colors.css`, `typography.css`,
  `spacing.css`, `fonts.css`). Link this one file to inherit the whole system.
- Components live under `components/` and are bundled to
  `window.CodexDeRSurrectionDesignSystem_6d817d.<Name>` via `_ds_bundle.js`
  (`GothicTitle, DropCap, Signature, AlchemicalSymbol, RedThread, IlluminatedRule,
  Parchment, IllustrationPlate, OfferingItem, PageControls`). Each has a
  `.prompt.md` with a usage example.
- The full interactive grimoire is `ui_kits/codex/` — read it for the 3D
  page-flip pattern and how the pages are composed.
- Pen-and-ink plates and alchemical motifs are SVGs in `assets/illustrations/`.

**House rules** (see readme for detail): French copy, solemn/tender voice, no
emoji, alchemical glyphs only for iconography, hard page corners, warm
candle-cast shadows, sepia ink on aged parchment, the red thread of fate runs
through everything.

If the user invokes this skill without other guidance, ask what they want to
build, ask a few questions, then act as an expert designer who outputs HTML
artifacts **or** production code as needed.
