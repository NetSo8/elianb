# DESIGN.md — elianb.dev (Éditorial Ingénierie Système · Satoshi & Outremer)

> Système de design verrouillé pour **ELIAN B.** (**Elian Bourdil**).
> Positionnement : **Ingénierie système, création de logiciels natifs et d'outils locaux sur-mesure** (rapides, autonomes, hors-ligne, installés sur les machines du client, sans dépendance cloud ni abonnement mensuel).
> Direction artistique : éditorial contemporain fluide, zéro container inutile, typographie unique **Satoshi**, encre profonde (`#0E0F12`) / papier chaud (`#F6F4EF`) et accent bleu outremer (`#2F5BFF` / `#1E40AF`).

---

## 1. Typographie unique : Satoshi

- **Police unique** : `Satoshi` (Fontshare — graisses `400`, `500`, `700`, `900`) pour **tout le site** : titres, paragraphes, boutons, labels et numéros (`1`, `2`, `3`).
- **Zéro police monospace** (`Geist Mono` supprimée) : pas d'esthétique « terminal / hacker ».
- **Chiffres** : `font-variant-numeric: tabular-nums` sur tous les délais, prix et mesures.
- **Titres H1** : 5 à 8 mots maximum, humains et directs, sans mention géographique forcée.

---

## 2. Palette (WCAG AA+ vérifié)

### Mode Sombre (`[data-theme="dark"]` — Défaut)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#0E0F12` | Fond principal (Encre profonde) |
| `--bg-surface` | `#15171C` | Surface tonale douce (alternance de section, jamais de cartes empilées) |
| `--bg-surface-hover` | `#1C1F26` | Survol subtil des éléments interactifs |
| `--text-primary` | `#F4F2ED` | Titres et texte principal (`17.2:1`) |
| `--text-secondary` | `#A6A8B1` | Paragraphes (`7.6:1`) |
| `--text-muted` | `#747782` | Métadonnées discrètes (`4.6:1`) |
| `--border-subtle` | `#23262E` | Filets horizontaux légers |
| `--cta` | `#2F5BFF` | Boutons d'action principaux |
| `--cta-hover` | `#4A70FF` | Survol des boutons |
| `--cta-text` | `#7393FF` | Liens actifs, survols, accent 3D (`6.3:1`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton |

### Mode Clair (`[data-theme="light"]`)
| Token CSS | Hex | Rôle |
| --- | --- | --- |
| `--bg-canvas` | `#F6F4EF` | Fond principal (Papier éditorial chaud) |
| `--bg-surface` | `#ECE9E1` | Surface tonale douce |
| `--bg-surface-hover` | `#E3DFD5` | Survol subtil |
| `--text-primary` | `#121316` | Titres et texte principal (`16.8:1`) |
| `--text-secondary` | `#4B4D54` | Paragraphes (`7.7:1`) |
| `--text-muted` | `#686B73` | Métadonnées discrètes (`4.9:1`) |
| `--border-subtle` | `#DDD9CF` | Filets horizontaux légers |
| `--cta` | `#1E40AF` | Boutons d'action principaux (`8.1:1`) |
| `--cta-hover` | `#1D4ED8` | Survol des boutons |
| `--cta-text` | `#1E40AF` | Liens actifs, survols, accent 3D (`7.3:1`) |
| `--cta-ink` | `#FFFFFF` | Texte sur bouton |

---

## 3. Surfaces, Rayons & 3D

- **Zéro container inutile** : pas de boîtes encadrées autour des arguments, étapes ou services. La hiérarchie repose sur la typographie, l'espace blanc et des filets horizontaux discrets.
- **Rayons subtils** : `rounded-md` (`6px`) uniquement sur les boutons et contrôles interactifs. Zéro ombre portée.
- **Une seule scène 3D** : `<DenseMeshCanvas />` intégrée dans le Hero de la page d'accueil (DPR `<= 2`, pause `IntersectionObserver`, zéro allocation dans `rAF`, `dispose()`, fallback SVG). Zéro interlude 3D posé au milieu des pages.
