/**
 * Sélection éditoriale du journal.
 *
 * Les articles restent dans Shopify ; ceux listés ici ne sont pas affichés sur le site
 * (leur adresse renvoie vers /blog) tant qu'ils n'ont pas été réécrits ou ré-illustrés.
 * Décision du 11/12/2026 : rien de juridiquement attaquable sur le site.
 */
export const HIDDEN_ARTICLES: ReadonlySet<string> = new Set([
  // Photo montrant un flacon ou un nom de grande marque
  "pourquoi-le-parfum-est-cher",
  "les-parfums-des-celebrites-succes-ou-simple-marketing",
  "les-notes-gourmandes-pourquoi-elles-seduisent-autant",
  "eau-de-parfum-eau-de-toilette-extrait-quelles-differences",
  "parfum-similaire-une-alternative-accessible-et-moderne",
  "l-essor-des-alternatives-aux-grandes-marques",
  "comment-bien-choisir-son-parfum-sans-se-fier-uniquement-a-la-marque",
  // Texte nommant des maisons, des parfums ou employant des termes proscrits
  "trouvez-votre-parfum-prefere-parfum-similaire",
  "parfum-similaire-femme-pour-tous-les-jours",
  "parfum-similaire-homme-pour-tous-les-jours",
  "pourquoi-parfum-similaire",
  "est-ce-que-les-parfums-de-parfum-similaire-tiennent",
  "explorez-best-sellers-avec-nouveau-top-10",
  "l-artisan-parfumeur-par-parfum-similaire",
  // Article quasi vide
  "atelier-des-senteurs",
  "inspirez-creez-votre-parfum",
  "les-secrets-des-fragrances",
  // Photo à remplacer (flacon trop reconnaissable)
  "une-infinite-de-voyage",
  "parfum-et-layering-comment-superposer-les-senteurs-avec-style",
])

/** Retouches ponctuelles appliquées au texte d'un article (recherche → remplacement). */
export const ARTICLE_PATCHES: Record<string, [RegExp, string][]> = {
  "comment-faire-tenir-un-parfum-plus-longtemps": [[/un parfum pas cher/gi, "un parfum d'entrée de gamme"]],
  "les-idees-recues-sur-les-parfums-similaires": [[/Ils ne sont pas des copies,?(?:\s|&nbsp;|<[^>]+>)*mais des créations(?:\s|&nbsp;)+inspirées/gi, "Ce sont des créations à part entière, inspirées"], [/Ils ne sont pas des copies[^.]*\./gi, "Ce sont des créations à part entière."]],
  // Ancienne photo de flacon dans le corps de l'article
  "une-touche-personnelle": [[/<img[^>]*>/gi, ""]],
}
