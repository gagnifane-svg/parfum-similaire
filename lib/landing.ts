/**
 * Pages d'atterrissage par genre et par famille olfactive — 15/12/2026.
 *
 * Une vraie page indexable par recherche courante (« parfum femme », « parfum
 * boisé homme »…), là où /produits?famille=… n'est qu'un filtre. Règles maison :
 * vouvoiement, aucun nom de parfum tiers ni de maison, pas de « dupe »,
 * « équivalent » ni « pas cher » (réservés au journal), aucun nom de fabricant
 * ni de ville.
 *
 * Module partagé client + serveur.
 */
import type { Genre } from "@/lib/identity"

export type LandingPage = {
  slug: string
  /** Titre de la page (H1). */
  h1: string
  /** Balise title (sans le suffixe « · Parfum Similaire »). */
  title: string
  description: string
  intro: string[]
  /** Encart « Comment choisir ». */
  guide: { title: string; text: string }
  /** Filtre : un genre, ou des mots présents dans la famille du titre public. */
  genre?: Genre
  keywords?: string[]
  /** Pages sœurs proposées en bas de page. */
  related: string[]
}

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "femme",
    h1: "Parfums femme",
    title: "Parfums femme fabriqués en France, dès 11 €",
    description:
      "Floraux, gourmands, poudrés ou ambrés : toutes nos eaux de parfum pour femme, fabriquées en France, en 30, 50 et 100 ml.",
    intro: [
      "Nos eaux de parfum pour femme couvrent toutes les grandes familles : des floraux lumineux pour la journée, des gourmands vanillés pour l'hiver, des ambrés pour les soirées.",
      "Chaque flacon est composé et fabriqué en France, à concentration d'eau de parfum. Le format 30 ml permet de découvrir une senteur avant de passer au 100 ml.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Partez de ce que vous portez déjà. Vous aimez les bouquets de rose ou de jasmin : regardez les floraux. Vous cherchez de la douceur et de la tenue : les gourmands et les ambrés tiennent le plus longtemps sur la peau.",
    },
    genre: "femme",
    related: ["florale", "gourmande", "ambree", "homme"],
  },
  {
    slug: "homme",
    h1: "Parfums homme",
    title: "Parfums homme fabriqués en France, dès 11 €",
    description:
      "Boisés, épicés, cuirés ou frais : toutes nos eaux de parfum pour homme, fabriquées en France, en 30, 50 et 100 ml.",
    intro: [
      "Nos eaux de parfum pour homme vont du frais aromatique, parfait pour le bureau, au boisé cuiré qui marque une entrée en soirée.",
      "Toutes sont composées et fabriquées en France, à concentration d'eau de parfum, pour une tenue de plusieurs heures.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Pour tous les jours, un boisé aromatique ou un frais reste discret et élégant. Pour le soir et l'hiver, un ambré ou un cuiré a plus de présence et de sillage.",
    },
    genre: "homme",
    related: ["boisee", "fraiche", "ambree", "femme"],
  },
  {
    slug: "mixte",
    h1: "Parfums mixtes",
    title: "Parfums mixtes fabriqués en France, dès 11 €",
    description:
      "Des eaux de parfum à partager, entre bois, cuir, ambre et fleurs : notre collection mixte, fabriquée en France.",
    intro: [
      "Nos parfums mixtes s'affranchissent des codes : bois précieux, cuir, ambre et fleurs blanches se portent aussi bien par elle que par lui.",
      "Ce sont souvent les compositions les plus intenses de la collection, pensées pour laisser un sillage reconnaissable.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Une ou deux vaporisations suffisent : ces compositions sont riches. Essayez-les d'abord en 30 ml, puis gardez votre préférée en 100 ml.",
    },
    genre: "mixte",
    related: ["boisee", "ambree", "femme", "homme"],
  },
  {
    slug: "florale",
    h1: "Parfums floraux",
    title: "Parfums floraux : rose, jasmin, fleur d'oranger",
    description:
      "Rose, jasmin, fleur d'oranger, pivoine : nos eaux de parfum florales, fabriquées en France, dès 11 € le flacon de 30 ml.",
    intro: [
      "La famille florale est la plus portée en parfumerie. Rose, jasmin, fleur d'oranger ou pivoine y composent des bouquets lumineux, fruités ou poudrés.",
      "Les floraux fruités sont légers et pétillants, les floraux poudrés plus doux et enveloppants, les floraux ambrés plus profonds pour le soir.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Pour la journée et le printemps, un floral fruité ou frais. Pour un effet peau douce, un floral poudré ou musqué. Pour le soir, un floral ambré ou boisé.",
    },
    keywords: ["floral"],
    related: ["gourmande", "femme", "ambree", "fraiche"],
  },
  {
    slug: "gourmande",
    h1: "Parfums gourmands et vanillés",
    title: "Parfums gourmands et vanillés : vanille, caramel, tonka",
    description:
      "Vanille, caramel, fève tonka, praliné : nos eaux de parfum gourmandes, fabriquées en France, dès 11 € le flacon de 30 ml.",
    intro: [
      "Les parfums gourmands empruntent à la pâtisserie : vanille, caramel, fève tonka, praliné ou fruits rouges. Ils sont réconfortants et tiennent longtemps sur la peau.",
      "Associés à des fleurs, ils restent légers ; associés à l'ambre ou aux bois, ils deviennent plus sensuels.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Pour un gourmand de tous les jours, choisissez un accord floral ou fruité. Pour l'hiver et les soirées, préférez un gourmand ambré, plus chaud et plus tenace.",
    },
    keywords: ["gourmand"],
    related: ["florale", "ambree", "femme", "mixte"],
  },
  {
    slug: "boisee",
    h1: "Parfums boisés et cuirés",
    title: "Parfums boisés et cuirés : cèdre, santal, vétiver, oud",
    description:
      "Cèdre, santal, vétiver, oud, cuir : nos eaux de parfum boisées, fabriquées en France, dès 11 € le flacon de 30 ml.",
    intro: [
      "La famille boisée repose sur les bois secs et crémeux : cèdre, santal, vétiver, patchouli, et pour les plus intenses le oud et le cuir.",
      "Elle donne des parfums élégants et sûrs d'eux, à porter toute l'année, avec plus de présence en automne et en hiver.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Un boisé aromatique ou frais convient au quotidien. Un boisé épicé réchauffe les journées froides. Un boisé cuiré, avec oud ou cuir, se réserve aux soirées.",
    },
    keywords: ["boisé", "cuiré"],
    related: ["homme", "ambree", "fraiche", "mixte"],
  },
  {
    slug: "ambree",
    h1: "Parfums ambrés et orientaux",
    title: "Parfums ambrés et orientaux : ambre, épices, encens",
    description:
      "Ambre, épices, encens, vanille : nos eaux de parfum ambrées et orientales, fabriquées en France, dès 11 € le flacon de 30 ml.",
    intro: [
      "Les parfums ambrés, aussi appelés orientaux, mêlent ambre, résines, épices et vanille. Ce sont les compositions les plus chaudes et les plus tenaces.",
      "Ils laissent un sillage marqué et accompagnent particulièrement bien les soirées et la saison froide.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Un ambré floral reste lumineux et facile à porter. Un ambré gourmand est plus doux. Un ambré cuiré ou boisé est le plus intense de la famille.",
    },
    keywords: ["ambré"],
    related: ["gourmande", "boisee", "mixte", "homme"],
  },
  {
    slug: "fraiche",
    h1: "Parfums frais et aromatiques",
    title: "Parfums frais et aromatiques : agrumes, lavande, menthe",
    description:
      "Bergamote, citron, lavande, menthe, notes marines : nos eaux de parfum fraîches et aromatiques, fabriquées en France.",
    intro: [
      "Les parfums frais ouvrent sur les agrumes, les herbes et les notes marines : bergamote, citron, lavande, menthe ou thé vert.",
      "Les aromatiques y ajoutent un fond de bois ou d'épices pour durer plus longtemps. Ce sont les parfums de l'été, du sport et du bureau.",
    ],
    guide: {
      title: "Comment choisir",
      text: "Pour un effet propre et discret, un frais pur. Pour plus de tenue et de caractère, un aromatique boisé. Pensez à renouveler l'application en milieu de journée l'été.",
    },
    keywords: ["frais", "aromatique"],
    related: ["homme", "boisee", "florale", "femme"],
  },
]

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug)
}
