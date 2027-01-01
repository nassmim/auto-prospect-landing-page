// Numéro WhatsApp du fondateur, affiché sur le site pour rassurer les visiteurs
// (un vrai interlocuteur joignable). Uniquement en lien WhatsApp, jamais en
// lien tel: : le fondateur n'est pas joignable par appel direct depuis la France.
export const WHATSAPP_NUMBER_DISPLAY = "+33 6 50 21 77 79";
const WHATSAPP_NUMBER_E164 = "33650217779";
const WHATSAPP_PREFILL = "Bonjour, j'ai une question sur Auto-Prospect.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;
