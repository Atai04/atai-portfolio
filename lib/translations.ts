export type Language = "en" | "tr" | "ru";

export const LANGUAGES: readonly Language[] = ["en", "tr", "ru"] as const;

export const DEFAULT_LANGUAGE: Language = "en";

export const STORAGE_KEY = "portfolio-language";

export type ProjectId =
  | "sapargo"
  | "waste-sorter"
  | "ai-strategy-agent"
  | "claude-chatbot"
  | "agents-course";

export type SkillGroupKey =
  | "languages"
  | "aiApis"
  | "webDevelopment"
  | "backendMobile"
  | "embeddedSystems"
  | "tools";

export type TranslationContent = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    profile: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
  };
  header: {
    availableForWork: string;
  };
  hero: {
    partNo: string;
    viewProjects: string;
    getInTouch: string;
  };
  profile: {
    role: string;
    subrole: string;
    location: string;
    bio: string;
    spokenLanguages: string[];
  };
  sections: {
    skills: string;
    projects: string;
    experienceEducation: string;
    experience: string;
    education: string;
    contact: string;
  };
  skillGroups: Record<SkillGroupKey, string>;
  projects: Record<
    ProjectId,
    {
      title: string;
      period: string;
      description: string;
    }
  >;
  projectsUi: {
    featured: string;
    viewOnGitHub: string;
    openOnGitHub: string;
  };
  experience: {
    role: string;
    period: string;
    points: string[];
  };
  education: {
    degree: string;
    detail: string;
  };
  contact: {
    heading: string;
    subtext: string;
  };
  footer: {
    location: string;
    builtWith: string;
  };
  terminal: {
    title: string;
  };
  languageSwitcher: {
    label: string;
  };
};

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: "Atai Beisheev — Junior Python & AI Developer",
      description:
        "Portfolio of Atai Beisheev — Junior Python & AI Developer specializing in embedded systems, AI/API integration, and web development. Based in İzmir, Turkey.",
    },
    nav: {
      profile: "Profile",
      about: "Who I Am",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    header: {
      availableForWork: "AVAILABLE FOR WORK",
    },
    hero: {
      partNo: "PART NO. AB—2026 · REV 01 ·",
      viewProjects: "View Projects",
      getInTouch: "Get In Touch",
    },
    profile: {
      role: "Junior Python & AI Developer",
      subrole: "Embedded Systems · AI/API Integration · Web Development",
      location: "İzmir, Turkey",
      bio: "Recent computer technologies graduate building projects at the intersection of hardware, AI, and the web — from an ESP32-CAM waste sorter with Claude to autonomous AI agents. Currently focusing on Python backend development, LLM/Claude API integrations, and building smart automated services.",
      spokenLanguages: ["Turkish", "Russian", "Kyrgyz", "English"],
    },
    sections: {
      skills: "Skills",
      projects: "Projects",
      experienceEducation: "Experience & Education",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    skillGroups: {
      languages: "Languages",
      aiApis: "AI & APIs",
      webDevelopment: "Web Development",
      backendMobile: "Backend & Mobile",
      embeddedSystems: "Embedded Systems",
      tools: "Tools",
    },
    projects: {
      sapargo: {
        title: "SaparGo — Tourism Super App",
        period: "Flagship Project, 2026 · Live",
        description:
          "Production full-stack travel platform for Kyrgyzstan & Central Asia: Next.js 15 web + admin and Expo React Native mobile app in one TypeScript monorepo, Supabase PostgreSQL with RLS, verified payment webhooks, Telegram supplier bot and 6-language i18n.",
      },
      "waste-sorter": {
        title: "AI-Powered Smart Waste Sorting System",
        period: "Capstone Project, 2026",
        description:
          "An ESP32-CAM captures waste images and sends them to the Claude API for real-time classification into plastic, paper, metal, or other. A NEMA 17 stepper motor and servo mechanism sort the item into the correct bin automatically, with a Hall-effect sensor providing reliable zero-point calibration.",
      },
      "ai-strategy-agent": {
        title: "AI Strategy Agent",
        period: "Personal Project",
        description:
          "A Python-based AI agent for structured strategic reasoning, built around clear tool definitions and message workflows. Restructured for public release with a clean repo layout, trimmed dependencies, and MIT license.",
      },
      "claude-chatbot": {
        title: "Personal AI Chatbot",
        period: "Personal Project",
        description:
          "A conversational chatbot built with the Claude API and Gradio, deployed on Hugging Face Spaces, with Telegram integration for real-time notifications on new conversations.",
      },
      "agents-course": {
        title: "AI Agents — OpenAI to Anthropic Migration",
        period: "Coursework / Personal Project",
        description:
          "Worked through a multi-notebook AI agents course, migrating OpenAI-based implementations to the Anthropic API — covering client setup, tool definitions with input schemas, and message-handling patterns.",
      },
    },
    projectsUi: {
      featured: "Featured",
      viewOnGitHub: "View on GitHub",
      openOnGitHub: "Open on GitHub",
    },
    experience: {
      role: "Technical Support Intern",
      period: "Internship",
      points: [
        "Performed hardware setup, maintenance, and troubleshooting for internal systems",
        "Provided technical support across production and operations workflows",
        "Handled computer and hardware installation for staff and production environments",
      ],
    },
    education: {
      degree: "Associate Degree, Computer Technology",
      detail:
        "Coursework spanning programming, web technologies, databases, hardware, networking, and software development.",
    },
    contact: {
      heading:
        "Open to junior roles and freelance work in Python, AI integration, and web development.",
      subtext:
        "Based in İzmir, Turkey — happy to work remotely or on-site. Reach out and I'll get back to you shortly.",
    },
    footer: {
      location: "İzmir, Turkey",
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS",
    },
    terminal: {
      title: "esp32-cam — serial monitor — 115200 baud",
    },
    languageSwitcher: {
      label: "Select language",
    },
  },
  tr: {
    meta: {
      title: "Atai Beisheev — Junior Python ve Yapay Zeka Geliştiricisi",
      description:
        "Atai Beisheev portföyü — gömülü sistemler, yapay zeka/API entegrasyonu ve web geliştirme alanlarında uzmanlaşan Junior Python ve Yapay Zeka Geliştiricisi. İzmir, Türkiye.",
    },
    nav: {
      profile: "Profil",
      about: "Ben Kimim",
      skills: "Yetenekler",
      projects: "Projeler",
      experience: "Deneyim",
      contact: "İletişim",
    },
    header: {
      availableForWork: "İŞ İÇİN MÜSAİT",
    },
    hero: {
      partNo: "PARÇA NO. AB—2026 · REV 01 ·",
      viewProjects: "Projeleri Gör",
      getInTouch: "İletişime Geç",
    },
    profile: {
      role: "Junior Python ve Yapay Zeka Geliştiricisi",
      subrole: "Gömülü Sistemler · Yapay Zeka/API Entegrasyonu · Web Geliştirme",
      location: "İzmir, Türkiye",
      bio: "Donanım, yapay zeka ve web'i bir araya getiren projeler geliştiren Bilgisayar Teknolojileri mezunu — Claude ile çalışan bir ESP32-CAM atık ayırıcıdan otonom yapay zeka ajanlarına kadar. Şu anda Python backend geliştirme, LLM/Claude API entegrasyonları ve akıllı otomasyon servislerine odaklanıyor.",
      spokenLanguages: ["Türkçe", "Rusça", "Kırgızca", "İngilizce"],
    },
    sections: {
      skills: "Yetenekler",
      projects: "Projeler",
      experienceEducation: "Deneyim ve Eğitim",
      experience: "Deneyim",
      education: "Eğitim",
      contact: "İletişim",
    },
    skillGroups: {
      languages: "Diller",
      aiApis: "Yapay Zeka ve API'ler",
      webDevelopment: "Web Geliştirme",
      backendMobile: "Backend & Mobil",
      embeddedSystems: "Gömülü Sistemler",
      tools: "Araçlar",
    },
    projects: {
      sapargo: {
        title: "SaparGo — Turizm Süper Uygulaması",
        period: "Amiral Gemisi Proje, 2026 · Canlı",
        description:
          "Kırgızistan & Orta Asya için canlıda çalışan full-stack seyahat platformu: tek TypeScript monorepo'da Next.js 15 web + admin ve Expo React Native mobil uygulama, RLS'li Supabase PostgreSQL, doğrulanmış ödeme webhook'ları, Telegram tedarikçi botu ve 6 dilli i18n.",
      },
      "waste-sorter": {
        title: "Yapay Zeka Destekli Akıllı Atık Ayrıştırma Sistemi",
        period: "Bitirme Projesi, 2026",
        description:
          "ESP32-CAM atık görüntülerini yakalar ve plastik, kağıt, metal veya diğer kategorilere gerçek zamanlı sınıflandırma için Claude API'ye gönderir. NEMA 17 step motor ve servo mekanizması, Hall-effect sensörü ile güvenilir sıfır noktası kalibrasyonu sağlayarak öğeyi otomatik olarak doğru kutuya ayırır.",
      },
      "ai-strategy-agent": {
        title: "Yapay Zeka Strateji Ajanı",
        period: "Kişisel Proje",
        description:
          "Net araç tanımları ve mesaj iş akışları etrafında yapılandırılmış stratejik akıl yürütme için Python tabanlı bir yapay zeka ajanı. Temiz repo düzeni, sadeleştirilmiş bağımlılıklar ve MIT lisansı ile halka açık sürüm için yeniden yapılandırıldı.",
      },
      "claude-chatbot": {
        title: "Kişisel Yapay Zeka Sohbet Botu",
        period: "Kişisel Proje",
        description:
          "Claude API ve Gradio ile geliştirilmiş, Hugging Face Spaces üzerinde dağıtılan ve yeni konuşmalar için Telegram entegrasyonu ile gerçek zamanlı bildirimler sunan bir sohbet botu.",
      },
      "agents-course": {
        title: "Yapay Zeka Ajanları — OpenAI'den Anthropic'e Geçiş",
        period: "Ders Çalışması / Kişisel Proje",
        description:
          "OpenAI tabanlı uygulamaları Anthropic API'ye taşıyan çok defterli bir yapay zeka ajanları kursu — istemci kurulumu, giriş şemaları ile araç tanımları ve mesaj işleme kalıplarını kapsar.",
      },
    },
    projectsUi: {
      featured: "Öne Çıkan",
      viewOnGitHub: "GitHub'da Gör",
      openOnGitHub: "GitHub'da aç",
    },
    experience: {
      role: "Teknik Destek Stajyeri",
      period: "Staj",
      points: [
        "Dahili sistemler için donanım kurulumu, bakım ve sorun giderme gerçekleştirdi",
        "Üretim ve operasyon iş akışlarında teknik destek sağladı",
        "Personel ve üretim ortamları için bilgisayar ve donanım kurulumu yaptı",
      ],
    },
    education: {
      degree: "Ön Lisans, Bilgisayar Teknolojileri",
      detail:
        "Programlama, web teknolojileri, veritabanları, donanım, ağ ve yazılım geliştirmeyi kapsayan ders içeriği.",
    },
    contact: {
      heading:
        "Python, yapay zeka entegrasyonu ve web geliştirme alanlarında junior roller ve freelance işler için açığım.",
      subtext:
        "İzmir, Türkiye merkezli — uzaktan veya yerinde çalışmaya açığım. Ulaşın, en kısa sürede dönüş yaparım.",
    },
    footer: {
      location: "İzmir, Türkiye",
      builtWith: "Next.js, TypeScript ve Tailwind CSS ile geliştirildi",
    },
    terminal: {
      title: "esp32-cam — serial monitor — 115200 baud",
    },
    languageSwitcher: {
      label: "Dil seçin",
    },
  },
  ru: {
    meta: {
      title: "Atai Beisheev — Junior Python и AI разработчик",
      description:
        "Портфолио Atai Beisheev — Junior Python и AI разработчик, специализирующийся на встроенных системах, интеграции AI/API и веб-разработке. Измир, Турция.",
    },
    nav: {
      profile: "Профиль",
      about: "Кто я",
      skills: "Навыки",
      projects: "Проекты",
      experience: "Опыт",
      contact: "Контакты",
    },
    header: {
      availableForWork: "ОТКРЫТ К РАБОТЕ",
    },
    hero: {
      partNo: "PART NO. AB—2026 · REV 01 ·",
      viewProjects: "Смотреть проекты",
      getInTouch: "Связаться",
    },
    profile: {
      role: "Junior Python и AI разработчик",
      subrole: "Встроенные системы · Интеграция AI/API · Веб-разработка",
      location: "Измир, Турция",
      bio: "Недавний выпускник по компьютерным технологиям, создающий проекты на стыке аппаратного обеспечения, AI и веба — от сортировщика отходов на ESP32-CAM с Claude до автономных AI-агентов. Сейчас фокусируюсь на бэкенд-разработке на Python, интеграции LLM/Claude API и создании умных сервисов.",
      spokenLanguages: ["Турецкий", "Русский", "Киргизский", "Английский"],
    },
    sections: {
      skills: "Навыки",
      projects: "Проекты",
      experienceEducation: "Опыт и образование",
      experience: "Опыт",
      education: "Образование",
      contact: "Контакты",
    },
    skillGroups: {
      languages: "Языки",
      aiApis: "AI и API",
      webDevelopment: "Веб-разработка",
      backendMobile: "Бэкенд и мобайл",
      embeddedSystems: "Встроенные системы",
      tools: "Инструменты",
    },
    projects: {
      sapargo: {
        title: "SaparGo — туристическое супер-приложение",
        period: "Флагманский проект, 2026 · Онлайн",
        description:
          "Full-stack туристическая платформа для Кыргызстана и Центральной Азии в продакшене: веб + админка на Next.js 15 и мобильное приложение на Expo React Native в одном TypeScript-монорепозитории, Supabase PostgreSQL с RLS, проверенные платёжные вебхуки, Telegram-бот и i18n на 6 языков.",
      },
      "waste-sorter": {
        title: "Умная система сортировки отходов с использованием ИИ",
        period: "Дипломный проект, 2026",
        description:
          "ESP32-CAM захватывает изображения отходов и отправляет их в Claude API для классификации в реальном времени на пластик, бумагу, металл или прочее. Шаговый двигатель NEMA 17 и сервомеханизм автоматически сортируют предмет в нужный контейнер, а датчик Холла обеспечивает надёжную калибровку нулевой точки.",
      },
      "ai-strategy-agent": {
        title: "AI Strategy Agent",
        period: "Личный проект",
        description:
          "AI-агент на Python для структурированного стратегического мышления с чёткими определениями инструментов и рабочими процессами сообщений. Перестроен для публичного релиза с чистой структурой репозитория, оптимизированными зависимостями и лицензией MIT.",
      },
      "claude-chatbot": {
        title: "Персональный AI-чатбот",
        period: "Личный проект",
        description:
          "Разговорный чатбот на Claude API и Gradio, развёрнутый на Hugging Face Spaces, с интеграцией Telegram для уведомлений о новых диалогах в реальном времени.",
      },
      "agents-course": {
        title: "AI Agents — миграция с OpenAI на Anthropic",
        period: "Курсовая работа / личный проект",
        description:
          "Прохождение многотетрадного курса по AI-агентам с миграцией реализаций на базе OpenAI на Anthropic API — настройка клиента, определения инструментов со схемами ввода и паттерны обработки сообщений.",
      },
    },
    projectsUi: {
      featured: "Избранное",
      viewOnGitHub: "Открыть на GitHub",
      openOnGitHub: "Открыть на GitHub",
    },
    experience: {
      role: "Стажёр технической поддержки",
      period: "Стажировка",
      points: [
        "Выполнял настройку, обслуживание и устранение неполадок аппаратного обеспечения для внутренних систем",
        "Оказывал техническую поддержку в производственных и операционных процессах",
        "Занимался установкой компьютеров и оборудования для сотрудников и производственных сред",
      ],
    },
    education: {
      degree: "Среднее специальное образование, компьютерные технологии",
      detail:
        "Курсы по программированию, веб-технологиям, базам данных, аппаратному обеспечению, сетям и разработке ПО.",
    },
    contact: {
      heading:
        "Открыт к junior-позициям и фрилансу в Python, интеграции AI и веб-разработке.",
      subtext:
        "Базируюсь в Измире, Турция — готов работать удалённо или на месте. Напишите — отвечу в ближайшее время.",
    },
    footer: {
      location: "Измир, Турция",
      builtWith: "Создано с Next.js, TypeScript и Tailwind CSS",
    },
    terminal: {
      title: "esp32-cam — serial monitor — 115200 baud",
    },
    languageSwitcher: {
      label: "Выберите язык",
    },
  },
};

export function isLanguage(value: string): value is Language {
  return LANGUAGES.includes(value as Language);
}
