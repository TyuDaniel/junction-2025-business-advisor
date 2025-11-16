import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Language = 'EN' | 'FI';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  EN: {
    // Header
    'app.title': 'Espoo Pre-Advisor',
    
    // Landing Page
    'landing.hero.title': 'Your first step before meeting a business advisor',
    'landing.hero.subtitle': 'This tool helps you prepare and understand what you need before your advisory meeting in Espoo. Get a personalized roadmap and checklist to make the most of your time with a real advisor.',
    'landing.hero.cta.primary': 'Start preparing my meeting',
    'landing.hero.cta.secondary': 'Learn how it works',
    'landing.howItWorks.title': 'How it works',
    'landing.howItWorks.step1.title': 'Tell us about yourself and your business idea',
    'landing.howItWorks.step1.desc': 'Answer a few simple questions about your background, business concept, and what you need help with.',
    'landing.howItWorks.step2.title': 'Get a personalized roadmap and checklist',
    'landing.howItWorks.step2.desc': 'Receive a tailored guide with steps to prepare for starting your business in Espoo, plus a pre-meeting checklist.',
    'landing.howItWorks.step3.title': 'Share a summary with your business advisor',
    'landing.howItWorks.step3.desc': 'Bring a clear summary of your situation to your advisory meeting, so your advisor can help you more effectively.',
    'landing.howItWorks.note': 'This prepares you for your meeting with a real advisor. We complement, not replace, human expertise.',
    'landing.whoIsThisFor.title': 'Who is this for?',
    'landing.whoIsThisFor.audience1.title': 'First-time entrepreneurs',
    'landing.whoIsThisFor.audience1.desc': 'New to starting a business? We\'ll guide you through the basics step by step.',
    'landing.whoIsThisFor.audience2.title': 'Immigrants / International founders',
    'landing.whoIsThisFor.audience2.desc': 'Starting a business in a new country? We help you navigate Finnish business procedures and requirements.',
    'landing.whoIsThisFor.audience3.title': 'Experienced founders new to Finland',
    'landing.whoIsThisFor.audience3.desc': 'Know how to run a business, but new to Finland? We\'ll help you understand local regulations and culture.',
    'landing.imageSection.title': 'Espoo: Where Innovation Meets Opportunity',
    'landing.imageSection.subtitle': 'Join a vibrant community of entrepreneurs building the future',
    
    // Footer
    'footer.about': 'About',
    'footer.legal': 'Legal',
    'footer.contact': 'Contact',
    'footer.aboutBusinessEspoo': 'About Business Espoo',
    'footer.privacy': 'Privacy notice (mock)',
    'footer.contactLink': 'Contact (mock)',
    'footer.copyright': '© 2025 City of Espoo. This is a demo prototype.',
    
    // Intake
    'intake.estimatedTime': 'Estimated time: 5–7 minutes',
    'intake.step1.title': 'About you',
    'intake.step1.desc': 'Help us understand your situation so we can personalize your roadmap.',
    'intake.step2.title': 'Your business idea',
    'intake.step2.desc': 'Tell us about your business concept so we can tailor your roadmap.',
    'intake.step3.title': 'Experience & knowledge level',
    'intake.step3.desc': 'Help us adapt the depth of explanations and roadmap complexity to your needs.',
    'intake.step4.title': 'Your questions & concerns',
    'intake.step4.desc': 'Share what you\'d like to discuss with your advisor.',
    'intake.step5.title': 'Review & submit',
    'intake.step5.desc': 'Please review your information before generating your personalized plan.',
    'intake.step5.generating': 'Creating your personalized Espoo startup roadmap...',
    'intake.step5.generate': 'Generate my plan',
    'intake.button.next': 'Next',
    'intake.button.back': 'Back',
    'intake.button.edit': 'Edit',
    
    // Results
    'results.title': 'Your Espoo startup preparation plan',
    'results.note': 'This is a draft based on your answers. A human advisor will help you refine it.',
    'results.roadmap.title': 'Your personalized roadmap',
    'results.checklist.title': 'Pre-meeting checklist',
    'results.checklist.desc': 'Use this checklist to prepare for your advisory meeting. Check off items as you complete them.',
    'results.advisorSummary.title': 'Summary for your advisor',
    'results.advisorSummary.desc': 'Share this summary with your business advisor to help them understand your situation before your meeting.',
    'results.nextSteps.title': 'Next steps',
    'results.nextSteps.book': 'Book your advisory meeting (mock)',
    
    // Advisor Brief
    'advisor.title': 'Advisor Brief',
    'advisor.back': 'Back to results',
    'advisor.overview': 'Overview',
    'advisor.businessIdea': 'Business Idea',
    'advisor.needs': 'Needs & Focus Areas',
    'advisor.questions': 'Key Questions',
    'advisor.preparation': 'Preparation Status',
    'advisor.recommended': 'Recommended Focus for This 45–60 Minute Meeting',
    'advisor.generated': 'Generated by Espoo Pre-Advisor – draft for human review',
  },
  FI: {
    // Header
    'app.title': 'Espoon Esivalmistelija',
    
    // Landing Page
    'landing.hero.title': 'Ensimmäinen askel ennen neuvontatapaamista',
    'landing.hero.subtitle': 'Tämä työkalu auttaa sinua valmistautumaan ja ymmärtämään, mitä tarvitset ennen neuvontatapaamistasi Espoossa. Hanki henkilökohtainen tiekartta ja tarkistuslista, jotta saat parhaan hyödyn aitoa neuvonantajaa varten.',
    'landing.hero.cta.primary': 'Aloita tapaamisen valmistelu',
    'landing.hero.cta.secondary': 'Lue, miten se toimii',
    'landing.howItWorks.title': 'Miten se toimii',
    'landing.howItWorks.step1.title': 'Kerro meille itsestäsi ja liikeideastasi',
    'landing.howItWorks.step1.desc': 'Vastaa muutamiin yksinkertaisiin kysymyksiin taustastasi, liikeideastasi ja siitä, missä tarvitset apua.',
    'landing.howItWorks.step2.title': 'Hanki henkilökohtainen tiekartta ja tarkistuslista',
    'landing.howItWorks.step2.desc': 'Saat räätälöidyn oppaan, jossa on vaiheet yrityksen perustamisen valmisteluun Espoossa, sekä ennen tapaamista tarkistuslista.',
    'landing.howItWorks.step3.title': 'Jaa yhteenveto liikeneuvojasi kanssa',
    'landing.howItWorks.step3.desc': 'Tuo selkeä yhteenveto tilanteestasi neuvontatapaamiseesi, jotta neuvonantajasi voi auttaa sinua tehokkaammin.',
    'landing.howItWorks.note': 'Tämä valmistaa sinut tapaamiseen aitoa neuvonantajaa varten. Täydennämme, emme korvaa, inhimillistä asiantuntemusta.',
    'landing.whoIsThisFor.title': 'Kenelle tämä on?',
    'landing.whoIsThisFor.audience1.title': 'Ensimmäistä kertaa yrittäjät',
    'landing.whoIsThisFor.audience1.desc': 'Uusi yrityksen perustamisessa? Opastamme sinut perusteiden läpi vaihe vaiheelta.',
    'landing.whoIsThisFor.audience2.title': 'Maahanmuuttajat / Kansainväliset perustajat',
    'landing.whoIsThisFor.audience2.desc': 'Perustatko yrityksen uudessa maassa? Autamme sinua navigoimaan suomalaisten liiketoimintamenettelyjen ja vaatimusten läpi.',
    'landing.whoIsThisFor.audience3.title': 'Kokeneet perustajat, uudet Suomessa',
    'landing.whoIsThisFor.audience3.desc': 'Tiedätkö, miten yritystä pyöritetään, mutta uusi Suomessa? Autamme sinua ymmärtämään paikalliset säännökset ja kulttuurin.',
    'landing.imageSection.title': 'Espoo: Missä innovaatio kohtaa mahdollisuudet',
    'landing.imageSection.subtitle': 'Liity elävään yrittäjäyhteisöön, joka rakentaa tulevaisuutta',
    
    // Footer
    'footer.about': 'Tietoja',
    'footer.legal': 'Oikeudellinen',
    'footer.contact': 'Yhteystiedot',
    'footer.aboutBusinessEspoo': 'Tietoja Business Espoosta',
    'footer.privacy': 'Tietosuojailmoitus (malli)',
    'footer.contactLink': 'Yhteystiedot (malli)',
    'footer.copyright': '© 2025 Espoon kaupunki. Tämä on esittelyprototyyppi.',
    
    // Intake
    'intake.estimatedTime': 'Arvioitu aika: 5–7 minuuttia',
    'intake.step1.title': 'Tietoja sinusta',
    'intake.step1.desc': 'Autamme meitä ymmärtämään tilanteesi, jotta voimme räätälöidä tiekarttasi.',
    'intake.step2.title': 'Liikeideasi',
    'intake.step2.desc': 'Kerro meille liikeideastasi, jotta voimme räätälöidä tiekarttasi.',
    'intake.step3.title': 'Kokemus ja tietotaso',
    'intake.step3.desc': 'Autamme meitä mukauttamaan selitysten syvyyttä ja tiekartan monimutkaisuutta tarpeisiisi.',
    'intake.step4.title': 'Kysymyksesi ja huolesi',
    'intake.step4.desc': 'Jaa, mitä haluat keskustella neuvonantajasi kanssa.',
    'intake.step5.title': 'Tarkista ja lähetä',
    'intake.step5.desc': 'Tarkista tietosi ennen henkilökohtaisen suunnitelman luomista.',
    'intake.step5.generating': 'Luodaan henkilökohtaista Espoon startup-tiekarttaa...',
    'intake.step5.generate': 'Luo suunnitelmani',
    'intake.button.next': 'Seuraava',
    'intake.button.back': 'Takaisin',
    'intake.button.edit': 'Muokkaa',
    
    // Results
    'results.title': 'Espoon startup-valmistelusuunnitelmasi',
    'results.note': 'Tämä on luonnos vastaustesi perusteella. Ihmisneuvonantaja auttaa sinua hienosäätämään sen.',
    'results.roadmap.title': 'Henkilökohtainen tiekarttasi',
    'results.checklist.title': 'Ennen tapaamista tarkistuslista',
    'results.checklist.desc': 'Käytä tätä tarkistuslistaa valmistautuaksesi neuvontatapaamiseen. Rastita kohteet, kun olet suorittanut ne.',
    'results.advisorSummary.title': 'Yhteenveto neuvonantajallesi',
    'results.advisorSummary.desc': 'Jaa tämä yhteenveto liikeneuvojasi kanssa, jotta he voivat ymmärtää tilanteesi ennen tapaamista.',
    'results.nextSteps.title': 'Seuraavat askeleet',
    'results.nextSteps.book': 'Varaa neuvontatapaamisesi (malli)',
    
    // Advisor Brief
    'advisor.title': 'Neuvonantajan yhteenveto',
    'advisor.back': 'Takaisin tuloksiin',
    'advisor.overview': 'Yleiskuva',
    'advisor.businessIdea': 'Liikeidea',
    'advisor.needs': 'Tarpeet ja keskittymisalueet',
    'advisor.questions': 'Avainkysymykset',
    'advisor.preparation': 'Valmistelutila',
    'advisor.recommended': 'Suositeltu keskittyminen tähän 45–60 minuutin tapaamiseen',
    'advisor.generated': 'Luonut Espoon Esivalmistelija – luonnos ihmisen tarkistusta varten',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('EN');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export type { LanguageContextType, Language };

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

