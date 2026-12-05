import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, ChevronUp, Users, HardDrive, ArrowRight } from 'lucide-react';
import { Button } from '../ui';
import { useCurrencyStore } from '../../store/currencyStore';
import { PORTAL_LINKS } from '../../constants/links';

export const PricingSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { convertToRWF, formatAmount, activeCurrency } = useCurrencyStore();

  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({
    free: false,
    growth: false,
    pro: false,
  });

  const togglePlanExpansion = (planId: string) => {
    setExpandedPlans((prev) => ({
      ...prev,
      [planId]: !prev[planId],
    }));
  };

  return (
    <section
      id="pricing"
      className="min-h-[100dvh] flex flex-col justify-center pt-20 pb-10 bg-white dark:bg-slate-900 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <p className="text-xs font-semibold text-[#156c45] dark:text-emerald-400">
            {t('landing.pricing_badge')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display mt-1.5 text-slate-950 dark:text-white tracking-tight text-balance">
            {t('landing.pricing_title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-lg mx-auto leading-relaxed">
            {t('landing.pricing_desc')}
          </p>
        </div>

        {/* 3-Tier Spacious Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch select-none">
          {/* PLAN 1: FREE FOREVER */}
          <div className="bg-[#F8FAFC] dark:bg-slate-950 p-6 rounded-2xl flex flex-col justify-between shadow-md hover:shadow-lg shadow-slate-900/6 dark:shadow-black/45 transition-shadow duration-150">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                {isRw ? "Plan y'Ubuntu" : isFr ? 'Plan Gratuit' : 'Free Plan'}
              </h3>

              <div className="mt-2.5 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight tabular-nums">
                  $0
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {isRw ? '/ burundu' : isFr ? '/ pour toujours' : '/ forever'}
                </span>
              </div>

              <p className="text-[11px] text-slate-500 font-mono tabular-nums mt-0.5">
                {formatAmount(convertToRWF(0, 'RWF'), activeCurrency)} ·{' '}
                {isRw ? 'Ubuntu burundu' : isFr ? 'Gratuit à vie' : 'Zero cost forever'}
              </p>

              {/* Limits */}
              <div className="mt-4 flex items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300 font-medium py-2.5 border-y border-slate-200/70 dark:border-slate-800 tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0" />
                  <span>30 members</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HardDrive className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0" />
                  <span>100 MB storage</span>
                </div>
              </div>

              {/* 3 Main Features + Expandable More */}
              <div className="mt-4">
                <p className="text-[11px] font-semibold text-slate-900 dark:text-white mb-2.5">
                  {isRw
                    ? "Ibikubiyemo by'ingenzi:"
                    : isFr
                      ? 'Fonctionnalités clés :'
                      : 'Key Features:'}
                </p>

                <ul className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-2 font-normal">
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Member roles (Admin, Accountant, Member)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Announcements &amp; team news feed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Member dues &amp; fee schedules</span>
                  </li>
                </ul>

                {expandedPlans.free && (
                  <ul className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-2 mt-2 pt-2 border-t border-dashed border-slate-200 dark:border-slate-800 font-normal">
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Standard community chat channels for internal coordination.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Strategic Goals Tracker (view-only dashboard overview).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Event listings &amp; basic member RSVPs.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>MoMo &amp; bank receipt upload for accountant verification.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Safe Read-Only Data Preservation (zero record deletion upon trial end).</span>
                    </li>
                  </ul>
                )}

                <button
                  type="button"
                  onClick={() => togglePlanExpansion('free')}
                  className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#156c45] dark:text-emerald-400 hover:underline transition cursor-pointer select-none"
                >
                  {expandedPlans.free ? (
                    <>
                      <span>{isRw ? 'Hisha ibindi' : isFr ? 'Moins' : 'Show less'}</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>
                        {isRw
                          ? '+5 ibindi bikubiyemo'
                          : isFr
                            ? '+5 autres fonctionnalités'
                            : '+5 more features'}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <a href={PORTAL_LINKS.SIGN_UP} className="mt-6">
              <Button variant="outline" className="w-full text-xs font-bold py-2.5 rounded-xl">
                {isRw
                  ? 'Tangira Ubuntu Burundu'
                  : isFr
                    ? 'Démarrer Gratuitement'
                    : 'Start Free Forever'}
              </Button>
            </a>
          </div>

          {/* PLAN 2: GROWTH TIER */}
          <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl flex flex-col justify-between shadow-2xl shadow-emerald-950/15 dark:shadow-black/75 lg:-translate-y-1 transition-all duration-150">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                  {isRw ? "Ifatabuguzi ry'Iterambere" : isFr ? 'Plan Growth' : 'Growth Plan'}
                </h3>
                <span className="text-[11px] font-semibold text-[#156c45] dark:text-emerald-400">
                  {isRw ? 'Ikunzwe cyane' : isFr ? 'Populaire' : 'Most Popular'}
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight tabular-nums">
                  $10
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {isRw ? '/ ukwezi' : isFr ? '/ mois' : '/ month'}
                </span>
              </div>

              <p className="text-[11px] text-[#156c45] dark:text-emerald-400 font-mono tabular-nums mt-0.5 font-medium">
                {formatAmount(convertToRWF(10, 'USD'), activeCurrency)} ·{' '}
                {formatAmount(convertToRWF(10, 'USD'), 'USD')}
              </p>

              {/* Limits */}
              <div className="mt-4 flex items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300 font-medium py-2.5 border-y border-slate-200/70 dark:border-slate-800 tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0" />
                  <span>500 members</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HardDrive className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0" />
                  <span>5 GB storage</span>
                </div>
              </div>

              {/* 3 Main Features + Expandable More */}
              <div className="mt-4">
                <p className="text-[11px] font-semibold text-slate-900 dark:text-white mb-2.5">
                  {isRw
                    ? 'Byose bya Free, hiyongereyeho:'
                    : isFr
                      ? 'Tout du plan Free, plus :'
                      : 'All Free Features, Plus:'}
                </p>

                <ul className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-2 font-normal">
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>QR event attendance &amp; check-in</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Double-entry accounting ledger</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Official letterhead &amp; sheets studio</span>
                  </li>
                </ul>

                {expandedPlans.growth && (
                  <ul className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-2 mt-2 pt-2 border-t border-dashed border-slate-200 dark:border-slate-800 font-normal">
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Excel Attendance &amp; Member Dues Data Export (.xlsx / .csv).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Meeting Minutes Recorder with assigned action item tracking.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Interactive Voice Notes &amp; Live Polls in community channels.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Real-Time Security &amp; System Audit Logs for leadership accountability.</span>
                    </li>
                  </ul>
                )}

                <button
                  type="button"
                  onClick={() => togglePlanExpansion('growth')}
                  className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#156c45] dark:text-emerald-400 hover:underline transition cursor-pointer select-none"
                >
                  {expandedPlans.growth ? (
                    <>
                      <span>{isRw ? 'Hisha ibindi' : isFr ? 'Moins' : 'Show less'}</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>
                        {isRw
                          ? '+4 ibindi bikubiyemo'
                          : isFr
                            ? '+4 autres fonctionnalités'
                            : '+4 more features'}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <a href={PORTAL_LINKS.SIGN_UP} className="mt-6">
              <Button className="w-full bg-[#156c45] hover:bg-[#115636] text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                <span>
                  {isRw
                    ? 'Hitamo Growth'
                    : isFr
                      ? 'Choisir Growth'
                      : 'Choose Growth Plan'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </a>
          </div>

          {/* PLAN 3: PRO TIER */}
          <div className="bg-[#0F172A] p-6 rounded-2xl flex flex-col justify-between text-white shadow-xl shadow-slate-950/25 dark:shadow-black/60 transition-shadow duration-150">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white font-display">
                  {isRw ? 'Ifatabuguzi rya Pro' : isFr ? 'Plan Pro' : 'Pro Plan'}
                </h3>
                <span className="text-[11px] font-semibold text-emerald-400 whitespace-nowrap">
                  {isRw
                    ? 'Iminsi 30 ku buntu'
                    : isFr
                      ? 'Essai gratuit 30 jours'
                      : '30-Day Free Trial'}
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-white tracking-tight tabular-nums">
                  $25
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {isRw ? '/ ukwezi' : isFr ? '/ mois' : '/ month'}
                </span>
              </div>

              <p className="text-[11px] text-amber-400 font-mono tabular-nums mt-0.5 font-medium">
                {formatAmount(convertToRWF(25, 'USD'), activeCurrency)} ·{' '}
                {formatAmount(convertToRWF(25, 'USD'), 'USD')}
              </p>

              {/* Limits */}
              <div className="mt-4 flex items-center gap-4 text-[11px] text-slate-300 font-medium py-2.5 border-y border-slate-800">
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span>Unlimited members</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HardDrive className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span>Unlimited storage</span>
                </div>
              </div>

              {/* 3 Main Features + Expandable More */}
              <div className="mt-4">
                <p className="text-[11px] font-semibold text-slate-200 mb-2.5">
                  {isRw
                    ? 'Byose bya Growth, hiyongereyeho:'
                    : isFr
                      ? 'Tout du plan Growth, plus :'
                      : 'All Growth Features, Plus:'}
                </p>

                <ul className="text-xs text-slate-300 flex flex-col gap-2 font-normal">
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Live MTN &amp; Airtel MoMo push gateway</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Certificates &amp; public /verify portal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>Asset &amp; equipment inventory tracker</span>
                  </li>
                </ul>

                {expandedPlans.pro && (
                  <ul className="text-xs text-slate-300 flex flex-col gap-2 mt-2 pt-2 border-t border-dashed border-slate-800 font-normal">
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>Advanced Financial Ledger Reports &amp; interactive charts.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>Public Cooperative Marketplace &amp; Storefront showcase.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>Full Audit Trail Dossiers (CSV &amp; JSON export, multi-tenant compliance).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>End-to-End Encryption &amp; 24/7 Priority Hotline Support.</span>
                    </li>
                  </ul>
                )}

                <button
                  type="button"
                  onClick={() => togglePlanExpansion('pro')}
                  className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-amber-400 hover:text-amber-300 transition cursor-pointer select-none"
                >
                  {expandedPlans.pro ? (
                    <>
                      <span>{isRw ? 'Hisha ibindi' : isFr ? 'Moins' : 'Show less'}</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>
                        {isRw
                          ? '+4 ibindi bikubiyemo'
                          : isFr
                            ? '+4 autres fonctionnalités'
                            : '+4 more features'}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <a href={PORTAL_LINKS.SIGN_UP} className="mt-6">
              <Button className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                <span>
                  {isRw
                    ? 'Tangira Pro (Iminsi 30 ku Buntu)'
                    : isFr
                      ? 'Démarrer l’essai gratuit de 30 jours'
                      : 'Start 30-Day Free Trial'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          {isRw
            ? 'Amakuru yawe arinzwe: nta kintu gisibwa igihe igerageza rirangiye, ushobora gukomeza kuyasoma.'
            : isFr
              ? 'Aucune perte de données : vos dossiers restent accessibles en lecture seule même après la fin d’un essai.'
              : 'Zero lock-in: your organization records remain safely preserved in read-only mode even after a trial ends.'}
        </p>
      </div>
    </section>
  );
};
