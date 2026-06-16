# AUDIT CATALOGUE — état réel relevé via connecteur Shopify (2026-06-13)

Store : www.parfum-similaire.com — Basic, EUR, 7 collections, **194 produits**.
SEO title / SEO description : **null sur les 194 produits ET les 7 collections** (vide total confirmé).

> Ce fichier est la colonne vertébrale des livrables : il faut un catalogue PROPRE
> avant d'écrire les metas (#1), de figer le 301 (#4) et de bâtir les collections
> famille (#2). On ne réécrit jamais un handle sans son 301, donc la liste des
> handles définitifs doit être arrêtée AVANT publication.

---

## 1. Les 7 collections

| Handle | Titre actuel | Type | Produits | Problème |
|---|---|---|---|---|
| frontpage | Page d'accueil | manuelle | 46 | techniquement noindex-able, pas une collection SEO |
| femme | FEMME | smart (tag `femme`) | 62 | genre seul, 0 meta |
| homme | HOMME | smart (tag `Homme`) | 43 | genre seul, 0 meta |
| mixtes | UNISEX | smart (tag `Mixtes`) | 52 | genre seul, 0 meta |
| les-collections-privees | LES COLLECTIONS PRIVÉES | manuelle | 4 | flou |
| top-10 | TOP 10 | smart (tag `top 10`) | 10 | **cannibalise** new-top-10 |
| new-top-10 | NEW TOP 10 | smart (tag `iconiques`) | 11 | **cannibalise** top-10 |

→ Aucune collection par **famille olfactive**. C'est tout le gisement longue traîne qui manque.
→ `top-10` + `new-top-10` = doublon best-sellers à fusionner (1 seule collection).

## 2. Données olfactives = QUASI ABSENTES (donnée en attente n°1)

Les tags ne portent presque jamais la famille olfactive. Sur 194 produits :
- ~3 ont un tag famille, dont **des données sales** : « Bambu » (H06) est taggé à la fois
  `femme` ET `Homme` + 4 familles ; M27 a un tag parasite `sucre noir`.
- Le reste : uniquement un tag de **genre** (femme / Homme / Mixtes), souvent absent sur les doublons.

**Conséquence :** la famille olfactive de chaque produit ne peut PAS venir du store.
Deux sources possibles : (a) fiche fournisseur (GBI) — à demander ; (b) classification
provisoire par la famille publiquement documentée de la signature de référence, **chaque
ligne marquée « à valider GBI »**, sans jamais inventer de pyramide de notes.

## 3. Genre incohérent

Ex. : H28 « Scandal Homme » est taggé `femme`. Les doublons « New site » n'ont aucun tag
genre → invisibles dans les collections smart. À normaliser pendant le dédoublonnage.

## 4. DOUBLONS STRICTS à supprimer (garder la fiche taggée/typée, supprimer le clone vide)

Clone vide = `productType` "" + aucun tag + vendor « New site Parfum-similaires ».

| Code | Réf. | GARDER (handle) | SUPPRIMER (handle clone) |
|---|---|---|---|
| F01 | Because it's you | parfum-inspire-a-because-its-you | parfum-f01-similaire-a-because-its-you |
| F03 | Amor Amor | parfum-inspire-a-amor-amor | parfum-f03-similaire-a-amor-amor |
| F04 | Loulou | parfum-inspire-a-loulou | parfum-f04-similaire-a-loulou |
| F16 | La vie est belle | parfum-inspire-a-la-vie-est-belle | parfum-f16-similaire-a-la-vie-est-belle |
| F17 | La nuit trésor | parfum-inspire-a-la-nuit-tresor | parfum-f17-similaire-a-la-nuit-tresor |
| F21 | Black Opium | parfum-f21-similaire-a-black-opium | parfum-f21-similaire-a-black-opium-1 |
| F29 | Si | parfum-f29-similaire-a-si-de-armani | parfum-f29-similaire-a-si |
| F36 | Libre | parfum-f36-similaire-a-libre | parfum-f36-similaire-a-libre-1 |
| F37 | Alien | parfum-f37-similaire-a-alien | parfum-f37-similaire-a-alien-1 |
| F38 | Angel | parfum-f38-similaire-a-angel | parfum-f38-similaire-a-angel-1 |
| H02 | Stronger With You | parfums-inspire-a-stronger-with-you | parfum-h02-similaire-a-stronger-with-you |
| H03 | Chrome | parfum-inspire-a-chrome | parfum-h03-similaire-a-chrome |
| H07 | Aventus | parfum-inspire-a-attrape-reves | parfum-h07-similaire-a-aventus |
| H21 | Code | parfum-h21-similaire-a-code | parfum-h21-similaire-a-code-1 |
| H22 | Wanted | parfum-h22-similaire-a-wanted | parfum-h22-similaire-a-wanted-1 |
| H41 | Kouros | parfum-h41-similaire-a-kouros | parfum-h41-similaire-a-kouros-1 |
| H42 | La Nuit de l'Homme | parfum-h42-similaire-a-la-nuit-de-lhomme | parfum-h42-similaire-a-la-nuit-de-lhomme-1 |
| M14 | Supreme Bouquet | parfum-m14-similaire-a-supreme-bouquet | parfum-m14-similaire-a-supreme-bouquet-1 |

→ **18 doublons stricts** à supprimer (chacun avec un 301 du handle supprimé → fiche gardée).

## 5. COLLISIONS DE CODE / handle ≠ titre (arbitrage humain requis)

Des fiches clonées (« -copie ») ont gardé l'ancien handle pendant que le titre/code changeait.
Un même code coiffe alors 2 références différentes. À renuméroter ou fusionner :

- **H02** : « First Instinct Blue » vs « Stronger With You »
- **H03 / H04 / H05 / H06** : chaîne décalée Chrome / Colonia Oud / Colonia Intensa / 1881 /
  Agua Fresca / Allure / Bambu — la numérotation a glissé d'un cran.
- **M29** : 3 fiches (« Noir Extrême » via handle `parfum-h1-…`, « Rose d'Arabie » ×2).

Handles périmés (le handle nomme une réf., le titre une autre — sans impact 301 car le handle
sera de toute façon réécrit, mais à savoir) : `parfum-h42-similaire-a-pi`→F31 PI ;
`parfum-f53-…-the-one-copie`→F54 La Belle ; `parfum-h46-…-la-gourde-copie`→H47 Boss Bottled ;
`parfum-h47-…-boss-bottled-copie`→H48 L'Eau d'Issey ; `parfum-h48-…-copie`→H49 Pour Lui ;
`parfum-h49-…-copie`→H50 Legend Spirit ; `parfum-h51-…-copie`→H52 Noir Absolu ;
`parfum-m40-…-copie`→M41 Santal 33 ; `parfum-m41-…-copie`→M42 Apogée ;
`parfum-m49-…-copie`→M50 Oud Wood ; `parfum-f28-…-blue-magic`→F32 ; `parfum-f32-…-attrape-reves`→M30.

## 6. Produits NON parfum (traitement meta différent)

- `option-etiquette-personnalisee` — « Option d'étiquette parfum personnalisée »
- `copie-de-option-detiquette-parfum-personnalisee` — « Parfum sur mesure… »

→ À exclure de la couche « profil olfactif » ; meta service/option dédiée (ou noindex).

## 7. Option A — violations présentes à corriger PARTOUT

- **Titres** : les 194 contiennent « SIMILAIRE À <marque> » → à refondre sur profil + code.
- **productType** : contient des marques (« Allure de cacharel », « Colonia Oud »,
  « Wood de Bulgari », « FIRST INSTINCT BLUE »…) → à neutraliser en « Eau de parfum ».
- **Handles** : les ~189 contiennent un nom de marque → réécriture + 301 obligatoire.
- **vendor** : « https://parfum-similaire.com/ », « parfum similaire », « New site… » → à unifier.

## 8. Bilan quantitatif

- 194 produits bruts
- − 2 non-parfum
- − 18 doublons stricts
- − ~6 à 8 collisions de code à fusionner/renuméroter
- ≈ **165–168 parfums distincts réels** → c'est le périmètre des metas + du 301 + des collections famille.
