import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { PORTAL_LINKS } from '../../constants/links';

const STEP_DURATION_MS = 3600;

export const GoLiveStepsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const steps = [
    {
      num: '01',
      icon: Globe,
      title: t('landing.step1_title'),
      desc: isRw
        ? 'Andika izina ry’umuryango maze wemeze urubuga app.impacto.rw/@slug.'
        : isFr
          ? 'Saisissez le nom de votre organisation et réservez votre @slug.'
          : 'Enter your organization name and reserve app.impacto.rw/@slug.',
    },
    {
      num: '02',
      icon: UserCheck,
      title: t('landing.step2_title'),
      desc: isRw
        ? 'Shyiraho konti y’umuyobozi mukuru (Admin) izajya yinjira muri sisitemu.'
        : isFr
          ? 'Créez le compte administrateur principal pour sécuriser votre espace.'
          : 'Set up the primary administrator account to own and secure your workspace.',
    },
    {
      num: '03',
      icon: LayoutDashboard,
      title: t('landing.step3_title'),
      desc: isRw
        ? 'Injira ucunge abanyamuryango, imisanzu ya MoMo, imirimo n’urubuga rwanyu.'
        : isFr
          ? 'Pilotez membres, cotisations MoMo, tâches et portail depuis un seul endroit.'
          : 'Open your live dashboard to manage members, MoMo dues, tasks, and public portal.',
    },
  ];

  const sectionHeading = isRw
    ? 'Tangira gukoresha sisitemu mu ntambwe 3'
    : isFr
      ? 'Lancez votre organisation en 3 étapes'
      : 'Launch your organization in 3 exact steps';

  const sectionSub = isRw
    ? 'Uko kwiyandikisha bikorwa kugira ngo utangire gucunga umuryango wawe.'
    : isFr
      ? 'Le parcours réel de création de votre espace sur app.impacto.rw.'
      : 'Follow the exact sign-up sequence to spin up your organization workspace.';

  return (
    <section
      id="how-it-works"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="min-h-[100dvh] flex flex-col justify-center pt-18 pb-8 bg-[#F8FAFC] dark:bg-slate-950 px-6 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold text-[#156c45] dark:text-emerald-400">
            {t('landing.steps_kicker')}
          </p>
          <h2 className="mt-1.5 font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white tracking-tight text-balance">
            {sectionHeading}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {sectionSub}
          </p>
        </div>

        {/* Animated 3-Step Pipeline */}
        <div className="relative">
          {/* Desktop Connecting Track + Animated Emerald Beam */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-1 rounded-full bg-slate-200/90 dark:bg-slate-800 z-0 overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#156c45] via-emerald-500 to-emerald-400 rounded-full"
              animate={{
                width: activeStep === 0 ? '8%' : activeStep === 1 ? '54%' : '100%',
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;
              const isCompleted = idx < activeStep;

              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: isActive ? -4 : 0,
                          scale: isActive ? 1.02 : 1,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className={`relative overflow-hidden text-left p-5 rounded-2xl transition-shadow duration-200 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 shadow-2xl shadow-emerald-950/15 dark:shadow-black/65'
                      : 'bg-white/75 dark:bg-slate-900/70 shadow-sm hover:shadow-lg shadow-slate-900/5 dark:shadow-black/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-[#156c45] text-white shadow-md shadow-emerald-950/20'
                            : isCompleted
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-[#156c45] dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-4.5 w-4.5" />
                        ) : (
                          <Icon className="h-4.5 w-4.5" />
                        )}
                      </div>

                      <span
                        className={`text-xs font-mono font-bold tabular-nums ${
                          isActive || isCompleted
                            ? 'text-[#156c45] dark:text-emerald-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {step.num}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display font-bold text-sm text-slate-950 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Active Step Progress Sweep */}
                  {isActive && (
                    <div className="mt-3.5 h-1 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        key={`progress-${activeStep}-${isPaused}`}
                        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.55 : 1 }}
                        transition={{
                          duration: isPaused ? 0.25 : STEP_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full bg-[#156c45] dark:bg-emerald-400 rounded-full"
                      />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live Morphing Sign-Up Simulation Stage */}
        <div className="mt-6 rounded-3xl bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xl shadow-slate-900/10 dark:shadow-black/55">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Animated Preview Canvas (8 cols) */}
            <div className="lg:col-span-8 bg-[#F8FAFC] dark:bg-slate-950 rounded-2xl p-4 sm:p-5 shadow-inner min-h-[158px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="sim-step-0"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2.5"
                  >
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 }}
                      className="bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl shadow-sm flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-[10px] font-mono text-slate-400">ORGANIZATION NAME</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                          Kigali Highland Coffee Cooperative
                        </p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-[#156c45] dark:text-emerald-400 shrink-0" />
                    </motion.div>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.14 }}
                      className="bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl shadow-sm flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono text-slate-400">ORGANIZATION SLUG URL</p>
                        <p className="font-mono text-xs sm:text-sm font-bold text-[#156c45] dark:text-emerald-400 truncate">
                          app.impacto.rw/@kigali-coffee
                        </p>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md shrink-0">
                        {isRw ? 'Birabonetse' : isFr ? 'Disponible' : 'Available'}
                      </span>
                    </motion.div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="sim-step-1"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2.5"
                  >
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.05 }}
                      className="bg-white dark:bg-slate-900 px-4 py-3 rounded-xl shadow-sm flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-lg bg-[#156c45] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                          NE
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white truncate">
                            Nshimiyimana Eric
                          </p>
                          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                            eric@kigalicoffee.rw
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400 shrink-0">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Primary Admin
                      </span>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { label: 'Access Scope', val: 'Full Organization Control' },
                        { label: 'Security', val: 'Password & Session Protected' },
                      ].map((item, i) => (
                        <motion.div
                          key={item.label}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 + i * 0.08 }}
                          className="bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-xl shadow-xs"
                        >
                          <p className="text-[10px] font-mono text-slate-400">{item.label}</p>
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
                            {item.val}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="sim-step-2"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { icon: UserCheck, label: 'Members & Roles', val: 'Ready to invite' },
                        { icon: Wallet, label: 'MoMo Ledger', val: 'MTN & Airtel' },
                        { icon: Sparkles, label: 'Public Page', val: '@kigali-coffee' },
                      ].map((tile, i) => {
                        const TileIcon = tile.icon;
                        return (
                          <motion.div
                            key={tile.label}
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.06 + i * 0.07 }}
                            className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-xs flex items-center gap-2.5"
                          >
                            <TileIcon className="h-4 w-4 text-[#156c45] dark:text-emerald-400 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-mono text-slate-400 truncate">
                                {tile.label}
                              </p>
                              <p className="text-xs font-bold text-slate-950 dark:text-white truncate">
                                {tile.val}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-xl shadow-xs">
                      <div className="flex justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-slate-500 dark:text-slate-400">SYSTEM STATUS</span>
                        <span className="font-bold text-[#156c45] dark:text-emerald-400">
                          Workspace Active · Ready to Manage
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={shouldReduceMotion ? { width: '100%' } : { width: '12%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-[#156c45] dark:bg-emerald-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Launch CTA Column (4 cols) */}
            <div className="lg:col-span-4 flex flex-col justify-center items-start space-y-3">
              <span className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400">
                STEP {steps[activeStep].num} / 03
              </span>
              <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950 dark:text-white leading-snug">
                {steps[activeStep].title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isRw
                  ? 'Nta karita ya banki ikenewe kugira ngo utangire ku buntu.'
                  : isFr
                    ? 'Aucune carte bancaire requise pour démarrer gratuitement.'
                    : 'No credit card required. Free forever up to 30 members.'}
              </p>
              <a
                href={PORTAL_LINKS.SIGN_UP}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#156c45] hover:bg-[#115636] text-white font-bold text-xs px-5 py-3 rounded-xl transition-colors shadow-md shadow-emerald-950/15"
              >
                <span>{t('landing.cta_start')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
