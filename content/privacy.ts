import type { Privacy } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

/** What the site does with data of visitors. Keep it in step with src/lib/third-party.ts. */
export const privacy: Raw<Privacy> = [
  {
    title: { en: "Visit statistics", fr: "Statistiques de visite" },
    text: {
      en: "Cloudflare Web Analytics counts page views, referring sites, countries, browsers, device types and loading times. According to Cloudflare, it uses no cookies and does not fingerprint visitors. I see totals, not individual people.",
      fr: "Cloudflare Web Analytics compte les pages vues, les sites d’origine, les pays, les navigateurs, les types d’appareils et les temps de chargement. Selon Cloudflare, l’outil n’utilise pas de cookies et ne crée pas d’empreinte des visiteurs. Je vois des totaux, pas des personnes.",
    },
  },
  {
    title: { en: "Feedback", fr: "Avis" },
    text: {
      en: "The form belongs to Tally, a company based in Belgium, and loads only when you open it. It uses Google reCAPTCHA against spam, so Google also receives technical data at that point. Both services may use cookies.",
      fr: "Le formulaire est fourni par Tally, une entreprise établie en Belgique, et ne se charge que si vous l’ouvrez. Il utilise Google reCAPTCHA contre le spam : Google reçoit donc aussi des données techniques à ce moment-là. Les deux services peuvent utiliser des cookies.",
    },
  },
  {
    title: { en: "Your answers", fr: "Vos réponses" },
    text: {
      en: "Your answers go to my Tally account and are not published. Your email address is optional, and I use it only to reply. Write to me if you want your answers deleted.",
      fr: "Vos réponses arrivent sur mon compte Tally et ne sont pas publiées. Votre adresse e-mail est facultative, et je ne l’utilise que pour vous répondre. Écrivez-moi si vous souhaitez la suppression de vos réponses.",
    },
  },
  {
    title: { en: "On your device", fr: "Sur votre appareil" },
    text: {
      en: "The site itself sets no cookies. If you change between dark and light mode, your browser stores that choice, and it is never sent anywhere.",
      fr: "Le site lui-même ne dépose aucun cookie. Si vous changez de mode sombre ou clair, votre navigateur conserve ce choix, et il n’est envoyé nulle part.",
    },
  },
];
