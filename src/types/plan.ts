export type TPlan = {
  id: number;
  name: string;
  type: "subscription" | "pack";
  channel: "sms" | "voicemail" | "whatsapp_voice" | null;
  stripePriceId: string;
  priceEur: number;
  // Paliers dégressifs (formule Pro, prix par agence) ; absent ou null pour un prix fixe
  pricingTiers?: { upTo: number | null; unitAmount: number }[] | null;
  quotaPerMonth: number | null;
  overageUnitPrice: number | null;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
};
