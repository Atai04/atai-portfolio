import type { Language } from "./translations";

export type Chapter = {
  numeral: string;
  label: string;
  headline: string;
  body: string;
};

export type CinematicContent = {
  scrollHint: string;
  buildLabel: string;
  intro: Chapter;
  machined: Chapter;
  wired: Chapter;
  thinks: Chapter;
  finale: {
    numeral: string;
    label: string;
    lines: [string, string, string];
    body: string;
  };
  stats: { value: number; suffix?: string; label: string }[];
  parts: {
    camera: string;
    stepper: string;
    servo: string;
    hall: string;
    hopper: string;
    bins: [string, string, string, string];
  };
  hud: {
    classification: string;
    request: string;
  };
  about: {
    numeral: string;
    label: string;
    headline: string;
    paragraphs: [string, string];
    pillars: { title: string; detail: string }[];
    facts: {
      baseLabel: string;
      baseValue: string;
      educationLabel: string;
      educationValue: string;
      focusLabel: string;
      focusValue: string;
      languagesLabel: string;
      statusLabel: string;
      statusValue: string;
    };
  };
  sapargo: {
    numeral: string;
    label: string;
    eyebrow: string;
    headline: string;
    lead: string;
    stats: { value: number; suffix?: string; label: string }[];
    features: { title: string; text: string }[];
    live: string;
    code: string;
    role: string;
  };
  more: { numeral: string; label: string; headline: string };
  toolkit: { numeral: string; label: string; headline: string };
  record: { numeral: string; label: string; headline: string };
  contact: {
    numeral: string;
    label: string;
    lines: [string, string];
  };
};

export const cinematic: Record<Language, CinematicContent> = {
  en: {
    scrollHint: "Scroll to build",
    buildLabel: "BUILD",
    intro: {
      numeral: "I",
      label: "Raw parts",
      headline: "Every project starts as raw parts.",
      body: "Junior Python & AI Developer from İzmir. Keep scrolling and watch my capstone project assemble itself — part by part, wire by wire.",
    },
    machined: {
      numeral: "II",
      label: "Machined, not moulded",
      headline: "Hardware first. Every part placed with intent.",
      body: "ESP32-CAM, NEMA 17 stepper, servo and a Hall-effect sensor — the AI-Powered Smart Waste Sorter, my capstone at Dokuz Eylül University.",
    },
    wired: {
      numeral: "III",
      label: "Wired & flashed",
      headline: "Wired by hand. Flashed in C++.",
      body: "Firmware drives the camera, the stepper, the servo and the Hall-sensor homing routine — then waits for the first object.",
    },
    thinks: {
      numeral: "IV",
      label: "Sees. Thinks. Sorts.",
      headline: "The camera sees. Claude decides.",
      body: "A frame goes to the Claude API and comes back as plastic, paper, metal or other. The disc turns, the lid opens, the item lands in the right bin.",
    },
    finale: {
      numeral: "V",
      label: "Power on",
      lines: ["Build it.", "Ship it.", "Then make it smarter."],
      body: "From embedded hardware to full-stack production apps — this is how I work.",
    },
    stats: [
      { value: 4, label: "Waste categories" },
      { value: 2, label: "Motors — stepper + servo" },
      { value: 1, label: "Camera, one API call" },
    ],
    parts: {
      camera: "ESP32-CAM",
      stepper: "NEMA 17",
      servo: "SERVO",
      hall: "HALL SENSOR",
      hopper: "HOPPER",
      bins: ["PLASTIC", "PAPER", "METAL", "OTHER"],
    },
    hud: {
      classification: "classification",
      request: "POST /v1/messages",
    },
    about: {
      numeral: "VI",
      label: "Who I am",
      headline: "Engineer at the intersection of AI, web & hardware.",
      paragraphs: [
        "I'm Atai Beisheev — a Computer Technology graduate from Dokuz Eylül University based in İzmir, Turkey. I like taking ideas from raw components or a blank repo all the way to something people can actually use.",
        "My work spans Python backend & LLM/Claude API agents, production full-stack TypeScript apps (Next.js, React Native, Supabase), and embedded hardware with ESP32-CAM, sensors and motor control. I'm open to junior roles and freelance projects — remote, hybrid or on-site.",
      ],
      pillars: [
        { title: "Python & AI Agents", detail: "Claude / Anthropic API, tool-use workflows, chatbots and automated pipelines." },
        { title: "Full-Stack Web & Mobile", detail: "TypeScript, Next.js 15, React Native (Expo), Supabase PostgreSQL & RLS." },
        { title: "Embedded & Automation", detail: "C++, ESP32-CAM, stepper/servo control and sensor-driven hardware." },
      ],
      facts: {
        baseLabel: "Base",
        baseValue: "İzmir, Turkey · Remote / Hybrid / On-site",
        educationLabel: "Education",
        educationValue: "Dokuz Eylül University · Computer Technology",
        focusLabel: "Current focus",
        focusValue: "Python Backend · AI/LLM Integration · Full-Stack",
        languagesLabel: "Languages",
        statusLabel: "Availability",
        statusValue: "Open to Junior & Freelance Roles",
      },
    },
    sapargo: {
      numeral: "VII",
      label: "Shipped to production",
      eyebrow: "Flagship project · Live",
      headline: "SaparGo. A tourism super app for Kyrgyzstan & Central Asia.",
      lead: "A production full-stack travel platform that solves real logistics for travellers: signal-free mountain navigation, official border permits, shared 4x4 seat splitting, verified yurt camps and an AI trip planner — on web, admin and iOS/Android from one TypeScript monorepo.",
      stats: [
        { value: 6, label: "Languages incl. Arabic RTL" },
        { value: 152, label: "SSG / SSR routes" },
        { value: 3, label: "Apps — web, admin, mobile" },
        { value: 19, label: "Automated unit tests" },
      ],
      features: [
        {
          title: "Monorepo architecture",
          text: "pnpm + Turborepo sharing domain logic, Zod schemas and 6-language i18n across Next.js 15 and Expo React Native.",
        },
        {
          title: "Secure backend",
          text: "Supabase PostgreSQL with Row-Level Security, role-gated admin console, encrypted passport storage and SQL RPCs.",
        },
        {
          title: "Payments & webhooks",
          text: "Provider-agnostic payment adapter (Strategy Pattern) with verified FreedomPay KG and Stripe webhooks.",
        },
        {
          title: "Live integrations",
          text: "Google OAuth 2.0 (PKCE), passwordless OTP, a bilingual Telegram supplier bot, Leaflet / 2GIS maps and an AI trip planner.",
        },
      ],
      live: "Open live app",
      code: "Source on GitHub",
      role: "Solo full-stack build · 2026",
    },
    more: { numeral: "VIII", label: "More builds", headline: "AI agents, chatbots and hardware." },
    toolkit: { numeral: "IX", label: "Toolkit", headline: "What I build with." },
    record: { numeral: "X", label: "Track record", headline: "Experience & education." },
    contact: {
      numeral: "XI",
      label: "Contact",
      lines: ["Let's build", "the next one."],
    },
  },
  tr: {
    scrollHint: "İnşa etmek için kaydır",
    buildLabel: "MONTAJ",
    intro: {
      numeral: "I",
      label: "Ham parçalar",
      headline: "Her proje ham parçalarla başlar.",
      body: "İzmir'de Junior Python & Yapay Zekâ Geliştiricisiyim. Kaydırmaya devam edin; bitirme projem parça parça, kablo kablo kendini inşa etsin.",
    },
    machined: {
      numeral: "II",
      label: "Kalıptan değil, emekten",
      headline: "Önce donanım. Her parça bilinçle yerleştirildi.",
      body: "ESP32-CAM, NEMA 17 step motor, servo ve Hall-effect sensörü — Dokuz Eylül Üniversitesi'ndeki bitirme projem: Yapay Zekâ Destekli Akıllı Atık Ayrıştırma Sistemi.",
    },
    wired: {
      numeral: "III",
      label: "Kablolandı & yüklendi",
      headline: "Elle kablolandı. C++ ile programlandı.",
      body: "Firmware kamerayı, step motoru, servoyu ve Hall sensörlü sıfırlama rutinini yönetir — sonra ilk nesneyi bekler.",
    },
    thinks: {
      numeral: "IV",
      label: "Görür. Düşünür. Ayırır.",
      headline: "Kamera görür. Claude karar verir.",
      body: "Kare Claude API'ye gider; plastik, kâğıt, metal ya da diğer olarak döner. Disk döner, kapak açılır, atık doğru kutuya düşer.",
    },
    finale: {
      numeral: "V",
      label: "Güç verildi",
      lines: ["İnşa et.", "Yayınla.", "Sonra daha akıllı yap."],
      body: "Gömülü donanımdan full-stack canlı uygulamalara — böyle çalışıyorum.",
    },
    stats: [
      { value: 4, label: "Atık kategorisi" },
      { value: 2, label: "Motor — step + servo" },
      { value: 1, label: "Kamera, tek API çağrısı" },
    ],
    parts: {
      camera: "ESP32-CAM",
      stepper: "NEMA 17",
      servo: "SERVO",
      hall: "HALL SENSÖRÜ",
      hopper: "HAZNE",
      bins: ["PLASTİK", "KÂĞIT", "METAL", "DİĞER"],
    },
    hud: {
      classification: "sınıflandırma",
      request: "POST /v1/messages",
    },
    about: {
      numeral: "VI",
      label: "Ben kimim",
      headline: "Yapay zekâ, web ve donanımın kesişiminde geliştirici.",
      paragraphs: [
        "Ben Atai Beisheev — İzmir'de yaşayan Dokuz Eylül Üniversitesi Bilgisayar Teknolojisi mezunuyum. Fikirleri ham parçalardan veya boş bir repodan alıp gerçekten çalışan ürünlere dönüştürmeyi seviyorum.",
        "Çalışmalarım Python backend ve LLM/Claude API ajanlarından canlıda çalışan full-stack TypeScript uygulamalarına (Next.js, React Native, Supabase) ve ESP32-CAM, sensör ve motor kontrollü gömülü sistemlere uzanıyor. Uzaktan, hibrit veya yerinde junior rollere ve freelance projelere açığım.",
      ],
      pillars: [
        { title: "Python & AI Ajanları", detail: "Claude / Anthropic API, araç kullanımı (tool use), sohbet botları ve otomasyon." },
        { title: "Full-Stack Web & Mobil", detail: "TypeScript, Next.js 15, React Native (Expo), Supabase PostgreSQL & RLS." },
        { title: "Gömülü & Otomasyon", detail: "C++, ESP32-CAM, step/servo motor kontrolü ve sensör tabanlı donanım." },
      ],
      facts: {
        baseLabel: "Konum",
        baseValue: "İzmir, Türkiye · Uzaktan / Hibrit / Ofis",
        educationLabel: "Eğitim",
        educationValue: "Dokuz Eylül Üniversitesi · Bilgisayar Teknolojisi",
        focusLabel: "Odak alanları",
        focusValue: "Python Backend · AI/LLM Entegrasyonu · Full-Stack",
        languagesLabel: "Diller",
        statusLabel: "Durum",
        statusValue: "Junior & Freelance Fırsatlara Açık",
      },
    },
    sapargo: {
      numeral: "VII",
      label: "Canlıya alındı",
      eyebrow: "Amiral gemisi proje · Canlı",
      headline: "SaparGo. Kırgızistan & Orta Asya için turizm süper uygulaması.",
      lead: "Gezginlerin gerçek lojistik sorunlarını çözen, canlıda çalışan full-stack bir seyahat platformu: sinyalsiz dağ navigasyonu, resmî sınır izinleri, ortak 4x4 koltuk paylaşımı, doğrulanmış yurt kampları ve yapay zekâ rota planlayıcı — tek bir TypeScript monorepo'dan web, admin ve iOS/Android.",
      stats: [
        { value: 6, label: "Dil (Arapça RTL dahil)" },
        { value: 152, label: "SSG / SSR sayfa" },
        { value: 3, label: "Uygulama — web, admin, mobil" },
        { value: 19, label: "Otomatik birim testi" },
      ],
      features: [
        {
          title: "Monorepo mimarisi",
          text: "pnpm + Turborepo ile Next.js 15 ve Expo React Native arasında ortak iş mantığı, Zod şemaları ve 6 dilli i18n.",
        },
        {
          title: "Güvenli backend",
          text: "Row-Level Security'li Supabase PostgreSQL, rol tabanlı admin paneli, şifreli pasaport depolama ve SQL RPC'leri.",
        },
        {
          title: "Ödemeler & webhook'lar",
          text: "Doğrulanmış FreedomPay KG ve Stripe webhook'larıyla sağlayıcıdan bağımsız ödeme adaptörü (Strategy Pattern).",
        },
        {
          title: "Canlı entegrasyonlar",
          text: "Google OAuth 2.0 (PKCE), şifresiz OTP, iki dilli Telegram tedarikçi botu, Leaflet / 2GIS haritaları ve AI rota planlayıcı.",
        },
      ],
      live: "Canlı uygulamayı aç",
      code: "GitHub'da kaynak kod",
      role: "Tek kişilik full-stack geliştirme · 2026",
    },
    more: { numeral: "VIII", label: "Diğer projeler", headline: "AI ajanları, sohbet botları ve donanım." },
    toolkit: { numeral: "IX", label: "Araç kutusu", headline: "Neyle inşa ediyorum." },
    record: { numeral: "X", label: "Geçmiş", headline: "Deneyim & eğitim." },
    contact: {
      numeral: "XI",
      label: "İletişim",
      lines: ["Bir sonrakini", "birlikte inşa edelim."],
    },
  },
  ru: {
    scrollHint: "Прокрутите, чтобы собрать",
    buildLabel: "СБОРКА",
    intro: {
      numeral: "I",
      label: "Сырые детали",
      headline: "Каждый проект начинается с сырых деталей.",
      body: "Junior Python & AI разработчик из Измира. Прокручивайте дальше — мой дипломный проект соберётся сам, деталь за деталью, провод за проводом.",
    },
    machined: {
      numeral: "II",
      label: "Собрано, а не отлито",
      headline: "Сначала железо. Каждая деталь — на своём месте.",
      body: "ESP32-CAM, шаговый двигатель NEMA 17, сервопривод и датчик Холла — умная система сортировки отходов с ИИ, мой дипломный проект в Dokuz Eylül University.",
    },
    wired: {
      numeral: "III",
      label: "Подключено и прошито",
      headline: "Распаяно вручную. Прошито на C++.",
      body: "Прошивка управляет камерой, шаговым двигателем, сервоприводом и калибровкой по датчику Холла — и ждёт первый объект.",
    },
    thinks: {
      numeral: "IV",
      label: "Видит. Думает. Сортирует.",
      headline: "Камера видит. Claude решает.",
      body: "Кадр уходит в Claude API и возвращается как пластик, бумага, металл или прочее. Диск поворачивается, крышка открывается — предмет в нужном контейнере.",
    },
    finale: {
      numeral: "V",
      label: "Питание включено",
      lines: ["Собери.", "Запусти.", "Потом сделай умнее."],
      body: "От встроенного железа до full-stack приложений в продакшене — так я работаю.",
    },
    stats: [
      { value: 4, label: "Категории отходов" },
      { value: 2, label: "Мотора — шаговый + серво" },
      { value: 1, label: "Камера, один API-запрос" },
    ],
    parts: {
      camera: "ESP32-CAM",
      stepper: "NEMA 17",
      servo: "СЕРВО",
      hall: "ДАТЧИК ХОЛЛА",
      hopper: "БУНКЕР",
      bins: ["ПЛАСТИК", "БУМАГА", "МЕТАЛЛ", "ПРОЧЕЕ"],
    },
    hud: {
      classification: "классификация",
      request: "POST /v1/messages",
    },
    about: {
      numeral: "VI",
      label: "Кто я",
      headline: "Разработчик на стыке AI, веба и железа.",
      paragraphs: [
        "Я Атай Бейшеев — выпускник Dokuz Eylül University по компьютерным технологиям, живу и работаю в Измире. Мне нравится доводить идеи от отдельных деталей или пустого репозитория до реально работающих продуктов.",
        "Я создаю бэкенд и AI-агентов на Python с Claude/Anthropic API, full-stack приложения на TypeScript (Next.js, React Native, Supabase) и встроенные системы на ESP32-CAM с датчиками и моторами. Открыт к junior-позициям и фрилансу — удалённо, гибридно или в офисе.",
      ],
      pillars: [
        { title: "Python и AI-агенты", detail: "Claude / Anthropic API, tool use, чат-боты и автоматизация." },
        { title: "Full-Stack веб и мобайл", detail: "TypeScript, Next.js 15, React Native (Expo), Supabase PostgreSQL и RLS." },
        { title: "Встроенные системы", detail: "C++, ESP32-CAM, управление шаговыми/сервоприводами и датчики." },
      ],
      facts: {
        baseLabel: "Локация",
        baseValue: "Измир, Турция · Удалённо / Гибрид / Офис",
        educationLabel: "Образование",
        educationValue: "Dokuz Eylül University · Компьютерные технологии",
        focusLabel: "Фокус",
        focusValue: "Python Backend · Интеграция AI/LLM · Full-Stack",
        languagesLabel: "Языки",
        statusLabel: "Статус",
        statusValue: "Открыт к junior-позициям и фрилансу",
      },
    },
    sapargo: {
      numeral: "VII",
      label: "Запущено в продакшен",
      eyebrow: "Флагманский проект · Онлайн",
      headline: "SaparGo. Туристическое супер-приложение для Кыргызстана и Центральной Азии.",
      lead: "Full-stack платформа для путешественников в продакшене: навигация в горах без связи, официальные пограничные пропуска, совместные поездки на 4x4, проверенные юртовые лагеря и AI-планировщик маршрутов — веб, админка и iOS/Android из одного TypeScript-монорепозитория.",
      stats: [
        { value: 6, label: "Языков, вкл. арабский RTL" },
        { value: 152, label: "SSG / SSR страниц" },
        { value: 3, label: "Приложения — веб, админ, мобайл" },
        { value: 19, label: "Автотестов" },
      ],
      features: [
        {
          title: "Монорепозиторий",
          text: "pnpm + Turborepo: общая бизнес-логика, Zod-схемы и i18n на 6 языков для Next.js 15 и Expo React Native.",
        },
        {
          title: "Безопасный бэкенд",
          text: "Supabase PostgreSQL с Row-Level Security, админ-панель по ролям, зашифрованное хранение паспортов и SQL RPC.",
        },
        {
          title: "Платежи и вебхуки",
          text: "Платёжный адаптер (Strategy Pattern) с проверкой вебхуков FreedomPay KG и Stripe.",
        },
        {
          title: "Живые интеграции",
          text: "Google OAuth 2.0 (PKCE), вход по OTP, двуязычный Telegram-бот для поставщиков, карты Leaflet / 2GIS и AI-планировщик.",
        },
      ],
      live: "Открыть приложение",
      code: "Код на GitHub",
      role: "Full-stack разработка в одиночку · 2026",
    },
    more: { numeral: "VIII", label: "Другие проекты", headline: "AI-агенты, чат-боты и железо." },
    toolkit: { numeral: "IX", label: "Инструменты", headline: "На чём я строю." },
    record: { numeral: "X", label: "Опыт", headline: "Опыт и образование." },
    contact: {
      numeral: "XI",
      label: "Контакты",
      lines: ["Давайте построим", "следующий проект."],
    },
  },
};
