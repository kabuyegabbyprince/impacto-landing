import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { PartnersSection } from '../PartnersSection';
import { PORTAL_LINKS } from '../../constants/links';

interface FaqsSectionProps {
  onOpenContact: () => void;
}

export const FaqsSection: React.FC<FaqsSectionProps> = ({ onOpenContact }) => {
  const { t, i18n } = useTranslation();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const isRw = i18n.language?.startsWith('rw');
  const isFr = i18n.language?.startsWith('fr');

  const rwFaqs = [
    {
      id: 1,
      question: 'Impacto ifite plan y’ubuntu?',
      answer:
        'Yego. Free Plan ni $0 burundu ku banyamuryango kugeza kuri 30. Growth ni $10/ukwezi, naho Pro ($25/ukwezi) ifite iminsi 30 ku buntu.',
    },
    {
      id: 2,
      question: 'Imisanzu ya Mobile Money ikurikiranwa ite?',
      answer:
        'Abacungamari bandika kode y’inyemezabwishyu ya MTN MoMo cyangwa Airtel Money, bagakuramo raporo za Excel cyangwa PDF.',
    },
    {
      id: 3,
      question: 'Urubuga rw’umuryango ruboneka he?',
      answer:
        'Buri muryango wemejwe uhabwa urubuga kuri app.impacto.rw/@slug rugaragaza intego, amatangazo n’inkunga.',
    },
    {
      id: 4,
      question: 'Abayobozi n’abacungamari bagira uburenganzira butandukanye?',
      answer:
        'Yego. Ushobora guha buri wese uruhare rwa Admin, Accountant cyangwa Member, kandi abanyamuryango bakoresha QR code mu nama.',
    },
    {
      id: 5,
      question: 'Bigenda bite igihe igerageza rya Pro rirangiye?',
      answer:
        'Nta makuru asibwa—amakuru yawe akomeza kubikwa mu mutekano mu buryo bwo kuyasoma gusa. Sisitemu ikora mu Kinyarwanda, Icyongereza n’Igifaransa.',
    },
  ];

  const frFaqs = [
    {
      id: 1,
      question: 'Existe-t-il un plan gratuit sur Impacto ?',
      answer:
        'Oui. Le Plan Gratuit est à $0 à vie jusqu’à 30 membres. Passez à Growth ($10/mois) ou essayez Pro ($25/mois) gratuitement pendant 30 jours.',
    },
    {
      id: 2,
      question: 'Comment fonctionne le suivi Mobile Money ?',
      answer:
        'Enregistrez chaque paiement avec sa référence MTN MoMo ou Airtel Money et exportez vos états financiers en Excel ou PDF.',
    },
    {
      id: 3,
      question: 'Où sont hébergées les pages publiques des organisations ?',
      answer:
        'Chaque organisation reçoit une page dédiée sur app.impacto.rw/@slug pour publier ses objectifs, annonces et certificats vérifiables.',
    },
    {
      id: 4,
      question: 'Peut-on séparer les accès Admin, Comptable et Membre ?',
      answer:
        'Oui. Chaque membre reçoit un rôle précis avec émargement par QR code en réunion et votes sécurisés.',
    },
    {
      id: 5,
      question: 'Mes données sont-elles conservées après l’essai Pro ?',
      answer:
        'Oui, aucune donnée n’est supprimée : vos dossiers restent accessibles en lecture seule. La plateforme est disponible en EN, FR et RW.',
    },
  ];

  const enFaqs = [
    {
      id: 1,
      question: 'Is there a free plan on Impacto?',
      answer:
        'Yes. The Free Plan is $0 forever for up to 30 members. Upgrade to Growth ($10/mo) or start a 30-day free trial of Pro ($25/mo) anytime.',
    },
    {
      id: 2,
      question: 'How does Mobile Money tracking work?',
      answer:
        'Record dues against MTN MoMo or Airtel Money receipt IDs and export audit-ready financial statements to Excel or PDF.',
    },
    {
      id: 3,
      question: 'Where do public organization profiles live?',
      answer:
        'Every verified organization gets a public page at app.impacto.rw/@slug showcasing goals, updates, and verifiable certificates.',
    },
    {
      id: 4,
      question: 'Can we assign separate roles for Admins, Accountants, and Members?',
      answer:
        'Yes. Role permissions separate treasury, admin, and member access, including QR attendance check-in and secret ballot voting.',
    },
    {
      id: 5,
      question: 'What happens when a Pro trial ends, and what languages are supported?',
      answer:
        'Your records are never deleted—they remain preserved in read-only mode. Impacto supports English, French, and Kinyarwanda.',
    },
  ];

  const faqsData = isRw ? rwFaqs : isFr ? frFaqs : enFaqs;

  return (
    <section
      id="faqs"
      className="min-h-[100dvh] flex flex-col justify-center pt-20 pb-10 bg-white dark:bg-slate-900 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-7 select-none">
          <p className="text-xs font-semibold text-[#156c45] dark:text-emerald-400">
            {t('landing.faq_badge')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display mt-1 text-slate-950 dark:text-white tracking-tight">
            {t('landing.faq_title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {t('landing.faq_desc')}
          </p>
        </div>

        {/* FAQ Accordion List (all collapsed by default) */}
        <div className="flex flex-col gap-2">
          {faqsData.map((faq, index) => {
            const isOpen = expandedFaq === index;
            return (
              <div
                key={faq.id}
                className={`rounded-xl bg-[#F8FAFC] dark:bg-slate-950 overflow-hidden transition-shadow duration-150 ${
                  isOpen
                    ? 'shadow-md shadow-slate-900/8 dark:shadow-black/50'
                    : 'shadow-xs hover:shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-left font-display font-bold text-xs sm:text-sm text-slate-950 dark:text-white hover:bg-slate-100/70 dark:hover:bg-slate-900/70 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="ml-4 shrink-0 text-slate-400">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#156c45] dark:text-emerald-400" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-3.5 pt-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-slate-800">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Partners Section */}
        <div className="mt-7">
          <PartnersSection />
        </div>

        {/* Closing High-Intent Conversion Banner */}
        <div className="mt-7 bg-[#0F172A] dark:bg-slate-950 p-6 sm:p-7 rounded-2xl text-center shadow-xl shadow-slate-950/20 dark:shadow-black/60">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight max-w-lg mx-auto text-balance">
            {t('landing.closing_title')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-md mx-auto">
            {t('landing.closing_desc')}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PORTAL_LINKS.SIGN_UP}
              className="inline-flex items-center gap-2 bg-[#156c45] hover:bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-md shadow-emerald-950/25"
            >
              <span>{t('landing.closing_cta')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-100 shadow-md font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              {t('landing.contact_box_btn')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
