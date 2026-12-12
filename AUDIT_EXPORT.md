# AUDIT_EXPORT.md — Export complet pour audit externe (elianb)

> Généré automatiquement depuis le dépôt `elianb`. Contient le code et le wording intégraux des fichiers demandés, l'inventaire des composants 3D / Canvas et la cartographie des images.

## 1. Design System, CSS global & Configuration du site

### `DESIGN.md`

```markdown
# DESIGN.md — elianb.dev (Éditorial B2B · Light & Dark Warm Neutrals)

> Système de design verrouillé pour le site professionnel multipage **ELIAN B.** (**Elian Bourdil**).
> Direction artistique : modernité éditoriale aérée (inspiration `burn.dev`), neutres chauds organiques teintés à 3–5 % d'ambre (`45°`), double thème Clair / Sombre fluide, et bleu cobalt réservé strictement à l'interaction.

---

## 1. Identité, Positionnement & Tonalité

- **Marque courte** : `ELIAN B.`
- **Identité complète** : **Elian Bourdil** — Développeur logiciel indépendant.
- **Ancrage géographique** : Basé à **Perpignan (Pyrénées-Orientales, 66 — Occitanie)**, interventions sur site dans le 66 / Occitanie et à distance partout en France.
- **Tonalité** : Claire, rassurante, vendeuse et orientée résultats business sur les pages commerciales ; transparente et passionnée sur `/lab`.
- **Règle lexicale absolue** : 100 % constructif (productivité, fiabilité, confidentialité des données, performance). Aucune mention de cybersécurité offensive, hacking ou reverse engineering.

---

## 2. Système de Couleurs : Light & Dark + Neutres Chauds

Les neutres sont subtilement réchauffés (teinte `~45°`, complémentaire de `#225BFF`) afin d'éviter la froideur clinique des gris purs.

### Mode Clair (`[data-theme="light"]`)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#FAF9F6` | Fond principal (Pierre chaude / Albâtre) |
| `--bg-surface` | `#F2F0EB` | Surface des cartes, encarts et sections alternées |
| `--bg-surface-hover` | `#EAE7DF` | Survol doux des cartes cliquables |
| `--text-primary` | `#171614` | Titres et texte principal |
| `--text-secondary` | `#524F48` | Paragraphes et descriptions (contraste AA+ `>= 6.7:1`) |
| `--text-muted` | `#69655C` | Métadonnées, tags, légendes (contraste AA `>= 4.7:1`) |
| `--border-subtle` | `#DBD7CD` | Séparateur et bordure fine de boutons secondaires |
| `--cta` | `#225BFF` | Fond des boutons d'action principaux et onde 3D |
| `--cta-hover` | `#1A49DB` | Survol des boutons d'action |
| `--cta-text` | `#1A49DB` | Texte interactif, états `:hover`, liens actifs, `:focus-visible` (`>= 5.6:1`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton d'action |

### Mode Sombre (`[data-theme="dark"]`)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#0D0C0A` | Fond principal (Charbon chaud profond) |
| `--bg-surface` | `#161512` | Surface des cartes, encarts et sections alternées |
| `--bg-surface-hover` | `#1E1C18` | Survol doux des cartes cliquables |
| `--text-primary` | `#F5F3EE` | Titres et texte principal |
| `--text-secondary` | `#B2AEA4` | Paragraphes et descriptions (contraste AA+ `>= 7.9:1`) |
| `--text-muted` | `#8C877E` | Métadonnées, tags, légendes (contraste AA `>= 4.8:1`) |
| `--border-subtle` | `#2E2B25` | Séparateur et bordure fine de boutons secondaires |
| `--cta` | `#1E4ED8` | Fond des boutons d'action principaux et onde 3D |
| `--cta-hover` | `#225BFF` | Survol des boutons d'action |
| `--cta-text` | `#668FFF` | Texte interactif, états `:hover`, liens actifs, `:focus-visible` (`>= 5.7:1`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton d'action |

### Règle stricte d'usage du Bleu (`#225BFF` / `#1E4ED8`)
- **Exclusivement réservé aux éléments interactifs** : boutons CTA, états `:hover`, liens actifs, anneaux de `:focus-visible`, onglets actifs du simulateur et onde interactive du `<TensorCanvas />`.
- **Interdit** sur les blocs de fond décoratifs, les puces statiques, les numéros de section ou les icônes non cliquables.

---

## 3. Typographie

- **Titres & Corps (`Instrument Sans (Titres & Corps) + Geist Mono (Métriques)`)** :
  - Titres (`H1`, `H2`, `H3`) en graisse `600` / `700`, `letter-spacing: -0.025em`, interlignage équilibré (`1.1` à `1.2`).
  - Corps de texte en `400` / `500`, interligne aéré (`leading-relaxed`), largeur de lecture confortable (`max-w-2xl`).
- **Métadonnées & Index techniques (`Geist Mono`)** :
  - Utilisé avec parcimonie pour les petits labels, tags géographiques, métriques (`tabular-nums`) et paramètres techniques du Lab.

---

## 4. Espacement, Respiration & Formes

- **Zéro grille rigide enfermée dans des bordures `1px`** : suppression des bordures latérales de page et des séparateurs systématiques.
- **Respiration verticale généreuse** : `py-24` à `py-36` entre les grandes sections (`py-28 lg:py-36`), `gap-10` à `gap-16` entre les colonnes et groupes de contenu.
- **Hiérarchie par surfaces** : alternance calme entre `--bg-canvas` et `--bg-surface` plutôt que des cadres filaires.
- **Rayons adoucis** :
  - Cartes, encarts et visuels éditoriaux : `rounded-lg` (`8px`).
  - Boutons, champs de formulaire et sélecteurs : `rounded-md` (`6px`).
- **Largeur de conteneur** : `max-w-6xl` (`1152px`) centré avec marges latérales confortables (`px-6 sm:px-10`).

---

## 5. Imagerie Éditoriale & Rendu 3D Thématisé

### Série photographique cohérente (`public/images/`)
1. `service-dev.webp` : Blocs d'aluminium anodisé mat usinés avec précision sur pierre claire chaude, lumière naturelle rasante.
2. `service-ia.webp` : Prismes de verre optique réfractant un fin faisceau bleu cobalt (`#225BFF`) sur surface charbon chaud mat.
3. `service-formation.webp` : Studio minimaliste lumineux, table en chêne chaud, ordinateur noir mat, lumière méditerranéenne matinale.
4. `lab-silicon.webp` : Macro wafer de silicium sombre mat, géométrie microscopique charbon chaud et unique reflet optique `#225BFF`.
5. `about-architecture.webp` : Détail d'architecture contemporaine méditerranéenne en pierre calcaire chaude et béton lisse.

### Canvas 3D (`<TensorCanvas />`)
- Lecture dynamique du thème actif (`light` / `dark`) via les variables CSS et mise à jour en direct lors du basculement du toggle Header :
  - **Light** : voxels pierre douce sur fond `#FAF9F6`, onde interactive `#225BFF`.
  - **Dark** : voxels charbon chaud sur fond `#0D0C0A`, onde interactive `#1E4ED8`.
- Conformité stricte `elianb-procedural-3d` : `InstancedMesh` 100 % procédural, DPR `<= 2`, zéro allocation dans `requestAnimationFrame`, pause `IntersectionObserver`, `dispose()` complet et fallback SVG adaptatif sur mobile.
```

### `src/styles/global.css`

```css
@import "tailwindcss";

:root,
[data-theme="light"] {
  --bg-canvas: #FFFFFF;
  --bg-surface: #F9F9F7;
  --bg-surface-hover: #F2F2EE;
  --text-primary: #111111;
  --text-secondary: #525252;
  --text-muted: #6B6B6B;
  --border-subtle: #E5E5E0;
  --cta: #FF4D1C;
  --cta-hover: #E03D10;
  --cta-text: #D9380E;
  --cta-ink: #FFFFFF;
  --tensor-node-base: #E5E5E0;
  --tensor-node-mid: #A3A39E;
  color-scheme: light;
}

[data-theme="dark"] {
  --bg-canvas: #0B0B0B;
  --bg-surface: #121211;
  --bg-surface-hover: #1A1A18;
  --text-primary: #F5F5F3;
  --text-secondary: #A8A8A3;
  --text-muted: #7C7C76;
  --border-subtle: #262623;
  --cta: #FF5A2C;
  --cta-hover: #FF7047;
  --cta-text: #FF7852;
  --cta-ink: #FFFFFF;
  --tensor-node-base: #1E1E1B;
  --tensor-node-mid: #4A4A44;
  color-scheme: dark;
}

@theme {
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-surface-hover: var(--bg-surface-hover);
  --color-ink: var(--text-primary);
  --color-ink-secondary: var(--text-secondary);
  --color-ink-muted: var(--text-muted);
  --color-line: var(--border-subtle);
  --color-cta: var(--cta);
  --color-cta-hover: var(--cta-hover);
  --color-cta-text: var(--cta-text);
  --color-cta-ink: var(--cta-ink);

  --font-display: "Instrument Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-sans: "Instrument Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
}

/* Cross-Document View Transitions & smooth scroll uniquement hors reduced-motion */
@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }

  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 220ms;
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  html {
    scroll-behavior: smooth;
  }
}

@layer base {
  html {
    interpolate-size: allow-keywords;
    background-color: var(--bg-canvas);
    color: var(--text-primary);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
      color 240ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (prefers-reduced-motion: no-preference) {
    details::details-content {
      block-size: 0;
      opacity: 0;
      overflow: clip;
      transition:
        block-size 380ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 320ms cubic-bezier(0.16, 1, 0.3, 1),
        content-visibility 380ms allow-discrete;
    }

    details[open]::details-content {
      block-size: auto;
      opacity: 1;
    }
  }

  body {
    background-color: var(--bg-canvas);
    color: var(--text-primary);
    overflow-x: clip;
  }

  h1,
  h2,
  h3 {
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  ::selection {
    background-color: var(--cta);
    color: #FFFFFF;
  }

  :focus-visible {
    outline: 2px solid var(--cta-text);
    outline-offset: 2px;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: var(--bg-canvas);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--border-subtle);
    border-radius: 0px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--text-muted);
  }
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

.tracking-display {
  letter-spacing: -0.03em;
}

/* Surface neutre sans grain artificiel */
.grain-overlay {
  display: none;
}

/* Chorégraphie d'apparition au scroll (progressive, respecte reduced-motion) */
@media (prefers-reduced-motion: no-preference) {
  .reveal-up {
    opacity: 0;
    transform: translate3d(0, 20px, 0);
    transition:
      opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) var(--reveal-delay, 0ms),
      transform 700ms cubic-bezier(0.16, 1, 0.3, 1) var(--reveal-delay, 0ms);
  }

  .reveal-up.is-revealed {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  /* Parallaxe éditoriale plein cadre : scale(1.08 -> 1.0) à l'entrée */
  .parallax-media {
    transform: scale(1.08);
    transition: transform 1100ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .parallax-media.is-in-view {
    transform: translate3d(0, var(--py, 0px), 0) scale(1);
  }

  /* Révélation typographique par ligne masquée (Overdrive) */
  .clip-line {
    display: block;
    overflow: hidden;
    padding-bottom: 0.08em;
    margin-bottom: -0.08em;
  }

  .clip-line-inner {
    display: block;
    transform: translate3d(0, 108%, 0);
    opacity: 0;
    animation: clip-line-in 820ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
    animation-delay: var(--clip-delay, 0ms);
  }

  @keyframes clip-line-in {
    to {
      transform: translate3d(0, 0, 0);
      opacity: 1;
    }
  }
}

/* ─── MICRO-INTERACTIONS TACTILES (STRICTEMENT RÉSERVÉES AUX CIBLES CLIQUABLES) ─── */

.overdrive-card {
  position: relative;
  transition:
    background-color 200ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* Lien cinétique : contraste WCAG AA garanti en Light (#1A49DB) et Dark (#668FFF) */
.kinetic-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  transition: color 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  background-color: var(--cta-text);
  transform: scaleX(0);
  transform-origin: right center;
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.kinetic-link:hover,
.kinetic-link:focus-visible {
  color: var(--cta-text);
}

@media (prefers-reduced-motion: no-preference) {
  .kinetic-link:hover::after,
  .kinetic-link:focus-visible::after {
    transform: scaleX(1);
    transform-origin: left center;
  }

  .group:hover .kinetic-arrow,
  .kinetic-link:hover .kinetic-arrow {
    transform: translate3d(4px, 0, 0);
  }
}

.kinetic-arrow {
  display: inline-block;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    color 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.group:hover .kinetic-arrow,
.kinetic-link:hover .kinetic-arrow {
  color: var(--cta-text);
}

/* Boutons tactiles à réponse physique subtile */
.btn-tactile {
  position: relative;
  overflow: hidden;
  transition:
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 220ms cubic-bezier(0.22, 1, 0.36, 1),
    color 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .btn-tactile:hover {
    transform: translate3d(0, -1.5px, 0);
  }
}

.btn-tactile:active {
  transform: translate3d(0, 0, 0) scale(0.988);
}

/* Mouvement organique au scroll (piloté par lerp rAF, zéro saccade) */
.scroll-parallax-frame {
  overflow: hidden;
  border-radius: 12px;
}

.scroll-parallax-img {
  will-change: transform;
  transform: translate3d(0, 0, 0) scale(1.06);
}

.tensor-seamless-mask {
  -webkit-mask-image: radial-gradient(
    ellipse 86% 84% at 50% 50%,
    #000 58%,
    rgba(0, 0, 0, 0.65) 78%,
    transparent 100%
  );
  mask-image: radial-gradient(
    ellipse 86% 84% at 50% 50%,
    #000 58%,
    rgba(0, 0, 0, 0.65) 78%,
    transparent 100%
  );
}
```

### `src/config/site.ts`

```ts
/**
 * Configuration centralisée du domaine final du site.
 *
 * Pour basculer sur un nouveau domaine custom ou un déploiement GitHub Pages :
 * - Modifier SITE_URL ci-dessous (ou définir la variable d'environnement SITE_URL au build).
 * - sitemap-index.xml, robots.txt, <link rel="canonical">, og:url, og:image et JSON-LD
 *   se mettent automatiquement à jour.
 */
const rawSiteUrl =
  (typeof process !== 'undefined' && process.env?.SITE_URL) || 'https://elianb.dev';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const SITE_BASE =
  (typeof process !== 'undefined' && process.env?.SITE_BASE) || '/';
```

## 2. Layout, Header & Footer

### `src/layouts/Layout.astro`

```astro
---
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import { SITE_URL } from '../config/site';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  extraJsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

const {
  title,
  description,
  ogImage = '/images/about-architecture.webp',
  ogType = 'website',
  extraJsonLd,
  noindex = false,
} = Astro.props;

const siteUrl = Astro.site ?? new URL(SITE_URL);
const pathname = Astro.url.pathname;
const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
const canonicalUrl = new URL(normalizedPath, siteUrl).toString();
const absoluteOgImage = new URL(ogImage, siteUrl).toString();

const showBusinessSchema = normalizedPath === '/' || normalizedPath === '/contact';

const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': `${SITE_URL}/#business`,
  name: 'ELIAN B. · Elian Bourdil',
  description:
    "Développeur logiciel indépendant à Perpignan (66) : développement d'outils métier sur-mesure, automatisation IA sécurisée pour PME et formation IA en entreprise.",
  url: `${SITE_URL}/`,
  email: 'contact@elianb.dev',
  image: absoluteOgImage,
  founder: {
    '@type': 'Person',
    name: 'Elian Bourdil',
    jobTitle: 'Développeur logiciel indépendant & Consultant IA',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Perpignan',
    postalCode: '66000',
    addressRegion: 'Occitanie',
    addressCountry: 'FR',
  },
  areaServed: [
    { '@type': 'City', name: 'Perpignan' },
    { '@type': 'City', name: 'Rivesaltes' },
    { '@type': 'AdministrativeArea', name: 'Pyrénées-Orientales (66)' },
    { '@type': 'AdministrativeArea', name: 'Occitanie' },
    { '@type': 'Country', name: 'France' },
  ],
  knowsAbout: [
    'Développement logiciel sur-mesure',
    'Applications web métier',
    'Automatisation IA en entreprise',
    'Automatisation de processus PME',
    'Formation Intelligence Artificielle en entreprise',
  ],
  sameAs: [
    'https://github.com/elianb',
    'https://www.linkedin.com/in/elian-bourdil',
  ],
};

const breadcrumbLabels: Record<string, string> = {
  services: 'Services',
  'developpement-logiciel': 'Développement logiciel sur-mesure',
  'automatisation-ia-pme': 'Automatisation IA pour PME',
  'formation-ia-entreprise': 'Formation IA en entreprise',
  realisations: 'Réalisations',
  lab: 'Lab R&D',
  'a-propos': 'À propos',
  contact: 'Contact',
  'mentions-legales': 'Mentions légales',
};

const segments = normalizedPath.split('/').filter(Boolean);
const breadcrumbSchema =
  segments.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: new URL('/', siteUrl).toString(),
          },
          ...segments.map((seg, i) => {
            const href = '/' + segments.slice(0, i + 1).join('/');
            return {
              '@type': 'ListItem',
              position: i + 2,
              name: breadcrumbLabels[seg] ?? seg,
              item: new URL(href, siteUrl).toString(),
            };
          }),
        ],
      }
    : null;

const extraSchemas = extraJsonLd
  ? Array.isArray(extraJsonLd)
    ? extraJsonLd
    : [extraJsonLd]
  : [];
---

<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalUrl} />
    {noindex ? (
      <meta name="robots" content="noindex, follow" />
    ) : (
      <meta name="robots" content="index, follow" />
    )}

    <meta property="og:locale" content="fr_FR" />
    <meta property="og:type" content={ogType} />
    <meta property="og:site_name" content="ELIAN B." />
    <meta property="og:url" content={canonicalUrl} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={absoluteOgImage} />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={absoluteOgImage} />
    <meta name="theme-color" id="meta-theme-color" content="#FAF9F6" />

    <!-- Initialisation synchrone du thème (zéro flash au chargement) -->
    <script is:inline>
      (function () {
        try {
          var params = new URLSearchParams(window.location.search);
          var urlTheme = params.get('theme');
          var stored = localStorage.getItem('elianb-theme');
          var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          var theme =
            urlTheme === 'dark' || urlTheme === 'light'
              ? urlTheme
              : stored === 'dark' || stored === 'light'
                ? stored
                : systemDark
                  ? 'dark'
                  : 'light';
          document.documentElement.setAttribute('data-theme', theme);
          var meta = document.getElementById('meta-theme-color');
          if (meta) meta.setAttribute('content', theme === 'dark' ? '#0D0C0A' : '#FAF9F6');
        } catch (e) {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      })();
    </script>

    <link
      rel="icon"
      type="image/svg+xml"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23171614'/%3E%3Crect x='11' y='11' width='10' height='10' rx='2' fill='%23225BFF'/%3E%3C/svg%3E"
    />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    {
      showBusinessSchema && (
        <script
          type="application/ld+json"
          set:html={JSON.stringify(professionalServiceSchema)}
        />
      )
    }
    {
      breadcrumbSchema && (
        <script
          type="application/ld+json"
          set:html={JSON.stringify(breadcrumbSchema)}
        />
      )
    }
    {
      extraSchemas.map((schema) => (
        <script
          type="application/ld+json"
          set:html={JSON.stringify(schema)}
        />
      ))
    }
  </head>
  <body class="flex min-h-screen flex-col bg-canvas text-ink antialiased">
    <!-- Grain photographique subtil (2.5% opacité, zéro impact interaction) -->
    <div class="grain-overlay" aria-hidden="true"></div>
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-cta focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-cta-ink"
    >
      Aller au contenu principal
    </a>
    <Header />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <Footer />

    <!-- Suivi de pointeur sans layout thrashing (mesure unique sur pointerenter) -->
    <script>
      if (window.matchMedia('(hover: hover)').matches) {
        const cards = document.querySelectorAll<HTMLElement>('.overdrive-card');
        cards.forEach((card) => {
          let rect: DOMRect | null = null;
          card.addEventListener(
            'pointerenter',
            () => {
              rect = card.getBoundingClientRect();
            },
            { passive: true }
          );
          card.addEventListener(
            'pointermove',
            (e) => {
              if (!rect) return;
              card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
              card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
            },
            { passive: true }
          );
          card.addEventListener(
            'pointerleave',
            () => {
              rect = null;
            },
            { passive: true }
          );
        });
      }

      // Chorégraphie d'apparition au scroll (respect strict de prefers-reduced-motion)
      const revealEls = document.querySelectorAll<HTMLElement>('.reveal-up');
      if (revealEls.length > 0) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          revealEls.forEach((el) => el.classList.add('is-revealed'));
        } else {
          const revealObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-revealed');
                  revealObserver.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
          );
          revealEls.forEach((el) => revealObserver.observe(el));
        }
      }

      // Parallaxe fluide sur les visuels plein cadre (.parallax-media)
      const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('.parallax-media'));
      if (parallaxEls.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const activeParallax = new Set<HTMLElement>();
        const pObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const el = entry.target as HTMLElement;
              if (entry.isIntersecting) {
                el.classList.add('is-in-view');
                activeParallax.add(el);
              } else {
                activeParallax.delete(el);
              }
            });
          },
          { threshold: 0.01 }
        );
        parallaxEls.forEach((el) => pObserver.observe(el));

        let pRaf = 0;
        const updateParallax = () => {
          pRaf = 0;
          const vh = window.innerHeight || 1;
          activeParallax.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
            const py = Math.max(-36, Math.min(36, progress * -44));
            el.style.setProperty('--py', `${py.toFixed(1)}px`);
          });
        };
        window.addEventListener(
          'scroll',
          () => {
            if (activeParallax.size > 0 && !pRaf) {
              pRaf = requestAnimationFrame(updateParallax);
            }
          },
          { passive: true }
        );
      }

      // Parallaxe organique ultra-fluide au scroll (.scroll-parallax-img, lerp rAF global)
      const scrollParallaxImgs = Array.from(document.querySelectorAll<HTMLImageElement>('.scroll-parallax-img'));
      if (
        scrollParallaxImgs.length > 0 &&
        window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches
      ) {
        const items = scrollParallaxImgs
          .filter((img) => img.parentElement)
          .map((img) => ({
            img,
            frame: img.parentElement as HTMLElement,
            speed: Number(img.dataset.parallaxSpeed || 24),
            currentY: 0,
            targetY: 0,
          }));

        let lerpRaf = 0;

        const updateTargets = () => {
          const vh = window.innerHeight || 1;
          for (const item of items) {
            const rect = item.frame.getBoundingClientRect();
            const progress = ((rect.top + rect.height * 0.5) / vh) * 2 - 1;
            const clamped = Math.max(-1.2, Math.min(1.2, progress));
            item.targetY = clamped * item.speed;
          }
          if (!lerpRaf) lerpRaf = requestAnimationFrame(tick);
        };

        const tick = () => {
          let moving = false;
          for (const item of items) {
            const diff = item.targetY - item.currentY;
            if (Math.abs(diff) > 0.08) {
              item.currentY += diff * 0.1;
              item.img.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0) scale(1.08)`;
              moving = true;
            }
          }
          lerpRaf = moving ? requestAnimationFrame(tick) : 0;
        };

        window.addEventListener('scroll', updateTargets, { passive: true });
        window.addEventListener('resize', updateTargets, { passive: true });
        updateTargets();
      }
    </script>
  </body>
</html>
```

### `src/components/Header.astro`

```astro
---
const pathname = Astro.url.pathname;

const serviceLinks = [
  {
    code: '01',
    label: 'Outils métier & centralisation de données',
    short: 'Tableaux de bord, portails internes & sources unifiées',
    href: '/services/developpement-logiciel',
  },
  {
    code: '02',
    label: 'Automatisation de flux & IA pour PME',
    short: 'Collecte, tri et vérification automatique de vos dossiers',
    href: '/services/automatisation-ia-pme',
  },
  {
    code: '03',
    label: 'Formation Data & IA en entreprise',
    short: 'Ateliers pratiques à Perpignan (66) & en France',
    href: '/services/formation-ia-entreprise',
  },
];

const isServicesActive = pathname.startsWith('/services');
const isActive = (href: string) =>
  pathname === href || pathname === `${href}/`;
---

<header class="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
  <div class="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 sm:px-10 lg:px-16">
    <!-- Marque à gauche, ultra-épurée -->
    <a
      href="/"
      class="font-display text-base font-bold tracking-[0.04em] text-ink transition-colors hover:text-cta-text"
    >
      ELIAN B.
    </a>

    <!-- Navigation desktop -->
    <div id="desktop-nav-container" class="hidden items-center gap-8 md:flex">
      <nav aria-label="Navigation principale" class="flex items-center gap-8">
        <!-- Menu déroulant Services avec aria-expanded et fermeture Escape -->
        <div id="desktop-services-menu" class="group relative" data-open="false">
          <button
            type="button"
            id="desktop-services-btn"
            aria-haspopup="true"
            aria-expanded="false"
            aria-controls="desktop-services-panel"
            class:list={[
              'inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-normal transition-colors',
              isServicesActive ? 'text-ink' : 'text-ink-muted hover:text-cta-text',
            ]}
          >
            <span>Services</span>
            <svg
              viewBox="0 0 12 12"
              class="h-3 w-3 transition-transform duration-200 group-data-[open=true]:rotate-180"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <path d="M2.5 4.5L6 8L9.5 4.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div
            id="desktop-services-panel"
            aria-hidden="true"
            inert
            class="invisible absolute top-full left-0 z-50 w-84 pt-2 opacity-0 transition-all duration-150 group-data-[open=true]:visible group-data-[open=true]:opacity-100"
          >
            <div class="rounded-xl border border-line bg-canvas divide-y divide-line overflow-hidden">
              {
                serviceLinks.map((item) => (
                  <a
                    href={item.href}
                    class:list={[
                      'group/item block p-4 transition-colors hover:bg-surface',
                      isActive(item.href) ? 'bg-surface' : '',
                    ]}
                  >
                    <span
                      class:list={[
                        'block text-sm font-semibold transition-colors group-hover/item:text-cta-text',
                        isActive(item.href) ? 'text-cta-text' : 'text-ink',
                      ]}
                    >
                      {item.label}
                    </span>
                    <p class="mt-1 text-xs text-ink-secondary">
                      {item.short}
                    </p>
                  </a>
                ))
              }
            </div>
          </div>
        </div>

        <a
          href="/realisations"
          class:list={[
            'text-sm font-normal transition-colors',
            isActive('/realisations') ? 'text-ink' : 'text-ink-muted hover:text-cta-text',
          ]}
        >
          Réalisations
        </a>

        <a
          href="/a-propos"
          class:list={[
            'text-sm font-normal transition-colors',
            isActive('/a-propos') ? 'text-ink' : 'text-ink-muted hover:text-cta-text',
          ]}
        >
          À propos
        </a>

        <a
          href="/contact"
          class:list={[
            'text-sm font-normal transition-colors',
            isActive('/contact') ? 'text-ink' : 'text-ink-muted hover:text-cta-text',
          ]}
        >
          Contact
        </a>
      </nav>

      <!-- Toggle Light / Dark discret -->
      <button
        type="button"
        class="theme-toggle-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-cta-text"
        aria-label="Basculer entre le thème clair et le thème sombre"
        title="Changer de thème"
      >
          <svg
            viewBox="0 0 20 20"
            class="theme-icon-sun hidden h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="3.5" />
            <path
              d="M10 2.5V4.2M10 15.8V17.5M17.5 10H15.8M4.2 10H2.5M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3M15.3 15.3L14.1 14.1M5.9 5.9L4.7 4.7"
              stroke-linecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 20 20"
            class="theme-icon-moon h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path
              d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
      </button>
    </div>

    <!-- Navigation mobile (discrète, cibles tactiles >= 44px) -->
    <div id="mobile-nav-container" class="flex items-center gap-1 md:hidden" aria-hidden="true">
      <button
        type="button"
        class="theme-toggle-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-cta-text"
        aria-label="Basculer entre le thème clair et le thème sombre"
      >
        <svg
          viewBox="0 0 20 20"
          class="theme-icon-sun hidden h-4 w-4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="3.5" />
          <path
            d="M10 2.5V4.2M10 15.8V17.5M17.5 10H15.8M4.2 10H2.5M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3M15.3 15.3L14.1 14.1M5.9 5.9L4.7 4.7"
            stroke-linecap="round"
          />
        </svg>
        <svg
          viewBox="0 0 20 20"
          class="theme-icon-moon h-4 w-4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <path
            d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div id="mobile-nav-wrapper" class="relative">
        <button
          type="button"
          id="mobile-nav-toggle"
          aria-label="Ouvrir le menu de navigation"
          aria-expanded="false"
          aria-controls="mobile-nav-panel"
          class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-ink"
        >
          <svg id="mobile-icon-open" viewBox="0 0 18 18" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5" stroke-linecap="round" />
          </svg>
          <svg id="mobile-icon-close" viewBox="0 0 18 18" class="hidden h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" stroke-linecap="round" />
          </svg>
        </button>

        <div
          id="mobile-nav-panel"
          hidden
          inert
          aria-hidden="true"
          class="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-canvas p-3"
        ></div>

        <!-- Template inerte : zéro lien dupliqué dans le DOM tant que le menu mobile n'est pas ouvert -->
        <template id="mobile-nav-template">
          <nav aria-label="Navigation mobile">
            <p class="px-2.5 pb-1.5 font-mono text-xs tracking-[0.06em] text-ink-muted">
              Services
            </p>
            <div class="divide-y divide-line">
              {
                serviceLinks.map((item) => (
                  <a
                    href={item.href}
                    class="block px-2.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-cta-text"
                  >
                    {item.label}
                  </a>
                ))
              }
            </div>
            <div class="mt-2 flex flex-col border-t border-line pt-2 text-sm">
              <a href="/realisations" class="px-2.5 py-2.5 text-ink-secondary hover:bg-surface hover:text-cta-text">
                Réalisations
              </a>
              <a href="/a-propos" class="px-2.5 py-2.5 text-ink-secondary hover:bg-surface hover:text-cta-text">
                À propos
              </a>
              <a href="/contact" class="px-2.5 py-2.5 font-semibold text-cta-text hover:bg-surface">
                Discuter d'un projet →
              </a>
            </div>
          </nav>
        </template>
      </div>
    </div>
  </div>
</header>

<script>
  function syncThemeIcons(theme: string) {
    document.querySelectorAll('.theme-icon-sun').forEach((el) => {
      el.classList.toggle('hidden', theme !== 'dark');
    });
    document.querySelectorAll('.theme-icon-moon').forEach((el) => {
      el.classList.toggle('hidden', theme === 'dark');
    });
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0D0C0A' : '#FAF9F6');
  }

  function applyTheme(theme: 'light' | 'dark') {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('elianb-theme', theme);
    } catch {}
    syncThemeIcons(theme);
    window.dispatchEvent(new CustomEvent('elianb-theme-change', { detail: { theme } }));
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  syncThemeIcons(initialTheme);

  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try {
      if (!localStorage.getItem('elianb-theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    } catch {}
  });

  // Accessibilité clavier & fermeture Escape / clic extérieur des menus
  const servicesMenu = document.getElementById('desktop-services-menu');
  const servicesBtn = document.getElementById('desktop-services-btn');
  const servicesPanel = document.getElementById('desktop-services-panel') as HTMLElement | null;
  const mobileWrapper = document.getElementById('mobile-nav-wrapper');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobilePanel = document.getElementById('mobile-nav-panel') as HTMLElement | null;
  const mobileTemplate = document.getElementById('mobile-nav-template') as HTMLTemplateElement | null;
  const mobileIconOpen = document.getElementById('mobile-icon-open');
  const mobileIconClose = document.getElementById('mobile-icon-close');
  const desktopNavContainer = document.getElementById('desktop-nav-container') as HTMLElement | null;
  const mobileNavContainer = document.getElementById('mobile-nav-container') as HTMLElement | null;

  let isMobileOpen = false;

  const setMobileMenuOpen = (open: boolean) => {
    if (!mobileToggle || !mobilePanel) return;
    isMobileOpen = open;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation');
    mobileIconOpen?.classList.toggle('hidden', open);
    mobileIconClose?.classList.toggle('hidden', !open);

    if (open) {
      if (mobilePanel.childElementCount === 0 && mobileTemplate) {
        mobilePanel.appendChild(mobileTemplate.content.cloneNode(true));
      }
      mobilePanel.hidden = false;
      mobilePanel.inert = false;
      mobilePanel.setAttribute('aria-hidden', 'false');
    } else {
      mobilePanel.hidden = true;
      mobilePanel.inert = true;
      mobilePanel.setAttribute('aria-hidden', 'true');
      mobilePanel.replaceChildren();
    }
  };

  mobileToggle?.addEventListener('click', () => setMobileMenuOpen(!isMobileOpen));

  const syncNavAria = (isDesktop: boolean) => {
    if (desktopNavContainer) {
      desktopNavContainer.setAttribute('aria-hidden', String(!isDesktop));
      desktopNavContainer.inert = !isDesktop;
    }
    if (mobileNavContainer) {
      mobileNavContainer.setAttribute('aria-hidden', String(isDesktop));
      mobileNavContainer.inert = isDesktop;
    }
    if (isDesktop && isMobileOpen) setMobileMenuOpen(false);
  };

  const mdQuery = window.matchMedia('(min-width: 768px)');
  syncNavAria(mdQuery.matches);
  mdQuery.addEventListener('change', (e) => syncNavAria(e.matches));

  const setServicesMenuOpen = (open: boolean) => {
    if (!servicesMenu || !servicesBtn) return;
    servicesMenu.dataset.open = String(open);
    servicesBtn.setAttribute('aria-expanded', String(open));
    if (servicesPanel) {
      servicesPanel.setAttribute('aria-hidden', String(!open));
      servicesPanel.inert = !open;
    }
  };

  if (servicesMenu && servicesBtn) {
    servicesMenu.addEventListener('mouseenter', () => setServicesMenuOpen(true));
    servicesMenu.addEventListener('mouseleave', () => setServicesMenuOpen(false));
    servicesBtn.addEventListener('click', () => {
      const isOpen = servicesMenu.dataset.open === 'true';
      setServicesMenuOpen(!isOpen);
    });
    servicesMenu.addEventListener('focusout', (e) => {
      if (!servicesMenu.contains(e.relatedTarget as Node | null)) {
        setServicesMenuOpen(false);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isMobileOpen) {
        setMobileMenuOpen(false);
        mobileToggle?.focus();
      }
      if (servicesMenu && servicesBtn && servicesMenu.dataset.open === 'true') {
        setServicesMenuOpen(false);
        servicesBtn.focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (isMobileOpen && mobileWrapper && !mobileWrapper.contains(e.target as Node)) {
      setMobileMenuOpen(false);
    }
    if (servicesMenu && servicesMenu.dataset.open === 'true' && !servicesMenu.contains(e.target as Node)) {
      setServicesMenuOpen(false);
    }
  });
</script>
```

### `src/components/Footer.astro`

```astro
---
const year = new Date().getFullYear();
---

<footer class="border-t border-line bg-surface">
  <div class="mx-auto max-w-[90rem] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
    <div class="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
      <!-- Colonne identité & ancrage géographique -->
      <div class="md:col-span-5">
        <a
          href="/"
          class="font-display text-base font-bold tracking-[0.04em] text-ink transition-colors hover:text-cta-text"
        >
          ELIAN B.
        </a>
        <p class="mt-5 max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
          Elian Bourdil, consultant indépendant en ingénierie de données &amp; outils métier. Données fiables, automatisation pragmatique et formation d'équipes.
        </p>
        <p class="mt-6 font-mono text-xs text-ink-muted">
          Perpignan (66) · Occitanie &amp; France entière
        </p>
      </div>

      <!-- Colonne Services -->
      <div class="md:col-span-4">
        <p class="font-mono text-xs font-medium tracking-[0.04em] text-ink-muted">
          Services entreprise
        </p>
        <ul class="mt-5 space-y-3 text-sm">
          <li>
            <a
              href="/services/developpement-logiciel"
              class="text-ink-secondary transition-colors hover:text-cta-text"
            >
              Développement logiciel sur-mesure
            </a>
          </li>
          <li>
            <a
              href="/services/automatisation-ia-pme"
              class="text-ink-secondary transition-colors hover:text-cta-text"
            >
              Automatisation IA pour PME
            </a>
          </li>
          <li>
            <a
              href="/services/formation-ia-entreprise"
              class="text-ink-secondary transition-colors hover:text-cta-text"
            >
              Formation IA en entreprise (66 &amp; France)
            </a>
          </li>
        </ul>
      </div>

      <!-- Colonne Navigation & Contact direct -->
      <div class="md:col-span-3">
        <p class="font-mono text-xs font-medium tracking-[0.04em] text-ink-muted">
          Navigation &amp; contact
        </p>
        <ul class="mt-5 space-y-3 text-sm">
          <li>
            <a href="/" class="text-ink-secondary transition-colors hover:text-cta-text">Accueil</a>
          </li>
          <li>
            <a href="/realisations" class="text-ink-secondary transition-colors hover:text-cta-text">Réalisations</a>
          </li>
          <li>
            <a href="/lab" class="text-ink-secondary transition-colors hover:text-cta-text">Lab &amp; Veille R&amp;D</a>
          </li>
          <li>
            <a href="/a-propos" class="text-ink-secondary transition-colors hover:text-cta-text">À propos</a>
          </li>
          <li>
            <a href="/contact" class="text-ink-secondary transition-colors hover:text-cta-text">Contact &amp; Devis</a>
          </li>
        </ul>

        <div class="mt-6 pt-2 text-sm">
          <a
            href="mailto:contact@elianb.dev"
            class="font-mono text-xs font-medium text-ink transition-colors hover:text-cta-text"
          >
            contact@elianb.dev
          </a>
          <div class="mt-3 flex items-center gap-5 font-mono text-xs text-ink-secondary">
            <a
              href="https://github.com/elianb"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-cta-text"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/elian-bourdil"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-cta-text"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Barre légale inférieure -->
    <div class="mt-20 flex flex-col justify-between gap-4 border-t border-line pt-8 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span class="tabular-nums">© {year} Elian Bourdil (ELIAN B.)</span>
        <span>·</span>
        <a href="/mentions-legales" class="text-ink-secondary transition-colors hover:text-cta-text">
          Mentions légales &amp; Confidentialité
        </a>
      </div>
      <span>Zéro cookie publicitaire · Code 100 % propriétaire</span>
    </div>
  </div>
</footer>
```

## 3. Pages du site (`src/pages/`)

### `src/pages/a-propos.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import { SITE_URL } from '../config/site';

const values = [
  {
    title: 'Parler vrai et chiffrer clairement',
    body: "Pas de promesses magiques ni de jargon pour gonfler un devis. Si votre problème se résout en trois jours avec une automatisation simple plutôt qu'avec une usine à gaz, je vous le dis dès le premier rendez-vous.",
  },
  {
    title: 'Construire du logiciel propre et durable',
    body: "Un outil d'entreprise est un investissement sur plusieurs années. J'écris un code ordonné, rapide, économe en ressources et documenté, simple à faire évoluer dans le temps.",
  },
  {
    title: 'Respecter la confidentialité de vos données',
    body: "Qu'il s'agisse d'un logiciel métier ou d'une intégration IA, vos fichiers clients et votre savoir-faire restent sous votre contrôle, hébergés proprement et protégés par défaut.",
  },
];

const comparisons = [
  {
    criterion: 'Interlocuteur au quotidien',
    agency: 'Commercial, puis chef de projet, puis développeurs qui tournent.',
    indep: 'Vous échangez en direct avec la personne qui conçoit, code et livre votre outil.',
  },
  {
    criterion: 'Utilisation de votre budget',
    agency: 'Une part importante finance la structure et les strates de gestion.',
    indep: '100 % de votre investissement part dans l’analyse et la réalisation.',
  },
  {
    criterion: 'Réactivité & ajustements',
    agency: 'Tickets, comités et délais administratifs au moindre changement.',
    indep: 'Circuit court immédiat : un appel ou un message suffit pour arbitrer et avancer.',
  },
  {
    criterion: 'Choix technologiques',
    agency: 'Tendance à vendre la solution la plus lourde ou des licences partenaires.',
    indep: 'Conseil neutre : l’outil le plus simple, durable et rentable pour votre métier.',
  },
];
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/a-propos#person`,
  name: 'Elian Bourdil',
  jobTitle: 'Développeur logiciel indépendant & Consultant IA',
  url: `${SITE_URL}/a-propos`,
  email: 'contact@elianb.dev',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Perpignan',
    postalCode: '66000',
    addressRegion: 'Occitanie',
    addressCountry: 'FR',
  },
  sameAs: [
    'https://github.com/elianb',
    'https://www.linkedin.com/in/elian-bourdil',
  ],
};
---

<Layout
  title="À propos · Elian Bourdil, Développeur Perpignan | ELIAN B."
  description="Découvrez le parcours et l'approche d'Elian Bourdil, développeur logiciel indépendant basé à Perpignan (Pyrénées-Orientales, 66) : pragmatisme, transparence et outils durables."
  extraJsonLd={personSchema}
  ogImage="/images/about-architecture.webp"
>
  <!-- EN-TÊTE À PROPOS ÉDITORIAL -->
  <section class="pt-20 pb-14 sm:pt-28 sm:pb-20">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h1 class="font-display text-[clamp(2.75rem,5.5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
            L’exigence technique au service de la simplicité quotidienne.
          </h1>
        </div>
        <div class="max-w-[54ch] space-y-5 text-lg leading-relaxed text-ink-secondary lg:col-span-5 lg:col-start-8 lg:self-end">
          <p>
            Je m'appelle <strong class="font-semibold text-ink">Elian Bourdil</strong>, consultant indépendant en ingénierie de données et outils métier installé à <strong class="font-semibold text-ink">Perpignan (66)</strong>. J'accompagne les dirigeants de PME et responsables opérationnels qui veulent fiabiliser leurs données et moderniser leurs outils sans s'enfermer dans la complexité.
          </p>
          <p>
            La technologie évolue vite, mais sur le terrain les besoins fondamentaux restent les mêmes : gagner du temps, éviter les erreurs coûteuses, maîtriser ses coûts fixes et garder le contrôle sur ses données.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- PORTRAIT PRO & PARCOURS TERRAIN -->
  <section class="pb-20 sm:pb-24">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-center gap-10 bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:gap-16">
        <!-- Emplacement dédié portrait pro : déposer la photo dans public/images/elian-bourdil.webp -->
        <div class="lg:col-span-4">
          <div class="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden border border-line/60 bg-canvas p-8 text-center">
            <img
              src="/images/elian-bourdil.webp"
              alt="Elian Bourdil, développeur logiciel indépendant à Perpignan"
              width="800"
              height="1000"
              loading="eager"
              decoding="async"
              onerror="this.classList.add('hidden')"
              class="absolute inset-0 z-10 h-full w-full object-cover"
            />
            <svg
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
              class="h-20 w-20 text-line"
            >
              <circle cx="60" cy="44" r="20" stroke="currentColor" stroke-width="1.5" />
              <path d="M24 102C24 82 40 70 60 70C80 70 96 82 96 102" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
            <p class="mt-5 font-display text-base font-semibold text-ink">Elian Bourdil</p>
            <p class="mt-1 font-mono text-xs text-ink-muted">Perpignan (66) · Indépendant</p>
          </div>
        </div>

        <div class="lg:col-span-8">
          <p class="font-mono text-xs tracking-[0.06em] text-ink-muted">PARCOURS TERRAIN &amp; APPROCHE PRAGMATIQUE</p>
          <h2 class="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
            Un profil technique qui parle le langage de votre activité.
          </h2>
          <p class="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
            Avant d'écrire la moindre ligne de code, je prends le temps d'observer comment travaillent réellement vos équipes : vos devis, vos relances, vos fichiers Excel et vos contraintes terrain. Mon rôle n'est pas de vous vendre une technologie à la mode, mais de livrer un outil fiable qui vous fait gagner du temps dès la première semaine.
          </p>
          <p class="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
            En parallèle de mes missions en entreprise, je teste en continu de nouvelles méthodes de traitement de données et d'IA dans mon <a href="/lab" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">Lab R&amp;D</a> afin de ne recommander à mes clients que des solutions éprouvées et durables.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- VALEURS & ENGAGEMENTS (COLONNE GAUCHE STICKY PENDANT QUE LA DROITE DÉFILE) -->
  <section class="border-t border-line bg-surface py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-4">
          <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Trois engagements sur chaque mission.
          </h2>
          <div class="scroll-parallax-frame mt-10 aspect-[16/10] bg-canvas">
            <img
              src="/images/editorial-studio-arch.jpg"
              alt="Arche architecturale en travertin chaud et lumière dorée matinale dans un studio minimaliste méditerranéen"
              width="1376"
              height="768"
              loading="lazy"
              decoding="async"
              data-parallax-speed="24"
              class="scroll-parallax-img h-full w-full object-cover"
            />
          </div>
        </div>

        <div class="space-y-16 lg:col-span-7 lg:col-start-6">
          {
            values.map((v) => (
              <article class="reveal-up">
                <h3 class="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {v.title}
                </h3>
                <p class="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-secondary">
                  {v.body}
                </p>
              </article>
            ))
          }
        </div>
      </div>
    </div>
  </section>

  <!-- INDÉPENDANT VS AGENCE (COLONNE GAUCHE STICKY) -->
  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-4">
          <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Pourquoi un indépendant plutôt qu’une agence ?
          </h2>
        </div>

        <div class="space-y-14 lg:col-span-7 lg:col-start-6">
          {
            comparisons.map((row) => (
              <div class="reveal-up">
                <h3 class="font-display text-xl font-semibold text-ink">
                  {row.criterion}
                </h3>
                <div class="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span class="block font-mono text-xs text-ink-muted">Agence classique</span>
                    <p class="mt-2 max-w-[34ch] text-base leading-relaxed text-ink-secondary">{row.agency}</p>
                  </div>
                  <div>
                    <span class="block font-mono text-xs text-cta-text">Avec ELIAN B.</span>
                    <p class="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">{row.indep}</p>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  </section>

  <!-- CTA BAS DE PAGE -->
  <section class="py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
      <div class="reveal-up grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7">
          <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Faisons connaissance autour de votre projet.
          </h2>
          <p class="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-secondary">
            Autour d'un café à Perpignan ou lors d'un appel vidéo de 30 minutes, sans engagement.
          </p>
        </div>
        <div class="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
          <a
            href="/contact"
            class="btn-tactile inline-flex items-center justify-center rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            Prendre contact →
          </a>
          <a
            href="/lab"
            class="btn-tactile inline-flex items-center justify-center rounded-lg bg-surface px-6 py-4 text-sm font-medium text-ink hover:bg-surface-hover hover:text-cta-text"
          >
            Découvrir mon Lab R&amp;D
          </a>
        </div>
      </div>
    </div>
  </section>
</Layout>
```

### `src/pages/contact.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import ContactMeshCanvas from '../components/ContactMeshCanvas.astro';

// Lien de réservation directe (Cal.com / Calendly) à renseigner :
const CAL_BOOKING_URL = 'https://cal.com/elianb/audit-30min';

const nextSteps = [
  {
    step: '01',
    title: 'Réponse personnelle sous 24h ouvrées',
    body: "Pas de commercial ni d'intermédiaire : je lis et réponds personnellement à chaque message.",
  },
  {
    step: '02',
    title: 'Échange direct de 30 minutes (offert)',
    body: "Dans vos locaux à Perpignan (66) ou en visio, on passe en revue vos outils et vos vrais points de friction.",
  },
  {
    step: '03',
    title: 'Proposition claire & budget ferme',
    body: "Vous repartez sous 48h avec un plan concret, un délai réaliste et un forfait transparent.",
  },
];
---

<Layout
  title="Contact & Audit gratuit · Développeur & IA Perpignan | Elian Bourdil"
  description="Réservez un audit gratuit de 30 min ou contactez directement Elian Bourdil (Perpignan 66 & France) pour un logiciel sur-mesure, une automatisation IA PME ou une formation."
>
  <!-- 1. HERO ÉDITORIAL CINÉTIQUE — ZÉRO FORMULAIRE, ZÉRO BACKEND -->
  <section class="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <nav aria-label="Fil d'Ariane" class="font-mono text-xs text-ink-muted">
        <a href="/" class="transition-colors hover:text-cta-text">Accueil</a>
        <span class="mx-2">/</span>
        <span class="text-ink">Contact</span>
      </nav>

      <!-- Titre monumental + disponibilité -->
      <div class="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <h1 class="font-display text-[clamp(2.75rem,6vw,5.25rem)] font-bold leading-[1.01] tracking-[-0.04em] text-ink">
            <span class="clip-line"><span class="clip-line-inner" style="--clip-delay: 0ms">Une ligne directe,</span></span>
            <span class="clip-line"><span class="clip-line-inner" style="--clip-delay: 110ms">zéro intermédiaire.</span></span>
          </h1>
        </div>
        <div class="lg:col-span-4 lg:text-right">
          <p class="inline-flex items-center gap-2.5 bg-surface px-4 py-2 font-mono text-xs text-ink">
            <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            <span>Disponible · Perpignan (66) &amp; France</span>
          </p>
        </div>
      </div>

      <!-- EMAIL MONUMENTAL MAGNÉTIQUE -->
      <div class="mt-14 border-y border-line py-10 sm:mt-16 sm:py-14">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div class="min-w-0">
            <p class="font-mono text-xs tracking-[0.06em] text-ink-muted">
              CLIQUER POUR COPIER L'ADRESSE DIRECTE
            </p>
            <button
              type="button"
              id="magnetic-email-btn"
              data-email="contact@elianb.dev"
              aria-label="Copier l'adresse email contact@elianb.dev"
              class="group relative mt-3 block max-w-full cursor-pointer text-left font-display text-[clamp(1.85rem,6.8vw,6.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink transition-colors duration-300 hover:text-cta-text"
            >
              <span
                id="magnetic-email-text"
                class="inline-block will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                contact@elianb.dev
              </span>
              <span
                class="mt-2 block h-[2px] w-full origin-left scale-x-0 bg-cta transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                aria-hidden="true"
              ></span>
            </button>
          </div>

          <div class="shrink-0 lg:pb-3 lg:text-right">
            <p
              id="email-copy-feedback"
              role="status"
              aria-live="polite"
              class="min-h-5 font-mono text-xs font-medium text-cta-text"
            ></p>
            <p class="mt-1 font-mono text-xs text-ink-muted">
              Réponse personnelle écrite &lt; 24h ouvrées
            </p>
          </div>
        </div>
      </div>

      <!-- RÉSERVATION DIRECTE 30 MIN -->
      <div
        id="reserver"
        class="relative mt-14 overflow-hidden bg-surface p-8 scroll-mt-24 sm:p-12 lg:mt-16"
      >
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          class="pointer-events-none absolute -right-8 -top-8 h-44 w-72 text-line opacity-45"
        >
          <circle cx="210" cy="40" r="95" stroke="currentColor" stroke-width="1" />
          <circle cx="210" cy="40" r="58" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6" />
        </svg>

        <div class="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="font-mono text-xs tracking-[0.06em] text-ink-muted">
              AGENDA DIRECT · OFFERT
            </p>
            <h2 class="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
              Réserver un audit gratuit (30 min).
            </h2>
            <p class="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
              Vous préférez en parler de vive voix ? Choisissez directement un créneau en visioconférence ou dans vos bureaux à Perpignan (66) pour faire un diagnostic honnête de vos gains de temps.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-tactile inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-cta px-8 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover lg:w-auto"
            >
              <span>Choisir un créneau (30 min)</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="mailto:contact@elianb.dev"
              class="btn-tactile inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-canvas px-7 py-3.5 text-sm font-medium text-ink hover:text-cta-text lg:w-auto"
            >
              <span>Écrire par email</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. BANDEAU 3D RÉACTIF FULL-BLEED -->
  <ContactMeshCanvas />

  <!-- 3. SUITE DE L'ÉCHANGE (ÉDITORIAL ASYMÉTRIQUE) -->
  <section class="py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div class="reveal-up lg:col-span-5">
          <p class="font-mono text-xs tracking-[0.06em] text-ink-muted">LA SUITE EN 3 TEMPS</p>
          <h2 class="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Simple, rapide et sans blabla commercial.
          </h2>
          <p class="mt-5 max-w-[44ch] text-base leading-relaxed text-ink-secondary">
            Basé à Perpignan (Polygone Nord, Saint-Charles, Tecnosud, Rivesaltes, 66), j'interviens sur site en Occitanie et à distance partout en France.
          </p>
        </div>

        <ol class="space-y-6 lg:col-span-7">
          {
            nextSteps.map((s, idx) => (
              <li
                class="reveal-up flex items-start gap-6 bg-surface p-6 sm:p-7"
                style={`--reveal-delay: ${idx * 80}ms`}
              >
                <span class="font-mono text-xs font-medium text-ink-muted">{s.step}</span>
                <div>
                  <h3 class="font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-ink-secondary">{s.body}</p>
                </div>
              </li>
            ))
          }
        </ol>
      </div>
    </div>
  </section>
</Layout>

<script>
  const emailBtn = document.getElementById('magnetic-email-btn');
  const emailText = document.getElementById('magnetic-email-text');
  const copyFeedback = document.getElementById('email-copy-feedback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (emailBtn && emailText && !reducedMotion) {
    emailBtn.addEventListener('mousemove', (e) => {
      const rect = emailBtn.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      emailText.style.transform = `translate3d(${(relX * 14).toFixed(1)}px, ${(relY * 8).toFixed(1)}px, 0)`;
    });
    emailBtn.addEventListener('mouseleave', () => {
      emailText.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', async () => {
      const email = emailBtn.getAttribute('data-email') || 'contact@elianb.dev';
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) copyFeedback.textContent = 'Copié dans le presse-papiers ✓';
        setTimeout(() => {
          if (copyFeedback) copyFeedback.textContent = '';
        }, 3000);
      } catch {
        if (copyFeedback) copyFeedback.textContent = email;
      }
    });
  }
</script>
```

### `src/pages/index.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import DenseMeshCanvas from '../components/DenseMeshCanvas.astro';
import HarnessPipeline from '../components/HarnessPipeline.astro';
import VectorFieldCanvas from '../components/VectorFieldCanvas.astro';
import RoiComparator from '../components/RoiComparator.astro';

const services = [
  {
    id: 'dev' as const,
    title: 'Outils métier & centralisation de données',
    href: '/services/developpement-logiciel',
    image: '/images/editorial-dev.jpg',
    imageAlt: 'Sculpture architecturale brutaliste en béton brut sous lumière matinale',
    cadence: 'V1 livrée en 3 à 6 semaines',
    price: 'À partir de 3 500 € HT',
    description:
      "Tableaux de bord de pilotage, portails internes et connexion de vos sources de données. Fini les fichiers Excel éparpillés : vos données sont fiables, à jour et 100 % à vous.",
    layout: 'left-wide' as const,
  },
  {
    id: 'ia' as const,
    title: 'Automatisation de flux de données & IA',
    href: '/services/automatisation-ia-pme',
    image: '/images/editorial-ia.jpg',
    imageAlt: 'Monolithes brutalistes séparés par un fin faisceau bleu encre',
    cadence: 'Prototype sur vos dossiers en 1 à 2 semaines',
    price: 'À partir de 1 500 € HT',
    description:
      "Collecte, tri, extraction et vérification automatique de vos documents (devis, factures, emails) vers vos outils de gestion, avec contrôle strict de la confidentialité.",
    layout: 'right-offset' as const,
  },
  {
    id: 'formation' as const,
    title: 'Formation Data & IA en entreprise',
    href: '/services/formation-ia-entreprise',
    image: '/images/editorial-formation.jpg',
    imageAlt: 'Volumes architecturaux brutalistes en pierre claire et ombres géométriques',
    cadence: '½ journée à 2 jours · Perpignan 66 & France',
    price: 'À partir de 900 € HT / ½ journée',
    description:
      "Ateliers pratiques sur vos vrais dossiers (administratif, commercial, gestion) pour apprendre à exploiter vos données et l'IA en toute sécurité dès le lendemain.",
    layout: 'left-offset' as const,
  },
];

const methodSteps = [
  {
    title: 'Premier échange offert & cadrage forfaitaire',
    body: "On analyse vos tâches répétitives et vos outils actuels. Vous recevez un périmètre clair et un budget ferme avant de démarrer.",
    delay: '0ms',
  },
  {
    title: 'Avancement itératif avec démonstrations régulières',
    body: "Vous testez rapidement une première version fonctionnelle sur vos vrais cas métier et on ajuste en direct selon les retours de votre équipe.",
    delay: '120ms',
  },
  {
    title: 'Déploiement, prise en main équipe et transfert complet du code',
    body: "Hébergement sécurisé à votre nom, documentation pratique, formation des utilisateurs et cession intégrale du code source.",
    delay: '240ms',
  },
];
---

<Layout
  title="Développeur logiciel & IA à Perpignan (66) | Elian Bourdil"
  description="Elian Bourdil, développeur logiciel indépendant à Perpignan (66). Création d'outils métier sur-mesure, intégration IA fiable (harnais IA) et formation IA pratique pour PME en France."
  ogImage="/images/service-dev.webp"
>
  <!-- 1. HERO FULL-BLEED (100vw × 100svh) — MAILLAGE WIREFRAME HAUTE DENSITÉ + TEXTE ANCRÉ EN BAS À GAUCHE -->
  <section class="relative flex min-h-[calc(100svh-4rem)] w-full items-end overflow-hidden pb-16 pt-24 sm:pb-24 lg:pb-28">
    <DenseMeshCanvas />

    <!-- Dégradé directionnel doux garantissant une lecture 100 % calme sur la zone bas-gauche -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-canvas via-canvas/85 to-transparent"
      aria-hidden="true"
    ></div>

    <div class="relative z-10 mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="max-w-2xl">
        <h1 class="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
          <span class="clip-line"><span class="clip-line-inner" style="--clip-delay: 0ms">Ingénierie de données,{' '}</span></span>
          <span class="clip-line"><span class="clip-line-inner" style="--clip-delay: 110ms">outils métier &amp; automatisation{' '}</span></span>
          <span class="clip-line"><span class="clip-line-inner" style="--clip-delay: 220ms">pour PME à Perpignan (66).</span></span>
        </h1>

        <p class="mt-7 max-w-[52ch] text-lg leading-relaxed text-ink-secondary">
          J'aide les entreprises à Perpignan et partout en France à structurer leurs données, remplacer leurs tableurs fragiles et automatiser leurs flux de travail, en direct et sans&nbsp;intermédiaire.
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-6">
          <a
            href="/contact#reserver"
            class="btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            <span>Réserver un audit gratuit (30 min)</span>
            <span class="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
          <a
            href="#services"
            class="kinetic-link text-sm font-medium text-ink-secondary"
          >
            <span>Voir les services</span>
          </a>
        </div>

        <p class="mt-10 font-mono text-xs tabular-nums text-ink-muted">
          Interlocuteur direct · Code 100 % propriétaire · Réponse écrite &lt; 24h
        </p>
      </div>
    </div>
  </section>

  <!-- 2. PIPELINE HARNAIS IA (COLONNE GAUCHE STICKY PENDANT QUE LA DROITE DÉFILE) -->
  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-4">
          <h2 class="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Comment vos données brutes deviennent des décisions fiables.
          </h2>
          <p class="mt-6 max-w-[38ch] text-lg leading-relaxed text-ink-secondary">
            Vos informations sont collectées, vérifiées et structurées automatiquement selon vos règles métier. Aucune ressaisie manuelle, aucune improvisation.
          </p>
        </div>

        <div class="reveal-up lg:col-span-7 lg:col-start-6" style="--reveal-delay: 100ms">
          <HarnessPipeline />
        </div>
      </div>
    </div>
  </section>

  <!-- 3. INTERLUDE FULL-ART #1 (100vw × 45vh, ZÉRO TEXTE, CHAMP DE 3 000 AIGUILLES 3D) -->
  <VectorFieldCanvas />

  <!-- 4. SERVICES (MISE EN PAGE ÉDITORIALE ASYMÉTRIQUE CASSANT LA GRILLE + VISUELS ORGANIQUES PARALLAXE) -->
  <section id="services" class="scroll-mt-20 border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="reveal-up max-w-[65ch]">
        <h2 class="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
          Trois interventions ciblées, chiffrées au forfait.
        </h2>
        <p class="mt-5 text-lg leading-relaxed text-ink-secondary">
          Chaque mission vise un gain de temps mesurable pour vos équipes, sans abonnement logiciel caché.
        </p>
      </div>

      <div id="services-list" class="mt-20 space-y-28 lg:mt-28 lg:space-y-40">
        {
          services.map((service, idx) => (
            <a
              href={service.href}
              class="service-row reveal-up group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              style={`--reveal-delay: ${idx * 80}ms`}
            >
              {service.layout === 'right-offset' ? (
                <>
                  <div class="scroll-parallax-frame aspect-[16/10] bg-surface lg:col-span-7 lg:col-start-1">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="1376"
                      height="768"
                      loading="lazy"
                      decoding="async"
                      data-parallax-speed="28"
                      class="scroll-parallax-img h-full w-full object-cover"
                    />
                  </div>
                  <div class="lg:col-span-4 lg:col-start-9">
                    <h3 class="font-display text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-cta-text sm:text-3xl">
                      {service.title}
                    </h3>
                    <p class="mt-3 font-mono text-xs tabular-nums text-ink-muted">
                      {service.price} · {service.cadence}
                    </p>
                    <p class="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>
                    <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-cta-text">
                      <span>Découvrir cette intervention</span>
                      <span class="kinetic-arrow font-mono" aria-hidden="true">→</span>
                    </span>
                  </div>
                </>
              ) : service.layout === 'left-offset' ? (
                <>
                  <div class="lg:col-span-4 lg:col-start-2">
                    <h3 class="font-display text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-cta-text sm:text-3xl">
                      {service.title}
                    </h3>
                    <p class="mt-3 font-mono text-xs tabular-nums text-ink-muted">
                      {service.price} · {service.cadence}
                    </p>
                    <p class="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>
                    <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-cta-text">
                      <span>Découvrir cette intervention</span>
                      <span class="kinetic-arrow font-mono" aria-hidden="true">→</span>
                    </span>
                  </div>
                  <div class="scroll-parallax-frame aspect-[16/10] bg-surface lg:col-span-6 lg:col-start-7">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="1376"
                      height="768"
                      loading="lazy"
                      decoding="async"
                      data-parallax-speed="24"
                      class="scroll-parallax-img h-full w-full object-cover"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div class="lg:col-span-5">
                    <h3 class="font-display text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-cta-text sm:text-3xl">
                      {service.title}
                    </h3>
                    <p class="mt-3 font-mono text-xs tabular-nums text-ink-muted">
                      {service.price} · {service.cadence}
                    </p>
                    <p class="mt-5 max-w-[48ch] text-base leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>
                    <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-cta-text">
                      <span>Découvrir cette intervention</span>
                      <span class="kinetic-arrow font-mono" aria-hidden="true">→</span>
                    </span>
                  </div>
                  <div class="scroll-parallax-frame aspect-[16/10] bg-surface lg:col-span-6 lg:col-start-7">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="1376"
                      height="768"
                      loading="lazy"
                      decoding="async"
                      data-parallax-speed="22"
                      class="scroll-parallax-img h-full w-full object-cover"
                    />
                  </div>
                </>
              )}
            </a>
          ))
        }
      </div>
    </div>
  </section>

  <!-- 5. MÉTHODE (COLONNE STICKY À GAUCHE + ÉTAPES EN TYPOGRAPHIE LIBRE À DROITE) -->
  <section class="border-t border-line bg-surface py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h2 class="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Du premier appel à la mise en production.
          </h2>
          <p class="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-secondary">
            Un déroulement simple, sans intermédiaire commercial et sans surprise sur le budget.
          </p>
          <div class="mt-8">
            <a href="/a-propos" class="kinetic-link text-sm font-medium text-ink">
              <span>Travailler en direct avec un indépendant</span>
              <span class="kinetic-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <ol class="space-y-14 lg:col-span-6 lg:col-start-7">
          {
            methodSteps.map((step) => (
              <li class="reveal-up" style={`--reveal-delay: ${step.delay}`}>
                <h3 class="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p class="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
                  {step.body}
                </p>
              </li>
            ))
          }
        </ol>
      </div>
    </div>
  </section>

  <!-- 6. COMPARATIF SAAS VS SUR-MESURE (SEUL VRAI TABLEAU SOBRE) & LAB R&D -->
  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
        <div class="reveal-up lg:col-span-7">
          <RoiComparator />
        </div>

        <div class="reveal-up lg:col-span-4 lg:col-start-9" style="--reveal-delay: 100ms">
          <h2 class="font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
            Mesurer le coût réel avant de choisir votre outil.
          </h2>
          <p class="mt-5 max-w-[42ch] text-base leading-relaxed text-ink-secondary">
            Dans mon Lab R&amp;D, je teste en continu les approches les plus sobres et fiables pour vous recommander la solution la plus rentable sur 3 ans.
          </p>
          <div class="mt-6">
            <a href="/lab" class="kinetic-link text-sm font-medium text-ink">
              <span>Explorer le Lab R&amp;D</span>
              <span class="kinetic-arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <figure class="mt-8">
            <div class="aspect-[16/9] overflow-hidden bg-surface">
              <img
                src="/images/lab-silicon.webp"
                alt="Macro photographie d'une puce en silicium sombre illustrant le laboratoire R&D d'inférence locale"
                width="1376"
                height="768"
                loading="lazy"
                decoding="async"
                style="view-transition-name: photo-lab-silicon;"
                class="h-full w-full object-cover"
              />
            </div>
            <figcaption class="mt-3 font-mono text-xs text-ink-muted">
              Lab R&amp;D — Inférence locale &amp; sobriété matérielle
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. CONVERSION FINALE (ÉDITORIAL CENTRÉ RESPIRANT) -->
  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-3xl px-6 text-center sm:px-10">
      <div class="reveal-up">
        <h2 class="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
          Des données à structurer, un flux à automatiser ou une équipe à former ?
        </h2>
        <p class="mx-auto mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-secondary">
          Premier échange direct avec Elian Bourdil pour faire le point sereinement sur votre besoin et chiffrer votre gain de temps.
        </p>

        <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/contact#reserver"
            class="btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            <span>Discuter de votre projet (30 min offertes)</span>
            <span class="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            id="home-copy-email"
            data-email="contact@elianb.dev"
            class="btn-tactile inline-flex min-h-12 cursor-pointer items-center justify-center px-4 py-3 font-mono text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:text-cta-text"
          >
            <span id="home-copy-label">contact@elianb.dev</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</Layout>

<script>
  const copyBtn = document.getElementById('home-copy-email');
  const copyLabel = document.getElementById('home-copy-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') ?? 'contact@elianb.dev';
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = 'Email copié ✓';
        copyBtn.classList.add('text-cta-text');
        setTimeout(() => {
          copyLabel.textContent = email;
          copyBtn.classList.remove('text-cta-text');
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

</script>
```

### `src/pages/lab.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import InferenceBench from '../components/InferenceBench.astro';
import MeshBand3D from '../components/MeshBand3D.astro';
import NeuralDataSculpture from '../components/NeuralDataSculpture.astro';

const explorations = [
  {
    title: 'Inférence IA locale & quantification',
    summary:
      "Bancs d'essai autour de l'exécution de modèles ouverts sur station locale, sans cloud externe. Étude des compromis réels entre précision, quantification (FP16, INT8, INT4) et mémoire VRAM pour savoir quand un modèle compact suffit à traiter des documents d'entreprise en toute confidentialité.",
    href: '/services/automatisation-ia-pme',
    linkLabel: 'Voir comment j’applique cela en PME',
  },
  {
    title: 'Outils locaux haute performance & sobriété mémoire',
    summary:
      "Conception d'utilitaires systèmes, moteurs d'indexation instantanés et pipelines de traitement optimisés (C++20 / TypeScript) pour démarrer en quelques millisecondes, afin de bâtir des applications métier rapides et sobres en hébergement.",
    href: '/services/developpement-logiciel',
    linkLabel: 'Découvrir le développement sur-mesure',
  },
  {
    title: 'Prototypes d’agents & harnais déterministes',
    summary:
      "Moteurs d'encadrement pour modèles IA : validation stricte de schémas de sortie, journaux rejouables étape par étape, plafonnement des coûts et tests de non-régression avant toute mise en production.",
    href: '/services/automatisation-ia-pme',
    linkLabel: 'Automatisation IA pour PME',
  },
];
---

<Layout
  title="Lab R&D · Inférence IA locale & Performance | ELIAN B."
  description="Le laboratoire personnel d'Elian Bourdil : explorations en inférence IA locale, optimisation logicielle et prototypes de harnais IA déterministes."
  ogImage="/images/lab-silicon.webp"
>
  <!-- EN-TÊTE LAB ÉDITORIAL + VISUEL FULL-BLEED -->
  <section class="pt-20 pb-14 sm:pt-28 sm:pb-20">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="max-w-4xl">
        <h1 class="font-display text-[clamp(2.75rem,5.5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
          Un laboratoire personnel pour tester avant de conseiller.
        </h1>
        <p class="mt-8 max-w-[58ch] text-lg leading-relaxed text-ink-secondary">
          Prototypes personnels, mesures matérielles et veille continue autour de l'inférence locale et de la sobriété logicielle : un terrain concret qui nourrit la fiabilité des{' '}
          <a href="/services/developpement-logiciel" class="kinetic-link font-medium text-ink">
            <span>outils développés pour mes clients</span>
          </a>.
        </p>
      </div>
    </div>
  </section>

  <!-- SCULPTURE 3D MONUMENTALE PILOTÉE AU SCROLL (STYLE APPLE) -->
  <section class="border-t border-line">
    <NeuralDataSculpture />
  </section>

  <!-- VISUEL MACRO ASYMÉTRIQUE (PARALLAXE FLUIDE) -->
  <section class="py-16 sm:py-24">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="scroll-parallax-frame aspect-[16/9] bg-surface lg:col-span-9 lg:col-start-4">
          <img
            src="/images/editorial-data-flow.jpg"
            alt="Strates de verre cannelé translucide et pierre calcaire traversées par un fin faisceau bleu encre"
            width="1376"
            height="768"
            loading="eager"
            decoding="async"
            data-parallax-speed="28"
            class="scroll-parallax-img h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- BANC D'INFÉRENCE EN GRILLE ASYMÉTRIQUE 4 / 7 (STICKY GAUCHE) -->
  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-4">
          <h2 class="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Mesurer la quantification en direct.
          </h2>
          <p class="mt-5 max-w-[38ch] text-lg leading-relaxed text-ink-secondary">
            Comparez l'empreinte mémoire et la vitesse de génération d'un modèle 8B local selon sa précision.
          </p>
        </div>
        <div class="reveal-up lg:col-span-7 lg:col-start-6">
          <InferenceBench />
        </div>
      </div>
    </div>
  </section>

  <!-- 3 CHANTIERS EN CARNET DE RECHERCHE ÉDITORIAL (COLONNE GAUCHE STICKY) -->
  <section class="border-t border-line bg-surface py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20">
        <div class="reveal-up lg:sticky lg:top-28 lg:col-span-4">
          <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Trois chantiers continus.
          </h2>
          <p class="mt-6 max-w-[38ch] text-lg leading-relaxed text-ink-secondary">
            Chaque expérimentation répond à une contrainte réelle rencontrée sur le terrain.
          </p>
        </div>

        <div class="space-y-16 lg:col-span-8">
          {
            explorations.map((exp) => (
              <article class="reveal-up">
                <h3 class="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {exp.title}
                </h3>
                <p class="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-secondary">
                  {exp.summary}
                </p>
                <div class="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
                  <a href={exp.href} class="kinetic-link text-sm font-medium text-ink">
                    <span>{exp.linkLabel}</span>
                    <span class="kinetic-arrow" aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://github.com/NetSo8"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-xs text-ink-muted transition-colors hover:text-cta-text"
                  >
                    Code &amp; dépôts sur GitHub ↗
                  </a>
                </div>
              </article>
            ))
          }
        </div>
      </div>
    </div>
  </section>

  <!-- BANDEAU 3D DE TRANSITION (100vw × 24vh) -->
  <MeshBand3D />

  <!-- PASSERELLE VERS LES SERVICES ENTREPRISE -->
  <section class="py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
      <div class="reveal-up grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7">
          <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Vous cherchez une application concrète et fiable pour votre PME ?
          </h2>
          <p class="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-secondary">
            Toute cette veille technique a un seul but : vous conseiller honnêtement et construire des outils simples qui fonctionnent du premier coup.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
          <a
            href="/services/automatisation-ia-pme"
            class="btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            <span>Automatisation IA pour PME</span>
            <span class="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
          <a
            href="/contact"
            class="btn-tactile inline-flex items-center justify-center rounded-lg bg-surface px-6 py-4 text-sm font-medium text-ink hover:bg-surface-hover hover:text-cta-text"
          >
            Me contacter
          </a>
        </div>
      </div>
    </div>
  </section>
</Layout>
```

### `src/pages/realisations.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import NeuralDataSculpture from '../components/NeuralDataSculpture.astro';

const caseStudies = [
  {
    sector: 'BTP & Menuiserie · Pyrénées-Orientales (66)',
    title: 'Analyse automatique de devis fournisseurs & suivi de chantiers',
    image: '/images/editorial-data-flow.jpg',
    imageAlt: 'Strates de verre cannelé translucide et pierre calcaire traversées par un fin faisceau bleu encre',
    problem:
      "Le dirigeant et son assistante passaient chaque semaine plus de 6 heures à recopier des lignes de devis fournisseurs (PDF de 10 à 30 pages) dans un tableur Excel fragile pour chiffrer leurs chantiers et vérifier les marges.",
    solution:
      "Déploiement d'un outil web privé connecté à la boîte mail achats : lecture automatique des devis PDF, vérification des montants et délais par du code strict, et génération d'une fiche de chiffrage prête à valider en un clic.",
    impact: '6h30 gagnées / semaine',
    impactNote: 'Zéro erreur de ressaisie · Code 100 % propriétaire',
    serviceHref: '/services/automatisation-ia-pme',
    serviceLabel: 'Automatisation IA pour PME',
    reverse: false,
  },
  {
    sector: 'Négoce & Logistique · Occitanie',
    title: 'Remplacement de 5 fichiers Excel par un portail de suivi commandes',
    image: '/images/editorial-dev.jpg',
    imageAlt: 'Sculpture architecturale en pierre calcaire travertin et aluminium brossé sous lumière matinale',
    problem:
      "Une PME de 18 salariés gérait ses commandes clients, ses bons de livraison et ses relances sur 5 fichiers Excel partagés : conflits de versions, formules cassées et aucune visibilité en temps réel pour la direction.",
    solution:
      "Création d'une application métier sur-mesure (interface simple, accès par rôle, export comptable direct et alertes de retard) livrée en 5 semaines sans aucune licence mensuelle par utilisateur.",
    impact: '9h gagnées / semaine',
    impactNote: 'Équipe de 18 personnes · 0 € de licence par salarié',
    serviceHref: '/services/developpement-logiciel',
    serviceLabel: 'Développement logiciel sur-mesure',
    reverse: true,
  },
  {
    sector: 'Cabinet de conseil & Services · Perpignan',
    title: 'Formation IA opérationnelle pour une équipe de 10 collaborateurs',
    image: '/images/editorial-formation.jpg',
    imageAlt: 'Atelier méditerranéen lumineux en chêne naturel et ombres végétales douces sur enduit clair',
    problem:
      "Certains salariés utilisaient des outils IA personnels sans cadre de confidentialité, tandis que le reste de l'équipe n'osait pas s'en servir par manque de méthode concrète sur leurs dossiers quotidiens.",
    solution:
      "Atelier pratique d'une journée sur site à Perpignan sur de vrais cas (comptes-rendus, réponses clients, synthèse de dossiers) + charte de confidentialité claire et bibliothèque de modèles internes.",
    impact: '3h gagnées / salarié / semaine',
    impactNote: 'Adoption immédiate · Cadre RGPD maîtrisé',
    serviceHref: '/services/formation-ia-entreprise',
    serviceLabel: 'Formation IA en entreprise',
    reverse: false,
  },
];
---

<Layout
  title="Réalisations & Cas clients PME à Perpignan (66) | ELIAN B."
  description="Exemples concrets de logiciels sur-mesure, d'automatisations IA sécurisées et de formations déployés pour des PME à Perpignan (66), en Occitanie et en France."
>
  <section class="pt-20 pb-16 sm:pt-28 sm:pb-24">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <nav aria-label="Fil d'Ariane" class="font-mono text-xs text-ink-muted">
        <a href="/" class="transition-colors hover:text-cta-text">Accueil</a>
        <span class="mx-2">/</span>
        <span class="text-ink">Réalisations</span>
      </nav>

      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <h1 class="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Des cas concrets, mesurés en heures gagnées chaque semaine.
          </h1>
        </div>
        <div class="lg:col-span-5 lg:self-end">
          <p class="max-w-[48ch] text-lg leading-relaxed text-ink-secondary">
            Voici trois exemples représentatifs (anonymisés par confidentialité client) montrant comment structurer vos données et automatiser vos flux transforme le quotidien d'une PME.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- INTERLUDE 3D MONUMENTAL PILOTÉ AU SCROLL (STYLE APPLE) -->
  <div class="border-t border-line">
    <NeuralDataSculpture />
  </div>

  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="space-y-32 lg:space-y-44">
        {
          caseStudies.map((cs, idx) => (
            <article class="reveal-up grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14" style={`--reveal-delay: ${idx * 60}ms`}>
              <div class:list={[
                'scroll-parallax-frame aspect-[16/10] bg-surface lg:sticky lg:top-28',
                cs.reverse ? 'lg:col-span-6 lg:col-start-7 lg:order-2' : 'lg:col-span-6 lg:col-start-1',
              ]}>
                <img
                  src={cs.image}
                  alt={cs.imageAlt}
                  width="1376"
                  height="768"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  data-parallax-speed="26"
                  class="scroll-parallax-img h-full w-full object-cover"
                />
              </div>

              <div class:list={[
                cs.reverse ? 'lg:col-span-5 lg:col-start-1 lg:order-1' : 'lg:col-span-5 lg:col-start-8',
              ]}>
                <p class="font-mono text-xs text-ink-muted">{cs.sector}</p>
                <h2 class="mt-3 font-display text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
                  {cs.title}
                </h2>
                <p class="mt-4 font-mono text-lg font-semibold tabular-nums text-cta-text">
                  {cs.impact}
                </p>

                <div class="mt-8 space-y-6">
                  <div>
                    <h3 class="font-display text-sm font-semibold text-ink">Situation de départ</h3>
                    <p class="mt-2 max-w-[52ch] text-base leading-relaxed text-ink-secondary">{cs.problem}</p>
                  </div>
                  <div>
                    <h3 class="font-display text-sm font-semibold text-ink">Solution livrée</h3>
                    <p class="mt-2 max-w-[52ch] text-base leading-relaxed text-ink-secondary">{cs.solution}</p>
                  </div>
                </div>

                <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p class="font-mono text-xs tabular-nums text-ink-muted">{cs.impactNote}</p>
                  <a
                    href={cs.serviceHref}
                    class="kinetic-link text-sm font-medium text-ink"
                  >
                    <span>{cs.serviceLabel}</span>
                    <span class="kinetic-arrow font-mono" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))
        }
      </div>
    </div>
  </section>

  <!-- INTERLUDE 3D MONUMENTAL PILOTÉ AU SCROLL (STYLE APPLE) -->
  <div class="border-t border-line">
    <NeuralDataSculpture />
  </div>

  <section class="border-t border-line py-24 sm:py-28 lg:py-36">
    <div class="mx-auto max-w-3xl px-6 text-center sm:px-10">
      <h2 class="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
        Vous avez un processus similaire à fluidifier ?
      </h2>
      <p class="mx-auto mt-5 max-w-[50ch] text-lg leading-relaxed text-ink-secondary">
        Prenons 30 minutes pour regarder votre cas concret : je vous dis franchement ce qui est rentable à automatiser et avec quel budget.
      </p>
      <div class="mt-9">
        <a
          href="/contact#reserver"
          class="btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-8 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
        >
          <span>Réserver un échange gratuit (30 min)</span>
          <span class="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</Layout>
```

### `src/pages/services/automatisation-ia-pme.astro`

```astro
---
import Layout from '../../layouts/Layout.astro';
import FaqSection, { type FaqItem } from '../../components/FaqSection.astro';
import MeshBand3D from '../../components/MeshBand3D.astro';

const useCases = [
  {
    code: 'FLUX IA 01',
    title: 'Tri, qualification & préparation de réponses emails ou demandes clients',
    description:
      "Votre boîte contact ou SAV reçoit des dizaines de messages disparates chaque jour ? Un workflow IA lit la demande entrante, identifie l'urgence, extrait les pièces jointes utiles, prépare un brouillon conforme à vos règles commerciales et le range dans votre outil de suivi, prêt à être validé en un clic.",
  },
  {
    code: 'FLUX IA 02',
    title: 'Extraction automatique de données (factures, bons, appels d’offres, PDF)',
    description:
      "Fini de recopier à la main des lignes de devis fournisseurs, des contrats ou des cahiers des charges de 80 pages. Le harnais IA extrait uniquement les champs vérifiés (montants, références, dates clés, critères techniques) dans un format structuré directement exploitable par vos logiciels.",
  },
  {
    code: 'FLUX IA 03',
    title: 'Recherche instantanée dans votre base documentaire privée',
    description:
      "Interrogez vos procédures internes, fiches techniques produits, historiques d'interventions ou règlements métier en français naturel. L'outil ne répond qu'à partir de vos documents certifiés et cite systématiquement le paragraphe exact de la source pour éviter toute invention.",
  },
  {
    code: 'FLUX IA 04',
    title: 'Comptes-rendus structurés de réunions, visites terrain & chantiers',
    description:
      "À partir de simples notes vocales ou écrites prises sur le terrain, génération automatique d'un compte-rendu propre, mis en page selon votre trame entreprise, avec la liste des actions à mener et des relances programmées.",
  },
];

const harnessPillars = [
  {
    tag: 'GARDE-FOU 01',
    title: 'Formats stricts & vérifications automatiques',
    body: "Un modèle IA laissé libre improvise. Un harnais IA lui impose un cadre précis : règles métier vérifiées par du code classique, validation des montants et alerte humaine dès qu'un cas sort de l'ordinaire.",
  },
  {
    tag: 'GARDE-FOU 02',
    title: 'Confidentialité & maîtrise de vos données',
    body: "Vos documents clients et secrets commerciaux ne servent jamais à entraîner des modèles publics. Selon votre niveau d'exigence, j'utilise des accès professionnels privés hébergés en Europe ou des modèles exécutés 100 % en local sur votre propre serveur.",
  },
  {
    tag: 'GARDE-FOU 03',
    title: 'L’humain garde toujours le dernier mot',
    body: "L'objectif n'est pas de remplacer le jugement de vos équipes par un automate aveugle, mais de leur mâcher 80 % du travail préparatoire fastidieux pour qu'elles se concentrent sur le contrôle et la relation client.",
  },
];

const faqs: FaqItem[] = [
  {
    question: 'Qu’appelez-vous concrètement un « harnais IA » ?',
    answer:
      "Un modèle d'intelligence artificielle brut est comme un moteur puissant sans volant ni freins : si on se contente de discuter avec lui dans une fenêtre de chat, ses réponses varient d'un jour à l'autre. Le « harnais IA » est l'armature logicielle que je construis autour du modèle : il lui fournit uniquement les bonnes données internes, vérifie mathématiquement que sa réponse respecte vos règles métier, bloque les approximations et connecte le résultat à vos outils quotidiens.",
  },
  {
    question: 'Mes données confidentielles risquent-elles de fuiter sur Internet ?',
    answer:
      "Non, c'est une priorité absolue de chaque intégration. Contrairement aux versions grand public gratuites où vos textes peuvent être réutilisés, je mets en place soit des accès API professionnels sous contrat strict de non-conservation des données (zéro réentraînement, serveurs européens), soit une exécution 100 % locale où l'IA tourne directement sur une machine privée dédiée à votre entreprise.",
  },
  {
    question: 'Combien coûte le fonctionnement quotidien d’une intégration IA en PME ?',
    answer:
      "Beaucoup moins que ce que l'on imagine lorsqu'elle est bien conçue. En choisissant des modèles adaptés à chaque tâche plutôt que des abonnements coûteux par salarié, la consommation réelle (facturée à l'usage) pour traiter des centaines de documents ou emails par mois revient très souvent à quelques dizaines d'euros mensuels pour toute l'entreprise.",
  },
  {
    question: 'Comment éviter que l’IA invente une information erronée (« hallucination ») ?',
    answer:
      "C'est précisément le rôle du harnais technique. Nous limitons l'IA aux seuls documents fournis, nous exigeons qu'elle cite la page ou la ligne source de chaque affirmation, et nous programmons une règle simple : si l'information ne figure pas explicitement dans le dossier, l'outil répond « Information absente à vérifier » au lieu de deviner.",
  },
  {
    question: 'Peut-on commencer par un petit test avant de déployer à toute l’entreprise ?',
    answer:
      "C'est même la meilleure méthode. Nous choisissons ensemble une seule tâche répétitive qui vous coûte du temps chaque semaine, je construis un premier workflow opérationnel en quelques jours sur un échantillon réel, et vous mesurez concrètement le gain de temps avant d'aller plus loin.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
---

<Layout
  title="Automatisation IA pour PME à Perpignan (66) | ELIAN B."
  description="Intégration IA pragmatique pour PME à Perpignan (66) et en France : automatisation de tâches, mise en place de harnais IA fiables sur vos documents internes et confidentialité garantie."
  ogImage="/images/service-ia.webp"
  extraJsonLd={faqSchema}
>
  <!-- EN-TÊTE SERVICE ÉDITORIAL + VISUEL FULL-BLEED -->
  <section class="pt-16 pb-14 sm:pt-24 sm:pb-20">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <nav aria-label="Fil d'Ariane" class="font-mono text-xs text-ink-muted">
        <a href="/" class="transition-colors hover:text-cta-text">Accueil</a>
        <span class="mx-2">/</span>
        <span class="text-ink">Automatisation IA pour PME</span>
      </nav>

      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h1 class="font-display text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Automatisation IA sécurisée pour PME.
          </h1>
        </div>

        <div class="lg:col-span-5 lg:col-start-8 lg:self-end">
          <p class="max-w-[52ch] text-lg leading-relaxed text-ink-secondary">
            J'aide les PME à <strong class="font-semibold text-ink">Perpignan (66)</strong> et dans toute la France à intégrer l'intelligence artificielle là où elle rapporte vraiment du temps : lecture de documents, tri administratif, préparation de dossiers et recherche interne, encadrés par des <strong class="font-semibold text-ink">harnais IA</strong> garantissant fiabilité et confidentialité.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact?sujet=ia"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
            >
              Identifier mes gains de temps IA
            </a>
            <a
              href="/services/formation-ia-entreprise"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-surface px-6 py-4 text-sm font-medium text-ink hover:bg-surface-hover hover:text-cta-text"
            >
              Voir aussi : Formation IA équipes →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VISUEL ÉDITORIAL ORGANIQUE ASYMÉTRIQUE (PARALLAXE FLUIDE) -->
  <section class="pb-20 sm:pb-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="scroll-parallax-frame aspect-[16/9] bg-surface lg:col-span-10 lg:col-start-2">
          <img
            src="/images/editorial-ia.jpg"
            alt="Prisme en verre optique organique et onde de verre dépoli réfractant un fin faisceau bleu encre sur pierre claire"
            width="1376"
            height="768"
            loading="eager"
            decoding="async"
            data-parallax-speed="28"
            class="scroll-parallax-img h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- POURQUOI LE SIMPLE CHAT NE SUFFIT PAS EN ENTREPRISE -->
  <section class="bg-surface py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:sticky lg:top-28 lg:col-span-7">

        <h2 class="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Pourquoi copier-coller des textes dans un chatbot montre vite ses limites.
          </h2>

          <div class="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-ink-secondary">
            <p>
              Aujourd'hui, presque toutes les entreprises ont testé ChatGPT ou un assistant équivalent. Pour reformuler un courrier ponctuel, c'est utile. Mais dès qu'il s'agit d'un vrai processus d'entreprise (analyser cinquante bons de commande, répondre selon vos conditions générales exactes ou synthétiser un dossier technique), le bricolage manuel devient vite chronophage et risqué.
            </p>
            <p>
              Trois obstacles reviennent systématiquement chez les dirigeants que j'accompagne : la perte de temps à réexpliquer le contexte à chaque message, la crainte légitime de voir des données sensibles partir sur des serveurs publics, et le manque de régularité des réponses obtenues d'un salarié à l'autre.
            </p>
            <p>
              La solution professionnelle consiste à mettre en place un <strong class="font-semibold text-ink">harnais IA</strong> : l'intelligence artificielle n'est plus une page blanche imprévisible, mais un composant invisible et encadré, branché directement sur vos dossiers et supervisé par vos règles métier.
            </p>
          </div>
        </div>

        <div class="space-y-5 lg:col-span-5">
          {
            harnessPillars.map((p) => (
              <div class="bg-canvas p-7">
                <h3 class="font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  </section>

  <!-- MINI-COMPARATEUR INTERACTIF : CHATGPT BRUT VS HARNAIS IA ENCADRÉ -->
  <section class="py-24 sm:py-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            ChatGPT brut vs Automatisation IA encadrée.
          </h2>
          <p class="mt-4 max-w-[42ch] text-base leading-relaxed text-ink-secondary">
            Sur un même appel d'offres PDF de 40 pages, comparez la fiabilité d'un simple chat avec celle d'un harnais IA vérifié.
          </p>
          <div class="mt-8 inline-flex bg-surface p-1.5" role="tablist" aria-label="Comparer ChatGPT brut et Automatisation IA encadrée">
            <button
              type="button"
              id="ia-tab-raw"
              role="tab"
              aria-selected="false"
              class="min-h-10 cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:text-ink"
            >
              ChatGPT brut
            </button>
            <button
              type="button"
              id="ia-tab-harness"
              role="tab"
              aria-selected="true"
              class="min-h-10 cursor-pointer rounded-lg bg-cta px-5 py-2 text-xs font-semibold text-cta-ink transition-colors"
            >
              IA encadrée (fiche métier)
            </button>
          </div>
        </div>

        <div class="bg-surface p-8 sm:p-10 lg:col-span-7">
          <div id="ia-panel-raw" class="hidden space-y-4">
            <p class="font-mono text-xs text-ink-muted">ChatGPT brut · Réponse variable, sans source ni contrôle</p>
            <p class="bg-canvas p-5 text-sm leading-relaxed text-ink-secondary">
              « D'après votre document, le délai semble être d'environ 30 jours et le montant estimé autour de 14 500 € HT. N'hésitez pas à vérifier les pénalités de retard. »
            </p>
            <p class="text-xs text-ink-muted">
              Risque : aucune page citée, montant approximatif, document copié dans un outil grand public.
            </p>
          </div>
          <div id="ia-panel-harness" class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="font-mono text-xs text-ink-muted">FICHE EXTRAITE · APPEL D'OFFRES #2026-084</p>
              <span class="bg-canvas px-3 py-1 font-mono text-[11px] text-ink">
                Source : CCTP.pdf — p. 12, art. 4.2
              </span>
            </div>

            <div class="divide-y divide-line overflow-hidden bg-canvas">
              <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p class="text-xs text-ink-muted">Délai d'exécution</p>
                  <p class="mt-0.5 font-display text-sm font-semibold text-ink">21 jours ouvrés</p>
                </div>
                <span class="bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  Vérifié
                </span>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p class="text-xs text-ink-muted">Montant plafond HT</p>
                  <p class="mt-0.5 font-display text-sm font-semibold text-ink">14 800 € HT</p>
                </div>
                <span class="bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  Vérifié
                </span>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p class="text-xs text-ink-muted">Pénalités de retard</p>
                  <p class="mt-0.5 font-display text-sm font-semibold text-ink">Information absente du document</p>
                </div>
                <span class="bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-medium text-amber-800 dark:text-amber-300">
                  À vérifier
                </span>
              </div>
            </div>

            <p class="text-xs text-ink-secondary">
              Contrôle : champs vérifiés par du code, citation exacte de la page source, données 100 % confidentielles.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CAS D'USAGE CONCRETS PME -->
  <section class="py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="max-w-2xl">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
          Où l’automatisation IA génère un retour sur investissement immédiat.
        </h2>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
        {
          useCases.map((uc) => (
            <article class="bg-surface p-8 sm:p-10">
              <h3 class="font-display text-xl font-semibold tracking-display text-ink">
                {uc.title}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {uc.description}
              </p>
            </article>
          ))
        }
      </div>
    </div>
  </section>

  <!-- BANDEAU 3D DE TRANSITION (100vw × 24vh) -->
  <MeshBand3D />

  <!-- SOUVERAINETÉ & APPROCHE HONNÊTE -->
  <section class="pb-28 lg:pb-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
            De l’IA seulement quand elle est pertinente, sinon du code solide.
          </h2>
          <p class="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Beaucoup de prestataires cherchent à mettre de l'intelligence artificielle partout, même là où dix lignes de programmation classique sont dix fois plus rapides, gratuites à l'exécution et fiables à 100 %. Grâce à ma double casquette en <a href="/services/developpement-logiciel" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">développement logiciel sur-mesure</a> et à mes travaux continus au sein de mon <a href="/lab" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">Lab R&amp;D</a>, je combine le meilleur des deux mondes : le code déterministe pour vos calculs et règles strictes, l'IA encadrée pour comprendre vos textes et documents non structurés.
          </p>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Installé à <strong class="font-semibold text-ink">Perpignan</strong>, j'accompagne les PME sur site à Perpignan (Polygone Nord, Saint-Charles, Tecnosud), Rivesaltes, dans les <strong class="font-semibold text-ink">Pyrénées-Orientales (66)</strong> et en Occitanie, ainsi qu'à distance partout en France.
          </p>
        </div>

        <div class="bg-surface p-8 sm:p-10 lg:col-span-5">
          <p class="font-mono text-xs tracking-[0.08em] text-ink-muted">
            DÉMARRER SANS RISQUE
          </p>
          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">
            Nous évaluons ensemble en 30 minutes vos tâches les plus répétitives. Si l'IA n'est pas rentable sur votre cas, je vous le dis franchement et vous oriente vers une automatisation plus simple.
          </p>
          <a
            href="/contact?sujet=ia"
            class="btn-tactile mt-8 inline-flex w-full items-center justify-center rounded-lg bg-cta px-6 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            Réserver un point sur vos cas d'usage →
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ + JSON-LD -->
  <FaqSection
    index="04 · FAQ"
    heading="Questions fréquentes sur l’intégration IA en entreprise"
    items={faqs}
  />
</Layout>

<script>
  const tabRaw = document.getElementById('ia-tab-raw');
  const tabHarness = document.getElementById('ia-tab-harness');
  const panelRaw = document.getElementById('ia-panel-raw');
  const panelHarness = document.getElementById('ia-panel-harness');

  const setIaTab = (mode: 'raw' | 'harness') => {
    const isHarness = mode === 'harness';
    if (panelRaw) panelRaw.classList.toggle('hidden', isHarness);
    if (panelHarness) panelHarness.classList.toggle('hidden', !isHarness);
    if (tabRaw) {
      tabRaw.setAttribute('aria-selected', String(!isHarness));
      tabRaw.classList.toggle('bg-cta', !isHarness);
      tabRaw.classList.toggle('text-cta-ink', !isHarness);
      tabRaw.classList.toggle('text-ink-secondary', isHarness);
    }
    if (tabHarness) {
      tabHarness.setAttribute('aria-selected', String(isHarness));
      tabHarness.classList.toggle('bg-cta', isHarness);
      tabHarness.classList.toggle('text-cta-ink', isHarness);
      tabHarness.classList.toggle('text-ink-secondary', !isHarness);
    }
  };

  tabRaw?.addEventListener('click', () => setIaTab('raw'));
  tabHarness?.addEventListener('click', () => setIaTab('harness'));
</script>
```

### `src/pages/services/developpement-logiciel.astro`

```astro
---
import Layout from '../../layouts/Layout.astro';
import FaqSection, { type FaqItem } from '../../components/FaqSection.astro';
import MeshBand3D from '../../components/MeshBand3D.astro';

const useCases = [
  {
    code: 'CAS 01',
    title: 'Applications web & outils métier internes',
    description:
      "Remplacement de fichiers tableurs complexes ou de logiciels vieillissants par une interface web claire et rapide : suivi de chantiers ou de dossiers, planification d'équipes, gestion de stocks spécifiques, génération automatique de devis ou de rapports PDF.",
  },
  {
    code: 'CAS 02',
    title: 'Connexion d’outils (API) & automatisation de processus',
    description:
      "Vos logiciels actuels ne se parlent pas ? Je crée des passerelles fiables entre votre CRM, votre outil de facturation, votre boutique en ligne et vos boîtes mail pour supprimer les doubles saisies, fiabiliser vos chiffres et déclencher vos alertes automatiquement.",
  },
  {
    code: 'CAS 03',
    title: 'Tableaux de bord opérationnels & portails clients',
    description:
      "Regroupement de vos indicateurs clés (marges, commandes en cours, délais, activité) sur un tableau de bord lisible en un coup d'œil, ou création d'un espace client sécurisé permettant à vos partenaires de suivre leurs demandes 24h/24.",
  },
  {
    code: 'CAS 04',
    title: 'Refonte & accélération d’outils lents ou instables',
    description:
      "Votre application existante rame, plante régulièrement ou bloque vos évolutions commerciales ? J'audite l'existant, corrige les goulets d'étranglement et modernise votre base technique sans interrompre votre activité quotidienne.",
  },
];

const benefits = [
  {
    metric: '100 %',
    label: 'PROPRIÉTÉ DU CODE',
    text: "Contrairement à une location SaaS où tout s'arrête si vous cessez de payer, le code source développé appartient à votre entreprise. Pas de coût caché par nouvel utilisateur.",
  },
  {
    metric: 'ZÉRO',
    label: 'FONCTION INUTILE',
    text: "Chaque écran correspond exactement au vocabulaire et aux gestes de vos collaborateurs. La prise en main se fait en quelques minutes au lieu de semaines de formation.",
  },
  {
    metric: 'DURABLE',
    label: 'ARCHITECTURE PROPRE',
    text: "Un code sobre, documenté et bâti sur des technologies standards éprouvées (TypeScript, bases SQL robustes), facile à maintenir et à faire évoluer pendant des années.",
  },
];

const faqs: FaqItem[] = [
  {
    question: 'Combien de temps faut-il pour développer un outil métier sur-mesure ?',
    answer:
      "Pour une automatisation ciblée ou une connexion entre vos logiciels existants, comptez généralement 1 à 2 semaines. Pour une application web métier complète (tableau de bord, gestion opérationnelle, espace client), une première version utilisable en conditions réelles est le plus souvent livrée entre 3 et 8 semaines. Nous découpons toujours le projet par étapes afin que vous voyiez et utilisiez le résultat très vite.",
  },
  {
    question: 'Suis-je réellement propriétaire du logiciel et du code source à la fin ?',
    answer:
      "Oui, intégralement. Dès le règlement de la prestation, la cession des droits et l'intégralité du code source documenté vous reviennent. Vous n'êtes jamais prisonnier d'une licence propriétaire ni lié par un abonnement logiciel obligatoire par salarié.",
  },
  {
    question: 'Comment sont calculés vos tarifs et comment obtenir un devis ?',
    answer:
      "Chaque projet fait l'objet d'un devis forfaitaire clair après un premier échange gratuit de cadrage (30 à 45 minutes). Vous connaissez le budget exact, les livrables et le calendrier avant de démarrer. Si votre besoin est évolutif, nous pouvons également fonctionner par petits lots validés ensemble au fil de l'eau.",
  },
  {
    question: 'Qui assure l’hébergement, les sauvegardes et la maintenance après la livraison ?',
    answer:
      "Je m'occupe de déployer votre outil sur un hébergement professionnel sécurisé en France ou en Europe avec sauvegardes automatiques quotidiennes, à votre nom. Après la mise en service, une période de garantie couvre tout ajustement, et je propose un forfait de maintenance léger et optionnel si vous souhaitez me confier le suivi technique et les futures évolutions.",
  },
  {
    question: 'Intervenez-vous uniquement à Perpignan ou aussi à distance ?',
    answer:
      "Basé à Perpignan, je me déplace directement dans votre entreprise dans toutes les Pyrénées-Orientales (66) et en région Occitanie pour comprendre vos processus sur le terrain. J'accompagne également des PME partout en France à distance avec la même rigueur et des démonstrations hebdomadaires en visio.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
---

<Layout
  title="Développeur logiciel Perpignan (66) · Outils PME | ELIAN B."
  description="Création de logiciels et applications web sur-mesure pour PME à Perpignan (66) et en France : outils métier internes, automatisations, tableaux de bord et connexions API. Devis clair."
  ogImage="/images/service-dev.webp"
  extraJsonLd={faqSchema}
>
  <!-- EN-TÊTE SERVICE ÉDITORIAL + VISUEL FULL-BLEED -->
  <section class="pt-16 pb-14 sm:pt-24 sm:pb-20">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <nav aria-label="Fil d'Ariane" class="font-mono text-xs text-ink-muted">
        <a href="/" class="transition-colors hover:text-cta-text">Accueil</a>
        <span class="mx-2">/</span>
        <span class="text-ink">Développement logiciel sur-mesure</span>
      </nav>

      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h1 class="font-display text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Développement logiciel &amp; outils métier sur-mesure pour PME.
          </h1>
        </div>

        <div class="lg:col-span-5 lg:col-start-8 lg:self-end">
          <p class="max-w-[52ch] text-lg leading-relaxed text-ink-secondary">
            Basé à <strong class="font-semibold text-ink">Perpignan (Pyrénées-Orientales, 66)</strong> et disponible partout en France, je conçois des applications web robustes, des automatisations et des outils internes qui s'adaptent exactement à votre façon de travailler, pour éliminer les tâches répétitives et fiabiliser vos opérations.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact?sujet=dev"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
            >
              Demander un cadrage &amp; devis gratuit
            </a>
            <a
              href="/services/automatisation-ia-pme"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-surface px-6 py-4 text-sm font-medium text-ink hover:bg-surface-hover hover:text-cta-text"
            >
              Automatisation IA pour PME →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VISUEL ÉDITORIAL ORGANIQUE ASYMÉTRIQUE (PARALLAXE FLUIDE) -->
  <section class="pb-20 sm:pb-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="scroll-parallax-frame aspect-[16/9] bg-surface lg:col-span-10 lg:col-start-2">
          <img
            src="/images/editorial-dev.jpg"
            alt="Sculpture architecturale organique en pierre calcaire travertin et aluminium brossé sous lumière matinale méditerranéenne"
            width="1376"
            height="768"
            loading="eager"
            decoding="async"
            data-parallax-speed="28"
            class="scroll-parallax-img h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- POURQUOI LE SUR-MESURE EN PME -->
  <section class="bg-surface py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:sticky lg:top-28 lg:col-span-7">

        <h2 class="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Quand vos tableurs débordent et que les logiciels du commerce vous brident.
          </h2>

          <ul class="mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-ink-secondary">
            <li class="flex items-start gap-3.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>
                <strong class="font-semibold text-ink">Sortir de l'empilement de tableurs :</strong> dès que l'équipe grandit, les fichiers Excel partagés deviennent fragiles et font perdre <strong class="font-semibold text-ink">plusieurs heures par semaine</strong> en vérifications manuelles.
              </span>
            </li>
            <li class="flex items-start gap-3.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>
                <strong class="font-semibold text-ink">Éviter la double peine des logiciels « tout-en-un » :</strong> vous payez une licence mensuelle par salarié tout en devant tordre votre organisation pour entrer dans leurs cases rigides.
              </span>
            </li>
            <li class="flex items-start gap-3.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>
                <strong class="font-semibold text-ink">Construire uniquement la pièce manquante :</strong> on conserve vos outils existants qui fonctionnent et on crée une application sur-mesure, <strong class="font-semibold text-ink">100 % à vous et sans licence par utilisateur</strong>.
              </span>
            </li>
          </ul>
        </div>

        <div class="space-y-5 lg:col-span-5">
          {
            benefits.map((b) => (
              <div class="bg-canvas p-7">
                <div class="flex items-baseline justify-between">
                  <span class="font-display text-2xl font-bold text-ink">{b.metric}</span>
                  <span class="font-mono text-xs tracking-[0.06em] text-ink-muted">{b.label}</span>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-ink-secondary">{b.text}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  </section>

  <!-- COMPARATEUR INTERACTIF AVANT / APRÈS -->
  <section class="py-24 sm:py-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Ce qui change concrètement au quotidien.
          </h2>
          <p class="mt-4 max-w-[42ch] text-base leading-relaxed text-ink-secondary">
            Basculez entre une organisation par tableurs et un outil métier centralisé pour comparer le flux de travail.
          </p>
          <div class="mt-8 inline-flex bg-surface p-1.5" role="tablist" aria-label="Comparer avant et après">
            <button
              type="button"
              id="dev-tab-before"
              role="tab"
              aria-selected="false"
              class="dev-compare-tab min-h-10 cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:text-ink"
            >
              Avant : 5 tableurs Excel
            </button>
            <button
              type="button"
              id="dev-tab-after"
              role="tab"
              aria-selected="true"
              class="dev-compare-tab min-h-10 cursor-pointer rounded-lg bg-cta px-5 py-2 text-xs font-semibold text-cta-ink transition-colors"
            >
              Après : 1 outil centralisé
            </button>
          </div>
        </div>

        <div class="bg-surface p-8 sm:p-10 lg:col-span-7">
          <div id="dev-panel-before" class="hidden space-y-5">
            <p class="font-mono text-xs text-ink-muted">Avant · 5 tableurs Excel + doubles saisies manuelles</p>
            <ul class="space-y-4 text-base text-ink-secondary">
              <li>• Recopie manuelle des devis, factures et suivis clients entre 4 ou 5 fichiers différents.</li>
              <li>• Formules cassées, versions en double (« V3_final_definitif.xlsx ») et oublis de relances.</li>
              <li>• 3 à 6 heures perdues chaque semaine par collaborateur sur de la saisie sans valeur ajoutée.</li>
            </ul>
          </div>
          <div id="dev-panel-after" class="space-y-5">
            <p class="font-mono text-xs text-cta-text">Après · 1 outil métier centralisé + automatisations</p>
            <ul class="space-y-4 text-base text-ink">
              <li>• Une saisie unique met à jour en temps réel le suivi client, la facturation et vos tableaux de bord.</li>
              <li>• Génération automatique de PDF, alertes d'échéances et passerelles directes avec votre comptabilité.</li>
              <li>• Interface claire sur ordinateur et mobile, 100 % propriétaire sans coût par nouvel utilisateur.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CE QUE JE CONÇOIS CONCRÈTEMENT -->
  <section class="py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="max-w-2xl">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
          Des réalisations concrètes orientées gain de temps.
        </h2>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
        {
          useCases.map((uc) => (
            <article class="bg-surface p-8 sm:p-10">
              <h3 class="font-display text-xl font-semibold tracking-display text-ink">
                {uc.title}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {uc.description}
              </p>
            </article>
          ))
        }
      </div>
    </div>
  </section>

  <!-- BANDEAU 3D DE TRANSITION (100vw × 24vh) -->
  <MeshBand3D />

  <!-- ENGAGEMENTS QUALITÉ & MÉTHODE -->
  <section class="pb-28 lg:pb-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
            Un interlocuteur unique qui comprend vos enjeux économiques.
          </h2>
          <p class="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            En travaillant en direct avec un développeur indépendant expérimenté plutôt qu'avec une structure multipliant les intermédiaires commerciaux, chaque euro investi finance directement la qualité de votre outil. Je m'engage sur un langage clair, des démonstrations régulières et une application rapide qui ne laisse jamais vos équipes bloquées.
          </p>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Basé à <strong class="font-semibold text-ink">Perpignan</strong>, j'interviens sur site dans vos locaux (Polygone Nord, Saint-Charles, Tecnosud, Rivesaltes et l'ensemble des <strong class="font-semibold text-ink">Pyrénées-Orientales 66</strong> / Occitanie) ainsi qu'à distance partout en France. Et lorsque votre outil métier est prêt, nous pouvons facilement y greffer des briques d'<a href="/services/automatisation-ia-pme" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">automatisation par IA encadrée</a> ou <a href="/services/formation-ia-entreprise" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">former vos équipes</a> pour démultiplier les gains de productivité.
          </p>
        </div>

        <div class="bg-surface p-8 sm:p-10 lg:col-span-5">
          <p class="font-mono text-xs tracking-[0.08em] text-ink-muted">
            VOTRE PROJET EN 3 POINTS
          </p>
          <ul class="mt-5 space-y-3.5 text-sm text-ink">
            <li class="flex items-start gap-3">
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>Échange initial gratuit de 30 min (à Perpignan ou en visio)</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>Proposition écrite chiffrée avec planning précis</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink"></span>
              <span>Livraison clé en main, formation et code 100 % à vous</span>
            </li>
          </ul>
          <a
            href="/contact?sujet=dev"
            class="btn-tactile mt-8 inline-flex w-full items-center justify-center rounded-lg bg-cta px-6 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            Parler de mon besoin logiciel →
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ + JSON-LD -->
  <FaqSection
    index="04 · FAQ"
    heading="Questions fréquentes sur le développement sur-mesure"
    items={faqs}
  />
</Layout>

<script>
  const tabBefore = document.getElementById('dev-tab-before');
  const tabAfter = document.getElementById('dev-tab-after');
  const panelBefore = document.getElementById('dev-panel-before');
  const panelAfter = document.getElementById('dev-panel-after');

  const setDevTab = (mode: 'before' | 'after') => {
    const isAfter = mode === 'after';
    if (panelBefore) panelBefore.classList.toggle('hidden', isAfter);
    if (panelAfter) panelAfter.classList.toggle('hidden', !isAfter);
    if (tabBefore) {
      tabBefore.setAttribute('aria-selected', String(!isAfter));
      tabBefore.classList.toggle('bg-cta', !isAfter);
      tabBefore.classList.toggle('text-cta-ink', !isAfter);
      tabBefore.classList.toggle('text-ink-secondary', isAfter);
    }
    if (tabAfter) {
      tabAfter.setAttribute('aria-selected', String(isAfter));
      tabAfter.classList.toggle('bg-cta', isAfter);
      tabAfter.classList.toggle('text-cta-ink', isAfter);
      tabAfter.classList.toggle('text-ink-secondary', !isAfter);
    }
  };

  tabBefore?.addEventListener('click', () => setDevTab('before'));
  tabAfter?.addEventListener('click', () => setDevTab('after'));
</script>
```

### `src/pages/services/formation-ia-entreprise.astro`

```astro
---
import Layout from '../../layouts/Layout.astro';
import FaqSection, { type FaqItem } from '../../components/FaqSection.astro';
import MeshBand3D from '../../components/MeshBand3D.astro';

const formats = [
  {
    code: 'FORMAT 01',
    duration: 'DEMI-JOURNÉE (3H30)',
    title: 'Atelier Découverte & Bonnes Pratiques',
    target: 'Dirigeants, cadres et équipes souhaitant démarrer sur des bases saines',
    description:
      "Comprendre clairement ce que l'IA sait faire (et ne sait pas faire) aujourd'hui, prendre en main les bons outils professionnels, éviter les pièges de confidentialité et réussir ses premières utilisations concrètes dès l'après-midi.",
    highlights: [
      'Démonstrations en direct sur vos documents types',
      'Charte simple de confidentialité pour vos salariés',
      'Méthode claire de formulation des consignes (prompts)',
    ],
  },
  {
    code: 'FORMAT 02',
    duration: '1 À 2 JOURS SUR-MESURE',
    title: 'Formation Opérationnelle Métier',
    target: 'Équipes administratives, commerciales, marketing, techniques ou support',
    description:
      "Formation 100 % pratique en petit groupe où chaque participant travaille directement sur ses propres tâches quotidiennes : rédaction, synthèse de dossiers lourds, analyse de tableaux, préparation commerciale et création d'assistants réutilisables.",
    highlights: [
      'Audit préalable de vos tâches chronophages inclus',
      'Création de modèles de consignes prêts à l’emploi',
      'Support récapitulatif remis à chaque participant',
    ],
  },
  {
    code: 'FORMAT 03',
    duration: 'ACCOMPAGNEMENT INDIVIDUEL',
    title: 'Coaching Dirigeant & Référent IA',
    target: 'Chef d’entreprise, gérant de PME ou responsable opérationnel',
    description:
      "Séances ciblées en tête-à-tête pour structurer votre stratégie IA, configurer votre propre environnement de travail sécurisé, gagner plusieurs heures de gestion par semaine et identifier les automatisations rentables pour votre structure.",
    highlights: [
      'Adaptation totale à votre agenda de dirigeant',
      'Choix objectif des outils et abonnements utiles',
      'Feuille de route concrète pour votre entreprise',
    ],
  },
];

const faqs: FaqItem[] = [
  {
    question: 'Faut-il avoir un bagage technique ou informatique pour suivre la formation ?',
    answer:
      "Aucun prérequis technique n'est nécessaire. Si vos collaborateurs savent envoyer un email et utiliser un traitement de texte ou un tableur, ils ont tout le bagage requis. J'explique chaque notion en français courant, sans jargon d'informaticien, à partir d'exemples tirés de votre activité quotidienne.",
  },
  {
    question: 'Combien de participants recommandez-vous par session ?',
    answer:
      "Pour garantir une formation réellement pratique où chacun manipule et repart avec des automatisations adaptées à son poste, je recommande des groupes de 3 à 10 participants maximum. Au-delà, il est souvent plus efficace d'organiser deux sessions distinctes par pôle métier (par exemple : administratif/gestion le matin, équipe commerciale l'après-midi).",
  },
  {
    question: 'Intervenez-vous directement dans nos locaux à Perpignan et dans le 66 ?',
    answer:
      "Oui. Basé à Perpignan, je me déplace sans intermédiaire dans vos locaux à Perpignan, Rivesaltes, Canet-en-Roussillon, Céret, Prades, Narbonne, dans toutes les Pyrénées-Orientales (66) et en Occitanie. J'anime également ces formations à distance en visioconférence interactive partout en France.",
  },
  {
    question: 'Abordez-vous la protection des données confidentielles de l’entreprise ?',
    answer:
      "C'est un pilier systématique de chacune de mes formations. Vos salariés apprennent concrètement quelles informations ne doivent jamais être collées dans un outil gratuit grand public, comment paramétrer correctement les espaces professionnels pour désactiver la réutilisation des données, et comment anonymiser un dossier sensible en quelques secondes.",
  },
  {
    question: 'Comment la formation est-elle personnalisée à notre secteur d’activité ?',
    answer:
      "Avant la session, nous faisons un point téléphonique de 30 minutes pour recenser vos outils actuels et 3 ou 4 exemples réels de tâches qui pèsent sur votre équipe (courriers types, relances, appels d'offres, synthèses techniques, tableaux). Le jour J, nous travaillons directement sur vos cas concrets plutôt que sur des exercices théoriques.",
  },
  {
    question: 'La formation est-elle finançable par un OPCO ou certifiée Qualiopi ?',
    answer:
      "En toute transparence, non : j'interviens en facturation directe B2B (prestation de conseil et atelier pratique sur-mesure), sans passer par les lourdeurs ni les surcoûts administratifs d'un organisme certifié Qualiopi. Résultat : un tarif final clair, souvent plus avantageux pour une PME que le reste à charge après montage d'un dossier OPCO, et une mise en place immédiate sans délai administratif.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
---

<Layout
  title="Formation IA Entreprise Perpignan (66) | ELIAN B."
  description="Formation IA pratique en entreprise à Perpignan, Rivesaltes, Pyrénées-Orientales (66) et en visio France. Formez vos équipes à gagner du temps avec l'IA en toute confidentialité."
  ogImage="/images/service-formation.webp"
  extraJsonLd={faqSchema}
>
  <!-- EN-TÊTE SERVICE ÉDITORIAL + VISUEL FULL-BLEED -->
  <section class="pt-16 pb-14 sm:pt-24 sm:pb-20">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <nav aria-label="Fil d'Ariane" class="font-mono text-xs text-ink-muted">
        <a href="/" class="transition-colors hover:text-cta-text">Accueil</a>
        <span class="mx-2">/</span>
        <span class="text-ink">Formation IA en entreprise</span>
      </nav>

      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h1 class="font-display text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Formation IA en entreprise : du concret pour vos équipes.
          </h1>
        </div>

        <div class="lg:col-span-5 lg:col-start-8 lg:self-end">
          <p class="max-w-[52ch] text-lg leading-relaxed text-ink-secondary">
            En présentiel à <strong class="font-semibold text-ink">Perpignan, Rivesaltes, dans toutes les Pyrénées-Orientales (66) et en Occitanie</strong>, ou en visio partout en France : formez vos dirigeants et collaborateurs à utiliser l'intelligence artificielle efficacement sur leurs vraies tâches quotidiennes.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact?sujet=formation"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-cta px-7 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
            >
              Demander un programme sur-mesure
            </a>
            <a
              href="/services/automatisation-ia-pme"
              class="btn-tactile inline-flex items-center justify-center rounded-lg bg-surface px-6 py-4 text-sm font-medium text-ink hover:bg-surface-hover hover:text-cta-text"
            >
              Automatisation IA pour PME →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VISUEL ÉDITORIAL ORGANIQUE ASYMÉTRIQUE (PARALLAXE FLUIDE) -->
  <section class="pb-20 sm:pb-28">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="scroll-parallax-frame aspect-[16/9] bg-surface lg:col-span-10 lg:col-start-2">
          <img
            src="/images/editorial-formation.jpg"
            alt="Atelier méditerranéen lumineux en chêne naturel, céramique mate et ombres végétales douces sur enduit clair"
            width="1376"
            height="768"
            loading="eager"
            decoding="async"
            data-parallax-speed="28"
            class="scroll-parallax-img h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- POURQUOI FORMER VOS ÉQUIPES MAINTENANT -->
  <section class="bg-surface py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:sticky lg:top-28 lg:col-span-7">

        <h2 class="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Vos salariés utilisent peut-être déjà l’IA : donnez-leur un cadre sûr.
          </h2>

          <div class="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-ink-secondary">
            <p>
              Dans la plupart des PME aujourd'hui, un fossé silencieux s'est installé : quelques collaborateurs débrouillards utilisent des outils IA personnels dans leur coin (parfois en y collant des tableaux financiers ou des contrats clients confidentiels), tandis que d'autres ont essayé cinq minutes, ont obtenu une réponse trop vague et ont conclu que « ça ne marche pas pour notre métier ».
            </p>
            <p>
              Une formation théorique qui raconte l'histoire des algorithmes pendant quatre heures ne règle aucun de ces deux problèmes. Ce dont une entreprise a besoin, c'est d'un <strong class="font-semibold text-ink">atelier pratico-pratique animé par quelqu'un qui construit réellement des systèmes IA</strong> et connaît leurs forces comme leurs limites exactes.
            </p>
            <p>
              Mon objectif en tant que formateur indépendant est simple : qu'à la fin de la journée, chaque participant ait économisé ses premières heures de travail sur ses propres dossiers, compris comment vérifier les résultats produits et adopté des réflexes irréprochables sur la confidentialité de vos données d'entreprise.
            </p>
          </div>
        </div>

        <div class="bg-canvas p-8 sm:p-10 lg:col-span-5">
          <span class="font-mono text-xs tracking-[0.08em] text-ink-muted">
            CE QUE VOS ÉQUIPES MAÎTRISERONT
          </span>
          <ul class="mt-6 space-y-5 text-sm text-ink">
            <li>
              <strong class="block font-display text-base font-semibold">Formuler des consignes précises et reproductibles</strong>
              <span class="mt-1 block text-ink-secondary">Obtenir du premier coup un résultat professionnel fidèle au ton de l'entreprise.</span>
            </li>
            <li>
              <strong class="block font-display text-base font-semibold">Synthétiser et exploiter des documents longs</strong>
              <span class="mt-1 block text-ink-secondary">Résumer des PDF techniques, comparer des devis ou préparer une réunion en 5 minutes.</span>
            </li>
            <li>
              <strong class="block font-display text-base font-semibold">Protéger le secret professionnel &amp; le RGPD</strong>
              <span class="mt-1 block text-ink-secondary">Paramétrer les comptes pro, savoir ce qu'on peut partager et éviter toute fuite.</span>
            </li>
            <li>
              <strong class="block font-display text-base font-semibold">Garder un esprit critique face aux réponses</strong>
              <span class="mt-1 block text-ink-secondary">Repérer immédiatement où l'IA excelle et où la vérification humaine reste indispensable.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- LES 3 FORMATS PROPOSÉS -->
  <section class="py-28 lg:py-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="max-w-2xl">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
          Trois formules adaptables à la taille et au rythme de votre PME.
        </h2>
      </div>

      <div class="mt-16 space-y-8">
        {
          formats.map((f) => (
            <article class="grid grid-cols-1 gap-8 bg-surface p-8 sm:p-10 lg:grid-cols-12 lg:gap-12">
              <div class="lg:col-span-5">
                <span class="inline-block font-mono text-xs font-medium text-cta-text">
                  {f.duration}
                </span>
                <h3 class="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {f.title}
                </h3>
                <p class="mt-2 text-sm text-ink-muted">
                  Public : {f.target}
                </p>
              </div>

              <div class="lg:col-span-7">
                <p class="max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                  {f.description}
                </p>
                <ul class="mt-6 space-y-2.5">
                  {f.highlights.map((h) => (
                    <li class="flex items-start gap-2.5 text-sm font-medium text-ink">
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-cta" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))
        }
      </div>
    </div>
  </section>

  <!-- BANDEAU 3D DE TRANSITION (100vw × 24vh) -->
  <MeshBand3D />

  <!-- ZONE D'INTERVENTION LOCALE 66 & FRANCE -->
  <section class="pb-28 lg:pb-36">
    <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7">

        <h2 class="font-display text-3xl font-semibold tracking-display text-ink sm:text-4xl">
            Un formateur local à Perpignan, disponible dans vos bureaux ou en visio.
          </h2>
          <p class="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Rien ne remplace une session en salle autour des vrais postes de travail de vos équipes. Installé à <strong class="font-semibold text-ink">Perpignan</strong>, j'interviens directement dans votre entreprise à Perpignan (Polygone Nord, Saint-Charles, Tecnosud), Rivesaltes, Le Soler, Thuir, Argelès-sur-Mer, dans l'ensemble des <strong class="font-semibold text-ink">Pyrénées-Orientales (66)</strong> et l'Aude / l'Hérault.
          </p>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Vos équipes sont réparties sur plusieurs villes en France ou en télétravail ? J'organise le même atelier en visioconférence interactive découpée en séquences dynamiques de 2h à 3h30, suivies très souvent par la création d'un <a href="/services/developpement-logiciel" class="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-cta-text">outil interne sur-mesure</a> lorsque l'équipe repère une tâche à automatiser complètement.
          </p>
        </div>

        <div class="bg-surface p-8 sm:p-10 lg:col-span-5">
          <p class="font-mono text-xs tracking-[0.08em] text-ink-muted">
            ORGANISER UNE SESSION
          </p>
          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">
            Indiquez-moi votre activité, l'effectif à former et votre localisation (66 ou visio). Je vous envoie une proposition de programme adapté et un tarif transparent.
          </p>
          <a
            href="/contact?sujet=formation"
            class="btn-tactile mt-8 inline-flex w-full items-center justify-center rounded-lg bg-cta px-6 py-4 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            Demander un devis formation IA →
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ + JSON-LD -->
  <FaqSection
    index="04 · FAQ"
    heading="Questions fréquentes sur la formation IA en entreprise"
    items={faqs}
  />
</Layout>
```

### `src/pages/services/integration-ia-harnais.astro`

```astro
---
import { SITE_URL } from '../../config/site';
const target = '/services/automatisation-ia-pme';
const canonical = `${SITE_URL}${target}`;
---

<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href={canonical} />
    <meta http-equiv="refresh" content={`0;url=${target}`} />
    <title>Redirection vers Automatisation IA pour PME | ELIAN B.</title>
  </head>
  <body>
    <p>
      Cette page a été déplacée vers
      <a href={target}>Automatisation IA pour PME</a>.
    </p>
    <script is:inline define:vars={{ target }}>
      window.location.replace(target);
    </script>
  </body>
</html>
```

## 4. Composants de contenu / données

### `src/components/RoiComparator.astro`

```astro
---
// Seul vrai tableau comparatif sobre : SaaS vs Sur-mesure sur 3 ans (PME de 15 collaborateurs)
---

<div class="w-full">
  <h3 class="font-display text-2xl font-semibold tracking-tight text-ink">
    Louer un logiciel ou posséder le vôtre ?
  </h3>
  <p class="mt-2 text-sm text-ink-secondary">
    Exemple concret pour une PME de 15 personnes sur 3 ans.
  </p>

  <div class="mt-8 overflow-x-auto">
  <table class="w-full min-w-[320px] border-collapse text-left text-sm">
    <thead>
      <tr class="border-b border-line font-mono text-xs text-ink-muted">
        <th scope="col" class="pb-3 font-normal">Approche</th>
        <th scope="col" class="pb-3 font-normal">Modèle économique</th>
        <th scope="col" class="pb-3 text-right font-normal">Coût sur 3 ans</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-line">
      <tr>
        <td class="py-5 pr-4 align-top font-display font-semibold text-ink">
          Abonnements SaaS
        </td>
        <td class="py-5 pr-4 align-top text-ink-secondary">
          Facture mensuelle par salarié qui augmente à chaque recrutement, sans jamais être propriétaire de l'outil.
        </td>
        <td class="py-5 text-right align-top font-mono text-lg font-medium tabular-nums text-ink-secondary whitespace-nowrap">
          ~24 300 €
        </td>
      </tr>
      <tr>
        <td class="py-5 pr-4 align-top font-display font-semibold text-ink">
          Outil sur-mesure
        </td>
        <td class="py-5 pr-4 align-top text-ink-secondary">
          Forfait initial clair + hébergement léger. Zéro licence par utilisateur : le logiciel vous appartient durablement.
        </td>
        <td class="py-5 text-right align-top font-mono text-lg font-medium tabular-nums text-ink whitespace-nowrap">
          ~11 800 €
        </td>
      </tr>
    </tbody>
    <tfoot>
      <tr class="border-t border-line">
        <td colspan="2" class="pt-6 text-sm font-medium text-ink-secondary">
          Économie estimée dès 3 ans
        </td>
        <td class="pt-6 text-right font-mono text-2xl font-semibold tabular-nums text-cta-text whitespace-nowrap">
          +12 500 €
        </td>
      </tr>
    </tfoot>
  </table>
  </div>

  <p class="mt-4 font-mono text-xs tabular-nums text-ink-muted">
    Base indicative : 45 €/mois/salarié en SaaS contre 10 000 € de forfait initial + 50 €/mois d'hébergement.
  </p>
</div>
```

### `src/components/InferenceBench.astro`

```astro
---
// Encart éditorial clair orienté dirigeant (remplace l'ancien benchmark technique VRAM/GGUF)
const pillars = [
  {
    label: 'Confidentialité',
    title: 'Vos données restent chez vous',
    description:
      "L'IA fonctionne sur un serveur dédié dans vos locaux ou hébergé en France : vos devis, contrats et fichiers clients ne partent jamais vers des plateformes tierces.",
  },
  {
    label: 'Réactivité',
    title: 'Fluide au quotidien pour vos équipes',
    description:
      "Des réponses en moins d'une seconde sur un matériel compact et sobre, pensé pour accompagner vos collaborateurs sans temps d'attente.",
  },
  {
    label: 'Budget maîtrisé',
    title: 'Un coût fixe, sans surprise',
    description:
      "Aucune facturation au nombre de messages ou d'utilisateurs : votre outil grandit avec votre entreprise sans faire exploser vos frais mensuels.",
  },
];
---

<div class="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-surface p-8 sm:p-10">
  <!-- Décoration géométrique éditoriale discrète (neutres chauds, zéro bleu décoratif) -->
  <svg
    viewBox="0 0 320 180"
    fill="none"
    aria-hidden="true"
    class="pointer-events-none absolute -right-8 -top-6 h-44 w-72 text-line opacity-60"
  >
    <circle cx="240" cy="40" r="110" stroke="currentColor" stroke-width="1" />
    <circle cx="240" cy="40" r="76" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6" />
    <circle cx="240" cy="40" r="42" stroke="currentColor" stroke-width="1" />
    <line x1="110" y1="40" x2="310" y2="40" stroke="currentColor" stroke-width="1" opacity="0.5" />
    <line x1="240" y1="0" x2="240" y2="165" stroke="currentColor" stroke-width="1" opacity="0.5" />
  </svg>

  <div class="relative">
    <p class="font-mono text-xs font-medium tracking-[0.04em] text-ink-muted">
      En pratique pour votre PME
    </p>
    <h3 class="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
      Ce que nos tests garantissent sur le terrain
    </h3>

    <div class="mt-8 space-y-5">
      {
        pillars.map((item, idx) => (
          <div class="rounded-2xl bg-canvas p-5">
            <div class="flex items-baseline justify-between gap-3">
              <p class="font-display text-base font-semibold text-ink">{item.title}</p>
              <span class="shrink-0 font-mono text-[11px] text-ink-muted">
                0{idx + 1} · {item.label}
              </span>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              {item.description}
            </p>
          </div>
        ))
      }
    </div>
  </div>

  <p class="relative mt-6 text-xs leading-relaxed text-ink-muted">
    Chaque architecture est éprouvée en conditions réelles au Lab avant d'être déployée chez un client.
  </p>
</div>
```

### `src/components/HarnessPipeline.astro`

```astro
---
// Parcours éditorial en 4 étapes — Typographie libre et espace blanc (zéro cadre, zéro ligne interne)
const stages = [
  {
    title: 'Collecte de vos sources existantes',
    detail:
      "Connexion directe à vos boîtes mail, devis PDF, tableurs et logiciels actuels sans bouleverser les habitudes de vos équipes.",
  },
  {
    title: 'Protection & confidentialité',
    detail:
      "Les informations sensibles (noms, montants, coordonnées bancaires) sont protégées automatiquement avant tout traitement.",
  },
  {
    title: 'Vérification & structuration',
    detail:
      "Vos données sont nettoyées et contrôlées selon vos règles métier. Si une information manque, le système la signale au lieu d'inventer.",
  },
  {
    title: 'Mise à jour & validation en un clic',
    detail:
      "Tableaux de bord à jour, fiches prêtes à relire ou synchronisation avec votre gestion : vos équipes gardent toujours le dernier mot.",
  },
];
---

<div class="w-full">
  <ol class="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
    {
      stages.map((s) => (
        <li>
          <h3 class="font-display text-lg font-semibold leading-snug text-ink">
            {s.title}
          </h3>
          <p class="mt-2.5 max-w-[42ch] text-sm leading-relaxed text-ink-secondary">
            {s.detail}
          </p>
        </li>
      ))
    }
  </ol>

  <!-- 3 métriques d'impact business en typographie libre -->
  <dl class="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-3">
    <div>
      <dt class="font-mono text-3xl font-medium tabular-nums text-ink sm:text-4xl">0 €</dt>
      <dd class="mt-2 text-sm text-ink-secondary">de licence mensuelle par salarié</dd>
    </div>
    <div>
      <dt class="font-mono text-3xl font-medium tabular-nums text-ink sm:text-4xl">100 %</dt>
      <dd class="mt-2 text-sm text-ink-secondary">propriété du code source livré</dd>
    </div>
    <div>
      <dt class="font-mono text-3xl font-medium tabular-nums text-ink sm:text-4xl">100 %</dt>
      <dd class="mt-2 text-sm text-ink-secondary">données maîtrisées &amp; confidentielles</dd>
    </div>
  </dl>
</div>
```

### `src/components/FaqSection.astro`

```astro
---
export interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  index?: string;
  heading?: string;
  items: FaqItem[];
}

const {
  heading = 'Questions fréquentes',
  items,
} = Astro.props;
---

<section class="py-24 sm:py-28 lg:py-36">
  <div class="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
    <div class="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
      <div class="lg:col-span-4">
        <h2 class="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
          {heading}
        </h2>
      </div>

      <div class="divide-y divide-line/60 lg:col-span-7 lg:col-start-6">
        {
          items.map((item, idx) => (
            <details class="group py-7 first:pt-0 last:pb-0" open={idx === 0}>
              <summary class="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 class="font-display text-lg font-semibold text-ink transition-colors group-hover:text-cta-text sm:text-xl">
                  {item.question}
                </h3>
                <span
                  class="flex h-7 w-7 shrink-0 items-center justify-center font-mono text-base text-ink-muted transition-transform duration-200 group-open:rotate-45 group-hover:text-cta-text"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div class="pt-4">
                <p class="max-w-[58ch] text-base leading-relaxed text-ink-secondary">
                  {item.answer}
                </p>
              </div>
            </details>
          ))
        }
      </div>
    </div>
  </div>
</section>
```

## 5. Inventaire synthétique des composants 3D / Canvas

### `DenseMeshCanvas.astro`
- **Rendu :** Topographie générative FBM + domain warping (PlaneGeometry 28×22, 160×130) avec shader GLSL à iso-contours majeurs/mineurs anti-aliasés (fwidth), fine grille méridienne, dithering ordonné Bayer 4×4 sur les pentes, onde de scan + puits magnétique au curseur (accent dynamique --cta-text vermillon #FF4D1C/#FF7852), constellation de 900 micro-nœuds (THREE.Points) et plongée caméra 3D fluide au scroll. DPR <= 2, pause IntersectionObserver, dispose(), fallback SVG.
- **Utilisé sur :** `src/pages/index.astro`

### `ContactMeshCanvas.astro`
- **Rendu :** Champ d'interférence radial Full-Bleed (PlaneGeometry 24×10, 120×40) avec shader GLSL à iso-contours + anneaux concentriques interférométriques (fwidth), ondes au curseur et jusqu'à 4 ondes de choc concentriques simultanées déclenchées par l'événement CustomEvent 'elianb-contact-pulse'. Accent dynamique --cta-text, DPR <= 2, pause hors viewport, fallback SVG.
- **Utilisé sur :** `src/pages/contact.astro`

### `MeshBand3D.astro`
- **Rendu :** Bandeau 3D pleine largeur (100vw × 24vh, PlaneGeometry 24×8, 120×32) à torsion hélicoïdale architecturale, iso-contours anti-aliasés (fwidth), fibres longitudinales et veine d'énergie lumineuse (--cta-text) traversant le ruban, réactif au curseur. DPR <= 2, pause hors viewport, fallback SVG.
- **Utilisé sur :** `src/pages/lab.astro`, `src/pages/services/automatisation-ia-pme.astro`, `src/pages/services/developpement-logiciel.astro`, `src/pages/services/formation-ia-entreprise.astro`

### `NeuralDataSculpture.astro`
- **Rendu :** Interlude 3D (52vh) dans l'exact langage graphique du Hero (PlaneGeometry 28×18, 150×110) : topographie générative FBM à iso-contours anti-aliasés (fwidth), dithering Bayer 4×4, onde de scan (--cta-text) et plongée caméra fluide pilotée par la progression du scroll. DPR <= 2, pause hors viewport, fallback SVG.
- **Utilisé sur :** `src/pages/lab.astro`, `src/pages/realisations.astro`

### `VectorFieldCanvas.astro`
- **Rendu :** Interlude 3D pleine largeur (100vw × 45vh) : champ volumétrique de 3 000 aiguilles 3D (InstancedMesh BoxGeometry 100×30) sculptées en relief Z, orientées en 3D (tangage/lacet/roulis) par deux vortex mobiles, un dipôle magnétique au curseur et la vitesse du scroll. Transition de couleur neutre vers --cta-text.
- **Utilisé sur :** `src/pages/index.astro`

### `OrganicSculpture.astro`
- **Rendu :** Sculpture 3D organique procédurale (géométrie sphérique/toroïdale déformée par bruit GLSL en nuances neutres + accent --cta-text). Composant présent dans src/components/.
- **Utilisé sur :** *Non utilisé actuellement (composant archivé dans `src/components/`)*

### `SculptureInterlude3D.astro`
- **Rendu :** Interlude sculptural 3D pleine largeur à géométrie procédurale fluide et éclairage directionnel sobre. Composant présent dans src/components/.
- **Utilisé sur :** *Non utilisé actuellement (composant archivé dans `src/components/`)*

### `FluidRibbon.astro`
- **Rendu :** Ruban 3D fluide ondulant (PlaneGeometry / shader sinusoïdal translucide avec reflets --cta-text). Composant présent dans src/components/.
- **Utilisé sur :** *Non utilisé actuellement (composant archivé dans `src/components/`)*

### `WaveInterlude3D.astro`
- **Rendu :** Interlude 3D d'onde topographique fluide (PlaneGeometry + shader d'ondulation douce). Composant présent dans src/components/.
- **Utilisé sur :** *Non utilisé actuellement (composant archivé dans `src/components/`)*

### `TensorCanvas.astro`
- **Rendu :** Surface topographique fluide 3D (PlaneGeometry 7.2×7.2, 96×96) avec shader GLSL simplex noise, calcul de normales analytiques et ondulation au survol. Composant présent dans src/components/.
- **Utilisé sur :** *Non utilisé actuellement (composant archivé dans `src/components/`)*

## 6. Cartographie des images (`public/images/`)

### `/images/about-architecture.webp` (132.2 Ko)
  - `src/layouts/Layout.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*
  - `src/pages/a-propos.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*

### `/images/editorial-data-flow.jpg` (553.8 Ko)
  - `src/pages/lab.astro` — `alt` : Strates de verre cannelé translucide et pierre calcaire traversées par un fin faisceau bleu encre
  - `src/pages/realisations.astro` — `alt` : Strates de verre cannelé translucide et pierre calcaire traversées par un fin faisceau bleu encre

### `/images/editorial-dev.jpg` (479.4 Ko)
  - `src/pages/index.astro` — `alt` : Sculpture architecturale brutaliste en béton brut sous lumière matinale
  - `src/pages/realisations.astro` — `alt` : Sculpture architecturale en pierre calcaire travertin et aluminium brossé sous lumière matinale
  - `src/pages/services/developpement-logiciel.astro` — `alt` : Sculpture architecturale organique en pierre calcaire travertin et aluminium brossé sous lumière matinale méditerranéenne

### `/images/editorial-formation.jpg` (755.7 Ko)
  - `src/pages/index.astro` — `alt` : Volumes architecturaux brutalistes en pierre claire et ombres géométriques
  - `src/pages/realisations.astro` — `alt` : Atelier méditerranéen lumineux en chêne naturel et ombres végétales douces sur enduit clair
  - `src/pages/services/formation-ia-entreprise.astro` — `alt` : Atelier méditerranéen lumineux en chêne naturel, céramique mate et ombres végétales douces sur enduit clair

### `/images/editorial-ia.jpg` (582.5 Ko)
  - `src/pages/index.astro` — `alt` : Monolithes brutalistes séparés par un fin faisceau bleu encre
  - `src/pages/services/automatisation-ia-pme.astro` — `alt` : Prisme en verre optique organique et onde de verre dépoli réfractant un fin faisceau bleu encre sur pierre claire

### `/images/editorial-studio-arch.jpg` (542.2 Ko)
  - `src/pages/a-propos.astro` — `alt` : Arche architecturale en travertin chaud et lumière dorée matinale dans un studio minimaliste méditerranéen

### `/images/lab-silicon.webp` (93.8 Ko)
  - `src/pages/index.astro` — `alt` : Macro photographie d'une puce en silicium sombre illustrant le laboratoire R&D d'inférence locale
  - `src/pages/lab.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*

### `/images/service-dev.webp` (80.5 Ko)
  - `src/pages/index.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*
  - `src/pages/services/developpement-logiciel.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*

### `/images/service-formation.webp` (85 Ko)
  - `src/pages/services/formation-ia-entreprise.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*

### `/images/service-ia.webp` (58.5 Ko)
  - `src/pages/services/automatisation-ia-pme.astro` — `alt` : *(utilisé en ogImage ou sans alt direct sur cette ligne)*

