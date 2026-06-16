// Conformité — n'affirmer QUE le prouvable. RÈGLE : on ne déduit JAMAIS une claim
// juridique d'une logique réglementaire générale.
//
// ⚠️ COMPLIANCE_CONFIRMED reste à false TANT QUE l'on n'a pas la confirmation ÉCRITE
// que CPNP + CPSR + PIF existent pour NOS références, sous NOTRE entité, avec documents
// disponibles sur demande. Passage à true = relecture RP/legal GBI préalable (maquette).
//
// OFF (défaut)  → aucune mention de normes ; bandeau neutre, FAQ sans claim réglementaire.
// ON (confirmé) → affirmation conformité (CE 1223/2009, CPNP, CPSR) + docs sur demande.
//
// Toujours interdit : IFRA non confirmé, nom de fabricant, ville/capacité traçable,
// marque de luxe.
export const COMPLIANCE_CONFIRMED = false

/** Libellé court pour le bandeau réassurance (affiché seulement si confirmé). */
export const COMPLIANCE_SHORT = "Conforme à la réglementation UE"

/** Référence réglementaire complète, réutilisée dans la FAQ (si confirmé). */
export const COMPLIANCE_REGULATION = "règlement (CE) n° 1223/2009"
