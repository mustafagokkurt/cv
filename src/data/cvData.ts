import {
  ArchitectureNode,
  CompanyExperience,
  LocalizedText,
  PersonalProject,
  SkillCategory,
  TrainingItem,
} from '../types/cv';

export const PROFILE = {
  name: 'MUSTAFA GÖKKURT',
  displayName: 'Mustafa Gökkurt',
  initials: 'MG',
  title: {
    tr: 'Senior Full Stack Software Engineer',
    en: 'Senior Full Stack Software Engineer',
  } as LocalizedText,
  headlineStack: 'Java 21 • Spring Boot • gRPC • React 18 • Angular • TypeScript',
  location: {
    tr: 'Kırıkkale / Uzaktan (Remote)',
    en: 'Kırıkkale, Turkey / Remote',
  } as LocalizedText,
  phone: '0 (505) 251 06 15',
  phoneHref: 'tel:+905052510615',
  email: 'mustafa.gokkurt1071@gmail.com',
  linkedinLabel: 'linkedin.com/in/mustafa-gökkurt-79774b6b',
  linkedinUrl: 'https://www.linkedin.com/in/mustafa-g%C3%B6kkurt-79774b6b',
  githubLabel: 'github.com/mustafagokkurt',
  githubUrl: 'https://github.com/mustafagokkurt',
  summary: {
    tr: "Kurumsal bankacılık ve finans teknolojileri alanında 12+ yıllık deneyime sahip Full Stack Yazılım Mühendisi. Legacy sistemlerin modernizasyonu (COBOL/Mainframe'den Java 21, Spring Boot ve gRPC tabanlı mikroservis mimarilerine geçiş), yüksek trafikli kurumsal internet bankacılığı uygulamaları ve modern React/Angular/TypeScript önyüz mimarileri konusunda uçtan uca geliştirme deneyimine sahiptir. GitHub Copilot, Cursor, MCP (Model Context Protocol) ve Dijital Worker gibi yapay zeka destekli geliştirme araçlarını aktif kullanarak teslimat hızı, temiz kod ve yüksek test kalitesi standartlarını benimser.",
    en: 'Full Stack Software Engineer with 12+ years of experience in enterprise banking and financial technologies. Proven end-to-end delivery across legacy modernization (migrating COBOL/Mainframe systems to Java 21, Spring Boot, and gRPC microservices), high-traffic corporate internet banking platforms, and modern React/Angular/TypeScript frontend architectures. Actively leverages AI-assisted engineering tools—including GitHub Copilot, Cursor, MCP (Model Context Protocol), and Dijital Worker—to drive delivery speed, clean code, and high test quality.',
  } as LocalizedText,
  metrics: [
    {
      value: '12+',
      label: { tr: 'Yıl Kurumsal Deneyim', en: 'Years Enterprise Exp.' },
      detail: { tr: 'Bankacılık, FinTech & Telekom', en: 'Banking, FinTech & Telecom' },
    },
    {
      value: '15+',
      label: { tr: 'gRPC Mikroservis Entegrasyonu', en: 'gRPC Microservice Integrations' },
      detail: { tr: 'Müşteri, Risk, Fiyatlama, Doküman', en: 'Customer, Risk, Pricing, Document' },
    },
    {
      value: '6',
      label: { tr: 'Büyük Kurumsal Platform', en: 'Major Enterprise Platforms' },
      detail: { tr: 'Garanti, TEB, İş Bankası, Turkcell, Aktifbank, Vakko', en: 'Garanti, TEB, Isbank, Turkcell, Aktifbank, Vakko' },
    },
    {
      value: 'AI + MCP',
      label: { tr: 'Otonom & AI Destekli Akış', en: 'AI-Assisted Engineering' },
      detail: { tr: 'Copilot, Cursor, Frontend MCP, Dijital Worker', en: 'Copilot, Cursor, Frontend MCP, Dijital Worker' },
    },
  ],
};

export const UI_COPY = {
  nav: {
    overview: { tr: 'Özet', en: 'Overview' },
    architecture: { tr: 'Mimari', en: 'Architecture' },
    skills: { tr: 'Yetkinlikler', en: 'Skills' },
    experience: { tr: 'Deneyim', en: 'Experience' },
    projects: { tr: 'Projeler & Eğitim', en: 'Projects & Edu' },
  },
  actions: {
    commandPalette: { tr: 'Hızlı Ara', en: 'Quick Jump' },
    printPdf: { tr: 'Yazdır / PDF', en: 'Print / PDF' },
    copyEmail: { tr: 'E-postayı Kopyala', en: 'Copy Email' },
    copied: { tr: 'Kopyalandı!', en: 'Copied!' },
    copyPhone: { tr: 'Telefonu Kopyala', en: 'Copy Phone' },
    clearFilter: { tr: 'Filtreyi Temizle', en: 'Clear Filter' },
    allFilter: { tr: 'Tümü', en: 'All' },
    expandAll: { tr: 'Tümünü Aç', en: 'Expand All' },
    collapseAll: { tr: 'Tümünü Daralt', en: 'Collapse All' },
    availableRemote: { tr: 'Uzaktan & Kurumsal Projeler', en: 'Remote & Enterprise Ready' },
  },
  sections: {
    architectureTitle: {
      tr: 'Flagship Mimari: Legacy COBOL → Modern Mikroservis & AI Akışı',
      en: 'Flagship Architecture: Legacy COBOL → Modern Microservices & AI Flow',
    },
    architectureSubtitle: {
      tr: 'Garanti Teknoloji Maaş Bankacılığı dönüşümündeki katmanlı mimariyi keşfetmek için bileşenlere tıklayın.',
      en: 'Click any architectural node to inspect layers, integrations, and AI workflows from the Garanti Teknoloji transformation.',
    },
    skillsTitle: {
      tr: 'Teknik Yetkinlik Matrisi',
      en: 'Technical Skill Matrix',
    },
    skillsSubtitle: {
      tr: 'Bir teknolojiye tıklayarak deneyim zaman çizelgesinde ilgili projeleri anında filtreleyin.',
      en: 'Click any technology badge to filter matching enterprise projects in the career timeline below.',
    },
    experienceTitle: {
      tr: 'Kariyer Zaman Çizelgesi & Projeler',
      en: 'Career Timeline & Enterprise Projects',
    },
    experienceSubtitle: {
      tr: '2013’ten günümüze bankacılık, finans ve telekomünikasyon sektörlerindeki uçtan uca teslimatlar.',
      en: 'End-to-end engineering deliveries across banking, fintech, retail, and telecom since 2013.',
    },
    projectsTitle: {
      tr: 'Seçilmiş Projeler, İleri Eğitimler & Akademik Geçmiş',
      en: 'Selected Projects, Advanced Trainings & Education',
    },
  },
};

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'ai-workflow',
    layer: { tr: 'AI & Otonom Geliştirme Katmanı', en: 'AI & Autonomous Engineering Layer' },
    title: 'Copilot • Cursor • Frontend MCP • Dijital Worker',
    subtitle: {
      tr: 'COBOL analizinden React ekran üretimine AI hızlandırma',
      en: 'AI acceleration from COBOL analysis to React UI generation',
    },
    description: {
      tr: 'Legacy COBOL kod tabanının analizi, iş kurallarının çıkarılması, dönüşüm geliştirme ve test üretiminde GitHub Copilot ve Cursor aktif olarak kullanıldı. Task bazlı otonom geliştirme akışlarında Dijital Worker; Figma tasarımlarının bileşenlere dönüştürülmesinde ise Figma-to-React eklentileri ve Frontend MCP araçları devreye alındı.',
      en: 'Used GitHub Copilot and Cursor for COBOL codebase analysis, business rule extraction, migration coding, and test generation. Employed Dijital Worker for autonomous task-based development flows, and Figma-to-React plugins + Frontend MCP tools to generate standards-compliant UI components.',
    },
    techStack: ['GitHub Copilot', 'Cursor AI', 'Frontend MCP', 'Figma-to-React', 'Dijital Worker'],
    metrics: {
      tr: 'Standartlara uygun hızlı UI & iş kuralı çıkarımı',
      en: 'High-velocity compliant UI & rule extraction',
    },
    column: 'left',
  },
  {
    id: 'frontend-layer',
    layer: { tr: 'Önyüz & Web Components Katmanı', en: 'Frontend & Web Components Layer' },
    title: 'React 18 • TypeScript • RTK Query • EFA',
    subtitle: {
      tr: 'Modüler kurumsal ekranlar & tip güvenli state yönetimi',
      en: 'Modular enterprise screens & type-safe state management',
    },
    description: {
      tr: 'Figma tasarımlarından Frontend MCP araçları ile üretilen React 18, TypeScript, Redux Toolkit (RTK Query) ve EFA Web Components tabanlı ekranlar geliştirildi. Vitest ve React Testing Library ile yüksek önyüz test kapsamı sağlandı.',
      en: 'Built React 18, TypeScript, Redux Toolkit (RTK Query), and EFA Web Components screens integrated with Figma-to-React and Frontend MCP tools. Verified with Vitest and React Testing Library.',
    },
    techStack: ['React 18', 'TypeScript', 'Redux Toolkit (RTK Query)', 'EFA Web Components', 'Vitest'],
    metrics: {
      tr: 'Vite + Vitest + SonarQube kalite kapısı',
      en: 'Vite + Vitest + SonarQube quality gate',
    },
    column: 'center',
  },
  {
    id: 'bff-business',
    layer: { tr: 'Channel/BFF (REST) & Business (gRPC)', en: 'Channel/BFF (REST) & Business (gRPC)' },
    title: 'Java 21 • Spring Boot (ARK) • gRPC / Protobuf',
    subtitle: {
      tr: 'Protokol yaşam döngüsü, promosyon & dijital onay servisleri',
      en: 'Protocol lifecycle, promotion plans & digital approval services',
    },
    description: {
      tr: 'Teklif, yenileme, revizyon, iptal ve fesih gibi maaş protokolü yaşam döngüsü adımları, promosyon ödeme planları, doküman üretimi ve dijital onay süreçleri için Business (gRPC/Protobuf) ve Channel/BFF (REST/OpenAPI) katmanlarında servisler geliştirildi.',
      en: 'Developed Business (gRPC/Protobuf) and Channel/BFF (REST/OpenAPI) services covering payroll protocol lifecycle (offer, renewal, revision, cancellation, termination), promotion payment plans, document generation, and digital approvals.',
    },
    techStack: ['Java 21', 'Spring Boot (ARK)', 'gRPC / Protobuf', 'REST / OpenAPI', 'JUnit 5', 'ArchUnit'],
    metrics: {
      tr: 'ArchUnit & JUnit 5 / Mockito ile mimari koruma',
      en: 'Architectural governance via ArchUnit & JUnit 5',
    },
    column: 'right',
  },
  {
    id: 'integration-mesh',
    layer: { tr: 'Kurumsal Entegrasyon & Veri Tutarlılığı', en: 'Enterprise Mesh & Data Consistency' },
    title: '15+ gRPC Mikroservis • Mainframe Host Adapter',
    subtitle: {
      tr: 'Legacy COBOL senkronizasyonu & kurumsal servis ağı',
      en: 'Legacy COBOL synchronization & enterprise service mesh',
    },
    description: {
      tr: 'Geçiş sürecinde veri tutarlılığını korumak için Mainframe Host Adapter senkronizasyon entegrasyonları kuruldu. Müşteri, Risk, Fiyatlama, Doküman ve Yetkilendirme dahil 15’ten fazla kurumsal gRPC mikroservisiyle uçtan uca entegrasyon sağlandı.',
      en: 'Implemented Mainframe Host Adapter synchronization integrations to preserve data consistency during the migration period, alongside 15+ enterprise gRPC microservice integrations (Customer, Risk, Pricing, Document, Authorization).',
    },
    techStack: ['Mainframe Host Adapter', 'COBOL Sync', '15+ gRPC Services', 'Oracle DB', 'SonarQube'],
    metrics: {
      tr: 'Kesintisiz hibrit Mainframe ↔ Mikroservis geçişi',
      en: 'Zero-disruption hybrid Mainframe ↔ Microservice transition',
    },
    column: 'bottom',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: { tr: 'Backend & Mimari', en: 'Backend & Architecture' },
    iconName: 'server',
    skills: [
      'Java (8–21)',
      'Spring Boot',
      'Spring MVC',
      'Spring Data',
      'gRPC',
      'Protocol Buffers (Protobuf)',
      'REST / OpenAPI',
      'Mikroservis Mimarisi',
      'C#',
      'WCF',
      'SOAP',
    ],
  },
  {
    id: 'frontend',
    title: { tr: 'Frontend', en: 'Frontend' },
    iconName: 'layout',
    skills: [
      'React 18',
      'Angular 4+',
      'TypeScript',
      'Redux Toolkit (RTK Query)',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SCSS Modules',
      'Vite',
      'Web Components',
    ],
  },
  {
    id: 'ai',
    title: { tr: 'AI-Assisted Development & Araçlar', en: 'AI-Assisted Development & Tools' },
    iconName: 'sparkles',
    skills: [
      'GitHub Copilot',
      'Cursor AI',
      'Frontend MCP (Model Context Protocol)',
      'Figma-to-React Eklentileri',
      'Dijital Worker Otomasyonu',
    ],
  },
  {
    id: 'database',
    title: { tr: 'Veritabanı & Entegrasyon', en: 'Database & Integration' },
    iconName: 'database',
    skills: [
      'Oracle DB',
      'PL/SQL',
      'MongoDB',
      'Mainframe Host Adapter',
      'Hibernate',
      'MyBatis',
    ],
  },
  {
    id: 'testing',
    title: { tr: 'Test, Kalite & DevOps', en: 'Testing, Quality & DevOps' },
    iconName: 'shield',
    skills: [
      'JUnit 5',
      'Mockito',
      'ArchUnit',
      'Vitest',
      'React Testing Library',
      'SonarQube',
      'ESLint',
      'Git',
      'Maven',
      'JIRA',
      'Azure TFS',
      'XLRelease',
    ],
  },
];

export const QUICK_FILTER_TAGS = [
  'Java',
  'Spring Boot',
  'gRPC',
  'React',
  'TypeScript',
  'AI / MCP',
  'Angular / C#',
  'Oracle / PL/SQL',
];

export const EXPERIENCES: CompanyExperience[] = [
  {
    id: 'obss-current',
    company: 'OBSS',
    role: {
      tr: 'Java | React Full Stack Yazılım Uzmanı',
      en: 'Java | React Full Stack Software Specialist',
    },
    period: { tr: 'Kasım 2022 – Günümüz', en: 'Nov 2022 – Present' },
    location: { tr: 'Kırıkkale (Uzaktan)', en: 'Kırıkkale (Remote)' },
    badge: { tr: 'Güncel Pozisyon', en: 'Current Role' },
    projects: [
      {
        id: 'garanti-teknoloji',
        client: 'Garanti Teknoloji — Maaş Bankacılığı Çözümleri',
        period: { tr: 'Eylül 2025 – Günümüz', en: 'Sep 2025 – Present' },
        domain: {
          tr: 'Legacy COBOL → Java 21 Mikroservis & React 18 Dönüşümü',
          en: 'Legacy COBOL → Java 21 Microservices & React 18 Modernization',
        },
        summary: {
          tr: 'COBOL tabanlı Maaş Protokolü Yönetim Sisteminin Java 21, Spring Boot (ARK Framework), gRPC/Protobuf, REST (OpenAPI) ve React 18 / TypeScript ile modern mikroservis mimarisine uçtan uca dönüşümü.',
          en: 'End-to-end modernization of the legacy COBOL Payroll Protocol Management System into a Java 21, Spring Boot (ARK Framework), gRPC/Protobuf, REST (OpenAPI), and React 18 / TypeScript microservice architecture.',
        },
        highlights: {
          tr: [
            'Legacy COBOL tabanlı Maaş Protokolü Yönetim Sisteminin Java 21, Spring Boot (ARK Framework), gRPC/Protobuf, REST (OpenAPI) ve React 18 / TypeScript ile modern mikroservis mimarisine dönüştürülmesinde uçtan uca geliştirme yaptı.',
            'COBOL kod analizi, iş kurallarının çıkarılması, dönüşüm geliştirme ve test süreçlerinde GitHub Copilot ve Cursor yapay zeka modellerini; task bazlı otonom geliştirme akışlarında ise Dijital Worker yapay zeka çözümlerini aktif olarak kullandı.',
            'Protokol yaşam döngüsü (teklif, yenileme, revizyon, iptal, fesih), promosyon ödeme planları, doküman üretimi ve dijital onay süreçleri için Business (gRPC) ve Channel/BFF (REST) katmanlarında servisler geliştirdi.',
            "Geçiş sürecinde veri tutarlılığı için Mainframe senkronizasyon (Host Adapter) entegrasyonlarını ve 15'ten fazla kurumsal gRPC mikroservisiyle (Müşteri, Risk, Fiyatlama, Doküman, Yetkilendirme) entegrasyonları hayata geçirdi.",
            'Figma tasarımlarını Figma-to-React eklentileri ve Frontend MCP (Model Context Protocol) araçlarıyla entegre ederek React 18, TypeScript, Redux Toolkit (RTK Query) ve EFA Web Components tabanlı ekranları hızlı ve standartlara uygun şekilde geliştirdi; JUnit 5, Mockito, ArchUnit, Vitest ve SonarQube ile yüksek test kapsamı sağladı.',
          ],
          en: [
            'Delivered end-to-end modernization of the legacy COBOL Payroll Protocol Management System using Java 21, Spring Boot (ARK Framework), gRPC/Protobuf, REST (OpenAPI), and React 18 / TypeScript.',
            'Actively used GitHub Copilot and Cursor for COBOL code analysis, business rule extraction, transformation coding, and testing; leveraged Dijital Worker AI solutions for task-based autonomous development flows.',
            'Built Business (gRPC) and Channel/BFF (REST) layer services for protocol lifecycle (offer, renewal, revision, cancellation, termination), promotion payment plans, document generation, and digital approvals.',
            'Implemented Mainframe synchronization (Host Adapter) integrations for data consistency during transition and integrated with 15+ enterprise gRPC microservices (Customer, Risk, Pricing, Document, Authorization).',
            'Integrated Figma designs via Figma-to-React plugins and Frontend MCP tools to build React 18, TypeScript, Redux Toolkit (RTK Query), and EFA Web Components screens; achieved high test coverage with JUnit 5, Mockito, ArchUnit, Vitest, and SonarQube.',
          ],
        },
        tags: [
          'Java (8–21)',
          'Spring Boot',
          'gRPC',
          'Protocol Buffers (Protobuf)',
          'REST / OpenAPI',
          'Mikroservis Mimarisi',
          'React 18',
          'TypeScript',
          'Redux Toolkit (RTK Query)',
          'Web Components',
          'GitHub Copilot',
          'Cursor AI',
          'Frontend MCP (Model Context Protocol)',
          'Figma-to-React Eklentileri',
          'Dijital Worker Otomasyonu',
          'Mainframe Host Adapter',
          'JUnit 5',
          'Mockito',
          'ArchUnit',
          'Vitest',
          'SonarQube',
        ],
      },
      {
        id: 'teb-kurumsal',
        client: 'TEB Genel Müdürlük — Kurumsal İnternet Bankacılığı',
        period: { tr: 'Kasım 2022 – Eylül 2025', en: 'Nov 2022 – Sep 2025' },
        domain: {
          tr: 'Yeni Nesil Kurumsal İnternet Bankacılığı & Açık Bankacılık',
          en: 'Next-Gen Corporate Internet Banking & Open Banking',
        },
        summary: {
          tr: 'Yeni nesil Kurumsal İnternet Bankacılığı platformunun sıfırdan geliştirilmesi, BKM YÖS Açık Bankacılık ve kamu entegrasyonları.',
          en: 'Greenfield development of the next-generation Corporate Internet Banking platform, BKM YÖS Open Banking, and government integrations.',
        },
        highlights: {
          tr: [
            'Yeni nesil Kurumsal İnternet Bankacılığı platformunun Java EE, ReactJS, TypeScript, Redux ve Oracle PL/SQL teknolojileriyle sıfırdan geliştirilmesinde backend ve frontend sorumluluğu üstlendi.',
            'BKM YÖS (Açık Bankacılık) ödeme emri başlatma ve hesap bilgisi servisleri, e-Devlet ve Ek MTV entegrasyonlarını geliştirdi.',
            'Spot/rotatif kredi kullandırım, kredi listeleme, para transferi, güvenlik ayarları (alıcı kısıtlama, anında bildirim talimatları) ve kampanya yönetimi modüllerini uçtan uca teslim etti.',
            'Mevcut canlı Kurumsal İnternet Bankacılığı (Java, Struts, JSP, Oracle) uygulamasında kritik bakım ve iyileştirme süreçlerini yürüttü.',
          ],
          en: [
            'Owned both backend and frontend development for the greenfield Corporate Internet Banking platform using Java EE, ReactJS, TypeScript, Redux, and Oracle PL/SQL.',
            'Developed BKM YÖS (Open Banking) payment initiation and account information services, along with e-Devlet and Additional Motor Vehicle Tax (Ek MTV) integrations.',
            'Delivered end-to-end modules for spot/revolving loan disbursement, credit listing, money transfers, security settings (recipient restriction, instant notification instructions), and campaign management.',
            'Executed critical maintenance and enhancements on the live Corporate Internet Banking system (Java, Struts, JSP, Oracle).',
          ],
        },
        tags: [
          'Java (8–21)',
          'React 18',
          'TypeScript',
          'Redux Toolkit (RTK Query)',
          'Oracle DB',
          'PL/SQL',
          'REST / OpenAPI',
          'SOAP',
        ],
      },
    ],
  },
  {
    id: 'softtech',
    company: 'SOFTTECH',
    role: {
      tr: 'C# | Angular Full Stack Yazılım Uzmanı',
      en: 'C# | Angular Full Stack Software Specialist',
    },
    period: { tr: 'Ağustos 2017 – Ağustos 2022', en: 'Aug 2017 – Aug 2022' },
    location: { tr: 'Ankara', en: 'Ankara' },
    badge: { tr: '5 Yıl Deneyim', en: '5 Years' },
    projects: [
      {
        id: 'isbank-izci',
        client: 'İş Bankası — Kredi İzleme ve Takip Direktörlüğü (İZCİ Platformu)',
        period: { tr: 'Ağustos 2017 – Ağustos 2022', en: 'Aug 2017 – Aug 2022' },
        domain: {
          tr: 'Yasal Takip & Alacak Yönetim Platformu',
          en: 'Legal Follow-Up & Receivables Management Platform',
        },
        summary: {
          tr: 'Banka avukatları ve sözleşmeli hukuk birimleri tarafından kullanılan kurumsal yasal takip uygulamasının full stack geliştirilmesi.',
          en: 'Full stack engineering of the enterprise legal follow-up and receivables platform used by bank attorneys and contracted legal units.',
        },
        highlights: {
          tr: [
            'Banka avukatları ve sözleşmeli hukuk birimleri tarafından kullanılan yasal takip ve alacak yönetim uygulamasının (C#, WCF, Angular 4+, TypeScript, MongoDB) geliştirilmesinde görev aldı.',
            'İcra takip, masraf/tahsilat yönetimi, vekalet ücreti hesaplama, avans kullandırma, kıymet takdiri, satışa iştirak ve avukatlara otomatik dosya atama modüllerini geliştirdi.',
          ],
          en: [
            'Developed the legal follow-up and receivables management application (C#, WCF, Angular 4+, TypeScript, MongoDB) used by bank attorneys and contracted legal offices.',
            'Built execution tracking, expense/collection management, attorney fee calculation, advance disbursement, asset appraisal, auction participation, and automated attorney case-assignment modules.',
          ],
        },
        tags: ['C#', 'WCF', 'Angular 4+', 'TypeScript', 'MongoDB', 'Azure TFS', 'SOAP'],
      },
    ],
  },
  {
    id: 'obss-2016',
    company: 'OBSS',
    role: {
      tr: 'Java | PL/SQL Yazılım Uzmanı',
      en: 'Java | PL/SQL Software Specialist',
    },
    period: { tr: 'Mayıs 2016 – Ağustos 2017', en: 'May 2016 – Aug 2017' },
    location: { tr: 'İstanbul', en: 'Istanbul' },
    badge: { tr: 'Finans & Perakende', en: 'Banking & Retail' },
    projects: [
      {
        id: 'teb-cari',
        client: 'TEB Genel Müdürlük — Cari Yazılım Ekibi',
        period: { tr: 'Mart 2017 – Ağustos 2017', en: 'Mar 2017 – Aug 2017' },
        domain: { tr: 'Oracle Forms & PL/SQL Kurumsal Geliştirmeler', en: 'Oracle Forms & PL/SQL Enterprise Modules' },
        summary: {
          tr: 'Cari yazılım geliştirme ekibinde Oracle Forms ve PL/SQL tabanlı kurumsal bankacılık geliştirmeleri.',
          en: 'Delivered Oracle Forms and PL/SQL enterprise banking enhancements in the current accounts team.',
        },
        highlights: {
          tr: ['Cari yazılım geliştirme ekibinde Oracle Forms ve PL/SQL tabanlı kurumsal geliştirmeler yaptı.'],
          en: ['Implemented Oracle Forms and PL/SQL enterprise enhancements within the current accounts development team.'],
        },
        tags: ['Oracle DB', 'PL/SQL'],
      },
      {
        id: 'vakko-pos',
        client: 'Vakko — Mağaza Kasa Modülü',
        period: { tr: 'Şubat 2017 – Mart 2017', en: 'Feb 2017 – Mar 2017' },
        domain: { tr: 'Perakende Operasyonel Sistemler', en: 'Retail POS Operations' },
        summary: {
          tr: 'Mağaza kasa modülünde Java, MyBatis, PL/SQL ve Kendo UI ile operasyonel taleplerin geliştirilmesi.',
          en: 'Developed operational enhancements for the store POS module using Java, MyBatis, PL/SQL, and Kendo UI.',
        },
        highlights: {
          tr: ['Mağaza kasa modülünde Java, MyBatis, PL/SQL ve Kendo UI kullanarak operasyonel talepleri geliştirdi.'],
          en: ['Delivered operational store POS requests utilizing Java, MyBatis, PL/SQL, and Kendo UI.'],
        },
        tags: ['Java (8–21)', 'MyBatis', 'PL/SQL', 'Oracle DB', 'JavaScript (ES6+)'],
      },
      {
        id: 'aktifbank-kredi',
        client: 'Aktifbank Genel Müdürlük — Bireysel Krediler Modülü',
        period: { tr: 'Mayıs 2016 – Kasım 2016', en: 'May 2016 – Nov 2016' },
        domain: { tr: 'Bireysel Krediler & Raporlama', en: 'Consumer Loans & Reporting' },
        summary: {
          tr: 'Bireysel krediler modülünde Java, Hibernate, PL/SQL ve Jasper Reports ile ekran ve raporlama geliştirmeleri.',
          en: 'Built consumer loan screens and reports with Java, Hibernate, PL/SQL, and Jasper Reports.',
        },
        highlights: {
          tr: ['Bireysel krediler modülünde Java, Hibernate, PL/SQL ve Jasper Reports ile ekran ve raporlama geliştirmeleri gerçekleştirdi.'],
          en: ['Implemented screens and reporting features in the consumer loans module using Java, Hibernate, PL/SQL, and Jasper Reports.'],
        },
        tags: ['Java (8–21)', 'Hibernate', 'PL/SQL', 'Oracle DB'],
      },
    ],
  },
  {
    id: 'experteam',
    company: 'Experteam Consulting',
    role: {
      tr: 'Oracle Yazılım Uzmanı',
      en: 'Oracle Software Specialist',
    },
    period: { tr: 'Temmuz 2013 – Temmuz 2015', en: 'Jul 2013 – Jul 2015' },
    location: { tr: 'İstanbul', en: 'Istanbul' },
    badge: { tr: 'ERP & Telekom', en: 'ERP & Telecom' },
    projects: [
      {
        id: 'turkcell-erp',
        client: 'Turkcell — E-Business Suite ERP Lojistik Modülü',
        period: { tr: 'Temmuz 2013 – Temmuz 2015', en: 'Jul 2013 – Jul 2015' },
        domain: { tr: 'Oracle EBS ERP Lojistik & Multi-Org Geçişi', en: 'Oracle EBS ERP Logistics & Multi-Org Migration' },
        summary: {
          tr: 'Turkcell ERP lojistik süreçleri, grup şirketlerinin multi-org entegrasyonu ve Kıbrıs Turkcell SIM-kart satış ekranları.',
          en: 'Turkcell ERP logistics customization, group company multi-org migration, and KKTCell SIM-card sales screens.',
        },
        highlights: {
          tr: [
            'Oracle OAF, Forms, Reports, PL/SQL ve Workflow kullanarak ERP lojistik süreçlerinde geliştirmeler yaptı.',
            'Secret & KKTcell Projeleri: Yeni grup şirketlerinin sisteme entegrasyonu için ekranların multi-org yapısına geçirilmesini ve Kıbrıs Turkcell SIM-kart satış ekranlarının geliştirilmesini tamamladı.',
          ],
          en: [
            'Developed ERP logistics workflows using Oracle OAF, Forms, Reports, PL/SQL, and Workflow.',
            'Secret & KKTCell Projects: Migrated screens to a multi-org architecture for new group company integrations and built KKTCell SIM-card sales screens.',
          ],
        },
        tags: ['Oracle DB', 'PL/SQL', 'Java (8–21)'],
      },
    ],
  },
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: 'hard-retro',
    name: 'Hard Retro',
    url: 'https://mustafagokkurt.com',
    subtitle: {
      tr: 'mustafagokkurt.com • Gerçek Zamanlı Agile Retrospektif Uygulaması',
      en: 'mustafagokkurt.com • Real-Time Agile Retrospective App',
    },
    description: {
      tr: 'Çevik (Agile) ekipler için React, PrimeReact ve Firestore kullanılarak geliştirilmiş gerçek zamanlı retrospektif uygulaması.',
      en: 'Real-time retrospective web application built for Agile teams using React, PrimeReact, and Cloud Firestore.',
    },
    tags: ['React', 'PrimeReact', 'Firestore', 'Real-Time Sync'],
  },
];

export const TRAININGS: TrainingItem[] = [
  {
    id: 'microservices',
    title: 'Microservices Architecture',
    topics: ['Clean Architecture', 'DDD', 'SAGA Pattern', 'Outbox & Kafka'],
    category: 'Architecture',
  },
  {
    id: 'reactive',
    title: 'Reactive Microservices',
    topics: ['Spring WebFlux', 'Non-blocking I/O', 'Reactive Streams'],
    category: 'Backend',
  },
  {
    id: 'concurrency',
    title: 'Java Multithreading & Concurrency',
    topics: ['Thread Pools', 'CompletableFuture', 'Locks & Synchronization'],
    category: 'Core Java',
  },
  {
    id: 'react-tdd',
    title: 'React Test-Driven Development',
    topics: ['React TDD', 'Vitest', 'React Testing Library'],
    category: 'Frontend',
  },
];

export const EDUCATION = {
  university: 'Anadolu Üniversitesi',
  degree: {
    tr: 'Bilgisayar Mühendisliği (%100 İngilizce), Lisans',
    en: 'B.Sc. in Computer Engineering (100% English)',
  } as LocalizedText,
  period: '2008 – 2013',
  language: {
    title: { tr: 'İngilizce', en: 'English' },
    level: {
      tr: 'Profesyonel Çalışma Yetkinliği (Okuma/Yazma: İyi, Konuşma: Orta)',
      en: 'Professional Working Proficiency (Reading/Writing: Good, Speaking: Intermediate)',
    },
  },
};

export function matchesSkillFilter(tags: string[], activeFilter: string | null): boolean {
  if (!activeFilter) return true;
  const f = activeFilter.toLowerCase();

  // Map quick-filter pills to matching skill keywords
  const filterAliases: Record<string, string[]> = {
    java: ['java', 'spring', 'hibernate', 'mybatis', 'junit', 'mockito', 'archunit'],
    'spring boot': ['spring boot', 'grpc', 'protobuf', 'rest / openapi'],
    grpc: ['grpc', 'protobuf', 'mikroservis'],
    react: ['react', 'redux', 'web components', 'vitest', 'figma'],
    typescript: ['typescript', 'react', 'angular'],
    'ai / mcp': ['copilot', 'cursor', 'mcp', 'figma', 'dijital worker'],
    'angular / c#': ['angular', 'c#', 'wcf', 'mongodb'],
    'oracle / pl/sql': ['oracle', 'pl/sql', 'hibernate', 'mybatis'],
  };

  const needles = filterAliases[f] ?? [f];
  return tags.some((tag) => {
    const t = tag.toLowerCase();
    return needles.some((needle) => t.includes(needle) || needle.includes(t));
  });
}
