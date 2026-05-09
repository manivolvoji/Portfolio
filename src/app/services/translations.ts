export const TRANSLATIONS = {
  en: {
    nav: {
      brand: 'Manikanta',
      home: 'Home',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
      settings: 'Settings',
      themeLabel: 'Theme'
    },
    footer: {
      copyright: '© 2026 Manikanta'
    },
    settings: {
      title: 'Portfolio Settings',
      subtitle: 'Preview changes instantly, then apply what feels right.',
      previewBadge: 'Preview mode',
      close: 'Close settings',
      themeSection: 'Themes',
      customSection: 'Custom Colors',
      languageSection: 'Language',
      layoutSection: 'Layout',
      primaryColor: 'Primary color',
      accentColor: 'Accent color',
      languageLabel: 'Portfolio language',
      shapeLabel: 'Interface shape',
      spacingLabel: 'Content density',
      animationsLabel: 'Motion effects',
      animationsHelp: 'Turn off transitions, floating effects, and hover motion.',
      rounded: 'Rounded',
      sharp: 'Sharp',
      compact: 'Compact',
      spacious: 'Spacious',
      animationsOn: 'Enabled',
      animationsOff: 'Disabled',
      english: 'English',
      telugu: 'Telugu',
      hindi: 'Hindi',
      reset: 'Reset to default',
      cancel: 'Cancel',
      apply: 'Apply changes'
    },
    home: {
      eyebrow: 'Available for .NET Full Stack Opportunities',
      greeting: "Hi, I'm",
      role: '.NET Full Stack Developer',
      tagline: 'Building scalable applications with ASP.NET, Angular & SQL Server',
      viewProjects: 'View Projects',
      viewSkills: 'View Skills',
      education: 'Education',
      metricExperience: 'Years Experience',
      metricEnterprise: 'Enterprise Apps',
      metricFrontend: 'Modern Frontends',
      profileTag: 'Profile',
      aboutTitle: 'About Me',
      aboutBody:
        '2.7+ years of experience in developing enterprise applications using ASP.NET, MVC, Angular, and SQL Server. Skilled in bulk data processing and dynamic reporting systems.',
      focusTitle: 'What I Focus On',
      focusBody:
        'Clean backend architecture, dynamic reporting systems, and practical user experiences for business applications.',
      contactTag: 'Get In Touch',
      contactTitle: 'Contact',
      email: 'Email',
      phone: 'Phone'
    },
    projects: {
      eyebrow: 'Case Studies',
      title: 'My',
      titleAccent: 'Projects',
      subtitle: 'Solutions focused on enterprise workflows, automation, and reliable full stack development.',
      cta: 'View full details',
      back: 'Back To Projects',
      notFoundTag: 'Not Found',
      notFoundTitle: 'Project details unavailable',
      notFoundBody: 'The requested project page could not be found.',
      overviewTag: 'Overview',
      overviewTitle: 'Project Overview',
      roleTitle: 'My Role',
      outcomeTitle: 'Outcome',
      techTag: 'Tech Stack',
      techTitle: 'Technologies',
      workTag: 'Key Work',
      workTitle: 'Highlights',
      challengeTag: 'Challenges',
      challengeTitle: 'What Was Solved'
    },
    skills: {
      eyebrow: 'Tech Stack',
      title: 'Technical',
      titleAccent: 'Skills',
      subtitle: 'A snapshot of the tools and technologies I use to build scalable applications.',
      categories: {
        backend: 'Backend',
        framework: 'Framework',
        language: 'Language',
        frontend: 'Frontend',
        database: 'Database',
        markup: 'Markup',
        styling: 'Styling',
        scripting: 'Scripting',
        ui: 'UI',
        pattern: 'Pattern',
        databaseLogic: 'Database Logic',
        reports: 'Reports'
      }
    },
    education: {
      eyebrow: 'Academic Journey',
      title: 'My',
      titleAccent: 'Education',
      subtitle: 'Academic background and the foundation behind my software development journey.',
      graduationTag: 'Graduation',
      graduationTitle: "Bachelor's Degree",
      graduationField: 'Computer Science / Related Field',
      graduationCollege: 'College Name',
      graduationYear: 'Year of Graduation',
      intermediateTag: 'Intermediate',
      intermediateTitle: 'Intermediate',
      intermediateCollege: 'Board / College Name',
      intermediateYear: 'Year of Completion',
      schoolingTag: 'Schooling',
      schoolingTitle: 'SSC',
      schoolingSchool: 'School Name',
      schoolingYear: 'Year of Completion'
    },
    login: {
      badge: 'Angular Portfolio Access',
      title: 'Welcome back',
      subtitle: "Use the demo login below to enter Manikanta's Angular portfolio experience.",
      demoEmail: 'Demo Email:',
      demoPassword: 'Demo Password:',
      email: 'Email',
      emailPlaceholder: 'Enter your email',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      remember: 'Remember me',
      forgot: 'Forgot?',
      login: 'Login',
      noAccount: "Don't have an account?",
      register: 'Register',
      forgotMessage: 'Password reset is not connected in this Angular demo. Use the demo password to continue.',
      registerMessage: 'Registration is a placeholder in this Angular version. Login with the demo account to continue.',
      missingCredentials: 'Enter both email and password.',
      invalidLogin: 'Invalid login. Please use the demo credentials shown above.',
      success: 'Login successful. Redirecting to the portfolio...'
    },
    projectData: {
      categories: {
        dataEngineering: 'Data Engineering',
        reporting: 'Reporting',
        operations: 'Operations'
      },
      bulkDataTransferSystem: {
        title: 'Bulk Data Transfer System',
        summary:
          'Designed a high-performance migration flow using table-valued parameters and stored procedures to process large volumes of data efficiently.',
        overview:
          'This project focused on moving large business datasets from source systems into SQL Server with speed, accuracy, and reduced manual work. The main goal was to avoid slow row-by-row inserts and create a reliable bulk upload process for enterprise data operations.',
        role:
          'Designed backend processing flow, optimized SQL operations, and supported end-to-end bulk import execution for enterprise usage.',
        outcome:
          'The solution delivered faster and more stable enterprise data migration, helping reduce manual effort and improving operational confidence for bulk uploads.',
        highlights: {
          one: 'Implemented table-valued parameter based bulk insert workflows.',
          two: 'Reduced processing time compared to traditional row-level inserts.',
          three: 'Added validation checks before committing large datasets.',
          four: 'Improved reliability for repeated migration activities.'
        },
        challenges: {
          one: 'Handling large data volumes without performance degradation.',
          two: 'Maintaining transaction safety for partial or invalid uploads.',
          three: 'Ensuring the process was reusable for different datasets.'
        }
      },
      financeReportGenerator: {
        title: 'Finance Report Generator',
        summary:
          'Built automated Excel-based reports with EPPlus for Trial Balance and Profit & Loss reporting, reducing manual reporting effort.',
        overview:
          'This reporting system was created to automate finance document generation and reduce dependency on manual spreadsheet preparation. It generated structured Excel outputs for core business reports with consistent formatting and accurate calculations.',
        role:
          'Built reporting logic, generated Excel outputs using EPPlus, and aligned report content with business reporting requirements.',
        outcome:
          'The project improved reporting efficiency, reduced repetitive manual work, and produced cleaner, business-ready Excel documents on demand.',
        highlights: {
          one: 'Generated Trial Balance and Profit & Loss reports automatically.',
          two: 'Applied structured Excel formatting and reusable templates.',
          three: 'Reduced manual report preparation time for finance teams.',
          four: 'Improved consistency and repeatability of monthly reporting.'
        },
        challenges: {
          one: 'Handling large financial datasets with proper grouping and totals.',
          two: 'Matching output format expectations from business users.',
          three: 'Keeping report generation fast and dependable.'
        }
      },
      farmerManagementSystem: {
        title: 'Farmer Management System',
        summary:
          'Developed dynamic data entry and record management screens using ASP.NET Web Forms for handling operational workflows.',
        overview:
          'This system supported operational data entry, tracking, and record maintenance for farmer-related workflows. The goal was to make daily operations easier through guided forms, stored records, and efficient data updates.',
        role:
          'Developed data entry modules, integrated backend storage, and supported dynamic form behavior for day-to-day business operations.',
        outcome:
          'The final system made data entry more manageable, improved record visibility, and supported smoother operational processes for business users.',
        highlights: {
          one: 'Created dynamic forms for structured operational data entry.',
          two: 'Enabled record maintenance and update workflows.',
          three: 'Improved usability for repetitive business data handling.',
          four: 'Supported organized storage and retrieval of farmer records.'
        },
        challenges: {
          one: 'Designing forms that stayed simple for frequent users.',
          two: 'Managing validation and record updates without breaking workflow.',
          three: 'Keeping the system flexible for changing operational requirements.'
        }
      }
    }
  },
  te: {
    nav: {
      brand: 'మణికంఠ',
      home: 'హోమ్',
      projects: 'ప్రాజెక్టులు',
      skills: 'నైపుణ్యాలు',
      education: 'విద్య',
      contact: 'సంప్రదించండి',
      settings: 'సెట్టింగ్స్',
      themeLabel: 'థీమ్'
    },
    footer: {
      copyright: '© 2026 మణికంఠ'
    },
    settings: {
      title: 'పోర్ట్‌ఫోలియో సెట్టింగ్స్',
      subtitle: 'మార్పులను వెంటనే ప్రివ్యూ చేసి, నచ్చిన వాటిని అప్లై చేయండి.',
      previewBadge: 'ప్రివ్యూ మోడ్',
      close: 'సెట్టింగ్స్ మూసివేయండి',
      themeSection: 'థీమ్స్',
      customSection: 'కస్టమ్ రంగులు',
      languageSection: 'భాష',
      layoutSection: 'లేఅవుట్',
      primaryColor: 'ప్రైమరీ రంగు',
      accentColor: 'యాక్సెంట్ రంగు',
      languageLabel: 'పోర్ట్‌ఫోలియో భాష',
      shapeLabel: 'ఇంటర్‌ఫేస్ ఆకృతి',
      spacingLabel: 'కంటెంట్ డెన్సిటీ',
      animationsLabel: 'మోషన్ ఎఫెక్ట్స్',
      animationsHelp: 'ట్రాన్సిషన్స్, ఫ్లోటింగ్ ఎఫెక్ట్స్, హోవర్ మోషన్‌ను ఆఫ్ చేయండి.',
      rounded: 'గుండ్రంగా',
      sharp: 'పదునుగా',
      compact: 'కాంపాక్ట్',
      spacious: 'విశాలంగా',
      animationsOn: 'ఆన్',
      animationsOff: 'ఆఫ్',
      english: 'ఇంగ్లీష్',
      telugu: 'తెలుగు',
      hindi: 'హిందీ',
      reset: 'డిఫాల్ట్‌కు రీసెట్',
      cancel: 'రద్దు',
      apply: 'మార్పులను అప్లై చేయండి'
    },
    home: {
      eyebrow: '.NET ఫుల్ స్టాక్ అవకాశాలకు అందుబాటులో ఉన్నాను',
      greeting: 'హాయ్, నేను',
      role: '.NET ఫుల్ స్టాక్ డెవలపర్',
      tagline: 'ASP.NET, Angular మరియు SQL Server తో స్కేలబుల్ అప్లికేషన్లు నిర్మిస్తున్నాను',
      viewProjects: 'ప్రాజెక్టులు చూడండి',
      viewSkills: 'నైపుణ్యాలు చూడండి',
      education: 'విద్య',
      metricExperience: 'ఏళ్ల అనుభవం',
      metricEnterprise: 'ఎంటర్‌ప్రైజ్ యాప్స్',
      metricFrontend: 'మోడర్న్ ఫ్రంట్‌ఎండ్స్',
      profileTag: 'ప్రొఫైల్',
      aboutTitle: 'నా గురించి',
      aboutBody:
        'ASP.NET, MVC, Angular మరియు SQL Server తో ఎంటర్‌ప్రైజ్ అప్లికేషన్లు అభివృద్ధి చేయడంలో 2.7+ సంవత్సరాల అనుభవం ఉంది. bulk data processing మరియు dynamic reporting systems లో నైపుణ్యం ఉంది.',
      focusTitle: 'నేను దృష్టి పెట్టేది',
      focusBody:
        'శుభ్రమైన backend architecture, dynamic reporting systems, మరియు business applications కోసం ఉపయోగకరమైన user experiences.',
      contactTag: 'సంప్రదించండి',
      contactTitle: 'కాంటాక్ట్',
      email: 'ఇమెయిల్',
      phone: 'ఫోన్'
    },
    projects: {
      eyebrow: 'కేస్ స్టడీస్',
      title: 'నా',
      titleAccent: 'ప్రాజెక్టులు',
      subtitle: 'ఎంటర్‌ప్రైజ్ వర్క్‌ఫ్లోలు, ఆటోమేషన్ మరియు నమ్మకమైన full stack development పై దృష్టి పెట్టిన పరిష్కారాలు.',
      cta: 'పూర్తి వివరాలు చూడండి',
      back: 'ప్రాజెక్టులకు తిరిగి వెళ్ళండి',
      notFoundTag: 'కనబడలేదు',
      notFoundTitle: 'ప్రాజెక్ట్ వివరాలు అందుబాటులో లేవు',
      notFoundBody: 'మీరు కోరిన ప్రాజెక్ట్ పేజీ దొరకలేదు.',
      overviewTag: 'ఓవerview',
      overviewTitle: 'ప్రాజెక్ట్ అవలోకనం',
      roleTitle: 'నా పాత్ర',
      outcomeTitle: 'ఫలితం',
      techTag: 'టెక్ స్టాక్',
      techTitle: 'టెక్నాలజీస్',
      workTag: 'కీ వర్క్',
      workTitle: 'హైలైట్స్',
      challengeTag: 'సవాళ్లు',
      challengeTitle: 'ఏం పరిష్కరించాం'
    },
    skills: {
      eyebrow: 'టెక్ స్టాక్',
      title: 'టెక్నికల్',
      titleAccent: 'నైపుణ్యాలు',
      subtitle: 'స్కేలబుల్ అప్లికేషన్లు నిర్మించడానికి నేను ఉపయోగించే టూల్స్ మరియు టెక్నాలజీల ఒక snapshot.',
      categories: {
        backend: 'బ్యాక్‌ఎండ్',
        framework: 'ఫ్రేమ్‌వర్క్',
        language: 'భాష',
        frontend: 'ఫ్రంట్‌ఎండ్',
        database: 'డేటాబేస్',
        markup: 'మార్కప్',
        styling: 'స్టైలింగ్',
        scripting: 'స్క్రిప్టింగ్',
        ui: 'యుఐ',
        pattern: 'ప్యాటర్న్',
        databaseLogic: 'డేటాబేస్ లాజిక్',
        reports: 'రిపోర్ట్స్'
      }
    },
    education: {
      eyebrow: 'అకాడెమిక్ ప్రయాణం',
      title: 'నా',
      titleAccent: 'విద్య',
      subtitle: 'నా software development ప్రయాణానికి పునాది అయిన అకాడెమిక్ నేపథ్యం.',
      graduationTag: 'గ్రాడ్యుయేషన్',
      graduationTitle: 'బ్యాచిలర్స్ డిగ్రీ',
      graduationField: 'కంప్యూటర్ సైన్స్ / సంబంధిత విభాగం',
      graduationCollege: 'కళాశాల పేరు',
      graduationYear: 'పూర్తి చేసిన సంవత్సరం',
      intermediateTag: 'ఇంటర్మీడియట్',
      intermediateTitle: 'ఇంటర్మీడియట్',
      intermediateCollege: 'బోర్డు / కళాశాల పేరు',
      intermediateYear: 'పూర్తి చేసిన సంవత్సరం',
      schoolingTag: 'స్కూలింగ్',
      schoolingTitle: 'SSC',
      schoolingSchool: 'పాఠశాల పేరు',
      schoolingYear: 'పూర్తి చేసిన సంవత్సరం'
    },
    login: {
      badge: 'Angular పోర్ట్‌ఫోలియో యాక్సెస్',
      title: 'మళ్లీ స్వాగతం',
      subtitle: "మణికంఠ Angular portfolio లోకి ప్రవేశించడానికి క్రింద ఉన్న demo login ఉపయోగించండి.",
      demoEmail: 'డెమో ఇమెయిల్:',
      demoPassword: 'డెమో పాస్‌వర్డ్:',
      email: 'ఇమెయిల్',
      emailPlaceholder: 'మీ ఇమెయిల్ నమోదు చేయండి',
      password: 'పాస్‌వర్డ్',
      passwordPlaceholder: 'మీ పాస్‌వర్డ్ నమోదు చేయండి',
      remember: 'నన్ను గుర్తుంచుకోండి',
      forgot: 'మర్చిపోయారా?',
      login: 'లాగిన్',
      noAccount: 'ఖాతా లేదా?',
      register: 'రిజిస్టర్',
      forgotMessage: 'ఈ Angular demo లో password reset కనెక్ట్ చేయలేదు. కొనసాగడానికి demo password ఉపయోగించండి.',
      registerMessage: 'ఈ Angular version లో registration ఒక placeholder మాత్రమే. కొనసాగడానికి demo account తో login చేయండి.',
      missingCredentials: 'ఇమెయిల్ మరియు పాస్‌వర్డ్ రెండూ నమోదు చేయండి.',
      invalidLogin: 'చెల్లని login. పైలో చూపిన demo credentials ఉపయోగించండి.',
      success: 'లాగిన్ విజయవంతమైంది. పోర్ట్‌ఫోలియోకు మళ్లిస్తున్నాం...'
    },
    projectData: {
      categories: {
        dataEngineering: 'డేటా ఇంజినీరింగ్',
        reporting: 'రిపోర్టింగ్',
        operations: 'ఆపరేషన్స్'
      },
      bulkDataTransferSystem: {
        title: 'బల్క్ డేటా ట్రాన్స్‌ఫర్ సిస్టమ్',
        summary:
          'table-valued parameters మరియు stored procedures ఉపయోగించి పెద్ద మొత్తంలో డేటాను సమర్థవంతంగా ప్రాసెస్ చేసే high-performance migration flow రూపొందించాను.',
        overview:
          'ఈ ప్రాజెక్ట్ source systems నుండి SQL Server లోకి పెద్ద business datasets ను వేగంగా, ఖచ్చితంగా, తక్కువ manual work తో తరలించడంపై దృష్టి పెట్టింది. row-by-row inserts వల్ల వచ్చే slowdowns ను తప్పించి, enterprise data operations కోసం నమ్మకమైన bulk upload process రూపొందించడం ప్రధాన లక్ష్యం.',
        role:
          'backend processing flow రూపొందించాను, SQL operations optimize చేశాను, మరియు enterprise usage కోసం end-to-end bulk import execution కు support ఇచ్చాను.',
        outcome:
          'ఈ పరిష్కారం వేగవంతమైన మరియు స్థిరమైన enterprise data migration ను అందించింది; manual effort తగ్గి bulk uploads పై operational confidence పెరిగింది.',
        highlights: {
          one: 'table-valued parameter ఆధారిత bulk insert workflows అమలు చేశాను.',
          two: 'సాంప్రదాయ row-level inserts తో పోలిస్తే processing time తగ్గింది.',
          three: 'పెద్ద datasets commit చేయడానికి ముందు validation checks జోడించాను.',
          four: 'పునరావృత migration activities కోసం reliability మెరుగుపరిచాను.'
        },
        challenges: {
          one: 'performance తగ్గకుండా పెద్ద data volumes ను handle చేయడం.',
          two: 'partial లేదా invalid uploads కోసం transaction safety ను నిలబెట్టడం.',
          three: 'వేర్వేరు datasets కు process reusable గా ఉండేలా చూడడం.'
        }
      },
      financeReportGenerator: {
        title: 'ఫైనాన్స్ రిపోర్ట్ జనరేటర్',
        summary:
          'EPPlus తో Trial Balance మరియు Profit & Loss కోసం automated Excel reports రూపొందించి, manual reporting effort ను తగ్గించాను.',
        overview:
          'ఈ reporting system finance documents generation ను automate చేసి, manual spreadsheet preparation పై dependency తగ్గించడానికి నిర్మించబడింది. consistent formatting మరియు accurate calculations తో core business reports కోసం structured Excel outputs ను తయారు చేసింది.',
        role:
          'reporting logic రూపొందించాను, EPPlus ఉపయోగించి Excel outputs తయారు చేశాను, మరియు business reporting requirements కు అనుగుణంగా report content ను సర్దుబాటు చేశాను.',
        outcome:
          'ఈ ప్రాజెక్ట్ reporting efficiency ను మెరుగుపరచి, repetitive manual work ను తగ్గించి, అవసరమైనప్పుడు cleaner business-ready Excel documents ను అందించింది.',
        highlights: {
          one: 'Trial Balance మరియు Profit & Loss reports ను ఆటోమేటిక్‌గా రూపొందించింది.',
          two: 'structured Excel formatting మరియు reusable templates ను అమలు చేసింది.',
          three: 'finance teams కోసం manual report preparation time ను తగ్గించింది.',
          four: 'monthly reporting consistency మరియు repeatability ను మెరుగుపరిచింది.'
        },
        challenges: {
          one: 'proper grouping మరియు totals తో పెద్ద financial datasets ను handle చేయడం.',
          two: 'business users ఆశించిన output format కు సరిపోవడం.',
          three: 'report generation వేగంగా మరియు నమ్మకంగా ఉండేలా చూడడం.'
        }
      },
      farmerManagementSystem: {
        title: 'ఫార్మర్ మేనేజ్‌మెంట్ సిస్టమ్',
        summary:
          'operational workflows ను handle చేయడానికి ASP.NET Web Forms తో dynamic data entry మరియు record management screens అభివృద్ధి చేశాను.',
        overview:
          'ఈ system farmer-related workflows కోసం operational data entry, tracking మరియు record maintenance ను support చేసింది. guided forms, stored records మరియు efficient data updates ద్వారా daily operations ను సులభతరం చేయడం లక్ష్యం.',
        role:
          'data entry modules అభివృద్ధి చేశాను, backend storage integrate చేశాను, మరియు day-to-day business operations కోసం dynamic form behavior కు support ఇచ్చాను.',
        outcome:
          'చివరి system data entry ను మరింత సులభతరం చేసి, record visibility ను మెరుగుపరచి, business users కోసం smoother operational processes ను అందించింది.',
        highlights: {
          one: 'structured operational data entry కోసం dynamic forms రూపొందించాను.',
          two: 'record maintenance మరియు update workflows ను enabled చేశాను.',
          three: 'repetitive business data handling కోసం usability ను మెరుగుపరిచాను.',
          four: 'farmer records యొక్క organized storage మరియు retrieval కు support ఇచ్చాను.'
        },
        challenges: {
          one: 'frequent users కోసం forms సులభంగా ఉండేలా design చేయడం.',
          two: 'workflow కు భంగం కలగకుండా validation మరియు record updates ను manage చేయడం.',
          three: 'changing operational requirements కోసం system flexible గా ఉండేలా ఉంచడం.'
        }
      }
    }
  },
  hi: {
    nav: {
      brand: 'मणिकांत',
      home: 'होम',
      projects: 'प्रोजेक्ट्स',
      skills: 'स्किल्स',
      education: 'शिक्षा',
      contact: 'संपर्क',
      settings: 'सेटिंग्स',
      themeLabel: 'थीम'
    },
    footer: {
      copyright: '© 2026 मणिकांत'
    },
    settings: {
      title: 'पोर्टफोलियो सेटिंग्स',
      subtitle: 'बदलावों को तुरंत प्रिव्यू करें, फिर जो सही लगे उसे लागू करें।',
      previewBadge: 'प्रिव्यू मोड',
      close: 'सेटिंग्स बंद करें',
      themeSection: 'थीम्स',
      customSection: 'कस्टम रंग',
      languageSection: 'भाषा',
      layoutSection: 'लेआउट',
      primaryColor: 'प्राइमरी रंग',
      accentColor: 'एक्सेंट रंग',
      languageLabel: 'पोर्टफोलियो भाषा',
      shapeLabel: 'इंटरफेस आकार',
      spacingLabel: 'कंटेंट डेंसिटी',
      animationsLabel: 'मोशन इफेक्ट्स',
      animationsHelp: 'ट्रांजिशन, फ्लोटिंग इफेक्ट्स और होवर मोशन बंद करें।',
      rounded: 'राउंडेड',
      sharp: 'शार्प',
      compact: 'कॉम्पैक्ट',
      spacious: 'स्पेशियस',
      animationsOn: 'चालू',
      animationsOff: 'बंद',
      english: 'अंग्रेज़ी',
      telugu: 'तेलुगु',
      hindi: 'हिंदी',
      reset: 'डिफॉल्ट पर रीसेट',
      cancel: 'रद्द करें',
      apply: 'बदलाव लागू करें'
    },
    home: {
      eyebrow: '.NET फुल स्टैक अवसरों के लिए उपलब्ध',
      greeting: 'नमस्ते, मैं',
      role: '.NET फुल स्टैक डेवलपर',
      tagline: 'ASP.NET, Angular और SQL Server के साथ scalable applications बना रहा हूँ',
      viewProjects: 'प्रोजेक्ट्स देखें',
      viewSkills: 'स्किल्स देखें',
      education: 'शिक्षा',
      metricExperience: 'वर्षों का अनुभव',
      metricEnterprise: 'एंटरप्राइज ऐप्स',
      metricFrontend: 'मॉडर्न फ्रंटएंड्स',
      profileTag: 'प्रोफाइल',
      aboutTitle: 'मेरे बारे में',
      aboutBody:
        'ASP.NET, MVC, Angular और SQL Server का उपयोग करके enterprise applications विकसित करने का 2.7+ वर्षों का अनुभव। bulk data processing और dynamic reporting systems में दक्षता।',
      focusTitle: 'मेरा फोकस',
      focusBody:
        'साफ backend architecture, dynamic reporting systems, और business applications के लिए व्यावहारिक user experiences.',
      contactTag: 'संपर्क करें',
      contactTitle: 'संपर्क',
      email: 'ईमेल',
      phone: 'फोन'
    },
    projects: {
      eyebrow: 'केस स्टडीज़',
      title: 'मेरे',
      titleAccent: 'प्रोजेक्ट्स',
      subtitle: 'enterprise workflows, automation और reliable full stack development पर केंद्रित समाधान।',
      cta: 'पूरा विवरण देखें',
      back: 'प्रोजेक्ट्स पर वापस जाएँ',
      notFoundTag: 'नहीं मिला',
      notFoundTitle: 'प्रोजेक्ट विवरण उपलब्ध नहीं है',
      notFoundBody: 'मांगा गया प्रोजेक्ट पेज नहीं मिला।',
      overviewTag: 'ओवरव्यू',
      overviewTitle: 'प्रोजेक्ट ओवरव्यू',
      roleTitle: 'मेरी भूमिका',
      outcomeTitle: 'परिणाम',
      techTag: 'टेक स्टैक',
      techTitle: 'टेक्नोलॉजीज़',
      workTag: 'मुख्य कार्य',
      workTitle: 'हाइलाइट्स',
      challengeTag: 'चुनौतियाँ',
      challengeTitle: 'क्या सुलझाया गया'
    },
    skills: {
      eyebrow: 'टेक स्टैक',
      title: 'टेक्निकल',
      titleAccent: 'स्किल्स',
      subtitle: 'scalable applications बनाने के लिए मैं जिन tools और technologies का उपयोग करता हूँ उनका एक snapshot।',
      categories: {
        backend: 'बैकएंड',
        framework: 'फ्रेमवर्क',
        language: 'भाषा',
        frontend: 'फ्रंटएंड',
        database: 'डेटाबेस',
        markup: 'मार्कअप',
        styling: 'स्टाइलिंग',
        scripting: 'स्क्रिप्टिंग',
        ui: 'यूआई',
        pattern: 'पैटर्न',
        databaseLogic: 'डेटाबेस लॉजिक',
        reports: 'रिपोर्ट्स'
      }
    },
    education: {
      eyebrow: 'शैक्षणिक यात्रा',
      title: 'मेरी',
      titleAccent: 'शिक्षा',
      subtitle: 'मेरी software development journey की नींव रखने वाला शैक्षणिक आधार।',
      graduationTag: 'ग्रेजुएशन',
      graduationTitle: 'बैचलर्स डिग्री',
      graduationField: 'कंप्यूटर साइंस / संबंधित क्षेत्र',
      graduationCollege: 'कॉलेज का नाम',
      graduationYear: 'ग्रेजुएशन वर्ष',
      intermediateTag: 'इंटरमीडिएट',
      intermediateTitle: 'इंटरमीडिएट',
      intermediateCollege: 'बोर्ड / कॉलेज का नाम',
      intermediateYear: 'पूर्णता वर्ष',
      schoolingTag: 'स्कूलिंग',
      schoolingTitle: 'SSC',
      schoolingSchool: 'स्कूल का नाम',
      schoolingYear: 'पूर्णता वर्ष'
    },
    login: {
      badge: 'Angular पोर्टफोलियो एक्सेस',
      title: 'वापसी पर स्वागत है',
      subtitle: "मणिकांत के Angular portfolio experience में प्रवेश करने के लिए नीचे दिया गया demo login उपयोग करें।",
      demoEmail: 'डेमो ईमेल:',
      demoPassword: 'डेमो पासवर्ड:',
      email: 'ईमेल',
      emailPlaceholder: 'अपना ईमेल दर्ज करें',
      password: 'पासवर्ड',
      passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
      remember: 'मुझे याद रखें',
      forgot: 'भूल गए?',
      login: 'लॉगिन',
      noAccount: 'क्या आपका अकाउंट नहीं है?',
      register: 'रजिस्टर',
      forgotMessage: 'इस Angular demo में password reset कनेक्ट नहीं है। आगे बढ़ने के लिए demo password का उपयोग करें।',
      registerMessage: 'इस Angular version में registration केवल placeholder है। आगे बढ़ने के लिए demo account से login करें।',
      missingCredentials: 'ईमेल और पासवर्ड दोनों दर्ज करें।',
      invalidLogin: 'अमान्य login। ऊपर दिखाए गए demo credentials का उपयोग करें।',
      success: 'लॉगिन सफल रहा। पोर्टफोलियो पर रीडायरेक्ट किया जा रहा है...'
    },
    projectData: {
      categories: {
        dataEngineering: 'डेटा इंजीनियरिंग',
        reporting: 'रिपोर्टिंग',
        operations: 'ऑपरेशंस'
      },
      bulkDataTransferSystem: {
        title: 'बल्क डेटा ट्रांसफर सिस्टम',
        summary:
          'table-valued parameters और stored procedures का उपयोग करके बड़े data volumes को कुशलतापूर्वक process करने वाला high-performance migration flow तैयार किया।',
        overview:
          'यह प्रोजेक्ट source systems से SQL Server में बड़े business datasets को तेज़ी, सटीकता और कम manual work के साथ स्थानांतरित करने पर केंद्रित था। मुख्य लक्ष्य slow row-by-row inserts से बचना और enterprise data operations के लिए reliable bulk upload process बनाना था।',
        role:
          'backend processing flow डिज़ाइन किया, SQL operations को optimize किया, और enterprise usage के लिए end-to-end bulk import execution को support किया।',
        outcome:
          'इस समाधान ने तेज़ और अधिक स्थिर enterprise data migration प्रदान किया, manual effort घटाया और bulk uploads के लिए operational confidence बढ़ाया।',
        highlights: {
          one: 'table-valued parameter आधारित bulk insert workflows लागू किए।',
          two: 'पारंपरिक row-level inserts की तुलना में processing time कम किया।',
          three: 'बड़े datasets commit करने से पहले validation checks जोड़े।',
          four: 'दोहराए जाने वाले migration activities के लिए reliability बढ़ाई।'
        },
        challenges: {
          one: 'performance घटाए बिना बड़े data volumes को handle करना।',
          two: 'partial या invalid uploads के लिए transaction safety बनाए रखना।',
          three: 'यह सुनिश्चित करना कि process अलग-अलग datasets के लिए reusable हो।'
        }
      },
      financeReportGenerator: {
        title: 'फाइनेंस रिपोर्ट जनरेटर',
        summary:
          'EPPlus के साथ Trial Balance और Profit & Loss के लिए automated Excel reports बनाकर manual reporting effort घटाया।',
        overview:
          'यह reporting system finance document generation को automate करने और manual spreadsheet preparation पर निर्भरता कम करने के लिए बनाया गया था। इसने consistent formatting और accurate calculations के साथ core business reports के लिए structured Excel outputs तैयार किए।',
        role:
          'reporting logic तैयार किया, EPPlus का उपयोग करके Excel outputs generated किए, और report content को business reporting requirements के अनुरूप रखा।',
        outcome:
          'इस प्रोजेक्ट ने reporting efficiency बढ़ाई, repetitive manual work घटाया, और demand पर cleaner business-ready Excel documents उपलब्ध कराए।',
        highlights: {
          one: 'Trial Balance और Profit & Loss reports को automatically generate किया।',
          two: 'structured Excel formatting और reusable templates लागू किए।',
          three: 'finance teams के लिए manual report preparation time कम किया।',
          four: 'monthly reporting की consistency और repeatability में सुधार किया।'
        },
        challenges: {
          one: 'proper grouping और totals के साथ बड़े financial datasets को handle करना।',
          two: 'business users की अपेक्षाओं के अनुसार output format तैयार करना।',
          three: 'report generation को तेज़ और dependable बनाए रखना।'
        }
      },
      farmerManagementSystem: {
        title: 'फार्मर मैनेजमेंट सिस्टम',
        summary:
          'operational workflows को संभालने के लिए ASP.NET Web Forms के साथ dynamic data entry और record management screens विकसित किए।',
        overview:
          'यह system farmer-related workflows के लिए operational data entry, tracking और record maintenance को support करता था। guided forms, stored records और efficient data updates के माध्यम से daily operations को आसान बनाना इसका लक्ष्य था।',
        role:
          'data entry modules विकसित किए, backend storage integrate किया, और day-to-day business operations के लिए dynamic form behavior को support किया।',
        outcome:
          'अंतिम system ने data entry को अधिक manageable बनाया, record visibility में सुधार किया, और business users के लिए smoother operational processes को support किया।',
        highlights: {
          one: 'structured operational data entry के लिए dynamic forms बनाए।',
          two: 'record maintenance और update workflows को enabled किया।',
          three: 'repetitive business data handling के लिए usability में सुधार किया।',
          four: 'farmer records के organized storage और retrieval को support किया।'
        },
        challenges: {
          one: 'frequent users के लिए forms को सरल बनाए रखना।',
          two: 'workflow को बाधित किए बिना validation और record updates manage करना।',
          three: 'changing operational requirements के लिए system को flexible रखना।'
        }
      }
    }
  }
} as const;
