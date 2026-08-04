export const profile = {
  name: "Atai Beisheev",
  role: "Junior Python & AI Developer",
  subrole: "Embedded Systems · AI/API Integration · Web Development",
  location: "İzmir, Turkey",
  bio: "Recent Computer Technology graduate who builds things that connect hardware, AI, and the web — from an ESP32-CAM waste sorter that thinks with Claude, to React interfaces that run in the browser. Currently expanding into frontend engineering with TypeScript and Next.js.",
  languages: ["Turkish", "Russian", "Kyrgyz", "English"],
  email: "edilbekov588@gmail.com",
  phone: "+90 531 229 03 24",
  linkedin: "https://www.linkedin.com/in/atai-beisheev",
  github: "https://github.com/Atai04",
  upwork: "https://www.upwork.com/freelancers/~011009021397463923",
};

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "AI & APIs",
    items: ["Claude API", "AI/API Integration", "Machine Learning Basics", "Prompt Design"],
  },
  {
    label: "Web Development",
    items: ["React", "Next.js", "HTML", "CSS", "WordPress"],
  },
  {
    label: "Embedded Systems",
    items: ["ESP32-CAM", "Arduino IDE", "Sensors & Motors", "Circuit Debugging"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "MySQL", "Figma", "Cursor IDE"],
  },
];

export const projects = [
  {
    id: "waste-sorter",
    title: "AI-Powered Smart Waste Sorting System",
    period: "Capstone Project, 2026",
    description:
      "An ESP32-CAM captures waste images and sends them to the Claude API for real-time classification into plastic, paper, metal, or other. A NEMA 17 stepper motor and servo mechanism sort the item into the correct bin automatically, with a Hall-effect sensor providing reliable zero-point calibration.",
    tags: ["C++", "ESP32-CAM", "Claude API", "Embedded Systems", "Automation"],
    featured: true,
    link: "https://github.com/Atai04/smart-waste-sorter",
  },
  {
    id: "ai-strategy-agent",
    title: "AI Strategy Agent",
    period: "Personal Project",
    description:
      "A Python-based AI agent for structured strategic reasoning, built around clear tool definitions and message workflows. Restructured for public release with a clean repo layout, trimmed dependencies, and MIT license.",
    tags: ["Python", "AI Agents", "API Integration"],
    featured: false,
    link: "https://github.com/Atai04/AI-Strategy-Agent",
  },
  {
    id: "claude-chatbot",
    title: "Personal AI Chatbot",
    period: "Personal Project",
    description:
      "A conversational chatbot built with the Claude API and Gradio, deployed on Hugging Face Spaces, with Pushover integration for real-time notifications on new conversations.",
    tags: ["Python", "Claude API", "Gradio", "Deployment"],
    featured: false,
    link: null,
  },
  {
    id: "agents-course",
    title: "AI Agents — OpenAI to Anthropic Migration",
    period: "Coursework / Personal Project",
    description:
      "Worked through a multi-notebook AI agents course, migrating OpenAI-based implementations to the Anthropic API — covering client setup, tool definitions with input schemas, and message-handling patterns.",
    tags: ["Python", "Anthropic API", "Tool Use"],
    featured: false,
    link: "https://github.com/Atai04/agents",
  },
];

export const experience = [
  {
    company: "DESMAK Teknoloji A.Ş.",
    role: "Technical Support Intern",
    period: "Internship",
    points: [
      "Performed hardware setup, maintenance, and troubleshooting for internal systems",
      "Provided technical support across production and operations workflows",
      "Handled computer and hardware installation for staff and production environments",
    ],
  },
];

export const education = {
  school: "Dokuz Eylül Üniversitesi — İzmir Bergama Vocational School",
  degree: "Associate Degree, Computer Technology",
  detail:
    "Coursework spanning programming, web technologies, databases, hardware, networking, and software development.",
};

export const bootLog = [
  "$ serial monitor --baud 115200",
  "> RTC_CNTL_BROWN_OUT_REG disabled",
  "> PSRAM ............ enabled",
  "> camera init ....... OK",
  "> wifi connect ...... OK",
  "> hall sensor home .. found",
  "> waiting for object",
  "> object detected, capturing frame",
  "> POST /v1/messages ... 200 OK",
  "> classification: PLASTIC",
  "> motor -> bin 0, lid open",
  "> status: READY",
];
