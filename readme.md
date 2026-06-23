# Codex de Résurrection — Design System

> Un grimoire alchimique interactif de la Renaissance : un grand livre ouvert,
> parchemin vieilli, reliure de cuir, calligraphie gothique rouge et or,
> illustrations à la plume, et une vraie animation de page qui se tourne en 3D.
> Atmosphère mystérieuse, solennelle et intime.

Ce système habille un objet unique — le **Codex de Résurrection**, le dernier
souhait de deux âmes, Alexia & Lily — mais ses fondations (palette, typographie,
ornements, planches gravées, composants de page) servent à composer n'importe
quelle page de grimoire, manuscrit enluminé ou objet narratif d'époque.

## Sources

Aucun codebase ni Figma n'a été fourni — ce système est créé **de toutes pièces**
à partir du brief écrit (« Codex Nicolas Flamel », grimoire alchimique du XVe–XVIe
siècle). Toutes les illustrations sont des dessins à la plume **originaux en SVG**
générés pour ce projet (voir `assets/illustrations/`). Aucune image n'a été
récupérée d'une source tierce.

---

## CONTENT FUNDAMENTALS

Le ton est **solennel, tendre et intime** — une lettre d'amour scellée pour
traverser les siècles, jamais grandiloquente.

- **Langue :** français, intégralement. Orthographe et accents soignés
  (œ, à, é, î…), apostrophes typographiques `'`, espaces insécables avant `: ; ! ?`.
- **Voix :** la première personne du pluriel des deux âmes (« nous », « notre
  résurrection ») s'adresse à un **vous** féminin et incertain (« à celles qui
  ouvrent ce livre », « si le hasard vous a menées jusqu'ici »).
- **Registre :** phrases courtes, scandées, presque liturgiques. On instruit avec
  douceur (« lisez avec lenteur »), on conditionne (« n'accomplissez le rituel que
  si le monde est encore digne d'être aimé »).
- **Casse :** titres en capitales ou en casse de titre, calligraphiés ;
  corps en casse normale. Les légendes de planches sont en **petites capitales
  espacées** (`text-transform: uppercase; letter-spacing`).
- **Pas d'emoji, jamais.** Les seuls pictogrammes sont les **symboles
  alchimiques** gravés (☿ ♄ soufre, ouroboros, soleil & lune, triangles des
  quatre éléments) — décoratifs, en marge, jamais dans le flux de lecture.
- **Exemples de voix :**
  - Titre : « À CELLES QUI OUVRENT CE LIVRE »
  - Corps : « Mais l'amour, lui, ne meurt pas. Il attend. »
  - Légende : « Gnossienne n°1 — Erik Satie »
  - Signature : *Alexia & Lily*

---

## VISUAL FOUNDATIONS

**Palette.** Ivoire vieilli → brun parchemin (`--parchment-*`), encre sépia
(`--ink-*`), cuir et pierre sombres pour le fond (`--leather-*`, `--stone-bg`),
bordeaux profond pour les titres (`--bordeaux-*`), **rouge sang** pour le fil du
destin (`--blood-red`), et **or antique** pour les rehauts (`--gold-*`). Deux
ambiances seulement : la **chambre sombre** (fond pierre + lueur de bougie) et la
**page de parchemin** (ivoire chaud, taché, vignetté).

**Typographie.**
- *Titres* — blackletter `UnifrakturCook`, bordeaux, rehauts d'or (`GothicTitle`).
- *Lettrine* — `UnifrakturMaguntia`, rouge et or enluminé (`DropCap`).
- *Corps* — écriture manuscrite penchée, lisible, `Petit Formal Script`, encre
  sépia, interligne ample (1.85).
- *Signature* — calligraphie `Tangerine`.
- *Étiquettes / repli* — sérif Renaissance `EB Garamond` (et italique pour les
  légendes en petites capitales).

**Fonds.** Jamais de dégradé « web ». Le fond est une **pierre/bois patiné** très
sombre traversé d'une **lueur de bougie** chaude (radial doux, `--glow-candle`).
Le parchemin est un radial ivoire→brun + **taches de temps** + **vignettage**
intérieur + **bord usé** assombri.

**Texture & illustration.** Toutes les illustrations sont des **gravures à la
plume** : traits fins sépia, hachures pour le volume, fond transparent, posées
sur le parchemin en `mix-blend-mode: multiply`. Style planche de naturaliste du
XVe–XVIe siècle — jamais moderne ni cartoon.

**Animation.** Douce, feutrée, solennelle. La signature : la **page qui se tourne
en 3D** (`rotateY` autour de la couture, deux faces, ombre portée et assombrissement
en milieu de course, ~1.1 s, `--ease-page`). Le **fil rouge** frémit lentement
(`--dur-thread`, 2.6 s, boucle douce). Pas de rebond, pas d'animation décorative
en boucle sur le texte.

**États.** Survol = léger agrandissement + éclaircissement (le coin de page passe
de 64 à 84 px ; les flèches passent du sépia fané au bordeaux). Pas de press
« shrink » marqué — l'objet est précieux, les gestes sont lents.

**Bordures & cadres.** Filets sépia fins (`--rule-line`) entre les strophes ;
**double-filet gravé** autour des planches (`--border-frame`) ; **filet doré**
pour les rehauts. Coins quasi droits (`--radius-page: 3px`) — seuls les fermoirs
et sceaux sont ronds.

**Ombres.** Chaudes, comme éclairées à la bougie : ombre portée du livre
(`--shadow-book`), ombre vers la **couture centrale** (spine), **vignettage**
intérieur du parchemin (`--shadow-inset-page`). Pas d'ombre bleutée ni nette.

**Layout.** Un **livre ouvert centré** dans la fenêtre, mis à l'échelle pour tenir
dans n'importe quel viewport (le livre garde une taille fixe, la scène le
letterbox). Indicateur de page fixe en haut au centre : « ← 1 → ». Reliure de
cuir débordant les pages, couture dorée pointillée, fil rouge à la couture.

---

## ICONOGRAPHY

Pas d'icônes d'interface modernes. Le vocabulaire pictographique est entièrement
**alchimique et gravé** :

- **`AlchemicalSymbol`** — glyphes dessinés en traits inline (24×24), donc toujours
  nets et jamais en « tofu » : `sun, moon, mercury, saturn, jupiter, sulphur, salt,
  fire, water, air, earth, ouroboros, serpent`. Couleur par défaut : bordeaux fané
  de marge (`--margin-symbol`) ; rehaut doré possible.
- **Planches à la plume** (`assets/illustrations/`, SVG sépia, fond transparent) :
  `durian, citron, quartz-rose, fur-lock, shrimp-pair, piano-string,
  gnossienne-staff, ouroboros, sun-moon, four-elements, volute-corner, wax-seal`.
- **Pas d'emoji. Pas d'icône PNG.** Les flèches de navigation utilisent les
  caractères `←` `→` dans la sérif.
- **Substitutions de polices à signaler** (aucun binaire fourni — voir Caveats) :
  les familles ci-dessus sont les plus proches sur Google Fonts.

---

## INDEX — manifeste du dossier

**Fondations**
- `styles.css` — point d'entrée global (uniquement des `@import`).
- `tokens/colors.css` · `typography.css` · `spacing.css` · `fonts.css` — tokens & webfonts.

**Composants** (`window.CodexDeRSurrectionDesignSystem_6d817d.<Nom>`)
- *typography/* — `GothicTitle`, `DropCap`, `Signature`
- *ornament/* — `AlchemicalSymbol`, `RedThread`, `IlluminatedRule`
- *page/* — `Parchment`, `IllustrationPlate`, `OfferingItem`, `PageControls`

**UI kit**
- `ui_kits/codex/` — **le Codex interactif** : livre ouvert, page-flip 3D, 3
  doubles-pages (`index.html`, `Codex.jsx`, `pages.jsx`).

**Spécimens** (`guidelines/*.card.html`) — cartes de l'onglet Design System :
Colors, Type, Spacing, Brand.

**Assets** — `assets/illustrations/` (12 planches & motifs à la plume).

**Skill** — `SKILL.md` (utilisable dans Claude Code).
