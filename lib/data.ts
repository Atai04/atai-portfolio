import type { ProjectId, SkillGroupKey } from "./translations";

export const profile = {
  name: "Atai Beisheev",
  email: "edilbekov588@gmail.com",
  phone: "+90 531 229 03 24",
  linkedin: "https://www.linkedin.com/in/atai-beisheev",
  github: "https://github.com/Atai04",
  upwork: "https://www.upwork.com/freelancers/~011009021397463923",
};

export const skillGroups: { key: SkillGroupKey; items: string[] }[] = [
  {
    key: "languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    key: "aiApis",
    items: ["Claude API", "AI/API Integration", "Machine Learning Basics", "Prompt Design"],
  },
  {
    key: "webDevelopment",
    items: ["React", "Next.js", "HTML", "CSS", "WordPress"],
  },
  {
    key: "backendMobile",
    items: ["Supabase / PostgreSQL", "REST APIs & Webhooks", "React Native (Expo)", "Tailwind CSS", "Turborepo"],
  },
  {
    key: "embeddedSystems",
    items: ["ESP32-CAM", "Arduino IDE", "Sensors & Motors", "Circuit Debugging"],
  },
  {
    key: "tools",
    items: ["Git", "GitHub", "MySQL", "Figma", "Cursor IDE"],
  },
];

export const sapargo = {
  live: "https://sapargo-kg.vercel.app",
  github: "https://github.com/Atai04/sapargo",
  image: "/projects/sapargo.png",
  tags: [
    "TypeScript",
    "Next.js 15",
    "React 19",
    "React Native (Expo)",
    "Supabase",
    "PostgreSQL + RLS",
    "Tailwind CSS",
    "Zod",
    "Turborepo",
    "Stripe",
    "Telegram Bot API",
    "Leaflet",
  ],
};

export const projects: {
  id: ProjectId;
  tags: string[];
  featured: boolean;
  link: string | null;
}[] = [
  {
    id: "waste-sorter",
    tags: ["C++", "ESP32-CAM", "Claude API", "Embedded Systems", "Automation"],
    featured: false,
    link: "https://github.com/Atai04/smart-waste-sorter",
  },
  {
    id: "ai-strategy-agent",
    tags: ["Python", "AI Agents", "API Integration"],
    featured: false,
    link: "https://github.com/Atai04/AI-Strategy-Agent",
  },
  {
    id: "claude-chatbot",
    tags: ["Python", "Claude API", "Gradio", "SQLite", "Telegram API"],
    featured: false,
    link: "https://github.com/Atai04/personal-ai-assistant",
  },
  {
    id: "agents-course",
    tags: ["Python", "Anthropic API", "Tool Use"],
    featured: false,
    link: "https://github.com/Atai04/agents",
  },
];

export const experience = [
  {
    company: "DESMAK Teknoloji A.Ş.",
  },
];

export const education = {
  school: "Dokuz Eylül Üniversitesi — İzmir Bergama Vocational School",
};

export const bootLog = [
  "$ serial monitor --baud 115200",
  "> RTC_CNTL_BROWN_OUT_REG disabled",
  "> PSRAM ............ enabled",
  "> camera init ....... OK",
  "> wifi connect ...... OK",
  "> hall sensor home .. METAL (0°)",
  "> waiting for object",
  "> object detected, capturing frame",
  "> POST /v1/messages ... 200 OK",
  "> classification: PLASTIC",
  "> drum +90° -> PLASTIC, lid open",
  "> status: READY",
];
