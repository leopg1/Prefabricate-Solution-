// =====================================================================
//  DATE DE CONTACT — ÎNLOCUIEȘTE PLACEHOLDERELE [DE COMPLETAT]
//  Totul este centralizat aici: telefon, WhatsApp, email, adresă.
// =====================================================================

export const site = {
  name: "Prefabsolution",

  // Telefon afișat (cu spații) și varianta pentru link tel:
  phoneDisplay: "07XX XXX XXX", // [DE COMPLETAT]
  phoneHref: "tel:+407XXXXXXXX", // [DE COMPLETAT] format internațional

  // WhatsApp — număr fără spații, format internațional fără +
  whatsappNumber: "407XXXXXXXX", // [DE COMPLETAT]
  whatsappMessage: "Bună ziua, aș dori o ofertă pentru ",

  email: "contact@prefabsolution.ro", // [DE COMPLETAT]

  addressLine: "[DE COMPLETAT adresă / localitate / județ]",
  scheduleLine: "Luni – Vineri 08:00 – 18:00 · Sâmbătă 09:00 – 14:00", // [DE COMPLETAT program]

  // Link hartă (embed). Lasă gol până ai linkul real din Google Maps.
  mapsEmbed: "", // [DE COMPLETAT] ex: https://www.google.com/maps/embed?pb=...
} as const;

export const whatsappLink = (msg = "") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage + msg)}`;
