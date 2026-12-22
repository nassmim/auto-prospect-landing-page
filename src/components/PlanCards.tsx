import { Check } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { APP_LOGIN_URL, fetchJSON } from "../lib/api";
import {
  formatEuros,
  formatNumber,
  MAIN_PLAN_SORT_ORDERS,
  PREMIUM,
  PRO,
  tierLabel,
  type TPricingTier,
} from "../data/pricing";
import type { TPlan } from "../types/plan";

// Cartes des formules Pro et Premium. Rendu statique avec les prix de
// src/data/pricing.ts (visibles des crawlers qui n'exécutent pas le JS), puis
// hydraté avec les prix réels de l'API quand elle répond.

type TInterval = "month" | "year";

type TPrices = {
  proMonthlyCents: number;
  proYearlyCents: number;
  proMonthlyTiers: TPricingTier[];
  proYearlyTiers: TPricingTier[];
  proCredits: number;
  premiumMonthlyCents: number;
  premiumYearlyCents: number;
  premiumCredits: number;
};

const FALLBACK_PRICES: TPrices = {
  proMonthlyCents: PRO.monthlyCents,
  proYearlyCents: PRO.yearlyCents,
  proMonthlyTiers: PRO.monthlyTiers,
  proYearlyTiers: PRO.yearlyTiers,
  proCredits: PRO.creditsPerAgency,
  premiumMonthlyCents: PREMIUM.monthlyCents,
  premiumYearlyCents: PREMIUM.yearlyCents,
  premiumCredits: PREMIUM.creditsPerMonth,
};

/** Prix de l'API par-dessus les prix par défaut ; une formule absente garde son prix par défaut */
function mergePrices(plans: TPlan[]): TPrices {
  const find = (sortOrder: number) => plans.find((plan) => plan.sortOrder === sortOrder);
  const proMonth = find(MAIN_PLAN_SORT_ORDERS.pro.month);
  const proYear = find(MAIN_PLAN_SORT_ORDERS.pro.year);
  const premiumMonth = find(MAIN_PLAN_SORT_ORDERS.premium.month);
  const premiumYear = find(MAIN_PLAN_SORT_ORDERS.premium.year);
  return {
    proMonthlyCents: proMonth?.priceEur ?? FALLBACK_PRICES.proMonthlyCents,
    proYearlyCents: proYear?.priceEur ?? FALLBACK_PRICES.proYearlyCents,
    proMonthlyTiers: proMonth?.pricingTiers ?? FALLBACK_PRICES.proMonthlyTiers,
    proYearlyTiers: proYear?.pricingTiers ?? FALLBACK_PRICES.proYearlyTiers,
    proCredits: proMonth?.quotaPerMonth ?? FALLBACK_PRICES.proCredits,
    premiumMonthlyCents: premiumMonth?.priceEur ?? FALLBACK_PRICES.premiumMonthlyCents,
    premiumYearlyCents: premiumYear?.priceEur ?? FALLBACK_PRICES.premiumYearlyCents,
    premiumCredits: premiumMonth?.quotaPerMonth ?? FALLBACK_PRICES.premiumCredits,
  };
}

const PRO_FEATURES = [
  "Accès à l'application",
  "Robot de prospection activé",
  "Messages Leboncoin et WhatsApp",
  "Vos autres agences à prix dégressif",
  "Un email de connexion pour chacune de vos agences",
  "Une vue sur l'usage, les prospects et les messages envoyés de chaque agence",
];

const PREMIUM_FEATURES = [
  "Tout ce que contient la formule Pro",
  "Un support dédié 24h/24",
  "Un temps de réponse inférieur à 30 minutes",
  "L'exclusivité sur la zone de vos agences",
];

function IntervalToggle({
  interval,
  onChange,
  label,
}: {
  interval: TInterval;
  onChange: (interval: TInterval) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex self-start rounded-full border border-[#27272A] bg-[#0A0A0B] p-1"
    >
      {(["month", "year"] as TInterval[]).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={interval === option}
          onClick={() => onChange(option)}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            interval === option ? "bg-accent text-[#0A0A0B]" : "text-[#9CA3AF] hover:text-[#F9FAFB]"
          }`}
        >
          {option === "month" ? "Mensuel" : "Annuel"}
        </button>
      ))}
    </div>
  );
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm">
          <Check size={18} className="mt-0.5 shrink-0 text-accent" />
          {feature}
        </li>
      ))}
    </ul>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-3xl border border-[#27272A] bg-[#141416] p-6 sm:p-8">
      {children}
    </div>
  );
}

const ctaClassName =
  "mt-8 block rounded-xl border border-accent/50 px-6 py-3.5 text-center text-base font-semibold text-[#F9FAFB] transition-all hover:bg-accent hover:text-[#0A0A0B]";

export default function PlanCards({ cta = "pricing" }: { cta?: string }) {
  const [prices, setPrices] = useState<TPrices>(FALLBACK_PRICES);
  const [proInterval, setProInterval] = useState<TInterval>("month");
  const [premiumInterval, setPremiumInterval] = useState<TInterval>("month");

  useEffect(() => {
    let cancelled = false;
    fetchJSON<{ plans: TPlan[] }>("/api/plans/main")
      .then((data) => {
        if (!cancelled && data.plans?.length > 0) setPrices(mergePrices(data.plans));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const proTiers = proInterval === "month" ? prices.proMonthlyTiers : prices.proYearlyTiers;
  // Un prix annuel s'affiche ramené au mois, le montant facturé est précisé dessous
  const proMonthlyEquivalent =
    proInterval === "month" ? prices.proMonthlyCents : prices.proYearlyCents / 12;
  const premiumMonthlyEquivalent =
    premiumInterval === "month" ? prices.premiumMonthlyCents : prices.premiumYearlyCents / 12;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Pro */}
      <Card>
        <h3 className="text-lg font-bold uppercase tracking-wide">Pro</h3>
        <p className="mt-2 min-h-10 text-sm text-[#9CA3AF]">
          Tout Auto-Prospect pour votre agence, et pour vos autres agences à prix dégressif.
        </p>

        <div className="mt-6">
          <IntervalToggle
            interval={proInterval}
            onChange={setProInterval}
            label="Facturation de la formule Pro"
          />
        </div>

        <p className="mt-6">
          <span className="text-5xl font-extrabold">{formatEuros(proMonthlyEquivalent)} €</span>
          <span className="text-base text-[#9CA3AF]"> HT / mois</span>
        </p>
        <p className="mt-2 text-sm text-[#9CA3AF]">
          {proInterval === "year" && `Facturé ${formatEuros(prices.proYearlyCents)} € HT/an · `}
          pour votre première agence · {formatNumber(prices.proCredits)} crédits par agence / mois
        </p>

        <div className="mt-6 rounded-2xl border border-[#27272A] bg-[#0A0A0B] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
            Prix par agence
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {proTiers.map((tier, index) => (
              <li key={index} className="flex items-center justify-between gap-3">
                <span className="text-[#9CA3AF]">{tierLabel(proTiers, index)}</span>
                <span className="font-semibold">
                  {formatEuros(proInterval === "month" ? tier.unitAmount : tier.unitAmount / 12)} €
                  HT / mois
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex-1">
          <FeatureList features={PRO_FEATURES} />
        </div>

        <a href={APP_LOGIN_URL} data-cta={`${cta}-pro`} className={ctaClassName}>
          Commencer l'essai gratuit
        </a>
      </Card>

      {/* Premium */}
      <Card>
        <h3 className="text-lg font-bold uppercase tracking-wide">Premium</h3>
        <p className="mt-2 min-h-10 text-sm text-[#9CA3AF]">Le service VIP pour votre agence.</p>

        <div className="mt-6">
          <IntervalToggle
            interval={premiumInterval}
            onChange={setPremiumInterval}
            label="Facturation de la formule Premium"
          />
        </div>

        <p className="mt-6">
          <span className="text-5xl font-extrabold">
            {formatEuros(premiumMonthlyEquivalent)} €
          </span>
          <span className="text-base text-[#9CA3AF]"> HT / mois</span>
        </p>
        <p className="mt-2 text-sm text-[#9CA3AF]">
          {premiumInterval === "year" &&
            `Facturé ${formatEuros(prices.premiumYearlyCents)} € HT/an · `}
          {formatNumber(prices.premiumCredits)} crédits / mois
        </p>

        <div className="mt-6 flex-1">
          <FeatureList features={PREMIUM_FEATURES} />
        </div>

        <a href={APP_LOGIN_URL} data-cta={`${cta}-premium`} className={ctaClassName}>
          Commencer l'essai gratuit
        </a>
      </Card>
    </div>
  );
}
