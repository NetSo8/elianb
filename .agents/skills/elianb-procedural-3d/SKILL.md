---
name: elianb-procedural-3d
description: Règles strictes pour tout rendu 3D procédural dans le projet elianb (Three.js, shaders GLSL/WGSL, budget GPU, cycle de vie, dégradation gracieuse et esthétique industrielle sombre).
---

# elianb-procedural-3d

Règles strictes applicables à tout composant ou rendu 3D du projet :

- **Zéro modèle 3D externe (`.glb`, `.gltf`, `.fbx`)** : Tout rendu 3D doit être 100 % procédural (Three.js `InstancedMesh`, géométries mathématiques ou shaders GLSL/WGSL).
- **Budget GPU strict** : `devicePixelRatio` plafonné à `Math.min(window.devicePixelRatio, 2)`.
- **Gestion du cycle de vie** : Mise en pause automatique de la boucle `requestAnimationFrame` via `IntersectionObserver` dès que le canvas quitte le viewport, et `dispose()` complet au démontage.
- **Zéro allocation mémoire dans la boucle de rendu** : Réutiliser `Matrix4`, `Vector3`, `Color`.
- **Dégradation gracieuse** : Sur mobile (`< 768px`) ou si WebGL/WebGPU échoue, afficher un fallback SVG vectoriel statique minimaliste.
- **Esthétique** : Rendu industriel/scientifique sombre (fond `#09090B`, accent unique `#D95D39`, lignes fines ou voxels instanciés, léger dithering ordonné façon Bayer, aucun effet néon ou flou excessif).
