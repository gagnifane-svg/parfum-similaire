/**
 * Articles du journal rédigés pour le site.
 *
 * - Un article dont l'adresse existe déjà dans Shopify REMPLACE la version Shopify
 *   (même adresse, donc même référencement) : c'est le cas des textes réécrits.
 * - Les autres sont de nouveaux articles.
 *
 * Règle éditoriale : vouvoiement, aucun nom de maison ni de parfum, aucun terme
 * de comparaison proscrit. Faits alignés sur la FAQ du site (lib/faq.ts).
 */
export type LocalArticle = {
  handle: string
  title: string
  excerpt: string
  cover: string
  /** Date de publication pour un nouvel article (ISO). Les réécritures gardent la date Shopify. */
  publishedAt?: string
  html: string
}

const quiz = `<a href="/quiz">notre quiz</a>`
const collection = `<a href="/produits">la collection</a>`

export const LOCAL_ARTICLES: LocalArticle[] = [
  {
    handle: "trouvez-votre-parfum-prefere-parfum-similaire",
    title: "Trouver votre parfum préféré : la méthode en trois questions",
    excerpt:
      "Pour qui, pour quel moment, avec quelle attitude : trois questions suffisent pour trouver le parfum qui vous ressemble.",
    cover: "/journal/quiz.jpg",
    html: `
<p>Choisir un parfum paraît compliqué parce que l'on commence souvent par la mauvaise question. On se demande ce que l'on aime sentir, alors qu'il est plus simple de se demander quand et comment on souhaite le porter. Voici la méthode que nous utilisons pour guider nos clients, en trois questions.</p>
<h2>1. Pour qui est ce parfum ?</h2>
<p>Un parfum que l'on s'offre ne se choisit pas comme un parfum que l'on offre. Pour vous, fiez-vous à vos habitudes : ce que vous portez déjà et que vous terminez jusqu'à la dernière goutte dit beaucoup de vos goûts. Pour un proche, observez son style plutôt que de deviner ses envies. Une personne discrète portera rarement un sillage très affirmé.</p>
<h2>2. Pour quel moment ?</h2>
<p>Le même parfum ne produit pas le même effet à neuf heures au bureau et à vingt-deux heures au restaurant. En journée, les accords frais, floraux légers ou boisés clairs accompagnent sans s'imposer. Le soir, les notes ambrées, vanillées ou épicées prennent toute leur ampleur. Beaucoup de personnes gagnent à avoir deux parfums plutôt qu'un seul.</p>
<h2>3. Avec quelle attitude ?</h2>
<p>C'est la question la plus personnelle. Souhaitez-vous un parfum qui rassure, qui réveille, qui intrigue ? Une attitude lumineuse appelle les agrumes et les fleurs blanches. Une présence affirmée se trouve du côté des bois, du cuir et des épices. La douceur se loge dans les muscs, la vanille et les notes gourmandes.</p>
<h2>Passez de la théorie à votre sélection</h2>
<p>Nous avons transformé cette méthode en un outil : ${quiz} vous pose ces trois questions et vous propose trois parfums, parmi nos créations fabriquées en France. Cela prend moins d'une minute. Si vous préférez flâner, ${collection} se filtre par genre et se parcourt par nom ou par référence.</p>
<p>Un dernier conseil : laissez toujours un parfum vivre quelques heures sur votre peau avant de le juger. Les premières minutes ne racontent que le début de l'histoire.</p>`,
  },
  {
    handle: "parfum-similaire-femme-pour-tous-les-jours",
    title: "Parfum femme pour tous les jours : six pistes selon votre style",
    excerpt:
      "Floral, frais, poudré, fruité, boisé ou gourmand : six directions pour trouver le parfum féminin que l'on porte chaque jour avec plaisir.",
    cover: "/journal/femme.jpg",
    html: `
<p>Un parfum de tous les jours a une mission particulière : il doit vous accompagner du matin au soir sans jamais lasser, ni vous ni votre entourage. Il se choisit donc moins pour l'effet qu'il produit au premier instant que pour la façon dont il se fond dans votre quotidien. Voici six pistes, selon le style que vous recherchez.</p>
<h2>Le floral lumineux</h2>
<p>Rose, jasmin, fleur d'oranger : les bouquets floraux sont les grands classiques du quotidien. Ils conviennent à toutes les saisons et donnent une impression soignée, sans effort apparent.</p>
<h2>Le frais hespéridé</h2>
<p>Bergamote, citron, mandarine. C'est le parfum du matin par excellence, celui qui réveille. Sa tenue est plus légère : gardez-le pour les journées actives et vaporisez-le de nouveau en fin d'après-midi si besoin.</p>
<h2>Le poudré musqué</h2>
<p>Iris, muscs blancs, violette. Une sensation de propre et de douceur, très proche de la peau. Idéal si vous travaillez au contact d'autres personnes et souhaitez un sillage discret.</p>
<h2>Le fruité pétillant</h2>
<p>Poire, fruits rouges, pêche. Plus joyeux et plus jeune d'esprit, il apporte de la gaieté aux journées ordinaires.</p>
<h2>Le boisé clair</h2>
<p>Cèdre, santal, vétiver adoucis de fleurs. Pour celles qui trouvent les floraux trop sages : une élégance plus structurée, qui tient très bien.</p>
<h2>Le gourmand délicat</h2>
<p>Vanille, amande, caramel en touches légères. À doser avec mesure en journée, il devient vite une signature que l'on vous reconnaît.</p>
<h2>Comment choisir parmi ces pistes</h2>
<p>Retenez deux directions qui vous parlent et comparez-les sur plusieurs jours. Notre <a href="/produits?genre=femme">sélection de parfums pour femme</a> réunit ces six familles, et ${quiz} vous oriente en trois questions si vous hésitez.</p>`,
  },
  {
    handle: "parfum-similaire-homme-pour-tous-les-jours",
    title: "Parfum homme pour tous les jours : six pistes selon votre style",
    excerpt:
      "Frais, aromatique, boisé, épicé, ambré ou cuiré : six directions pour choisir le parfum masculin du quotidien.",
    cover: "/journal/homme.jpg",
    html: `
<p>Le parfum du quotidien est celui que l'on vaporise sans réfléchir le matin, et que l'on ne regrette jamais dans la journée. Il doit convenir au bureau comme à un dîner improvisé. Voici six directions pour trouver le vôtre.</p>
<h2>Le frais aromatique</h2>
<p>Agrumes, lavande, menthe, romarin. Net et dynamique, c'est le choix le plus sûr pour la journée et pour les mois chauds.</p>
<h2>Le boisé sec</h2>
<p>Cèdre, vétiver, bois de gaïac. Une élégance sobre, qui convient à toutes les situations professionnelles.</p>
<h2>Le boisé épicé</h2>
<p>Poivre, cardamome, muscade sur un fond de bois. Plus de caractère, sans devenir envahissant.</p>
<h2>L'aquatique</h2>
<p>Notes marines et ozoniques. Une sensation de grand air, appréciée après le sport et en été.</p>
<h2>L'ambré chaleureux</h2>
<p>Ambre, fève tonka, vanille sèche. Plus enveloppant, il prend toute sa mesure à l'automne et en hiver, et en soirée.</p>
<h2>Le cuiré</h2>
<p>Cuir, tabac, notes fumées. Une signature affirmée, à réserver à ceux qui aiment que l'on remarque leur parfum.</p>
<h2>Deux conseils pour bien le porter</h2>
<p>Vaporisez sur une peau propre et hydratée, au cou et à l'intérieur des poignets, sans frotter. Et n'en mettez pas trop : deux à trois vaporisations suffisent pour une eau de parfum.</p>
<p>Retrouvez ces familles dans notre <a href="/produits?genre=homme">sélection de parfums pour homme</a>, ou laissez ${quiz} vous proposer trois références.</p>`,
  },
  {
    handle: "pourquoi-parfum-similaire",
    title: "Pourquoi choisir Parfum Similaire",
    excerpt:
      "Des eaux de parfum composées et fabriquées en France, un large choix et des prix justes : ce qui guide notre maison.",
    cover: "/journal/pourquoi.jpg",
    html: `
<p>Nous sommes partis d'un constat simple : dans le prix d'un parfum, une part importante finance ce qui entoure le parfum et non le parfum lui-même. Notre démarche consiste à concentrer la valeur là où vous la sentez.</p>
<h2>Des créations fabriquées en France</h2>
<p>Nos eaux de parfum sont composées et assemblées en France, avec un savoir-faire de parfumerie français. Fabriquer ici implique de respecter le cadre réglementaire européen des cosmétiques, l'un des plus exigeants au monde, et permet de contrôler la composition à chaque étape.</p>
<h2>Une démarche d'inspiration</h2>
<p>Nos parfums s'inscrivent dans les grandes familles olfactives : florale, boisée, ambrée, fraîche, gourmande. Ce sont des compositions à part entière, qui évoquent un univers et l'interprètent à notre façon. Elles ne portent le nom d'aucune marque.</p>
<h2>Le choix, sans complication</h2>
<p>La collection compte plus de cent quarante références, pour femme, pour homme et mixtes. Chacune porte un code simple, une lettre et un numéro, et sa fiche détaille ses notes de tête, de cœur et de fond. Vous pouvez ainsi changer de parfum selon la saison ou l'envie.</p>
<h2>Un prix qui paie le parfum</h2>
<p>Pas d'égérie, pas de campagne d'affichage, pas d'intermédiaire. Vous réglez le parfum et sa fabrication. La livraison est offerte à partir de 39 € d'achat.</p>
<h2>Un accompagnement pour choisir</h2>
<p>Acheter un parfum en ligne demande d'être guidé. ${quiz} vous propose trois références en trois questions, et notre <a href="/faq">foire aux questions</a> répond à tout ce que l'on nous demande le plus souvent : tenue, livraison, retours.</p>`,
  },
  {
    handle: "est-ce-que-les-parfums-de-parfum-similaire-tiennent",
    title: "Tenue d'un parfum : ce qui la détermine et comment la prolonger",
    excerpt:
      "Concentration, type de peau, météo, gestes d'application : tout ce qui fait qu'un parfum tient, et nos conseils pour le faire durer.",
    cover: "/journal/tenue.jpg",
    html: `
<p>C'est la question que l'on nous pose le plus souvent : combien de temps un parfum tient-il ? La réponse dépend de quatre éléments, dont trois sont entre vos mains.</p>
<h2>La concentration</h2>
<p>Plus un parfum est concentré, plus il dure. Nos créations sont des eaux de parfum, fortement concentrées : leur tenue se compte en heures sur la peau, et davantage sur les vêtements. Pour comprendre les différences entre les concentrations, lisez notre article sur <a href="/blog/eau-de-parfum-eau-de-toilette-extrait-quelles-differences">l'eau de parfum, l'eau de toilette et l'extrait</a>.</p>
<h2>Votre peau</h2>
<p>Une peau sèche retient moins bien les molécules odorantes qu'une peau hydratée. C'est la raison pour laquelle le même parfum paraît tenir toute la journée sur une personne et s'effacer en quelques heures sur une autre.</p>
<h2>La famille olfactive</h2>
<p>Les agrumes et les notes fraîches sont volatils par nature. Les bois, l'ambre, la vanille et les muscs restent bien plus longtemps. Si la tenue est votre priorité, orientez-vous vers ces familles.</p>
<h2>Les bons gestes</h2>
<ul>
<li>Appliquez votre parfum après la douche, sur une peau propre et hydratée.</li>
<li>Visez les points de pulsation : cou, intérieur des poignets, pli du coude.</li>
<li>Ne frottez pas vos poignets l'un contre l'autre, cela casse le sillage.</li>
<li>Vaporisez aussi vos vêtements et vos cheveux, à une vingtaine de centimètres.</li>
<li>Conservez le flacon fermé, à l'abri de la lumière directe et de la chaleur.</li>
</ul>
<h2>Et si vous ne le sentez plus ?</h2>
<p>Après quelques heures, votre nez s'habitue à votre propre parfum et cesse de le signaler. Votre entourage, lui, le perçoit toujours. Avant d'en remettre, demandez l'avis d'un proche.</p>
<p>Pour aller plus loin, notre article <a href="/blog/comment-faire-tenir-un-parfum-plus-longtemps">Comment faire tenir un parfum plus longtemps</a> détaille chaque geste.</p>`,
  },
  {
    handle: "explorez-best-sellers-avec-nouveau-top-10",
    title: "Nos best-sellers : les parfums que vous choisissez le plus",
    excerpt:
      "Pourquoi certains parfums plaisent à presque tout le monde, et comment vous servir de nos meilleures ventes pour choisir le vôtre.",
    cover: "/journal/bestsellers.jpg",
    html: `
<p>Un best-seller n'est pas forcément le parfum qu'il vous faut, mais c'est un excellent point de départ. S'il plaît à autant de personnes, c'est qu'il possède des qualités précises, que l'on retrouve d'une référence à l'autre.</p>
<h2>Ce que nos meilleures ventes ont en commun</h2>
<ul>
<li><strong>Un départ immédiatement agréable.</strong> Les premières secondes donnent envie de continuer.</li>
<li><strong>Un sillage présent sans être envahissant.</strong> On vous le fait remarquer, on ne vous le reproche pas.</li>
<li><strong>Une vraie polyvalence.</strong> Ils se portent en journée comme en soirée, en toute saison.</li>
<li><strong>Une tenue solide.</strong> Leurs notes de fond, boisées, ambrées ou musquées, les font durer.</li>
</ul>
<h2>Comment vous en servir</h2>
<p>Si vous découvrez notre maison, commencez par l'un d'eux : le risque de vous tromper est faible. Si vous cherchez un cadeau sans connaître précisément les goûts de la personne, c'est aussi le choix le plus sûr.</p>
<p>Si, au contraire, vous aimez les parfums que l'on ne croise pas à chaque coin de rue, explorez nos références mixtes, plus singulières, dans ${collection}.</p>
<h2>Où les trouver</h2>
<p>Nos best-sellers du moment sont présentés en ouverture de <a href="/">notre page d'accueil</a>, classés d'après les ventes réelles de la boutique. Le classement évolue donc de lui-même au fil des saisons : les notes fraîches remontent au printemps, les accords chaleureux à l'approche de l'hiver.</p>
<p>Vous hésitez entre deux d'entre eux ? ${quiz} vous aide à trancher.</p>`,
  },
  {
    handle: "l-artisan-parfumeur-par-parfum-similaire",
    title: "De la formule au flacon : comment naît un parfum",
    excerpt:
      "Matières premières, composition, macération, mise en flacon : les étapes de fabrication d'une eau de parfum, expliquées simplement.",
    cover: "/journal/savoirfaire.jpg",
    html: `
<p>On parle souvent d'un parfum comme d'une émotion. C'est aussi un produit fabriqué avec méthode, en plusieurs étapes dont chacune compte pour le résultat final.</p>
<h2>1. Les matières premières</h2>
<p>Un parfum associe des matières naturelles, issues de fleurs, de bois, de résines ou d'agrumes, et des molécules de synthèse. Ces dernières ne sont pas un pis-aller : elles apportent des notes que la nature ne fournit pas, garantissent la régularité d'un lot à l'autre et préservent certaines ressources.</p>
<h2>2. La composition</h2>
<p>Le parfumeur assemble ces matières selon une structure en trois temps : les notes de tête, que l'on perçoit d'abord, les notes de cœur, qui donnent son caractère au parfum, et les notes de fond, qui assurent sa tenue. Notre article sur <a href="/blog/les-secrets-des-fragrances">la pyramide olfactive</a> détaille cette architecture.</p>
<h2>3. La mise en alcool et la macération</h2>
<p>Le concentré est dilué dans de l'alcool, dans une proportion qui définit s'il s'agit d'une eau de toilette, d'une eau de parfum ou d'un extrait. Le mélange repose ensuite plusieurs semaines : c'est la macération, pendant laquelle les notes se fondent et s'arrondissent.</p>
<h2>4. La filtration et la mise en flacon</h2>
<p>Le parfum est refroidi puis filtré pour être parfaitement limpide, avant d'être conditionné. Chaque flacon est ensuite contrôlé.</p>
<h2>Et chez nous ?</h2>
<p>Nos eaux de parfum sont composées et assemblées en France, dans le respect du cadre réglementaire européen des cosmétiques. Fabriquer en circuit court nous permet de suivre la composition à chaque étape. Vous trouverez les notes de chaque création sur sa fiche, dans ${collection}.</p>`,
  },
  {
    handle: "parfum-et-transpiration-astuces-pour-rester-frais-toute-la-journee",
    title: "Parfum et transpiration : nos conseils pour rester frais toute la journée",
    excerpt:
      "Chaleur, sport, journées longues : comment porter son parfum pour qu'il reste agréable, et quelles familles privilégier.",
    cover: "/journal/fraicheur.jpg",
    html: `
<p>Quand il fait chaud ou que la journée s'annonce intense, le parfum peut devenir un allié ou un faux ami. Tout dépend de la façon dont vous le choisissez et dont vous l'appliquez.</p>
<h2>Pourquoi la chaleur change votre parfum</h2>
<p>La chaleur de la peau accélère l'évaporation : le parfum diffuse davantage, mais moins longtemps. Les notes lourdes et sucrées peuvent alors sembler plus présentes qu'à l'ordinaire. La transpiration, elle, n'a pas d'odeur par elle-même ; ce sont les bactéries de la peau qui la transforment.</p>
<h2>Les familles à privilégier</h2>
<p>Les agrumes, les notes aromatiques comme la lavande ou la menthe, les accords aquatiques et les muscs blancs donnent une sensation de propre durable. Gardez les ambrés et les gourmands pour le soir ou pour les saisons fraîches.</p>
<h2>Les bons gestes</h2>
<ul>
<li>Appliquez votre parfum sur une peau propre et bien hydratée : les molécules odorantes s'y fixent mieux.</li>
<li>Évitez de vaporiser directement sur les zones de transpiration, comme les aisselles. Préférez le cou, la nuque et l'intérieur des poignets.</li>
<li>Choisissez un déodorant sans parfum, pour ne pas brouiller votre fragrance.</li>
<li>Vaporisez vos vêtements : le textile retient le parfum plus longtemps que la peau quand il fait chaud.</li>
<li>Pour les journées les plus longues, glissez un vaporisateur de sac dans vos affaires, pour une retouche en fin d'après-midi.</li>
</ul>
<h2>Une question de dosage</h2>
<p>En été, une vaporisation de moins vaut mieux qu'une de trop. Un parfum léger, renouvelé une fois dans la journée, reste plus agréable qu'un parfum puissant appliqué en abondance le matin.</p>
<p>Retrouvez nos accords frais dans ${collection}, ou laissez ${quiz} vous orienter.</p>`,
  },
  {
    handle: "atelier-des-senteurs",
    title: "Les familles olfactives expliquées simplement",
    excerpt:
      "Florale, hespéridée, boisée, ambrée, fougère, chyprée, gourmande : reconnaître les grandes familles de parfums pour mieux choisir.",
    cover: "/journal/familles.jpg",
    html: `
<p>Les parfumeurs classent les parfums par familles, comme on classe les vins par régions. Connaître ces familles vous évite de choisir au hasard : si vous aimez un parfum, il y a de fortes chances que vous aimiez ses voisins.</p>
<h2>La famille florale</h2>
<p>La plus vaste. Rose, jasmin, fleur d'oranger, tubéreuse, en soliflore ou en bouquet. Féminine par tradition, elle se décline aujourd'hui dans de nombreux parfums mixtes.</p>
<h2>La famille hespéridée</h2>
<p>Les agrumes : bergamote, citron, orange, pamplemousse. Fraîcheur immédiate, tenue plus courte. C'est la famille des eaux fraîches.</p>
<h2>La famille boisée</h2>
<p>Cèdre, santal, vétiver, patchouli. Sèche ou crémeuse, elle donne de la structure et de l'élégance, et assure une belle tenue.</p>
<h2>La famille ambrée</h2>
<p>Vanille, résines, baumes, épices douces. Chaleureuse et enveloppante, on l'appelait autrefois orientale.</p>
<h2>La famille fougère</h2>
<p>Lavande, géranium, mousse, fève tonka. Malgré son nom, elle ne sent pas la fougère : c'est l'accord classique de la parfumerie masculine.</p>
<h2>La famille chyprée</h2>
<p>Un contraste entre la fraîcheur de la bergamote et la profondeur de la mousse et du patchouli. Sophistiquée, avec beaucoup de caractère.</p>
<h2>Les gourmands</h2>
<p>Caramel, praline, chocolat, amande. Une famille récente, née du plaisir des notes sucrées.</p>
<h2>Comment vous en servir</h2>
<p>Repérez la famille des parfums que vous avez aimés, puis explorez-la. Chaque fiche de ${collection} indique les notes de tête, de cœur et de fond, ce qui permet de situer une création en un coup d'œil. Et si vous préférez être guidé, ${quiz} fait ce travail pour vous.</p>`,
  },
  {
    handle: "inspirez-creez-votre-parfum",
    title: "Composer sa garde-robe de parfums",
    excerpt:
      "Un parfum pour le jour, un pour le soir, un pour l'été : pourquoi et comment se constituer une garde-robe olfactive.",
    cover: "/journal/garderobe.jpg",
    html: `
<p>On ne porte pas le même vêtement en toute occasion. Il en va de même pour le parfum. Longtemps réservée aux passionnés, l'idée d'une garde-robe olfactive devient accessible dès lors que le parfum n'est plus un achat d'exception.</p>
<h2>Pourquoi ne pas se limiter à un seul parfum</h2>
<p>Un parfum unique finit par ne plus être perçu par celui qui le porte : le nez s'y habitue. Alterner permet de redécouvrir chaque fragrance. C'est aussi une façon d'accorder son parfum à la saison, à l'humeur et à l'occasion.</p>
<h2>Les quatre pièces essentielles</h2>
<ul>
<li><strong>Le parfum de tous les jours.</strong> Discret, polyvalent, celui que l'on vaporise sans y penser. Un floral léger ou un boisé clair.</li>
<li><strong>Le parfum du soir.</strong> Plus dense et plus chaleureux : ambre, vanille, épices, cuir.</li>
<li><strong>Le parfum d'été.</strong> Agrumes, notes aquatiques, fleurs blanches. À porter généreusement.</li>
<li><strong>Le parfum d'hiver.</strong> Bois, résines, notes gourmandes, qui se déploient au contact d'une écharpe.</li>
</ul>
<h2>Comment la constituer</h2>
<p>Commencez par deux parfums très différents plutôt que deux variations du même. Ajoutez ensuite une pièce par saison. Un format de 30 ml suffit amplement pour un parfum que l'on porte par intermittence.</p>
<h2>Et la superposition ?</h2>
<p>Une fois plusieurs parfums réunis, vous pouvez les associer. Notre article sur <a href="/blog/parfum-et-layering-comment-superposer-les-senteurs-avec-style">l'art de superposer les senteurs</a> en donne les règles simples.</p>
<p>Pour trouver vos premières pièces, parcourez ${collection} ou répondez aux trois questions de ${quiz}.</p>`,
  },
  {
    handle: "les-secrets-des-fragrances",
    title: "Pyramide olfactive : notes de tête, de cœur et de fond",
    excerpt:
      "Pourquoi un parfum ne sent pas la même chose à la première minute et trois heures plus tard : l'architecture en trois temps d'une fragrance.",
    cover: "/journal/pyramide.jpg",
    html: `
<p>Un parfum n'est pas une odeur fixe : il évolue au fil des heures. Les parfumeurs décrivent cette évolution par une pyramide en trois étages, selon la vitesse à laquelle les matières s'évaporent.</p>
<h2>Les notes de tête : la première impression</h2>
<p>Ce sont celles que vous sentez dès la vaporisation. Légères et volatiles, elles durent de quelques minutes à un quart d'heure. On y trouve les agrumes, les notes aromatiques et certains fruits. Elles donnent envie, mais ne disent pas tout.</p>
<h2>Les notes de cœur : le caractère</h2>
<p>Elles apparaissent lorsque les notes de tête s'estompent et tiennent plusieurs heures. Fleurs, épices, fruits plus charnus : c'est le véritable thème du parfum, celui que votre entourage associera à vous.</p>
<h2>Les notes de fond : la mémoire</h2>
<p>Bois, ambre, vanille, muscs, résines. Ces matières lourdes s'évaporent lentement et restent sur la peau et les vêtements jusqu'au soir. Ce sont elles qui assurent la tenue et laissent un souvenir.</p>
<h2>Ce que cela change pour vous</h2>
<ul>
<li>Ne jugez jamais un parfum sur ses premières secondes. Attendez au moins une demi-heure.</li>
<li>Si vous recherchez de la tenue, regardez d'abord les notes de fond.</li>
<li>Si vous souhaitez de la fraîcheur, acceptez qu'elle soit plus brève, ou renouvelez l'application.</li>
</ul>
<h2>Lire une fiche parfum</h2>
<p>Sur notre site, chaque création présente ses notes de tête, de cœur et de fond. En les lisant dans cet ordre, vous savez à quoi vous attendre : l'ouverture, le caractère, puis le sillage. Parcourez ${collection} pour vous exercer, ou découvrez <a href="/blog/atelier-des-senteurs">les grandes familles olfactives</a>.</p>`,
  },
  {
    handle: "idee-cadeau-parfum-noel",
    title: "Offrir un parfum à Noël : comment choisir sans se tromper",
    excerpt:
      "Observer son style, viser une famille sûre, penser au duo : nos conseils pour offrir un parfum qui sera vraiment porté.",
    cover: "/journal/noel.jpg",
    publishedAt: "2026-12-11T09:00:00Z",
    html: `
<p>Le parfum reste l'un des cadeaux les plus appréciés, à une condition : qu'il soit porté. Voici comment mettre toutes les chances de votre côté.</p>
<h2>Observez avant de choisir</h2>
<p>Trois indices suffisent. Le style vestimentaire : classique, décontracté, affirmé. Les odeurs que la personne aime déjà, comme une bougie, un thé ou une crème. Et sa discrétion : quelqu'un de réservé portera rarement un parfum très présent.</p>
<h2>Les familles qui font presque toujours plaisir</h2>
<ul>
<li><strong>Pour elle :</strong> un floral lumineux ou un poudré musqué. Élégants, faciles à porter au quotidien.</li>
<li><strong>Pour lui :</strong> un boisé frais ou un aromatique. Net, moderne, adapté au bureau comme au week-end.</li>
<li><strong>À partager :</strong> un ambré doux ou un boisé crémeux, qui convient à tous.</li>
</ul>
<h2>Celles qui demandent de bien connaître la personne</h2>
<p>Les gourmands très sucrés, les cuirs et les notes fumées divisent. Offrez-les seulement si vous savez qu'ils seront aimés.</p>
<h2>L'astuce du duo</h2>
<p>Plutôt qu'un seul grand flacon, offrez deux formats de 30 ml : un parfum de jour et un parfum de soirée. Le cadeau paraît plus généreux et laisse le choix. À partir de 39 € d'achat, la livraison est offerte.</p>
<h2>Commandez à temps</h2>
<p>Nos commandes sont préparées généralement sous 48 heures, puis livrées par Colissimo en 1 à 3 jours ouvrés en France métropolitaine, et jusqu'à 5 jours en période de fêtes. Mieux vaut ne pas attendre la dernière semaine.</p>
<h2>Besoin d'aide ?</h2>
<p>${quiz} fonctionne aussi pour un cadeau : répondez en pensant à la personne, et vous obtenez trois suggestions. Vous pouvez aussi partir de nos best-sellers, présentés sur <a href="/">la page d'accueil</a>.</p>`,
  },
  {
    handle: "parfum-fabrique-en-france",
    title: "Parfum fabriqué en France : ce que cela change",
    excerpt:
      "Cadre réglementaire européen, contrôle de la composition, circuit court : ce que recouvre réellement une fabrication française.",
    cover: "/journal/france.jpg",
    publishedAt: "2026-12-11T09:30:00Z",
    html: `
<p>La France est le berceau de la parfumerie moderne, et la mention « fabriqué en France » rassure. Encore faut-il savoir ce qu'elle recouvre concrètement.</p>
<h2>Un cadre réglementaire exigeant</h2>
<p>Un parfum est un produit cosmétique. Fabriqué en France, il relève du cadre réglementaire européen des cosmétiques, parmi les plus stricts au monde : évaluation de la sécurité avant la mise sur le marché, liste des ingrédients, mention des allergènes sur l'étiquetage.</p>
<h2>Un contrôle à chaque étape</h2>
<p>Composer, diluer, laisser macérer, filtrer, mettre en flacon : lorsque ces étapes sont réalisées en circuit court, il est possible de suivre la composition de bout en bout et de garantir la régularité d'un lot à l'autre.</p>
<h2>Un savoir-faire</h2>
<p>La parfumerie française s'appuie sur une longue tradition, de la culture des plantes à parfum à l'art de la composition. Ce savoir-faire se retrouve dans l'équilibre d'une formule : un départ agréable, un cœur lisible, un fond qui tient.</p>
<h2>Moins de transport</h2>
<p>Produire près de ses clients, c'est aussi limiter les trajets entre la fabrication et la livraison.</p>
<h2>Ce que nous garantissons</h2>
<p>Nos eaux de parfum sont composées et assemblées en France. Par respect de la confidentialité de nos partenaires, nous ne communiquons pas le nom du façonnier ni l'adresse du site de production. Ce qui compte est le résultat, que vous pouvez juger sur pièce : la qualité du parfum et sa tenue.</p>
<p>Pour en savoir plus, consultez notre <a href="/faq">foire aux questions</a> ou lisez <a href="/blog/l-artisan-parfumeur-par-parfum-similaire">comment naît un parfum, de la formule au flacon</a>.</p>`,
  },
  {
    handle: "choisir-un-parfum-en-ligne",
    title: "Choisir un parfum en ligne sans l'essayer",
    excerpt:
      "Lire une fiche, partir de ce que l'on aime, commencer par un petit format : la méthode pour acheter un parfum sur internet en confiance.",
    cover: "/journal/enligne.jpg",
    publishedAt: "2026-12-11T10:00:00Z",
    html: `
<p>Acheter un parfum sans pouvoir le sentir semble risqué. En réalité, avec un peu de méthode, on se trompe moins en ligne qu'en boutique, où l'on finit souvent par choisir dans la précipitation, le nez saturé.</p>
<h2>Partez de ce que vous aimez déjà</h2>
<p>Notez les deux ou trois parfums que vous avez le plus portés. Cherchez leurs notes principales : sont-ils floraux, boisés, ambrés, frais ? Vous tenez votre famille olfactive, et donc votre terrain de recherche. Notre guide des <a href="/blog/atelier-des-senteurs">familles olfactives</a> vous y aide.</p>
<h2>Apprenez à lire une fiche</h2>
<p>Une bonne fiche parfum détaille les notes de tête, de cœur et de fond. Les notes de tête donnent la première impression, les notes de cœur le caractère, les notes de fond la tenue. Si deux notes de fond sur trois vous plaisent, le parfum a de grandes chances de vous convenir.</p>
<h2>Fiez-vous aux mots qui décrivent l'effet</h2>
<p>« Lumineux », « enveloppant », « sec », « poudré », « pétillant » : ces termes en disent parfois plus qu'une liste d'ingrédients. Demandez-vous quelle sensation vous recherchez.</p>
<h2>Commencez par un petit format</h2>
<p>Un flacon de 30 ml permet de vivre plusieurs semaines avec un parfum, sur votre peau et dans votre quotidien. C'est le seul véritable essai. Si le parfum vous plaît, vous passerez ensuite au format supérieur.</p>
<h2>Faites-vous guider</h2>
<p>${quiz} vous pose trois questions, sur la personne, le moment et l'attitude recherchée, puis propose trois références. C'est le moyen le plus rapide de réduire le choix.</p>
<h2>Vérifiez les conditions avant de commander</h2>
<p>Délais, frais de livraison, droit de rétractation : ces informations doivent être faciles à trouver. Chez nous, la livraison est offerte à partir de 39 €, et vous disposez de 14 jours pour vous rétracter tant que le flacon n'a pas été descellé. Tout est détaillé dans notre <a href="/faq">foire aux questions</a>.</p>`,
  },
]

/** Nouvelle photo de couverture pour des articles Shopify conservés tels quels. */
export const COVER_OVERRIDES: Record<string, string> = {
  "pourquoi-le-parfum-est-cher": "/journal/prix.jpg",
  "une-infinite-de-voyage": "/journal/voyage.jpg",
  "les-parfums-des-celebrites-succes-ou-simple-marketing": "/journal/celebrites.jpg",
  "parfum-et-layering-comment-superposer-les-senteurs-avec-style": "/journal/layering.jpg",
  "les-notes-gourmandes-pourquoi-elles-seduisent-autant": "/journal/gourmand.jpg",
  "eau-de-parfum-eau-de-toilette-extrait-quelles-differences": "/journal/concentrations.jpg",
  "parfum-similaire-une-alternative-accessible-et-moderne": "/journal/alternative.jpg",
  "l-essor-des-alternatives-aux-grandes-marques": "/journal/essor.jpg",
  "comment-bien-choisir-son-parfum-sans-se-fier-uniquement-a-la-marque": "/journal/choisir.jpg",
}

/** Titres corrigés (orthographe) pour des articles Shopify conservés. */
export const TITLE_OVERRIDES: Record<string, string> = {
  "le-paradoxe-de-linvisible-pourquoi-le-non-parfum-est-la-tendance-la-plus-chic-du-moment": "Le paradoxe de l'invisible : pourquoi le « non-parfum » est la tendance la plus chic du moment",
  "le-role-de-la-chimie-dans-la-creation-de-parfum": "Le rôle de la chimie dans la création d'un parfum",
  "les-parfums-des-celebrites-succes-ou-simple-marketing": "Les parfums des célébrités : succès ou simple marketing ?",
  "une-infinite-de-voyage": "Les parfums offrent une infinité de voyages : quel est le vôtre ?",
}
