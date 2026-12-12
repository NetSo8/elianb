# DESIGN.md — elianb.dev (Studio Éditorial Awwwards · Satoshi & Sculpture 3D)

> Système de design verrouillé pour **ELIAN B.** (**Elian Bourdil**).
> **Règle fondamentale :** séparer le sujet (ingénierie système, logiciels natifs et outils locaux sur-mesure) du design (studio de design industriel / galerie contemporaine — jamais un faux terminal ni un HUD).

---

## 1. Interdictions Absolues

- Zéro police monospace (`Geist Mono` bannie partout).
- Zéro préfixe/badge façon terminal (`01 //`, `[ONLINE]`, `STATUS`, `ARCH`, `LATENCY`).
- Zéro effet néon/glow, zéro carte symétrique en grille 3 colonnes enfermée dans des bordures.
- Zéro jargon (« SaaS », « harnais IA ») et zéro mention géographique dans les H1.

---

## 2. Typographie Unique : Satoshi

- **Police unique** : `Satoshi` (Fontshare — `400`, `500`, `700`, `900`) sur 100 % du site.
- **Échelle monumentale** :
  - **Hero H1** : `clamp(3.2rem, 7.5vw, 7rem)`, `font-weight: 900`, `letter-spacing: -0.04em`, `line-height: 0.96`.
  - **Titres de section (H2)** : `clamp(2.2rem, 4.5vw, 4rem)`, `font-weight: 700`, `letter-spacing: -0.035em`, `line-height: 1.04`.
  - **Corps de texte** : `1.0625rem` à `1.25rem`, `font-weight: 400`, interligne respirant (`1.65`), largeur max `56–62ch`.
  - **Chiffres** : `font-variant-numeric: tabular-nums`.

---

## 3. Palette Éditoriale de Studio (WCAG AA+)

### Mode Clair (`[data-theme="light"]` — Thème par défaut)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#F6F5F0` | Fond principal (Ivoire mat galerie) |
| `--bg-surface` | `#ECEAE2` | Surface tonale subtile |
| `--bg-surface-hover` | `#E3E0D5` | Survol subtil |
| `--text-primary` | `#111111` | Titres et encre principale (`17.4:1`) |
| `--text-secondary` | `#57554E` | Paragraphes (`7.0:1`) |
| `--text-muted` | `#747269` | Métadonnées discrètes (`4.6:1`) |
| `--border-subtle` | `#DCD9CE` | Filets horizontaux `1px` et fonds SVG (`0.05–0.08`) |
| `--cta` | `#1D4ED8` | Accent unique Bleu Outremer profond (`6.7:1` avec `#FFFFFF`) |
| `--cta-hover` | `#1E40AF` | Survol bouton |
| `--cta-text` | `#1D4ED8` | Liens actifs, micro-détails (`6.1:1` sur `#F6F5F0`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton |

### Mode Sombre (`[data-theme="dark"]` — Toggle conservé)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#0A0A0C` | Fond noir éditorial |
| `--bg-surface` | `#131317` | Surface tonale subtile |
| `--bg-surface-hover` | `#1B1B21` | Survol subtil |
| `--text-primary` | `#F4F3EE` | Titres et texte principal (`18.1:1`) |
| `--text-secondary` | `#9A9890` | Paragraphes (`7.1:1`) |
| `--text-muted` | `#74726B` | Métadonnées discrètes (`4.5:1`) |
| `--border-subtle` | `#23232A` | Filets `1px` et fonds SVG |
| `--cta` | `#4F7CFF` | Accent unique Bleu Outremer lumineux |
| `--cta-hover` | `#6B92FF` | Survol bouton |
| `--cta-text` | `#6B92FF` | Liens actifs, micro-détails (`6.4:1` sur `#0A0A0C`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton |

---

## 4. Grille Cassée, Fonds SVG, Motion & 3D

- **Grille asymétrique 12 colonnes** : décalages assumés (visuels col `1–7`, texte col `9–12` avec décalage vertical), espaces négatifs généreux (`py-32` à `py-44`).
- **Fonds SVG éditoriaux** : traits `1px` ultra-fins (`opacity: 0.06`), grandes courbes géométriques et repères architecturaux en parallaxe douce au scroll.
- **Bouton magnétique (`MagneticButton.astro`)** : suivi curseur lerp fluide, remplissage ascendant au hover, flèche dédoublée coulissante, respect strict de `prefers-reduced-motion`.
- **Chorégraphie au scroll** : révélation titres ligne par ligne (`clip-line`), rideau d'image (`clip-path: inset(100% 0 0 0)` → `inset(0)` + `scale(1.12 -> 1)`), parallaxe douce `lerp rAF`.
- **Sculpture WebGL unique dans le Hero (`HeroSculpture3D.astro`)** : forme toroïdale/ruban sculptural contemporain en verre réfractif / métal brossé (`MeshPhysicalMaterial` + éclairage studio doux), fondue sans cadre dans le canvas, réactive à la souris et au scroll (`DPR <= 2`, pause `IntersectionObserver`, `dispose()`, fallback élégant sur mobile).
