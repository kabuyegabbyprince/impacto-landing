import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { PORTAL_LINKS } from '../../constants/links';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { updateUserLanguage } = useAuthStore();
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  const handleLanguageSwitch = (lng: 'en' | 'fr' | 'rw') => {
    updateUserLanguage(lng);
  };

  const compactRegisterLabel = isRw ? 'Iyandikishe' : isFr ? "S'inscrire" : 'Sign Up';

  const navItems = [
    { href: '#solutions', label: t('landing.nav_solutions') },
    { href: '#how-it-works', label: t('landing.nav_how_it_works') },
    { href: '#pricing', label: t('landing.nav_pricing') },
    { href: '#faqs', label: t('landing.nav_faqs') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 select-none">
      <nav className="h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm shadow-slate-900/5 dark:shadow-black/35 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-12">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
        >
          {!logoError ? (
            <img
              src="/logo.png"
              onError={() => setLogoError(true)}
              className="h-8 w-auto shrink-0 max-w-[140px] object-contain"
              alt="Impacto Logo"
              loading="eager"
              decoding="async"
            />
          ) : (
            <div className="flex items-center gap-2">
              <svg
                className="h-8 w-8 text-[#156c45] dark:text-emerald-500 shrink-0"
                viewBox="0 0 100 100"
                fill="none"
              >
                <circle cx="50" cy="35" r="25" stroke="currentColor" strokeWidth="8" />
                <circle cx="35" cy="65" r="25" stroke="currentColor" strokeWidth="8" />
                <circle cx="65" cy="65" r="25" stroke="currentColor" strokeWidth="8" />
                <polygon points="53,48 47,48 50,42" fill="#F59E0B" />
              </svg>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                IMPACT<span className="text-[#156c45] dark:text-emerald-500 font-black">O</span>
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#156c45] dark:hover:text-emerald-400 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/verify"
            className="hover:text-[#156c45] dark:hover:text-emerald-400 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t('landing.nav_verify')}
          </Link>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-lg shadow-inner select-none">
            {(['en', 'fr', 'rw'] as const).map((lng) => {
              const active = lng === 'en' ? i18n.language === 'en' : i18n.language?.startsWith(lng);
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => handleLanguageSwitch(lng)}
                  className={`px-2 py-1 text-[11px] font-bold rounded-md transition-colors duration-150 cursor-pointer uppercase whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-slate-700 text-[#156c45] dark:text-emerald-400 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <a
            href={PORTAL_LINKS.SIGN_IN}
            className="hidden sm:inline-flex px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#156c45] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
          >
            {t('auth.login')}
          </a>

          <a
            href={PORTAL_LINKS.SIGN_UP}
            className="inline-flex items-center gap-1.5 bg-[#156c45] hover:bg-[#115636] text-white font-bold text-xs px-3.5 sm:px-4 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-emerald-950/15"
          >
            <span className="sm:hidden">{compactRegisterLabel}</span>
            <span className="hidden sm:inline">{t('landing.nav_get_started')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-2xs cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 shadow-2xl shadow-slate-950/15 dark:shadow-black/70 px-5 py-4 space-y-4">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/verify"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {t('landing.nav_verify')}
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shadow-inner">
              {(['en', 'fr', 'rw'] as const).map((lng) => {
                const active = lng === 'en' ? i18n.language === 'en' : i18n.language?.startsWith(lng);
                return (
                  <button
                    key={lng}
                    type="button"
                    onClick={() => {
                      handleLanguageSwitch(lng);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-700 text-[#156c45] dark:text-emerald-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {lng}
                  </button>
                );
              })}
            </div>

            <a
              href={PORTAL_LINKS.SIGN_IN}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 shadow-xs"
            >
              {t('auth.login')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
