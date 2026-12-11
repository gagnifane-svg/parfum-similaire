/**
 * Sélection éditoriale du journal (décision du 11/12/2026 : rien de juridiquement
 * attaquable sur le site, orthographe et ton alignés sur le reste du site).
 *
 * Les articles qui posaient problème ont été réécrits (lib/blog-local.ts) ou
 * ré-illustrés. Cette liste reste disponible pour masquer un article au besoin :
 * son adresse renvoie alors vers /blog.
 */
export const HIDDEN_ARTICLES: ReadonlySet<string> = new Set<string>([])

/** Retouches ponctuelles appliquées au texte d'un article Shopify (recherche → remplacement). */
export const ARTICLE_PATCHES: Record<string, [RegExp, string][]> = {
  "comment-faire-tenir-un-parfum-plus-longtemps": [[/un parfum pas cher/gi, "un parfum d'entrée de gamme"], [/des tips pour/gi, "des astuces pour"]],
  "les-idees-recues-sur-les-parfums-similaires": [[/Ils ne sont(?:\s|&nbsp;|<br\s*\/?>)+pas des copies,?(?:\s|&nbsp;|<br\s*\/?>)*mais des créations(?:\s|&nbsp;)+inspirées/gi, "Ce sont des créations à part entière, inspirées"]],
  "une-touche-personnelle": [[/<img[^>]*>/gi, ""]],
  "pourquoi-le-parfum-est-cher": [[/<img[^>]*>/gi, ""]],
  "une-infinite-de-voyage": [[/<img[^>]*>/gi, ""]],
  "parfum-vanille-un-ingredient-aux-nombreux-secrets": [[/tabassées/g, "tabacées"]],
  "le-luxe-olfactif-a-prix-accessible": [[/enproposant/g, "en proposant"]],
  "le-paradoxe-de-linvisible-pourquoi-le-non-parfum-est-la-tendance-la-plus-chic-du-moment": [[/L'idée de la rédac'\s*:/g, "Notre conseil :"], [/open-space/g, "bureau partagé"], [/impossible à copier/g, "impossible à reproduire"]],
}
