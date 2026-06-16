// Génère la cartographie 301 + le catalogue normalisé à partir de l'état réel relevé.
// Nouveau schéma de handle (sans marque, permanent) : parfum-{genre}-{code}
//   genre déduit de la LETTRE du code (F=femme, H=homme, M=mixte) — plus fiable que les tags.
// La famille olfactive n'entre PAS dans le handle (donnée GBI en attente) → handle stable.
import { writeFileSync } from 'node:fs';

// [ancien handle, code (ou null), rôle]
// rôle : keep = fiche canonique | dupe = doublon à supprimer (301 vers le code) |
//        collision = même code, référence différente → ARBITRAGE | nonprod | special
const E = [
  // ---- FEMME ----
  ['parfum-inspire-a-because-its-you','F01','keep'],
  ['parfum-f01-similaire-a-because-its-you','F01','dupe'],
  ['parfum-inspire-a-jaipur-de-boucheron','F02','keep'],
  ['parfum-inspire-a-amor-amor','F03','keep'],
  ['parfum-f03-similaire-a-amor-amor','F03','dupe'],
  ['parfum-inspire-a-loulou','F04','keep'],
  ['parfum-f04-similaire-a-loulou','F04','dupe'],
  ['parfum-inspire-a-n-5-de-chanel','F05','keep'],
  ['parfum-inspire-a-vip-212','F06','keep'],
  ['parfum-inspire-a-lolita-lempicka','F07','keep'],
  ['parfum-inspire-a-loverdose-de-diesel','F08','keep'],
  ['parfum-inspire-a-coco-mademoiselle','F09','keep'],
  ['parfum-inspire-a-addict-de-dior','F10','keep'],
  ['parfum-inspire-a-miss-dior','F11','keep'],
  ['parfum-inspire-a-linterdit','F12','keep'],
  ['parfum-inspire-a-rush','F13','keep'],
  ['parfum-inspire-a-mon-guerlain','F14','keep'],
  ['parfum-inspire-a-idole','F15','keep'],
  ['parfum-inspire-a-la-vie-est-belle','F16','keep'],
  ['parfum-f16-similaire-a-la-vie-est-belle','F16','dupe'],
  ['parfum-inspire-a-la-nuit-tresor','F17','keep'],
  ['parfum-f17-similaire-a-la-nuit-tresor','F17','dupe'],
  ['parfum-inspire-a-her-de-narciso-rodriguez','F19','keep'],
  ['parfum-inspire-a-dune','F20','keep'],
  ['parfum-f21-similaire-a-black-opium','F21','keep'],
  ['parfum-f21-similaire-a-black-opium-1','F21','dupe'],
  ['parfum-f23-similaire-a-golden-dust','F23','keep'],
  ['parfum-f24-similaire-a-velvet-d-g','F24','keep'],
  ['parfum-f26-similaire-a-nina-ricci','F26','keep'],
  ['parfum-f27-similaire-a-resala','F27','keep'],
  ['parfum-f29-similaire-a-si-de-armani','F29','keep'],
  ['parfum-f29-similaire-a-si','F29','dupe'],
  ['parfum-f30-similaire-a-poison-girl','F30','keep'],
  ['parfum-h42-similaire-a-pi','F31','keep'],          // handle périmé (h42) → vrai code F31
  ['parfum-f28-similaire-a-blue-magic','F32','keep'],  // handle périmé (f28) → vrai code F32
  ['parfum-f33-similaire-a-good-girl','F33','keep'],
  ['parfum-f34-similaire-a-jadore','F34','keep'],
  ['parfum-f35-similaire-a-scandal','F35','keep'],
  ['parfum-f36-similaire-a-libre','F36','keep'],
  ['parfum-f36-similaire-a-libre-1','F36','dupe'],
  ['parfum-f37-similaire-a-alien','F37','keep'],
  ['parfum-f37-similaire-a-alien-1','F37','dupe'],
  ['parfum-f38-similaire-a-angel','F38','keep'],
  ['parfum-f38-similaire-a-angel-1','F38','dupe'],
  ['parfum-f39-similaire-a-la-petite-robe-noire','F39','keep'],
  ['parfum-f40-similaire-a-lady-million','F40','keep'],
  ['parfum-f41-similaire-a-poudree','F41','keep'],
  ['parfum-f42-similaire-a-flower','F42','keep'],
  ['parfum-f43-similaire-a-ange-ou-demon','F43','keep'],
  ['parfum-f44-similaire-a-hypnotic-poison','F44','keep'],
  ['parfum-f45-similaire-a-roberto-cavalli','F45','keep'],
  ['parfum-f46-similaire-a-organza','F46','keep'],
  ['parfum-f47-similaire-a-manifesto-lelixir','F47','keep'],
  ['parfum-f48-similaire-a-chance-eau-tendre','F48','keep'],
  ['parfum-f49-similaire-a-pure-poison','F49','keep'],
  ['parfum-f50-similaire-a-my-way','F50','keep'],
  ['parfum-f51-similaire-a-love','F51','keep'],
  ['parfum-f52-similaire-a-joy','F52','keep'],
  ['parfum-f53-similaire-a-the-one','F53','keep'],
  ['parfum-f53-similaire-a-the-one-copie','F54','keep'],   // handle périmé → F54 La Belle
  ['parfum-f54-similaire-a-ma-dame','F55','keep'],         // handle périmé → F55
  ['parfum-f56-similaire-a-very-irresistible','F56','keep'],
  ['parfum-f57-similaire-a-insolence','F57','keep'],
  ['parfum-f58-similaire-a-shalimar','F58','keep'],
  ['parfum-f59-similaire-a-eau-des-merveilles','F59','keep'],
  ['parfum-f60-similaire-a-twilly','F60','keep'],
  ['parfum-f61-similaire-a-yum-boujee-marshmallow-81','F61','keep'],
  ['parfum-f61-similaire-a-vanilla-28','F62','keep'],      // handle périmé → F62
  ['parfum-f63-similaire-a-yara','F63','keep'],
  ['parfum-f64-similaire-a-hypnose','F64','keep'],
  ['parfum-f65-similaire-a-oud-bouquet','F65','keep'],
  ['parfum-f66-similaire-a-rose-berberanza','F66','keep'],
  ['parfum-f66-similaire-a-lair-du-temps','F67','keep'],   // handle périmé → F67
  ['parfum-f68-similaire-a-black-xs','F68','keep'],
  ['parfum-f69-similaire-a-mon-paris','F69','keep'],
  // ---- HOMME ----
  ['parfum-h02-similaire-a-first-instinct-blue','H02','collision'], // H02 #1
  ['parfums-inspire-a-stronger-with-you','H02','keep'],             // H02 #2
  ['parfum-h02-similaire-a-stronger-with-you','H02','dupe'],
  ['parfum-inspire-a-chrome','H03','keep'],                         // H03 #1
  ['parfum-h03-similaire-a-chrome','H03','dupe'],
  ['parfum-h03-similaire-a-colonia-oud','H03','collision'],         // H03 #2
  ['parfum-h03-similaire-a-colonia-oud-copie','H04','collision'],   // H04 #1
  ['parfum-h04-similaire-a-eternity','H04','collision'],            // H04 #2
  ['parfum-inspire-a-1881','H05','collision'],                      // H05 #1
  ['parfum-h04-similaire-a-colonia-intensa-oud-eau-de-parfum-copie','H05','collision'], // H05 #2
  ['parfum-inspire-a-allure','H06','collision'],                   // H06 #1
  ['parfum-h05-similaire-a-agua-fresca-copie','H06','collision'],  // H06 #2 (Bambu)
  ['parfum-inspire-a-attrape-reves','H07','keep'],
  ['parfum-h07-similaire-a-aventus','H07','dupe'],
  ['parfum-inspire-a-green-irish-tweed','H08','keep'],
  ['parfum-inspire-a-green-irish-tweed-1','H08','dupe'],           // sans code, taggé Homme
  ['parfum-inspire-a-fuel-de-diesel','H09','keep'],
  ['parfum-inspire-a-eau-sauvage','H10','keep'],
  ['parfum-inspire-a-fahrenheit-de-dior','H11','keep'],
  ['parfum-inspire-a-habit-rouge-de-guerlain','H14','keep'],
  ['parfum-h15-similaire-a-meteore','H15','keep'],
  ['parfum-h16-similaire-a-imagination','H16','keep'],
  ['parfum-h17-similaire-a-nouveau-monde','H17','keep'],
  ['parfum-h18-similaire-a-sauvage','H18','keep'],
  ['parfum-h18-similaire-a-lhomme-ideal','H19','keep'],            // handle périmé → H19
  ['parfum-h20-similaire-a-acqua-di-gio','H20','keep'],
  ['parfum-h21-similaire-a-code','H21','keep'],
  ['parfum-h21-similaire-a-code-1','H21','dupe'],
  ['parfum-h22-similaire-a-wanted','H22','keep'],
  ['parfum-h22-similaire-a-wanted-1','H22','dupe'],
  ['parfum-h23-similaire-a-212-vip-men','H23','keep'],
  ['parfum-h24-similaire-a-declaration','H24','keep'],
  ['parfum-h25-similaire-a-bleu','H25','keep'],
  ['parfum-h26-similaire-a-homme-intnse','H26','keep'],
  ['parfum-h27-similaire-a-pour-homme','H27','keep'],
  ['parfum-h28-similaire-a-scandal-homme-1','H28','keep'],
  ['parfum-h29-similaire-a-le-male','H29','keep'],
  ['parfum-h30-similaire-a-ultra-male','H30','keep'],
  ['parfum-h31-similaire-a-boss','H31','keep'],                    // handle périmé → H31 Terre
  ['parfum-h32-similaire-a-pegasus','H32','keep'],
  ['parfum-h33-similaire-a-a-men','H33','keep'],
  ['parfum-h34-similaire-a-legend','H34','keep'],
  ['parfum-h35-similaire-a-invictus','H35','keep'],
  ['parfum-h36-similaire-a-one-million','H36','keep'],
  ['parfum-h37-similaire-a-phantom','H37','keep'],
  ['parfum-h38-similaire-a-black-xs','H38','keep'],
  ['parfum-h39-similaire-a-man','H39','keep'],
  ['parfum-h40-similaire-a-bois-dore','H40','keep'],
  ['parfum-h41-similaire-a-kouros','H41','keep'],
  ['parfum-h41-similaire-a-kouros-1','H41','dupe'],
  ['parfum-h42-similaire-a-la-nuit-de-lhomme','H42','keep'],
  ['parfum-h42-similaire-a-la-nuit-de-lhomme-1','H42','dupe'],
  ['parfum-h44-similaire-a-play','H44','keep'],
  ['parfum-h45-similaire-a-fierce','H45','keep'],
  ['parfum-h46-similaire-a-la-gourde','H46','keep'],
  ['parfum-h46-similaire-a-la-gourde-copie','H47','keep'],         // handle périmé → H47
  ['parfum-h47-similaire-a-boss-bottled-copie','H48','keep'],      // handle périmé → H48
  ['parfum-h48-similaire-a-leau-dissey-copie','H49','keep'],       // handle périmé → H49
  ['parfum-h49-similaire-a-pour-lui-copie','H50','keep'],          // handle périmé → H50
  ['parfum-h51-similaire-a-gold-dust','H51','keep'],
  ['parfum-h51-similaire-a-gold-dust-copie','H52','keep'],         // handle périmé → H52
  // ---- MIXTE ----
  ['parfum-m1-similaire-a-la-colle-noire','M01','keep'],
  ['parfum-m2-similaire-a-gris','M02','keep'],
  ['parfum-m3-similaire-a-rouge-trafalgar','M03','keep'],
  ['parfum-m4-similaire-a-gentle-fluidity-gold','M04','keep'],
  ['parfum-m5-similaire-a-oud-ispahan','M05','keep'],
  ['parfum-m6-similaire-a-oud-malaki','M06','keep'],
  ['parfum-inspire-a-wood','M07','keep'],
  ['parfum-m8-similaire-a-ambre-nuit','M08','keep'],
  ['parfum-inspire-a-oud-immortel','M09','keep'],
  ['parfum-inspire-a-bois-dargent','M10','keep'],
  ['parfum-inspire-a-cuir-cannage','M11','keep'],
  ['parfum-m12-similaire-a-kryptonite','M12','keep'],
  ['parfum-m13-similaire-a-baccarat-rouge','M13','keep'],
  ['parfum-m14-similaire-a-supreme-bouquet','M14','keep'],
  ['parfum-m14-similaire-a-supreme-bouquet-1','M14','dupe'],
  ['parfum-m15-similaire-a-les-sables-roses','M15','keep'],
  ['parfum-m16-similaire-a-feve-delicieuse','M16','keep'],
  ['parfum-m17-similaire-a-lost-cherry-1','M17','keep'],
  ['parfum-m18-similaire-a-cuir-beluga','M18','keep'],
  ['parfum-m19-similaire-a-mula-mula','M19','keep'],
  ['parfum-m20-similaire-a-magic-aisha','M20','keep'],
  ['parfum-m21-similaire-a-ombre-nomade','M21','keep'],
  ['parfum-m22-similaire-a-oud-satin-mood','M22','keep'],
  ['parfum-m23-similaire-a-soleil-neige','M23','keep'],
  ['parfum-m24-similaire-a-grand-soir','M24','keep'],
  ['parfum-m25-similaire-a-vanille-fatale','M25','keep'],
  ['parfum-m26-similaire-a-vert-malachite','M26','keep'],
  ['parfum-m27-similaire-a-sucre-noir','M27','keep'],
  ['parfum-inspire-a-bois-damande-de-van-cleef','M28','keep'],
  ['parfum-h1-similaire-a-noir-extreme','M29','collision'],        // M29 #1 (handle périmé h1)
  ['parfum-m7-similaire-a-rose-darabie','M29','keep'],             // M29 #2 (handle périmé m7)
  ['parfum-m29-similaire-a-rose-darabie','M29','dupe'],
  ['parfum-f32-similaire-a-attrape-reves','M30','keep'],           // handle périmé f32 → M30
  ['parfum-m31-similaire-a-black-stone','M31','keep'],
  ['parfum-m33-similaire-a-intense-oud','M33','keep'],
  ['parfum-m34-similaire-a-oud-madawi','M34','keep'],
  ['parfum-m35-similaire-a-sable-or','M35','keep'],
  ['parfum-m36-similaire-a-bal-dafrique','M36','keep'],
  ['parfum-m37-similaire-a-milly-la-foret','M37','keep'],
  ['parfum-m38-similaire-a-santal-royal','M38','keep'],
  ['parfum-m39-similaire-a-indonesian-oud','M39','keep'],
  ['parfum-m40-similaire-a-pistachio-gelato-33','M40','keep'],
  ['parfum-m40-similaire-a-pistachio-gelato-33-copie','M41','keep'], // handle périmé → M41
  ['parfum-m41-similaire-a-santal-33-copie','M42','keep'],           // handle périmé → M42
  ['parfum-m43-similaire-a-contre-moi','M43','keep'],
  ['parfum-m44-similaire-a-pacific-chill','M44','keep'],
  ['parfum-m45-similaire-a-rose-vanille','M45','keep'],
  ['parfum-m46-similaire-a-black-aoud','M46','keep'],
  ['parfum-m47-similaire-a-silver-stone','M47','keep'],
  ['parfum-m48-similaire-a-kirke','M48','keep'],
  ['parfum-m49-similaire-a-black-orchid','M49','keep'],
  ['parfum-m49-similaire-a-black-orchid-copie','M50','keep'],        // handle périmé → M50
  ['parfum-m51-similaire-a-tobacco-vanille','M51','keep'],
  ['parfum-m52-similaire-a-alexandria-ii','M52','keep'],
  ['parfum-m53-similaire-a-erba-pura','M53','keep'],
  ['parfum-m54-similaire-a-naxos','M54','keep'],
  // ---- NON PARFUM ----
  ['option-etiquette-personnalisee',null,'nonprod'],
  ['copie-de-option-detiquette-parfum-personnalisee',null,'special'],
];

const GENRE = { F: 'femme', H: 'homme', M: 'mixte' };
const newHandle = (code) => {
  const g = GENRE[code[0]];
  return `parfum-${g}-${code.toLowerCase()}`;
};

const redirects = [];   // [from, to]
const catalogue = [];   // rows
const collisions = [];
const toDelete = [];

for (const [h, code, role] of E) {
  if (role === 'nonprod') {
    catalogue.push([h, h, '', '', role]);
    continue; // handle propre, pas de marque, aucun 301
  }
  if (role === 'special') {
    const nh = 'parfum-sur-mesure';
    redirects.push([`/products/${h}`, `/products/${nh}`]);
    catalogue.push([h, nh, '', '', role]);
    continue;
  }
  const genre = GENRE[code[0]];
  if (role === 'collision') {
    // pas de handle auto : nécessite arbitrage humain (quel produit garde le code)
    const prov = `${newHandle(code)}-A-ARBITRER`;
    redirects.push([`/products/${h}`, `/products/${newHandle(code)}`]); // cible provisoire
    catalogue.push([h, prov, code, genre, role]);
    collisions.push([h, code, genre]);
    continue;
  }
  const nh = newHandle(code);
  if (h !== nh) redirects.push([`/products/${h}`, `/products/${nh}`]);
  catalogue.push([h, nh, code, genre, role]);
  if (role === 'dupe') toDelete.push([h, code, nh]);
}

const csv = (rows) => rows.map(r => r.map(c => {
  const s = String(c ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s;
}).join(',')).join('\n') + '\n';

writeFileSync('seo/redirects-301.csv', csv([['Redirect from','Redirect to'], ...redirects]));
writeFileSync('seo/catalogue-normalise.csv', csv([['ancien_handle','nouveau_handle','code','genre','role'], ...catalogue]));
writeFileSync('seo/collisions-a-arbitrer.csv', csv([['ancien_handle','code_en_conflit','genre'], ...collisions]));
writeFileSync('seo/produits-a-supprimer.csv', csv([['handle_a_supprimer','code','301_vers'], ...toDelete]));

const byGenre = catalogue.filter(r=>r[3]).reduce((a,r)=>{a[r[3]]=(a[r[3]]||0)+1;return a;},{});
console.log('Entrées totales      :', E.length);
console.log('Redirects 301        :', redirects.length);
console.log('Doublons à supprimer :', toDelete.length);
console.log('Collisions à arbitrer:', collisions.length);
console.log('Lignes catalogue     :', catalogue.length, JSON.stringify(byGenre));
const codes = catalogue.filter(r=>r[2]).map(r=>r[2]);
const keepCodes = E.filter(e=>e[2]==='keep').map(e=>e[1]);
const dupKeep = keepCodes.filter((c,i)=>keepCodes.indexOf(c)!==i);
console.log('Codes keep en double (anomalie):', dupKeep.length ? dupKeep : 'aucune');
