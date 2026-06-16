# METAS PRODUITS — formule + dépendance GBI

165–168 fiches concernées (catalogue dédoublonné). Décision : la **famille olfactive vient de GBI**.
Sans elle, on peut poser un title/description *générique* mais les 165 descriptions seraient
quasi identiques → **risque de duplicate content meta**. Recommandation : remplir la ligne « profil »
dès réception GBI, puis génération automatique (le script lit `catalogue-normalise.csv` + 1 colonne `famille`).

## Formule (Option A)
- **SEO title [50-60c]** : `Parfum {genre} {famille} {code} | Fabriqué en France`
- **SEO desc [150-160c]** : `Eau de parfum {genre} au profil {famille}, fabriquée en France et inspirée des grandes signatures. {Bénéfice générique}, tenue longue durée.`
- Jamais : nom de marque/parfum, nom du fabricant, ville, « pas cher » en primary, note inventée.
- `{code}` = F16/H20/M13 (différencie les titres, évite la duplication).
- `{famille}` = libellé générique large (boisé, floral, oriental, frais, gourmand, ambré, chypré, aromatique).
- `{Bénéfice générique}` = rotation : « Sillage enveloppant » / « Fraîcheur lumineuse » /
  « Caractère affirmé » / « Élégance discrète » … (pour casser la répétition).

## Exemple AVEC donnée GBI (cible finale)
F16 (profil gourmand floral) :
- title : `Parfum femme gourmand floral F16 | Fabriqué en France` [53]
- desc  : `Eau de parfum femme au profil gourmand floral, fabriquée en France et inspirée des grandes signatures. Sillage enveloppant, tenue longue durée.` [143→ajuster à 150-160]

## Exemple SANS donnée GBI (repli provisoire, si tu veux publier avant GBI)
F16 :
- title : `Parfum femme F16 inspiré des signatures | Made in France` [56]
- desc  : `Eau de parfum femme fabriquée en France, inspirée des grandes signatures de la parfumerie. Sillage longue tenue, vaporisateur 30 ml.` [≈150]
→ acceptable mais peu différenciant ; à privilégier seulement si publication urgente.

## Produits NON parfum
- `option-etiquette-personnalisee`, `parfum-sur-mesure` : meta service dédiée ou **noindex**
  (ce ne sont pas des pages à intention « achat parfum »).
