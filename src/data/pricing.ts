// Tarifs affichés sur le site : source unique pour la home, /tarifs et le bloc
// d'estimation de la formule Libre. Valeurs relevées sur la page Abonnement de
// l'app le 2026-12-22. Si un prix change dans l'app, c'est ici qu'il se met à
// jour (puis dans les textes qui le citent : FAQ, meta, JSON-LD, llms.txt).

// ---------------------------------------------------------------------------
// Formule Libre : on paie des crédits, chaque action en consomme
// ---------------------------------------------------------------------------

/** Prix d'un crédit, en centimes HT */
export const CREDIT_PRICE_CENTS = 5;

/** Un usage « par jour » est compté sur 30 jours pour donner le coût mensuel */
export const DAYS_PER_MONTH = 30;

export type TLibreActionKey = "leboncoin" | "whatsapp" | "analysis";

export type TLibreAction = {
  key: TLibreActionKey;
  label: string;
  /** Les messages se choisissent par jour, les analyses par mois */
  period: "day" | "month";
  /** Crédits consommés par unité */
  credits: number;
  /** Quantité maximale, null = pas de limite */
  max: number | null;
  /** Où s'arrête le curseur (le champ numérique va au-delà quand max est null) */
  sliderMax: number;
  /** Nom de l'unité dans les phrases (« par message », « par analyse ») */
  unitLabel: string;
  /** Ce que couvre l'action, quand son nom ne suffit pas */
  hint: string | null;
  advice: string | null;
};

export const LIBRE_ACTIONS: TLibreAction[] = [
  {
    key: "leboncoin",
    label: "Messages Leboncoin",
    period: "day",
    credits: 3,
    max: 30,
    sliderMax: 30,
    unitLabel: "par message",
    hint: null,
    advice: null,
  },
  {
    key: "whatsapp",
    label: "Messages WhatsApp",
    period: "day",
    credits: 4,
    max: 30,
    sliderMax: 30,
    unitLabel: "par message",
    hint: null,
    advice:
      "Pour une bonne couverture, gardez des messages WhatsApp en plus des messages Leboncoin.",
  },
  {
    key: "analysis",
    // L'analyse payante est l'analyse avancée. L'analyse simple (prix dans le
    // marché, bonne affaire ou fourchette haute) est incluse et ne consomme rien.
    label: "Analyses avancées",
    period: "month",
    credits: 50,
    max: null,
    sliderMax: 100,
    unitLabel: "par analyse",
    hint: "Temps de vente, nombre de ventes similaires. L'analyse du prix dans le marché est incluse.",
    advice: null,
  },
];

export type TLibreUsage = Record<TLibreActionKey, number>;

/** Usage affiché à l'ouverture : le minimum pour prospecter, 1 message Leboncoin par jour */
export const LIBRE_DEFAULT_USAGE: TLibreUsage = {
  leboncoin: 1,
  whatsapp: 0,
  analysis: 0,
};

/** Crédits nécessaires pour un mois de cet usage */
export function computeLibreMonthlyCredits(usage: TLibreUsage): number {
  return LIBRE_ACTIONS.reduce((total, action) => {
    const quantity = Math.max(0, Math.floor(usage[action.key] || 0));
    const perMonth = action.period === "day" ? quantity * DAYS_PER_MONTH : quantity;
    return total + perMonth * action.credits;
  }, 0);
}

/** Prix en centimes HT d'un nombre de crédits */
export function computeCreditsPriceCents(credits: number): number {
  return credits * CREDIT_PRICE_CENTS;
}

/** Prix d'appel du site : 1 message Leboncoin par jour, soit 90 crédits = 4,50 € HT/mois */
export const LIBRE_MIN_PRICE_CENTS = computeCreditsPriceCents(
  computeLibreMonthlyCredits(LIBRE_DEFAULT_USAGE),
);

// ---------------------------------------------------------------------------
// Formules Pro et Premium
// ---------------------------------------------------------------------------

/** Palier dégressif : `upTo` = dernière agence couverte (null = au-delà), montant en centimes HT */
export type TPricingTier = { upTo: number | null; unitAmount: number };

export const PRO = {
  monthlyCents: 9900,
  yearlyCents: 94800,
  creditsPerAgency: 12600,
  monthlyTiers: [
    { upTo: 1, unitAmount: 9900 },
    { upTo: 5, unitAmount: 6900 },
    { upTo: 10, unitAmount: 5900 },
    { upTo: null, unitAmount: 4900 },
  ] as TPricingTier[],
  yearlyTiers: [
    { upTo: 1, unitAmount: 94800 },
    { upTo: 5, unitAmount: 70800 },
    { upTo: 10, unitAmount: 58800 },
    { upTo: null, unitAmount: 46800 },
  ] as TPricingTier[],
};

export const PREMIUM = {
  monthlyCents: 99000,
  yearlyCents: 950000,
  creditsPerMonth: 12600,
};

/** Ordre des formules dans la réponse de l'API des plans (champ sortOrder) */
export const MAIN_PLAN_SORT_ORDERS = {
  pro: { month: 0, year: 1 },
  premium: { month: 2, year: 3 },
} as const;

export const TRIAL_DAYS = 5;

// ---------------------------------------------------------------------------
// Affichage
// ---------------------------------------------------------------------------

/**
 * Centimes → « 4,50 », « 99 », « 9 500 ». Écrit à la main plutôt qu'avec
 * toLocaleString pour que le rendu serveur et le navigateur donnent exactement
 * la même chaîne (sinon React signale un écart à l'hydratation).
 */
export function formatEuros(cents: number): string {
  const rounded = Math.round(cents);
  const euros = Math.floor(rounded / 100);
  const rest = rounded % 100;
  const eurosLabel = String(euros).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return rest === 0 ? eurosLabel : `${eurosLabel},${String(rest).padStart(2, "0")}`;
}

/** 12600 → « 12 600 » */
export function formatNumber(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

/** Libellé d'un palier : « 1re agence », « 2e à 5e agence », « 11e agence et au-delà » */
export function tierLabel(tiers: TPricingTier[], index: number): string {
  const from = index === 0 ? 1 : (tiers[index - 1].upTo ?? 0) + 1;
  const to = tiers[index].upTo;
  const ordinal = (n: number) => (n === 1 ? "1re" : `${n}e`);
  if (to === null) return `${ordinal(from)} agence et au-delà`;
  if (to === from) return `${ordinal(from)} agence`;
  return `${ordinal(from)} à ${ordinal(to)} agence`;
}
