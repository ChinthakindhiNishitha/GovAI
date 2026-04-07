import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },

    resources: {
      en: {
        translation: {
          title: "Government Schemes AI Dashboard",
          selectCategory: "Select Category",
          schemes: "Schemes",
          selectScheme: "Select a scheme to view details",
          eligibility: "Eligibility",
          benefits: "Benefits",
          application: "Application Steps",
          documents: "Required Documents",
        },
      },

      hi: {
        translation: {
          title: "सरकारी योजनाएं AI डैशबोर्ड",
          selectCategory: "श्रेणी चुनें",
          schemes: "योजनाएं",
          selectScheme: "विवरण देखने के लिए योजना चुनें",
          eligibility: "पात्रता",
          benefits: "लाभ",
          application: "आवेदन प्रक्रिया",
          documents: "आवश्यक दस्तावेज",
        },
      },

      te: {
        translation: {
          title: "ప్రభుత్వ పథకాల AI డాష్‌బోర్డ్",
          selectCategory: "వర్గాన్ని ఎంచుకోండి",
          schemes: "పథకాలు",
          selectScheme: "వివరాలను చూడటానికి ఒక పథకాన్ని ఎంచుకోండి",
          eligibility: "అర్హత",
          benefits: "లాభాలు",
          application: "దరఖాస్తు దశలు",
          documents: "అవసరమైన పత్రాలు",
        },
      },
    },
  });

export default i18n;