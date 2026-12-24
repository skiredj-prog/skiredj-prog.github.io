# Index de la documentation

Cet index classe les documents internes de ce dépôt. Aucun n’est déplacé : chacun
reste à son chemin, et cette page dit ce qu’il est. Le site ne publie pas `docs/`,
mais le dépôt est public.

Le site décrit **TENIR-Gov 5.7.7** (PyPI, 16 décembre 2026, tag `v5.7.7`).

Trois classes :

- **Courant** : décrit le site et ses contrôles tels qu’ils sont sur `main`. Se met à jour avec eux.
- **Référence** : décision, cadrage ou contrat. Ne se réécrit pas : une révision est un nouveau fichier.
- **Historique** : trace liée à une date ou à un commit. Le contenu reste tel quel et se lit comme l’état de cette date.

## Courant

| Document | Ce qu’il couvre |
| --- | --- |
| [README](../README.md) | Lancer, construire et publier le site ; sources des textes |
| [Consignes de travail](../CLAUDE.md) (EN) | Étapes à suivre avant de modifier une page |
| [Profil d’interface](../.ux-profile.md) (EN) | Voix, accessibilité, couleurs et formulations interdites |
| [Contrôles de publication](SITE_RELEASE_GATES.md) (EN) | Vérifications avant et après une mise en ligne, retour arrière |
| [Registre des actifs](maintenance/ASSET_REGISTRY.md) (EN) | Versions, sources, limites et écarts ouverts de chaque produit affiché |
| [Offres payantes](releases/website-offers.md) (EN) | Où changer le prix, la durée et les places de Leap Readiness et de l’Audit Flash |
| [Magazine](../src/data/magazine/README.md) | Textes sources, routes et génération des PDF |

## Référence

| Document | Date | Ce qu’il fixe |
| --- | --- | --- |
| [Direction du site](TENIR_LABS_CANONICAL_DIRECTION.md) | 2026-10-30 | Cadrage éditorial, règles de statut, formulations interdites |
| [Publics et contenus](../AUDIENCE_AND_CONTENT.md) | avant le 2026-11-09 | Hypothèses sur les besoins des visiteurs |
| [Carte des produits](maintenance/PRODUCT_MATRIX_2D.md) | avant le 2026-11-09 | Classement affiché sur la page Produits |
| [Publication du kit hors ligne v0.1.0](maintenance/WORKBENCH_V010_RELEASE_GATE.md) (EN) | avant le 2026-11-09 | Procédure liée à l’empreinte exacte du kit, non publié |
| [Contrat de distribution du kit v0.1.0](releases/workbench-v0.1.0.md) (EN) | avant le 2026-11-09 | Taille, empreinte et statut du kit ; lu par `data/workbench-publication.v1.json` |
| [Sources du magazine n° 02](magazine/N02_V2_RESEARCH_20261204.md) | 2026-12-04 | Source et limite de chaque affirmation |

## Historique

| Document | Date | Trace de |
| --- | --- | --- |
| [Diagnostic d’exécution : choix éditoriaux](maintenance/EXECUTION_DIAGNOSTIC_COMMERCIAL.md) (EN) | 2026-10-25 | Première page du diagnostic spécialisé, avant l’offre actuelle |
| [Sprint 1 : rejouer une action](releases/sprint-1-replay.md) | 2026-10-28 | Livraison du replay en six étapes |
| [Sprint 1 : consigne de revue](releases/sprint-1-peer-review.md) | 2026-10-28 | Mission confiée au relecteur |
| [Sprint 1 : suite de la revue](releases/sprint-1-peer-review-response.md) | 2026-10-28 | Corrections des quatre constats |
| [Sprint 2 : acteurs et preuves](releases/sprint-2-replay.md) | 2026-10-28 | Livraison du replay en huit événements |
| [Sprint 3 : mises en situation](releases/sprint-3-reflections.md) | 2026-10-28 | Trois questions ajoutées au replay |
| [Démonstration du journal](releases/log-blind-spot-demo.md) | 2026-10-28 | Conception de la page « Ce que le journal ne voit pas » |
| [Audit langage et accessibilité](audits/AUDIT_LANGUAGE_ACCESSIBILITY_2026-10-30.md) | 2026-10-30 | État du site à cette date |
| [Refonte du parcours](../UX_REDESIGN.md) | avant le 2026-11-09 | Navigation par besoins, remplacée le 2026-11-16 par quatre sections |
| [Revue du PDF du magazine n° 01](magazine/N01_WINDOWS_REVIEW_20261120.md) (EN) | 2026-11-20 | Contrôle d’un PDF candidat, publication en attente à cette date |

« Avant le 2026-11-09 » : le document ne porte pas de date et figure dans le premier
commit de ce dépôt.

Les documents de `public/tenir-estate/` sont publiés avec le site. Ils ne sont pas
classés ici.

`public/tenir-estate/app/` est généré à partir de l’atelier privé et ne se modifie pas à la
main. `npm run check:tenir-estate` vérifie, après la construction du site, que les pages FR et
EN disent la même chose que ces données. La table du noyau affichée par « Analyze a System »
se régénère ou se vérifie avec `scripts/build_kernel_grid.py`.
