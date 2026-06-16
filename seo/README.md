# SEO Parfum-Similaire — livrables (Option A stricte · made in France · sans marque ni fabricant)

Décisions actées (2026-06-13) : **fichiers d'abord** (rien poussé sur le live sans validation) ·
**dédoublonnage = garder fiche taggée + 301** · **familles olfactives = attendre donnée GBI**.

| # | Livrable | Statut | Fichier |
|---|---|---|---|
| 4 | **Cartographie 301** (193 redirects, ~189 handles) | ✅ FAIT | `redirects-301.csv` + `build-301.mjs` |
| — | Catalogue normalisé (ancien→nouveau handle) | ✅ FAIT | `catalogue-normalise.csv` |
| — | Doublons à supprimer (20) | ✅ FAIT | `produits-a-supprimer.csv` |
| — | Collisions de code à arbitrer (9) | ⚠️ TOI | `collisions-a-arbitrer.csv` |
| 1 | Metas **collections** genre (5) | ✅ FAIT | `META-COLLECTIONS.md` |
| 1 | Metas **produits** (165-168) | ⏸ GBI | `META-PRODUITS-TEMPLATE.md` (formule + script prêt) |
| 2 | Architecture **familles olfactives** + fusion doublons collections | ⏸ GBI / partiel | rationalisation décrite dans `META-COLLECTIONS.md` |
| 3 | Page pilier `/familles-olfactives/` + 5 articles blog + blocs intro | ⬜ À FAIRE | — |
| 4b| Page **Fabrication française** (E-E-A-T, sans nommer le fabricant) | ⬜ À FAIRE | — |
| 5 | **FAQ + schema FAQPage** | ⬜ À FAIRE | — |
| 5b| Schema Product/Breadcrumb/Article/Organization (sans fabricant) | ⬜ À FAIRE | — |
| 6 | **Données en attente** | voir ci-dessous | — |

## Nouveau schéma de handle
`parfum-{genre}-{code}` (ex. `parfum-femme-f16`, `parfum-homme-h20`, `parfum-mixte-m13`).
Sans marque, **permanent** (la famille olfactive vit dans les COLLECTIONS, pas dans le handle →
pas de re-redirect quand GBI arrivera). Genre déduit de la lettre du code (plus fiable que les tags).

## ⚠️ Arbitrages qui te reviennent (collisions de code)
9 fiches partagent un code avec une autre référence (glitch de clones « -copie ») :
H02, H03, H04, H05, H06 (chaîne décalée d'un cran) + M29. Voir `collisions-a-arbitrer.csv`.
→ Décide quel produit garde le code ; je réattribue les codes libres et complète le 301.

## Livrable 6 — données en attente
1. **Famille olfactive + descripteurs par produit** (source GBI) → débloque metas produits + collections famille.
2. **Concentration réelle / contenance** → toujours non validé (« 30% » à ne pas propager).
3. **Avis clients réels** → requis pour aggregateRating (sinon pas de note dans le schema).
4. **Visuels / footage** atelier français génériques (sans élément traçable : enseigne, ville, machines identifiables).
5. **Validation juridique finale** des tournures « inspiré des grandes signatures » avant publication.

## Comment charger le 301 dans Shopify
Admin → Boutique en ligne → Navigation → **Redirections d'URL** → Importer → `redirects-301.csv`.
À faire AU MOMENT où les nouveaux handles sont publiés (jamais avant, jamais après).
