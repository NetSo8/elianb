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
