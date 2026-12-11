import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      landing: {
        nav_solutions: 'Solutions',
        nav_how_it_works: 'How It Works',
        nav_pricing: 'Pricing',
        nav_faqs: 'FAQs',
        nav_verify: 'Verify',
        nav_get_started: 'Register Organization',
        title: 'Empower Rwandan Cooperatives, NGOs & Communities',
        tagline:
          'Manage members, MTN MoMo & Airtel dues, tasks, and public portals in one workspace.',
        cta_start: 'Create Free Workspace',
        cta_how: 'See Solutions',
        ticker_trees: 'In Use',
        ticker_in_use: 'In Use',
        ticker_momo: 'Mobile Money Audit',
        ticker_donations: 'Civic Support Flow',
        ticker_active: 'Real-Time Edge Sync',
        solutions_kicker: 'Built for Real Operations',
        solutions_title: 'Every daily bottleneck solved in one workspace',
        solutions_desc: 'Click a workflow below to see how Impacto replaces paper and WhatsApp chaos.',
        steps_kicker: 'Live in 3 minutes',
        step1_title: 'Add organization name & @slug',
        step2_title: 'Create admin account',
        step3_title: 'Manage your full system',
        steps_cta: 'Start Free',
        pricing_badge: 'Simple Pricing',
        pricing_title: 'Start free forever, scale when ready',
        pricing_desc: 'Free up to 30 members forever, or try Pro free for 30 days.',
        faq_badge: 'FAQs',
        faq_title: 'Frequently Asked Questions',
        faq_desc: 'Quick answers before launching your workspace.',
        closing_title: 'Ready to move off paper and spreadsheets?',
        closing_desc: 'Launch your free workspace on app.impacto.rw in 3 minutes.',
        closing_cta: 'Create Organization Free',
        contact_box_btn: 'Contact Support',
        footer_desc:
          'Helping cooperatives, NGOs, and associations across Rwanda manage members, finances, and records.',
        footer_btn: 'Send Support Inquiry',
      },
      auth: {
        login: 'Sign In',
        signup: 'Register Organization',
      },
    },
  },
  fr: {
    translation: {
      landing: {
        nav_solutions: 'Solutions',
        nav_how_it_works: 'Fonctionnement',
        nav_pricing: 'Tarifs',
        nav_faqs: 'FAQ',
        nav_verify: 'Vérifier',
        nav_get_started: 'Créer un espace',
        title: 'Autonomiser les Coopératives, ONG et Associations au Rwanda',
        tagline:
          'Gérez membres, cotisations MTN MoMo & Airtel, tâches et portail public au même endroit.',
        cta_start: 'Créer un Espace Gratuit',
        cta_how: 'Voir les Solutions',
        ticker_trees: 'En Utilisation',
        ticker_in_use: 'En Utilisation',
        ticker_momo: 'Audit Mobile Money',
        ticker_donations: 'Soutien Citoyen',
        ticker_active: 'Synchronisation Temps Réel',
        solutions_kicker: 'Outils Concrets',
        solutions_title: 'Chaque blocage quotidien résolu dans un seul espace',
        solutions_desc:
          'Sélectionnez un flux ci-dessous pour voir comment Impacto remplace papier et WhatsApp.',
        steps_kicker: 'En ligne en 3 minutes',
        step1_title: 'Nom de l’organisation & @slug',
        step2_title: 'Créer le compte admin',
        step3_title: 'Gérer tout votre système',
        steps_cta: 'Démarrer',
        pricing_badge: 'Tarifs Clairs',
        pricing_title: 'Commencez gratuitement, évoluez à votre rythme',
        pricing_desc: 'Gratuit à vie jusqu’à 30 membres, ou essai Pro gratuit de 30 jours.',
        faq_badge: 'FAQ',
        faq_title: 'Questions Fréquentes',
        faq_desc: 'Réponses rapides avant de lancer votre espace.',
        closing_title: 'Prêt à quitter le papier et les fichiers Excel ?',
        closing_desc: 'Lancez votre espace gratuit sur app.impacto.rw en 3 minutes.',
        closing_cta: 'Créer mon organisation',
        contact_box_btn: 'Contacter le Support',
        footer_desc:
          'Aider les coopératives, ONG et associations au Rwanda à gérer leurs membres et finances.',
        footer_btn: 'Envoyer une demande',
      },
      auth: {
        login: 'Connexion',
        signup: 'Créer un espace',
      },
    },
  },
  rw: {
    translation: {
      landing: {
        nav_solutions: 'Ibisubizo',
        nav_how_it_works: 'Uko Bikora',
        nav_pricing: 'Ibiciro',
        nav_faqs: 'Ibibazo',
        nav_verify: 'Emeza',
        nav_get_started: 'Fungura Umuryango',
        title: "Guteza Imbere Amakoperative, NGOs n'Imiryango mu Rwanda",
        tagline:
          'Cunga abanyamuryango, imisanzu ya MTN MoMo na Airtel, imirimo, n’urubuga rusange hamwe.',
        cta_start: 'Fungura Umuryango ku Buntu',
        cta_how: 'Reba Ibisubizo',
        ticker_trees: 'Bikoreshwa',
        ticker_in_use: 'Bikoreshwa',
        ticker_momo: 'Ibitabo bya Mobile Money',
        ticker_donations: 'Inkunga Zabonetse',
        ticker_active: 'Igihe Nyacyo',
        solutions_kicker: 'Ibisubizo by’Ukuri',
        solutions_title: 'Buri kibazo cyo mu micungire gikemukira hamwe',
        solutions_desc:
          'Kanda ku gikorwa hasi urebe uko Impacto isimbura impapuro n’inyemezabwishyu za WhatsApp.',
        steps_kicker: 'Tangira mu Minota 3',
        step1_title: 'Shyiramo izina & @slug',
        step2_title: 'Fungura konti ya Admin',
        step3_title: 'Cunga sisitemu yose',
        steps_cta: 'Tangira',
        pricing_badge: 'Ibiciro Biboneye',
        pricing_title: 'Tangira ku buntu burundu, waguke uko ukura',
        pricing_desc: 'Ubuntu ku banyamuryango 30, cyangwa gerageza Pro iminsi 30 ku buntu.',
        faq_badge: 'Ibibazo',
        faq_title: 'Ibibazo Bikunze Kubazwa',
        faq_desc: 'Ibisubizo byihuse mbere yo gutangira.',
        closing_title: 'Witeguye kuva ku mpapuro no kuri Excel?',
        closing_desc: 'Fungura urubuga rwawe ku buntu kuri app.impacto.rw mu minota 3.',
        closing_cta: 'Fungura Umuryango ku Buntu',
        contact_box_btn: 'Vugana n’Ubufasha',
        footer_desc:
          'Dufasha amakoperative, imiryango itegamiye kuri leta n’amashyirahamwe mu Rwanda.',
        footer_btn: 'Ohereza Ubutumwa',
      },
      auth: {
        login: 'Kinjira',
        signup: 'Fungura Umuryango',
      },
    },
  },
};

const savedLng = localStorage.getItem('impacto_lang') || 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: savedLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
