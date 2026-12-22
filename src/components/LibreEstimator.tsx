import { useState } from "react";
import { APP_LOGIN_URL } from "../lib/api";
import {
  computeCreditsPriceCents,
  computeLibreMonthlyCredits,
  DAYS_PER_MONTH,
  formatEuros,
  formatNumber,
  LIBRE_ACTIONS,
  LIBRE_DEFAULT_USAGE,
  LIBRE_MIN_PRICE_CENTS,
  PRO,
  TRIAL_DAYS,
  type TLibreAction,
  type TLibreUsage,
} from "../data/pricing";

// Bloc d'estimation de la formule Libre, repris de la page Abonnement de l'app :
// un curseur et un champ par action, le prix mensuel recalculé à chaque
// changement. Rendu statique avec l'usage minimum (4,50 € HT/mois), donc lisible
// par les crawlers qui n'exécutent pas le JS.

const PERIOD_LABELS = { day: "par jour", month: "par mois" } as const;

export default function LibreEstimator({ cta = "pricing-libre" }: { cta?: string }) {
  const [usage, setUsage] = useState<TLibreUsage>(LIBRE_DEFAULT_USAGE);

  const monthlyCredits = computeLibreMonthlyCredits(usage);
  const monthlyCents = computeCreditsPriceCents(monthlyCredits);
  const messagesPerMonth = (usage.leboncoin + usage.whatsapp) * DAYS_PER_MONTH;
  // Au-delà du prix du Pro, le Pro donne plus de crédits pour moins cher : on le dit
  const isProCheaper = monthlyCents > PRO.monthlyCents;

  const handleChange = (action: TLibreAction, rawValue: string) => {
    const parsed = Math.max(0, parseInt(rawValue || "0", 10) || 0);
    const value = action.max === null ? parsed : Math.min(parsed, action.max);
    setUsage((current) => ({ ...current, [action.key]: value }));
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-b from-accent/10 to-transparent p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-[80px]" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-bold uppercase tracking-wide">Libre</h3>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-[#0A0A0B]">
            L'offre la moins chère du marché
          </span>
        </div>
        <p className="mt-2 text-sm text-[#9CA3AF]">
          Vous payez uniquement l'usage dont vous avez besoin, à partir de{" "}
          <span className="font-semibold text-[#F9FAFB]">
            {formatEuros(LIBRE_MIN_PRICE_CENTS)} € HT/mois
          </span>
          . Réglez les curseurs pour estimer votre coût.
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Usage choisi */}
          <div className="space-y-7">
            {LIBRE_ACTIONS.map((action) => {
              const inputId = `libre-${cta}-${action.key}`;
              const value = usage[action.key];
              return (
                <div key={action.key}>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor={inputId} className="text-sm font-medium">
                      {action.label}{" "}
                      <span className="font-normal text-[#9CA3AF]">
                        {PERIOD_LABELS[action.period]}
                      </span>
                    </label>
                    <input
                      id={inputId}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={action.max ?? undefined}
                      value={value}
                      onChange={(e) => handleChange(action, e.target.value)}
                      className="w-20 rounded-lg border border-[#27272A] bg-[#141416] px-3 py-1.5 text-right text-sm text-[#F9FAFB] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                  </div>
                  <input
                    type="range"
                    aria-label={`${action.label} ${PERIOD_LABELS[action.period]}`}
                    min={0}
                    max={action.sliderMax}
                    value={Math.min(value, action.sliderMax)}
                    onChange={(e) => handleChange(action, e.target.value)}
                    className="mt-3 w-full cursor-pointer accent-[#F59E0B]"
                  />
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    {action.credits} crédits {action.unitLabel}
                    {action.max !== null && ` · ${action.max} maximum`}
                  </p>
                  {action.hint && <p className="mt-1 text-xs text-[#9CA3AF]">{action.hint}</p>}
                  {action.advice && <p className="mt-1 text-xs text-accent">{action.advice}</p>}
                </div>
              );
            })}
          </div>

          {/* Estimation */}
          <div className="flex flex-col rounded-2xl border border-[#27272A] bg-[#141416] p-6 sm:p-8">
            <p className="text-sm font-medium text-[#9CA3AF]">Votre estimation</p>
            <p className="mt-3" aria-live="polite">
              <span className="text-5xl font-extrabold">{formatEuros(monthlyCents)} €</span>
              <span className="text-base text-[#9CA3AF]"> HT / mois</span>
            </p>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              {formatNumber(monthlyCredits)} crédits / mois
              {messagesPerMonth > 0 &&
                ` · ${formatNumber(messagesPerMonth)} messages envoyés par mois`}
            </p>

            {isProCheaper && (
              <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 p-3 text-xs leading-relaxed">
                À ce niveau d'usage, la formule Pro revient moins cher :{" "}
                {formatEuros(PRO.monthlyCents)} € HT/mois pour{" "}
                {formatNumber(PRO.creditsPerAgency)} crédits.
              </p>
            )}

            <a
              href={APP_LOGIN_URL}
              data-cta={cta}
              className="mt-6 block rounded-xl bg-accent px-6 py-3.5 text-center text-base font-semibold text-[#0A0A0B] shadow-lg shadow-accent/25 transition-all hover:bg-[#D97706] hover:shadow-accent/40"
            >
              Commencer l'essai gratuit
            </a>
            <p className="mt-3 text-center text-xs text-[#9CA3AF]">
              {TRIAL_DAYS} jours gratuits · Sans engagement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
