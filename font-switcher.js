const SETTINGS_KEYS = {
  font: 'portfolio-font',
  theme: 'portfolio-theme',
  color: 'portfolio-color',
  language: 'portfolio-language',
};

const DEFAULTS = {
  font: 'default',
  theme: 'default',
  color: 'aqua',
  language: 'en',
};

const TRANSLATIONS = {
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'settings.button': 'Settings',
    'settings.theme': 'Theme',
    'settings.color': 'Accent Color',
    'settings.font': 'Font',
    'settings.language': 'Language',
    'theme.default': 'Ocean',
    'theme.slate': 'Slate',
    'theme.ivory': 'Ivory',
    'font.default': 'Modern',
    'font.editorial': 'Editorial',
    'font.sharp': 'Sharp',
    'language.en': 'English',
    'language.hi': 'Hindi',
    'language.te': 'Telugu',
    'home.eyebrow': 'Available for .NET Full Stack Opportunities',
    'home.heroTitle': "Hi, I'm <span>Manikanta</span>",
    'home.heroSubtitle': '.NET Full Stack Developer',
    'home.heroText': 'Building scalable applications with ASP.NET, Angular & SQL Server',
    'home.viewProjects': 'View Projects',
    'home.viewSkills': 'View Skills',
    'home.metricExperience': 'Years Experience',
    'home.metricApps': 'Enterprise Apps',
    'home.metricFrontend': 'Modern Frontends',
    'home.profile': 'Profile',
    'home.aboutTitle': 'About Me',
    'home.aboutText': '2.7+ years of experience in developing enterprise applications using ASP.NET, MVC, Angular, and SQL Server. Skilled in bulk data processing and dynamic reporting systems.',
    'home.focusTitle': 'What I Focus On',
    'home.focusText': 'Clean backend architecture, dynamic reporting systems, and practical user experiences for business applications.',
    'home.contactKicker': 'Get In Touch',
    'home.email': 'Email',
    'home.phone': 'Phone',
    'projects.eyebrow': 'Case Studies',
    'projects.title': 'My <span>Projects</span>',
    'projects.subtitle': 'Solutions focused on enterprise workflows, automation, and reliable full stack development.',
    'projects.card1Tag': 'Data Engineering',
    'projects.card1Title': 'Bulk Data Transfer System',
    'projects.card1Text': 'Designed a high-performance migration flow using table-valued parameters and stored procedures to process large volumes of data efficiently.',
    'projects.card2Tag': 'Reporting',
    'projects.card2Title': 'Finance Report Generator',
    'projects.card2Text': 'Built automated Excel-based reports with EPPlus for Trial Balance and Profit & Loss reporting, reducing manual reporting effort.',
    'projects.card3Tag': 'Operations',
    'projects.card3Title': 'Farmer Management System',
    'projects.card3Text': 'Developed dynamic data entry and record management screens using ASP.NET Web Forms for handling operational workflows.',
    'skills.eyebrow': 'Tech Stack',
    'skills.title': 'Technical <span>Skills</span>',
    'skills.subtitle': 'A snapshot of the tools and technologies I use to build scalable applications.',
    'skills.backend': 'Backend',
    'skills.framework': 'Framework',
    'skills.frontend': 'Frontend',
    'skills.database': 'Database',
    'skills.markup': 'Markup',
    'skills.styling': 'Styling',
    'skills.scripting': 'Scripting',
    'skills.ui': 'UI',
    'skills.pattern': 'Pattern',
    'skills.dbLogic': 'Database Logic',
    'skills.reports': 'Reports',
    'education.eyebrow': 'Academic Journey',
    'education.title': 'My <span>Education</span>',
    'education.subtitle': 'Academic background and the foundation behind my software development journey.',
    'education.gradTag': 'Graduation',
    'education.gradTitle': "Bachelor's Degree",
    'education.gradField': 'Computer Science / Related Field',
    'education.gradCollege': 'College Name',
    'education.gradYear': 'Year of Graduation',
    'education.interTag': 'Intermediate',
    'education.interTitle': 'Intermediate',
    'education.interSchool': 'Board / College Name',
    'education.interYear': 'Year of Completion',
    'education.schoolTag': 'Schooling',
    'education.schoolTitle': 'SSC',
    'education.schoolName': 'School Name',
    'education.schoolYear': 'Year of Completion',
  },
  hi: {
    'nav.home': 'होम',
    'nav.projects': 'प्रोजेक्ट्स',
    'nav.skills': 'स्किल्स',
    'nav.education': 'शिक्षा',
    'nav.contact': 'संपर्क',
    'settings.button': 'सेटिंग्स',
    'settings.theme': 'थीम',
    'settings.color': 'रंग',
    'settings.font': 'फॉन्ट',
    'settings.language': 'भाषा',
    'theme.default': 'ओशन',
    'theme.slate': 'स्लेट',
    'theme.ivory': 'आइवरी',
    'font.default': 'मॉडर्न',
    'font.editorial': 'एडिटोरियल',
    'font.sharp': 'शार्प',
    'language.en': 'अंग्रेजी',
    'language.hi': 'हिंदी',
    'language.te': 'तेलुगु',
    'home.eyebrow': '.NET फुल स्टैक अवसरों के लिए उपलब्ध',
    'home.heroTitle': 'नमस्ते, मैं <span>Manikanta</span> हूं',
    'home.heroSubtitle': '.NET फुल स्टैक डेवलपर',
    'home.heroText': 'ASP.NET, Angular और SQL Server के साथ स्केलेबल एप्लिकेशन बनाता हूं',
    'home.viewProjects': 'प्रोजेक्ट्स देखें',
    'home.viewSkills': 'स्किल्स देखें',
    'home.metricExperience': 'वर्षों का अनुभव',
    'home.metricApps': 'एंटरप्राइज ऐप्स',
    'home.metricFrontend': 'मॉडर्न फ्रंटएंड्स',
    'home.profile': 'प्रोफाइल',
    'home.aboutTitle': 'मेरे बारे में',
    'home.aboutText': 'ASP.NET, MVC, Angular और SQL Server का उपयोग करके एंटरप्राइज एप्लिकेशन विकसित करने का 2.7+ वर्षों का अनुभव। बल्क डेटा प्रोसेसिंग और डायनामिक रिपोर्टिंग सिस्टम्स में दक्ष।',
    'home.focusTitle': 'मेरा फोकस',
    'home.focusText': 'क्लीन बैकएंड आर्किटेक्चर, डायनामिक रिपोर्टिंग सिस्टम्स और बिजनेस एप्लिकेशन के लिए उपयोगी यूजर एक्सपीरियंस।',
    'home.contactKicker': 'संपर्क में रहें',
    'home.email': 'ईमेल',
    'home.phone': 'फोन',
    'projects.eyebrow': 'केस स्टडीज',
    'projects.title': 'मेरे <span>प्रोजेक्ट्स</span>',
    'projects.subtitle': 'एंटरप्राइज वर्कफ्लो, ऑटोमेशन और भरोसेमंद फुल स्टैक डेवलपमेंट पर केंद्रित समाधान।',
    'projects.card1Tag': 'डेटा इंजीनियरिंग',
    'projects.card1Title': 'बल्क डेटा ट्रांसफर सिस्टम',
    'projects.card1Text': 'टेबल-वैल्यूड पैरामीटर्स और स्टोर्ड प्रोसीजर्स का उपयोग करके बड़े डेटा वॉल्यूम को कुशलता से प्रोसेस करने वाला हाई-परफॉर्मेंस माइग्रेशन फ्लो डिजाइन किया।',
    'projects.card2Tag': 'रिपोर्टिंग',
    'projects.card2Title': 'फाइनेंस रिपोर्ट जनरेटर',
    'projects.card2Text': 'EPPlus के साथ Trial Balance और Profit & Loss के लिए ऑटोमेटेड Excel रिपोर्ट्स बनाईं, जिससे मैनुअल रिपोर्टिंग कम हुई।',
    'projects.card3Tag': 'ऑपरेशंस',
    'projects.card3Title': 'फार्मर मैनेजमेंट सिस्टम',
    'projects.card3Text': 'ऑपरेशनल वर्कफ्लोज संभालने के लिए ASP.NET Web Forms में डायनामिक डेटा एंट्री और रिकॉर्ड मैनेजमेंट स्क्रीन विकसित कीं।',
    'skills.eyebrow': 'टेक स्टैक',
    'skills.title': 'टेक्निकल <span>स्किल्स</span>',
    'skills.subtitle': 'वे टूल्स और टेक्नोलॉजीज जिनसे मैं स्केलेबल एप्लिकेशन बनाता हूं।',
    'skills.backend': 'बैकएंड',
    'skills.framework': 'फ्रेमवर्क',
    'skills.frontend': 'फ्रंटएंड',
    'skills.database': 'डेटाबेस',
    'skills.markup': 'मार्कअप',
    'skills.styling': 'स्टाइलिंग',
    'skills.scripting': 'स्क्रिप्टिंग',
    'skills.ui': 'यूआई',
    'skills.pattern': 'पैटर्न',
    'skills.dbLogic': 'डेटाबेस लॉजिक',
    'skills.reports': 'रिपोर्ट्स',
    'education.eyebrow': 'शैक्षणिक यात्रा',
    'education.title': 'मेरी <span>शिक्षा</span>',
    'education.subtitle': 'मेरा शैक्षणिक आधार और मेरी सॉफ्टवेयर डेवलपमेंट यात्रा की नींव।',
    'education.gradTag': 'ग्रेजुएशन',
    'education.gradTitle': 'बैचलर्स डिग्री',
    'education.gradField': 'कंप्यूटर साइंस / संबंधित क्षेत्र',
    'education.gradCollege': 'कॉलेज का नाम',
    'education.gradYear': 'स्नातक वर्ष',
    'education.interTag': 'इंटरमीडिएट',
    'education.interTitle': 'इंटरमीडिएट',
    'education.interSchool': 'बोर्ड / कॉलेज का नाम',
    'education.interYear': 'पूर्णता वर्ष',
    'education.schoolTag': 'स्कूलिंग',
    'education.schoolTitle': 'SSC',
    'education.schoolName': 'स्कूल का नाम',
    'education.schoolYear': 'पूर्णता वर्ष',
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.projects': 'ప్రాజెక్టులు',
    'nav.skills': 'స్కిల్స్',
    'nav.education': 'విద్య',
    'nav.contact': 'సంప్రదింపు',
    'settings.button': 'సెట్టింగ్స్',
    'settings.theme': 'థీమ్',
    'settings.color': 'రంగు',
    'settings.font': 'ఫాంట్',
    'settings.language': 'భాష',
    'theme.default': 'ఓషన్',
    'theme.slate': 'స్లేట్',
    'theme.ivory': 'ఐవరీ',
    'font.default': 'మోడర్న్',
    'font.editorial': 'ఎడిటోరియల్',
    'font.sharp': 'షార్ప్',
    'language.en': 'ఇంగ్లీష్',
    'language.hi': 'హిందీ',
    'language.te': 'తెలుగు',
    'home.eyebrow': '.NET ఫుల్ స్టాక్ అవకాశాలకు అందుబాటులో ఉన్నాను',
    'home.heroTitle': 'హాయ్, నేను <span>Manikanta</span>',
    'home.heroSubtitle': '.NET ఫుల్ స్టాక్ డెవలపర్',
    'home.heroText': 'ASP.NET, Angular మరియు SQL Server తో స్కేలబుల్ అప్లికేషన్లు నిర్మిస్తున్నాను',
    'home.viewProjects': 'ప్రాజెక్టులు చూడండి',
    'home.viewSkills': 'స్కిల్స్ చూడండి',
    'home.metricExperience': 'సంవత్సరాల అనుభవం',
    'home.metricApps': 'ఎంటర్‌ప్రైజ్ యాప్స్',
    'home.metricFrontend': 'మోడర్న్ ఫ్రంట్‌ఎండ్స్',
    'home.profile': 'ప్రొఫైల్',
    'home.aboutTitle': 'నా గురించి',
    'home.aboutText': 'ASP.NET, MVC, Angular మరియు SQL Server ఉపయోగించి ఎంటర్‌ప్రైజ్ అప్లికేషన్లు అభివృద్ధి చేసిన 2.7+ సంవత్సరాల అనుభవం ఉంది. బల్క్ డేటా ప్రాసెసింగ్ మరియు డైనమిక్ రిపోర్టింగ్ సిస్టమ్స్‌లో నైపుణ్యం ఉంది.',
    'home.focusTitle': 'నేను దృష్టి పెట్టేది',
    'home.focusText': 'క్లీన్ బ్యాక్‌ఎండ్ ఆర్కిటెక్చర్, డైనమిక్ రిపోర్టింగ్ సిస్టమ్స్ మరియు బిజినెస్ అప్లికేషన్లకు ఉపయోగకరమైన యూజర్ అనుభవాలు.',
    'home.contactKicker': 'సంప్రదించండి',
    'home.email': 'ఈమెయిల్',
    'home.phone': 'ఫోన్',
    'projects.eyebrow': 'కేస్ స్టడీస్',
    'projects.title': 'నా <span>ప్రాజెక్టులు</span>',
    'projects.subtitle': 'ఎంటర్‌ప్రైజ్ వర్క్‌ఫ్లోలు, ఆటోమేషన్ మరియు నమ్మకమైన ఫుల్ స్టాక్ డెవలప్మెంట్‌పై దృష్టి పెట్టిన పరిష్కారాలు.',
    'projects.card1Tag': 'డేటా ఇంజినీరింగ్',
    'projects.card1Title': 'బల్క్ డేటా ట్రాన్స్‌ఫర్ సిస్టమ్',
    'projects.card1Text': 'పెద్ద మొత్తంలో డేటాను సమర్థవంతంగా ప్రాసెస్ చేయడానికి టేబుల్ విలువల పారామీటర్లు మరియు స్టోర్డ్ ప్రొసీజర్లతో హై-పర్ఫార్మెన్స్ మైగ్రేషన్ ఫ్లో రూపొందించాను.',
    'projects.card2Tag': 'రిపోర్టింగ్',
    'projects.card2Title': 'ఫైనాన్స్ రిపోర్ట్ జనరేటర్',
    'projects.card2Text': 'EPPlus ఉపయోగించి Trial Balance మరియు Profit & Loss కోసం ఆటోమేటెడ్ Excel రిపోర్ట్లు రూపొందించాను, దీంతో మాన్యువల్ రిపోర్టింగ్ తగ్గింది.',
    'projects.card3Tag': 'ఆపరేషన్స్',
    'projects.card3Title': 'ఫార్మర్ మేనేజ్‌మెంట్ సిస్టమ్',
    'projects.card3Text': 'ఆపరేషనల్ వర్క్‌ఫ్లోలను నిర్వహించడానికి ASP.NET Web Forms లో డైనమిక్ డేటా ఎంట్రీ మరియు రికార్డ్ మేనేజ్‌మెంట్ స్క్రీన్లు అభివృద్ధి చేశాను.',
    'skills.eyebrow': 'టెక్ స్టాక్',
    'skills.title': 'టెక్నికల్ <span>స్కిల్స్</span>',
    'skills.subtitle': 'నేను స్కేలబుల్ అప్లికేషన్లు నిర్మించడానికి ఉపయోగించే టూల్స్ మరియు టెక్నాలజీల సమాహారం.',
    'skills.backend': 'బ్యాక్‌ఎండ్',
    'skills.framework': 'ఫ్రేమ్‌వర్క్',
    'skills.frontend': 'ఫ్రంట్‌ఎండ్',
    'skills.database': 'డేటాబేస్',
    'skills.markup': 'మార్కప్',
    'skills.styling': 'స్టైలింగ్',
    'skills.scripting': 'స్క్రిప్టింగ్',
    'skills.ui': 'యూఐ',
    'skills.pattern': 'ప్యాటర్న్',
    'skills.dbLogic': 'డేటాబేస్ లాజిక్',
    'skills.reports': 'రిపోర్ట్స్',
    'education.eyebrow': 'విద్యా ప్రయాణం',
    'education.title': 'నా <span>విద్య</span>',
    'education.subtitle': 'నా విద్యా నేపథ్యం మరియు సాఫ్ట్‌వేర్ డెవలప్మెంట్ ప్రయాణానికి పునాది.',
    'education.gradTag': 'గ్రాడ్యుయేషన్',
    'education.gradTitle': 'బ్యాచిలర్ డిగ్రీ',
    'education.gradField': 'కంప్యూటర్ సైన్స్ / సంబంధిత విభాగం',
    'education.gradCollege': 'కాలేజ్ పేరు',
    'education.gradYear': 'పాసైన సంవత్సరం',
    'education.interTag': 'ఇంటర్మీడియట్',
    'education.interTitle': 'ఇంటర్మీడియట్',
    'education.interSchool': 'బోర్డు / కాలేజ్ పేరు',
    'education.interYear': 'పూర్తి చేసిన సంవత్సరం',
    'education.schoolTag': 'స్కూలింగ్',
    'education.schoolTitle': 'SSC',
    'education.schoolName': 'పాఠశాల పేరు',
    'education.schoolYear': 'పూర్తి చేసిన సంవత్సరం',
  },
};

function setBodyAttribute(name, value, defaultValue) {
  if (!value || value === defaultValue) {
    document.body.removeAttribute(name);
    return;
  }

  document.body.setAttribute(name, value);
}

function applyFont(fontName) {
  const nextFont = fontName || DEFAULTS.font;
  setBodyAttribute('data-font', nextFont, DEFAULTS.font);

  const selector = document.querySelector('[data-font-selector]');
  if (selector) {
    selector.value = nextFont;
  }
}

function applyTheme(themeName) {
  const nextTheme = themeName || DEFAULTS.theme;
  setBodyAttribute('data-theme', nextTheme, DEFAULTS.theme);

  const selector = document.querySelector('[data-theme-selector]');
  if (selector) {
    selector.value = nextTheme;
  }
}

function applyColor(colorName) {
  const nextColor = colorName || DEFAULTS.color;
  setBodyAttribute('data-color', nextColor, DEFAULTS.color);

  document.querySelectorAll('[data-color-swatch]').forEach((swatch) => {
    const isActive = swatch.getAttribute('data-color-value') === nextColor;
    swatch.classList.toggle('is-active', isActive);
    swatch.setAttribute('aria-pressed', String(isActive));
  });
}

function getTranslation(language, key) {
  const dictionary = TRANSLATIONS[language] || TRANSLATIONS[DEFAULTS.language];
  return dictionary[key] || TRANSLATIONS[DEFAULTS.language][key] || '';
}

function applyLanguage(languageName) {
  const nextLanguage = languageName || DEFAULTS.language;
  const selector = document.querySelector('[data-language-selector]');

  document.documentElement.lang = nextLanguage;

  if (selector) {
    selector.value = nextLanguage;
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    element.textContent = getTranslation(nextLanguage, key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const key = element.getAttribute('data-i18n-html');
    element.innerHTML = getTranslation(nextLanguage, key);
  });
}

function loadSavedSettings() {
  return {
    font: localStorage.getItem(SETTINGS_KEYS.font) || DEFAULTS.font,
    theme: localStorage.getItem(SETTINGS_KEYS.theme) || DEFAULTS.theme,
    color: localStorage.getItem(SETTINGS_KEYS.color) || DEFAULTS.color,
    language: localStorage.getItem(SETTINGS_KEYS.language) || DEFAULTS.language,
  };
}

function toggleSettingsPanel(shouldOpen) {
  const panel = document.querySelector('[data-settings-panel]');
  const toggle = document.querySelector('[data-settings-toggle]');

  if (!panel || !toggle) {
    return;
  }

  const nextState = typeof shouldOpen === 'boolean' ? shouldOpen : panel.hidden;
  panel.hidden = !nextState;
  toggle.setAttribute('aria-expanded', String(nextState));
}

document.addEventListener('DOMContentLoaded', () => {
  const fontSelector = document.querySelector('[data-font-selector]');
  const themeSelector = document.querySelector('[data-theme-selector]');
  const languageSelector = document.querySelector('[data-language-selector]');
  const settingsToggle = document.querySelector('[data-settings-toggle]');
  const settingsPanel = document.querySelector('[data-settings-panel]');
  const savedSettings = loadSavedSettings();

  applyFont(savedSettings.font);
  applyTheme(savedSettings.theme);
  applyColor(savedSettings.color);
  applyLanguage(savedSettings.language);

  if (fontSelector) {
    fontSelector.addEventListener('change', (event) => {
      const selectedFont = event.target.value || DEFAULTS.font;
      localStorage.setItem(SETTINGS_KEYS.font, selectedFont);
      applyFont(selectedFont);
    });
  }

  if (themeSelector) {
    themeSelector.addEventListener('change', (event) => {
      const selectedTheme = event.target.value || DEFAULTS.theme;
      localStorage.setItem(SETTINGS_KEYS.theme, selectedTheme);
      applyTheme(selectedTheme);
    });
  }

  if (languageSelector) {
    languageSelector.addEventListener('change', (event) => {
      const selectedLanguage = event.target.value || DEFAULTS.language;
      localStorage.setItem(SETTINGS_KEYS.language, selectedLanguage);
      applyLanguage(selectedLanguage);
    });
  }

  document.querySelectorAll('[data-color-swatch]').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const selectedColor = swatch.getAttribute('data-color-value') || DEFAULTS.color;
      localStorage.setItem(SETTINGS_KEYS.color, selectedColor);
      applyColor(selectedColor);
    });
  });

  if (settingsToggle) {
    settingsToggle.addEventListener('click', () => {
      toggleSettingsPanel();
    });
  }

  document.addEventListener('click', (event) => {
    if (!settingsPanel || !settingsToggle || settingsPanel.hidden) {
      return;
    }

    if (!settingsPanel.contains(event.target) && !settingsToggle.contains(event.target)) {
      toggleSettingsPanel(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggleSettingsPanel(false);
    }
  });
});
