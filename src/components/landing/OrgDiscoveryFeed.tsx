import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Download, Smartphone } from 'lucide-react';
import { PORTAL_LINKS } from '../../constants/links';

export const OrgDiscoveryFeed: React.FC = () => {
  const { i18n } = useTranslation();
  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  const copy = {
    kicker: isRw
      ? 'Android & Web'
      : isFr
        ? 'Android & Web Mobile'
        : 'Android & Mobile Web',
    title: isRw
      ? 'Koresha Impacto kuri telefoni iyo ari yo yose'
      : isFr
        ? 'Gérez votre organisation depuis votre téléphone'
        : 'Run your organization from your phone',
    desc: isRw
      ? 'Kuraho Android APK cyangwa ufungure app.impacto.rw kuri iPhone na mudasobwa.'
      : isFr
        ? 'Installez l’APK Android ou ouvrez app.impacto.rw depuis iPhone et ordinateur.'
        : 'Use the Android app in the field or open app.impacto.rw on any iPhone or desktop browser.',
    primaryBtn: isRw
      ? 'Fungura Web App'
      : isFr
        ? 'Ouvrir le Portail'
        : 'Open Web Workspace',
    apkBtn: isRw
      ? 'Android APK (18.4 MB)'
      : isFr
        ? 'Télécharger Android APK'
        : 'Download Android APK',
  };

  return (
    <section
      id="discovery"
      className="py-8 md:py-10 bg-[#F8FAFC] dark:bg-slate-950 px-6"
    >
      <div className="max-w-6xl mx-auto bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg shadow-slate-900/6 dark:shadow-black/45">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#156c45] dark:text-emerald-400">
            <Smartphone className="h-4 w-4" />
            <span>{copy.kicker}</span>
          </div>
          <h2 className="mt-1.5 font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {copy.desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={PORTAL_LINKS.SIGN_UP}
            className="inline-flex items-center gap-2 py-3 px-5 bg-[#156c45] hover:bg-[#115636] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap shadow-md shadow-emerald-950/15"
          >
            <span>{copy.primaryBtn}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="/impacto.apk"
            download="impacto.apk"
            className="inline-flex items-center gap-2 py-3 px-5 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm hover:shadow-md text-xs font-bold rounded-xl transition-all whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-[#156c45] dark:text-emerald-400" />
            <span>{copy.apkBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
