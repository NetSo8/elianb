---
title: "Pourquoi ce Lab & Notes Techniques"
date: "2026-12-14"
category: "Note d'introduction"
summary: "Documenter concrètement comment fonctionnent les outils IA, où ils échouent (fuites de contexte, injections de prompts basiques) et comment les sécuriser simplement."
draft: false
---

Cet espace regroupe mes notes de terrain autour de trois sujets liés : **l'inférence IA locale**, **la sécurité pragmatique des intégrations IA** et **l'ingénierie logicielle sobre**.

L'objectif n'est pas de publier des billets marketing ni de prétendre à des audits offensifs complexes, mais de documenter ce que je teste réellement sur matériel et architectures concrètes :

- **Comprendre le fonctionnement réel** : quantification, consommation VRAM, latence, qualité de récupération documentaire (RAG) et limites des modèles compacts.
- **Observer où les systèmes échouent** : fuites de contexte involontaires, droits d'accès mal cloisonnés dans un RAG, injections de prompts basiques via des documents externes, ou données sensibles envoyées sans filtre vers des APIs tierces.
- **Proposer des garde-fous simples et reproductibles** : cloisonnement en amont du modèle, pseudonymisation avant appel externe, validation stricte des sorties et déploiement local lorsque la confidentialité l'impose.

Les prochaines notes techniques seront ajoutées ici au fil des expérimentations et des cas rencontrés.
