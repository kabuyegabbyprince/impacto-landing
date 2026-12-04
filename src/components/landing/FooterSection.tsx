import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { PORTAL_LINKS } from '../../constants/links';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenContact,
  onOpenTerms,
  onOpenPrivacy,
}) => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8 px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-slate-800 pb-12 mb-8">
        {/* Brand Col */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <svg className="h-7 w-7 text-emerald-500 shrink-0" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="35" r="25" stroke="currentColor" strokeWidth="8" />
              <circle cx="35" cy="65" r="25" stroke="currentColor" strokeWidth="8" />
              <circle cx="65" cy="65" r="25" stroke="currentColor" strokeWidth="8" />
              <polygon points="53,48 47,48 50,42" fill="#F59E0B" />
            </svg>
            <span className="font-display font-extrabold text-lg tracking-tight text-white">
              IMPACT<span className="text-emerald-500 font-black">O</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t('landing.footer_desc')}
          </p>
          <span className="text-[11px] font-mono text-slate-500">
            Kigali Office · Rwanda
          </span>
        </div>

        {/* Platform Solutions Links */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold text-white font-display">
            Platform
          </span>
          <ul className="text-xs text-slate-400 flex flex-col gap-2 font-medium">
            <li>
              <a href="#solution-momo" className="hover:text-white transition-colors">
                Mobile Money Dues &amp; Ledgers
              </a>
            </li>
            <li>
              <a href="#solution-members" className="hover:text-white transition-colors">
                Member Directory &amp; Roles
              </a>
            </li>
            <li>
              <a href="#solution-office" className="hover:text-white transition-colors">
                Official Letters &amp; Certificates
              </a>
            </li>
            <li>
              <a href="#solution-tasks" className="hover:text-white transition-colors">
                Tasks, Events &amp; Goals
              </a>
            </li>
            <li>
              <a href="#solution-voting" className="hover:text-white transition-colors">
                Digital Voting &amp; Quorum
              </a>
            </li>
          </ul>
        </div>

        {/* Get Started & Verification Links */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold text-white font-display">
            Workspace &amp; Verification
          </span>
          <ul className="text-xs text-slate-400 flex flex-col gap-2 font-medium">
            <li>
              <a href={PORTAL_LINKS.SIGN_UP} className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
                Register Organization Free
              </a>
            </li>
            <li>
              <a href={PORTAL_LINKS.SIGN_IN} className="hover:text-white transition-colors">
                Sign In (app.impacto.rw)
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="hover:text-white transition-colors">
                3-Minute Setup Guide
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white transition-colors">
                Plans &amp; Pricing
              </a>
            </li>
            <li>
              <Link to="/verify" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
                Verify Certificate &amp; ID
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Col */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold text-white font-display">
            Get Support
          </span>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">
            Onboarding assistance in Kinyarwanda, English, and French.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-1 w-full bg-[#156c45] hover:bg-emerald-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-colors text-center cursor-pointer"
          >
            {t('landing.footer_btn')}
          </button>
          <div className="flex flex-col gap-1.5 mt-1 text-xs font-mono">
            <a
              href={`mailto:${PORTAL_LINKS.CONTACT_SUPPORT_EMAIL}`}
              className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>{PORTAL_LINKS.CONTACT_SUPPORT_EMAIL}</span>
            </a>
            <a
              href={`tel:${PORTAL_LINKS.CONTACT_SUPPORT_PHONE}`}
              className="font-bold text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span>Tel: {PORTAL_LINKS.CONTACT_SUPPORT_PHONE}</span>
            </a>
            <a
              href={`https://wa.me/250${PORTAL_LINKS.CONTACT_SUPPORT_PHONE.startsWith('0') ? PORTAL_LINKS.CONTACT_SUPPORT_PHONE.slice(1) : PORTAL_LINKS.CONTACT_SUPPORT_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              <span>WhatsApp: {PORTAL_LINKS.CONTACT_SUPPORT_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lower copyright row */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
        <p>© 2026 Virellix Inc. All rights reserved. Impacto Organization Management Platform.</p>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
          <button
            type="button"
            onClick={onOpenTerms}
            className="hover:text-emerald-400 underline transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-emerald-400 underline transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <a href="#discovery" className="hover:text-emerald-400 transition-colors">
            Android App
          </a>
        </div>
      </div>
    </footer>
  );
};
