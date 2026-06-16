/**
 * Paramètres de livraison — source unique de vérité côté front.
 *
 * ⚠️ Ces valeurs DOIVENT correspondre exactement à la configuration des zones
 * d'expédition Shopify. Une incohérence ici recréerait la « surprise frais de
 * port » au checkout, qui est la cause n°1 d'abandon (69 % sur ce site).
 *
 * Seuil livraison offerte : 39 €. Frais de port sous le seuil : 4,90 €.
 * Pour modifier : éditer ces deux constantes ET la règle Shopify correspondante.
 */
export const FREE_SHIPPING_THRESHOLD = 39
export const SHIPPING_COST = 4.9
