import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Globe,
  Lock,
  QrCode,
  ShieldCheck,
  Users,
  Vote,
  Wallet,
} from 'lucide-react';
import { PORTAL_LINKS } from '../../constants/links';

type SolutionId =
  | 'solution-momo'
  | 'solution-members'
  | 'solution-office'
  | 'solution-tasks'
  | 'solution-voting'
  | 'solution-portal';

interface SolutionCard {
  id: SolutionId;
  icon: React.ComponentType<{ className?: string }>;
  tabLabel: string;
  kicker: string;
  title: string;
  problemToSolution: string;
  summary: string;
  outcomes: string[];
  verifyLink?: boolean;
}

export const FeatureBentoGrid: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Subtle 60fps pointer-driven 3D tilt on center card without React re-renders
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const tiltX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  const solutions: SolutionCard[] = [
    {
      id: 'solution-momo',
      icon: Wallet,
      tabLabel: isRw ? 'Imisanzu MoMo' : isFr ? 'MoMo & Registre' : 'MoMo & Ledger',
      kicker: isRw ? 'IMARI N’IMISANZU' : isFr ? 'FINANCES & COTISATIONS' : 'FINANCE & LEDGER',
      title: isRw
        ? 'Imisanzu & Mobile Money'
        : isFr
          ? 'Cotisations & Mobile Money'
          : 'Mobile Money Dues & Ledger',
      problemToSolution: isRw
        ? 'Inyemezabwishyu za WhatsApp zitakara → Igitabo cy’imisanzu kigaragara'
        : isFr
          ? 'Reçus WhatsApp perdus → Registre MoMo vérifié et exportable'
          : 'Lost MoMo screenshots → Verified dues ledger',
      summary: isRw
        ? 'Andika buri musanzu wa MTN MoMo na Airtel Money, ukuremo raporo y’igenzura mu kanya gato.'
        : isFr
          ? 'Enregistrez chaque cotisation MTN MoMo et Airtel Money avec suivi temps réel et export.'
          : 'Log MTN MoMo and Airtel Money dues once, track arrears automatically, and export audit sheets.',
      outcomes: isRw
        ? ['MTN MoMo & Airtel Money mu gitabo kimwe', 'Raporo ya PDF / Excel mu kanda rimwe']
        : isFr
          ? ['MTN MoMo & Airtel dans un seul journal', 'Export Excel / PDF prêt pour audit']
          : ['MTN MoMo & Airtel receipts matched to members', '1-click monthly audit export (PDF & XLSX)'],
    },
    {
      id: 'solution-members',
      icon: Users,
      tabLabel: isRw ? 'Abanyamuryango' : isFr ? 'Membres & Rôles' : 'Members & Roles',
      kicker: isRw ? 'URUTONDE & INSHINGANO' : isFr ? 'ANNUAIRE & PERMISSIONS' : 'ROSTER & ACCESS',
      title: isRw
        ? 'Abanyamuryango & Inshingano'
        : isFr
          ? 'Membres & Rôles'
          : 'Member Directory & Roles',
      problemToSolution: isRw
        ? 'Excel iri ku muntu umwe → Urutonde rusangiweho rufite inshingano'
        : isFr
          ? 'Excel isolé → Annuaire partagé avec rôles sécurisés'
          : 'Outdated spreadsheets → Shared role-based roster',
      summary: isRw
        ? 'Bika amakuru y’abanyamuryango bose hamwe maze uhe buri muyobozi uburenganzira bukwiye.'
        : isFr
          ? 'Centralisez vos membres et attribuez des droits précis à chaque responsable.'
          : 'Keep every member record searchable while giving admins, accountants, and members exact permissions.',
      outcomes: isRw
        ? ['Inshingano z’Umuyobozi, Umubaruramari & Umunyamuryango', 'Imiterere y’ubunyamuryango igaragara ako kanya']
        : isFr
          ? ['Accès Admin, Comptable et Membre distincts', 'Statut de cotisation visible par profil']
          : ['Distinct Admin, Accountant, and Member scopes', 'Instant search across dues & attendance history'],
    },
    {
      id: 'solution-office',
      icon: FileSpreadsheet,
      tabLabel: isRw ? 'Inyandiko & QR' : isFr ? 'Courriers & QR' : 'Letters & Certs',
      kicker: isRw ? 'INYANDIKO Z’UMURIMO' : isFr ? 'DOCUMENTS OFFICIELS' : 'OFFICE & VERIFICATION',
      title: isRw
        ? 'Amabaruwa & Impamyabumenyi'
        : isFr
          ? 'Courriers & Certificats'
          : 'Official Letters & Certificates',
      problemToSolution: isRw
        ? 'Gukora impapuro n’intoki → Inyandiko zifite ikirango n’umubare w’igenzura'
        : isFr
          ? 'Mise en page manuelle → Modèles officiels & vérification QR'
          : 'Manual formatting → Stamp-ready docs & QR IDs',
      summary: isRw
        ? 'Sohora amabaruwa n’impamyabumenyi zifite QR code igenzurwa ku rubuga rwa /verify.'
        : isFr
          ? 'Générez lettres officielles et certificats dotés d’un code QR vérifiable en ligne.'
          : 'Generate letterhead notices and member certificates backed by instant public QR verification.',
      outcomes: isRw
        ? ['Amabaruwa afite ikirango cy’umuryango', 'Igenzura rya buri cyemezo kuri /verify']
        : isFr
          ? ['En-tête officiel généré automatiquement', 'Authenticité publique vérifiée sur /verify']
          : ['Branded PDF letterheads & official stamps', 'Public authenticity check via /verify'],
      verifyLink: true,
    },
    {
      id: 'solution-tasks',
      icon: Calendar,
      tabLabel: isRw ? 'Imirimo & Intego' : isFr ? 'Tâches & Objectifs' : 'Tasks & Goals',
      kicker: isRw ? 'IGENAMIGAMBI & INAMA' : isFr ? 'OPÉRATIONS & SUIVI' : 'EXECUTION & CHECK-IN',
      title: isRw
        ? 'Imirimo, Inama & Intego'
        : isFr
          ? 'Tâches, Présences & Objectifs'
          : 'Tasks, QR Check-in & Goals',
      problemToSolution: isRw
        ? 'Imyanzuro yibagirana → Imirimo ifite uyishinzwe n’umurongo w’igihe'
        : isFr
          ? 'Suivi oublié → Tâches assignées et chronologie 2026'
          : 'Forgotten meeting notes → Tracked tasks & timeline',
      summary: isRw
        ? 'Andika abitabiriye inama ukoresheje QR, ugenzure buri murimo n’intego z’umuryango.'
        : isFr
          ? 'Enregistrez les présences par QR et suivez chaque tâche jusqu’aux objectifs annuels.'
          : 'Scan QR codes for assembly check-ins, assign committee tasks, and monitor milestone progress.',
      outcomes: isRw
        ? ['Kwitabira inama bikoreshejwe QR code', 'Umurongo w’igihe werekana aho intego zigeze']
        : isFr
          ? ['Émargement instantané par QR en assemblée', 'Jauge de progression des objectifs annuels']
          : ['Fast QR check-in for general assemblies', 'Live milestone timeline with owners & deadlines'],
    },
    {
      id: 'solution-voting',
      icon: Vote,
      tabLabel: isRw ? 'Amatora & Quorum' : isFr ? 'Votes & Quorum' : 'Voting & Quorum',
      kicker: isRw ? 'AMATORA MU IBANGA' : isFr ? 'GOUVERNANCE' : 'GOVERNANCE & BALLOTS',
      title: isRw
        ? 'Amatora & Umubare w’Inteko'
        : isFr
          ? 'Votes & Quorum'
          : 'Digital Voting & Quorum',
      problemToSolution: isRw
        ? 'Impaka mu matora → Amatora mu ibanga afite umubare w’inteko wemewe'
        : isFr
          ? 'Votes contestés → Scrutins secrets avec quorum vérifié'
          : 'Disputed hand counts → Secret ballots with quorum',
      summary: isRw
        ? 'Tora mu ibanga hifashishijwe ijwi rimwe kuri buri munyamuryango n’umubare w’inteko ugaragara.'
        : isFr
          ? 'Organisez des scrutins anonymes à un vote par membre avec calcul automatique du quorum.'
          : 'Run transparent elections where eligible members cast one private vote and quorum updates live.',
      outcomes: isRw
        ? ['Ijwi rimwe rihishe kuri buri munyamuryango', 'Kubara umubare w’inteko n’ibyavuye mu matora ako kanya']
        : isFr
          ? ['Bulletin chiffré · 1 membre = 1 voix', 'Calcul instantané du quorum et procès-verbal']
          : ['1 verified member = 1 encrypted ballot', 'Automatic quorum threshold & exportable tally'],
    },
    {
      id: 'solution-portal',
      icon: Globe,
      tabLabel: isRw ? 'Urubuga @slug' : isFr ? 'Portail @slug' : 'Public Portal',
      kicker: isRw ? 'URUBUGA RUSANGE' : isFr ? 'VITRINE PUBLIQUE' : 'PUBLIC PRESENCE',
      title: isRw
        ? 'Urubuga kuri app.impacto.rw/@slug'
        : isFr
          ? 'Portail app.impacto.rw/@slug'
          : 'Public Page (app.impacto.rw/@slug)',
      problemToSolution: isRw
        ? 'Kubura aho wigaragariza → Ipaji rusange yizewe ishakishwa kuri Google'
        : isFr
          ? 'Aucune vitrine → Page publique vérifiée et indexée'
          : 'No verified presence → Instant public profile',
      summary: isRw
        ? 'Ha umuryango wawe ipaji yihariye igaragaza intego, amatangazo n’ibikorwa byawe ku bafatanyabikorwa.'
        : isFr
          ? 'Offrez à votre organisation une page dédiée présentant objectifs, annonces et réalisations.'
          : 'Publish a verified public workspace link showing live goals, announcements, and official credentials.',
      outcomes: isRw
        ? ['Ipaji yihariye kuri app.impacto.rw/@slug', 'Yizewe n’abafatanyabikorwa n’abanyamuryango']
        : isFr
          ? ['Adresse dédiée sur app.impacto.rw/@slug', 'Visible par les partenaires et bailleurs']
          : ['Dedicated app.impacto.rw/@slug address', 'Transparent goals & /verify trust link'],
      verifyLink: true,
    },
  ];

  // Sync active slide if user clicks a footer/nav anchor targeting #solution-*
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      const matchIndex = solutions.findIndex((s) => s.id === hash);
      if (matchIndex !== -1) {
        setActiveIndex(matchIndex);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selectIndex = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    const total = solutions.length;
    const forwardDist = (nextIdx - activeIndex + total) % total;
    const backwardDist = (activeIndex - nextIdx + total) % total;
    setDirection(forwardDist <= backwardDist ? 1 : -1);
    setActiveIndex(nextIdx);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + solutions.length) % solutions.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % solutions.length);
  };

  const handlePanEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 45 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
      if (info.offset.x < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 4.5);
    rawRotateX.set(-py * 3.5);
  };

  const handleCardMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const active = solutions[activeIndex];
  const ActiveIcon = active.icon;

  const renderVisualPreview = (id: SolutionId) => {
    switch (id) {
      case 'solution-momo': {
        const bars = [
          { month: 'Aug', height: '48%' },
          { month: 'Sep', height: '62%' },
          { month: 'Oct', height: '56%' },
          { month: 'Nov', height: '78%' },
          { month: 'Dec', height: '94%', highlight: true },
        ];
        return (
          <div className="space-y-3.5">
            <div className="bg-white dark:bg-slate-950 rounded-xl p-4 shadow-sm shadow-slate-900/5 dark:shadow-black/40">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    DEC 2026 DUES COLLECTED
                  </p>
                  <p className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white tabular-nums mt-0.5">
                    RWF 1,480,000
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md">
                  +18.4%
                </span>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2.5 items-end h-24 pt-2">
                {bars.map((bar, idx) => (
                  <div key={bar.month} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <motion.div
                      initial={shouldReduceMotion ? { height: bar.height } : { height: '8%' }}
                      animate={{ height: bar.height }}
                      transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full rounded-t-md ${
                        bar.highlight
                          ? 'bg-[#156c45] dark:bg-emerald-500 shadow-md shadow-emerald-900/20'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {[
                { name: 'Uwimana Claire', ref: 'MTN MOMO-849201', amount: 'RWF 25,000' },
                { name: 'Habimana Jean', ref: 'AIRTEL-331094', amount: 'RWF 25,000' },
              ].map((tx, idx) => (
                <motion.div
                  key={tx.ref}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
                  className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950 shadow-sm shadow-slate-900/5 dark:shadow-black/40 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-[#156c45] dark:text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white truncate">{tx.name}</p>
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {tx.ref}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-slate-950 dark:text-white tabular-nums shrink-0">
                    {tx.amount}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }

      case 'solution-members': {
        const members = [
          {
            initials: 'NE',
            name: 'Nshimiyimana Eric',
            role: 'Admin',
            scope: 'Full Workspace & Settings',
            accent: 'bg-[#156c45] text-white',
          },
          {
            initials: 'IS',
            name: 'Ingabire Sandrine',
            role: 'Accountant',
            scope: 'MoMo Ledger & Audit Export',
            accent: 'bg-slate-900 dark:bg-slate-800 text-white',
          },
          {
            initials: 'BP',
            name: 'Bizimana Patrick',
            role: 'Member',
            scope: 'QR Check-in & Secret Voting',
            accent: 'bg-emerald-100 dark:bg-emerald-950 text-[#156c45] dark:text-emerald-300',
          },
        ];
        return (
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-950 rounded-xl p-4 shadow-sm shadow-slate-900/5 dark:shadow-black/40 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  ACTIVE DIRECTORY
                </p>
                <p className="font-display font-extrabold text-xl text-slate-950 dark:text-white tabular-nums">
                  142 Verified Members
                </p>
              </div>
              <span className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400">
                3 Roles
              </span>
            </div>

            {members.map((m, idx) => (
              <motion.div
                key={m.name}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-950 shadow-sm shadow-slate-900/5 dark:shadow-black/40 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`h-9 w-9 rounded-lg font-display font-bold text-xs flex items-center justify-center shrink-0 ${m.accent}`}
                  >
                    {m.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs sm:text-sm text-slate-950 dark:text-white truncate">
                      {m.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {m.scope}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-700 dark:text-slate-300 shrink-0">
                  {m.role}
                </span>
              </motion.div>
            ))}
          </div>
        );
      }

      case 'solution-office':
        return (
          <div className="space-y-3">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="bg-white dark:bg-slate-950 rounded-xl p-5 shadow-lg shadow-slate-900/10 dark:shadow-black/50 space-y-4"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-[10px] font-mono tracking-wider text-[#156c45] dark:text-emerald-400 font-bold">
                    OFFICIAL CERTIFICATE
                  </p>
                  <p className="font-display font-extrabold text-sm sm:text-base text-slate-950 dark:text-white mt-0.5">
                    Good Standing & Active Membership
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white shrink-0">
                  <QrCode className="h-6 w-6" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-[10px] font-mono text-slate-400">RECIPIENT</p>
                  <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                    Mukamana Aline
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-400">CERTIFICATE ID</p>
                  <p className="font-mono font-bold text-[#156c45] dark:text-emerald-400 mt-0.5">
                    CERT-2026-8821
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 text-[#156c45] dark:text-emerald-400 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified on /verify
                </span>
                <span>PDF · XLSX · Stamp</span>
              </div>
            </motion.div>

            <div className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950 shadow-sm shadow-slate-900/5 dark:shadow-black/40 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Q4 Letterhead Resolution Notice
              </span>
              <span className="font-mono text-[11px] font-bold text-[#156c45] dark:text-emerald-400">
                Signed PDF Ready
              </span>
            </div>
          </div>
        );

      case 'solution-tasks':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white dark:bg-slate-950 rounded-xl p-4 shadow-sm shadow-slate-900/5 dark:shadow-black/40">
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  QR CHECK-IN
                </p>
                <p className="font-display font-extrabold text-xl text-slate-950 dark:text-white tabular-nums mt-1">
                  94 / 100
                </p>
                <p className="text-[11px] font-semibold text-[#156c45] dark:text-emerald-400 mt-0.5">
                  Assembly Attendance
                </p>
              </div>
              <div className="bg-white dark:bg-slate-950 rounded-xl p-4 shadow-sm shadow-slate-900/5 dark:shadow-black/40">
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  2026 TIMELINE
                </p>
                <p className="font-display font-extrabold text-xl text-slate-950 dark:text-white tabular-nums mt-1">
                  82%
                </p>
                <p className="text-[11px] font-semibold text-[#156c45] dark:text-emerald-400 mt-0.5">
                  Milestones On Track
                </p>
              </div>
            </div>

            {[
              { title: 'Kigali Coffee Washing Station Upgrade', pct: 82, owner: 'Ops Committee' },
              { title: 'Submit RCA Quarterly Governance Return', pct: 100, owner: 'Secretary' },
            ].map((goal, idx) => (
              <div
                key={goal.title}
                className="bg-white dark:bg-slate-950 rounded-xl p-3.5 shadow-sm shadow-slate-900/5 dark:shadow-black/40"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white truncate">
                    {goal.title}
                  </span>
                  <span className="font-mono font-bold text-[#156c45] dark:text-emerald-400 tabular-nums shrink-0">
                    {goal.pct}%
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={shouldReduceMotion ? { width: `${goal.pct}%` } : { width: '0%' }}
                    animate={{ width: `${goal.pct}%` }}
                    transition={{ duration: 0.55, delay: 0.08 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-[#156c45] dark:bg-emerald-500"
                  />
                </div>
                <p className="mt-1.5 text-[10px] font-mono text-slate-400">Owner: {goal.owner}</p>
              </div>
            ))}
          </div>
        );

      case 'solution-voting':
        return (
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-950 rounded-xl p-4 shadow-sm shadow-slate-900/5 dark:shadow-black/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    2026 BOARD ELECTION BALLOT
                  </p>
                  <p className="font-display font-bold text-sm text-slate-950 dark:text-white mt-0.5">
                    Treasurer Seat · Secret Ballot
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400">
                  78% · Quorum Met
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Candidate A — M. Uwase
                    </span>
                    <span className="font-mono font-bold text-[#156c45] dark:text-emerald-400 tabular-nums">
                      64%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={shouldReduceMotion ? { width: '64%' } : { width: '0%' }}
                      animate={{ width: '64%' }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[#156c45] dark:bg-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Candidate B — J. Mugisha
                    </span>
                    <span className="font-mono font-bold text-slate-600 dark:text-slate-400 tabular-nums">
                      36%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={shouldReduceMotion ? { width: '36%' } : { width: '0%' }}
                      animate={{ width: '36%' }}
                      transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-slate-400 dark:bg-slate-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-white dark:bg-slate-950 shadow-sm shadow-slate-900/5 dark:shadow-black/40 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                <Lock className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400" />
                112 / 142 Encrypted Ballots Cast
              </span>
              <span className="font-mono text-[11px] text-[#156c45] dark:text-emerald-400 font-bold">
                1 Member = 1 Vote
              </span>
            </div>
          </div>
        );

      case 'solution-portal':
        return (
          <div className="bg-white dark:bg-slate-950 rounded-xl shadow-lg shadow-slate-900/10 dark:shadow-black/50 overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-slate-700 dark:text-slate-300 truncate">
                https://app.impacto.rw/@kigali-coffee
              </span>
              <span className="text-[#156c45] dark:text-emerald-400 font-bold shrink-0">
                Public & Indexed
              </span>
            </div>

            <div className="h-14 bg-[#156c45] px-4 flex items-end pb-2.5 justify-between">
              <span className="font-display font-bold text-sm text-white">
                Kigali Highland Cooperative
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-100">
                Verified Org
              </span>
            </div>

            <div className="p-4 space-y-3">
              <div className="p-3 rounded-lg bg-[#F8FAFC] dark:bg-slate-900">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    2026 Harvest Export Goal
                  </span>
                  <span className="font-mono font-bold text-[#156c45] dark:text-emerald-400 tabular-nums">
                    85%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={shouldReduceMotion ? { width: '85%' } : { width: '0%' }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-[#156c45] dark:bg-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 text-slate-600 dark:text-slate-400">
                <span>Live Announcements · Impact Gallery</span>
                <span className="font-mono text-[#156c45] dark:text-emerald-400 font-semibold">
                  /verify Ready
                </span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="solutions"
      className="min-h-[100dvh] flex flex-col justify-center pt-18 pb-6 bg-white dark:bg-slate-900 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Centered Header Matching Hero, Pricing & FAQs */}
        <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
          <p className="text-xs font-semibold text-[#156c45] dark:text-emerald-400">
            {t('landing.solutions_kicker')}
          </p>
          <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white tracking-tight text-balance">
            {t('landing.solutions_title')}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t('landing.solutions_desc')}
          </p>
        </div>

        {/* 3D Perspective Coverflow Stage */}
        <div
          className="relative max-w-6xl mx-auto"
          style={{ perspective: '1600px' }}
        >
          {/* Animated 3D Flanking Wing Cards (Desktop & Tablet Coverflow Amphitheater) */}
          <div
            className="hidden md:flex items-center justify-center absolute inset-0 pointer-events-none"
            style={{ transformStyle: 'preserve-3d' }}
            aria-hidden="true"
          >
            {solutions.map((item, idx) => {
              const total = solutions.length;
              let diff = idx - activeIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const absDiff = Math.abs(diff);
              const isVisibleWing = absDiff === 1 || absDiff === 2;
              const WingIcon = item.icon;

              const targetX =
                absDiff === 0
                  ? 0
                  : absDiff === 1
                    ? diff * 370
                    : absDiff === 2
                      ? diff * 245
                      : diff * 260;

              const targetRotateY = diff * -26;
              const targetScale = absDiff === 0 ? 0.98 : absDiff === 1 ? 0.84 : 0.7;
              const targetOpacity =
                absDiff === 0 ? 0 : absDiff === 1 ? 0.92 : absDiff === 2 ? 0.45 : 0;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => isVisibleWing && selectIndex(idx)}
                  animate={
                    shouldReduceMotion
                      ? {
                          x: targetX,
                          scale: targetScale,
                          opacity: targetOpacity,
                        }
                      : {
                          x: targetX,
                          rotateY: targetRotateY,
                          scale: targetScale,
                          opacity: targetOpacity,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 230,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: absDiff === 0 ? 25 : absDiff === 1 ? 20 : absDiff === 2 ? 10 : 0,
                    transformStyle: 'preserve-3d',
                  }}
                  className={`w-[320px] h-[310px] absolute rounded-3xl p-5 bg-slate-50 dark:bg-slate-950 shadow-2xl shadow-slate-900/12 dark:shadow-black/65 flex flex-col justify-between text-left transition-colors ${
                    isVisibleWing
                      ? 'pointer-events-auto cursor-pointer hover:bg-white dark:hover:bg-slate-900'
                      : 'pointer-events-none'
                  } ${absDiff === 2 ? 'hidden xl:flex' : 'flex'}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-9 w-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-[#156c45] dark:text-emerald-400 flex items-center justify-center shadow-xs">
                        <WingIcon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')} / 06
                      </span>
                    </div>
                    <h4 className="mt-5 font-display font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-3">
                      {item.problemToSolution}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-[#156c45]/70 dark:bg-emerald-500/70" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400">
                      {isRw ? 'Fungura' : isFr ? 'Explorer' : 'Bring to front'}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Center Spotlight 3D Card (In Normal Flow — Dictates Exact Stage Height) */}
          <div className="relative z-30 mx-auto w-full max-w-[820px]" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              onPanEnd={handlePanEnd}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: tiltX,
                      rotateY: tiltY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="rounded-3xl bg-white dark:bg-slate-950 shadow-2xl shadow-slate-900/15 dark:shadow-black/70 overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * 36,
                          rotateY: direction * 8,
                          scale: 0.97,
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                    scale: 1,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * -36,
                          rotateY: direction * -8,
                          scale: 0.97,
                        }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="p-5 sm:p-6"
                >
                  {/* Card Top Bar */}
                  <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-[#156c45] text-white flex items-center justify-center shadow-md shadow-emerald-950/20 shrink-0">
                        <ActiveIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono font-bold text-[#156c45] dark:text-emerald-400 truncate">
                          {String(activeIndex + 1).padStart(2, '0')} / {String(solutions.length).padStart(2, '0')} · {active.kicker}
                        </p>
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-950 dark:text-white truncate">
                          {active.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous workflow"
                        className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next workflow"
                        className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* 12-Col Center Card Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                    <div className="lg:col-span-5 space-y-5">
                      <div>
                        <p className="text-base sm:text-lg font-display font-bold text-slate-950 dark:text-white leading-snug">
                          {active.problemToSolution}
                        </p>
                        <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {active.summary}
                        </p>
                      </div>

                      <ul className="space-y-2.5">
                        {active.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#156c45] dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1 flex flex-wrap items-center gap-4">
                        <a
                          href={PORTAL_LINKS.SIGN_UP}
                          className="inline-flex items-center gap-2 bg-[#156c45] hover:bg-[#115636] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shadow-md shadow-emerald-950/15"
                        >
                          <span>
                            {isRw
                              ? 'Fungura Umuryango ku Buntu'
                              : isFr
                                ? 'Configurer pour votre org'
                                : 'Set Up for Your Organization'}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </a>

                        {active.verifyLink && (
                          <Link
                            to="/verify"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-[#156c45] dark:hover:text-emerald-400"
                          >
                            <ShieldCheck className="h-4 w-4" />
                            <span>{isRw ? 'Suzuma kuri /verify' : isFr ? 'Tester /verify' : 'Open /verify'}</span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-7 bg-[#F8FAFC] dark:bg-slate-900 rounded-2xl p-4 sm:p-5 shadow-inner">
                      {renderVisualPreview(active.id)}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Sleek Coverflow Quick-Jump Dock Below Stage (Shadow Highlighted, Zero Borders) */}
        <div className="max-w-5xl mx-auto mt-6 flex flex-wrap items-center justify-center gap-2">
          {solutions.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                id={item.id}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-slate-800 text-[#156c45] dark:text-emerald-400 shadow-lg shadow-slate-900/12 dark:shadow-black/55 scale-[1.03]'
                    : 'bg-slate-100/80 dark:bg-slate-950/80 text-slate-600 dark:text-slate-400 shadow-2xs hover:bg-white dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white hover:shadow-md'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
