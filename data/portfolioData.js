// Edit profile text, contact information, and social links here.
export const personalInfo = {
  name: "Abu Sofian Nashid",
  initials: "ASN",
  tagline: "Software Engineer | Full-Stack, Mobile, AI Tooling & IoT",
  bio: "I'm a final-year B.Sc. Computer Science & Engineering student at AIUB, majoring in Software Engineering, interested in building reliable software and understanding the systems behind it.\n\nMy projects span full-stack development, native Android, developer tooling, and IoT. I enjoy solving complex technical problems, making thoughtful engineering decisions, and building practical solutions that go beyond simply getting things to work.",
  location: "Dhaka, Bangladesh",
  email: "abusofiannashid64@gmail.com",
  socialLinks: [
    {
      label: "GitHub",
      url: "https://github.com/nashid64",
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/abusofian-nashid-003472230/",
    },
    {
      label: "ResearchGate",
      url: "https://researchgate.net/profile/Abu-Nashid",
    },
  ],
};

// Add or edit projects here; each project becomes a card in the Work section.
export const projects = [
  {
    title: "Concurrency Checker",
    category: "Developer tooling",
    group: "tooling",
    featured: "primary",
    description:
      "VS Code extension that detects race conditions, deadlocks, and thread-safety bugs in Java code and flags them inline. Powered by a FastAPI backend with switchable detection modes: fine-tuned CodeBERT classifier, LLM (Gemini), and a hybrid mode with automatic fallback. Evaluated on 2,000 synthetic Java samples and 38 NIST Juliet files.",
    techStack: ["TypeScript", "Python", "FastAPI", "LLM (Gemini)", "CodeBERT", "REST API"],
    highlights: [
      "VS Code extension backed by a FastAPI service.",
      "Supports CodeBERT, Gemini LLM, and hybrid detection with automatic fallback.",
      "Evaluated on 2,000 synthetic samples and 38 NIST Juliet files (84.2% accuracy, 0.833 F1, 100% recall in LLM mode).",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/nashid64/concurrency-checker",
      },
    ],
  },
  {
    title: "Factory Floor Traffic & Bay Interlock System",
    category: "Systems · Full-stack",
    group: "web",
    note: "Free tier hosting! First load may have a cold start.",
    description:
      "Safety-critical simulation of a four-way factory-floor junction with a framework-independent Python domain engine, weighted queue scoring, oldest-first emergency preemption, and 8 FastAPI REST endpoints with audit logging.",
    techStack: ["Python", "FastAPI", "React", "SQLite", "pytest", "REST API"],
    highlights: [
      "Enforces signal safety invariants (no Green-to-Green transitions, 5s Yellow + 2s All-Red, 6s minimum Green) and simulated PLC fail-safe recovery.",
      "Uses per-junction asyncio locks and atomic SQLite event-ID claims for duplicate-safe concurrent updates.",
      "Includes a React/Vite operator dashboard with live polling and pytest coverage for delayed-ACK recovery.",
    ],
    links: [
      {
        label: "Live Demo",
        url: "https://factory-floor-traffic-bay-interlock.vercel.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/nashid64/factory-floor-traffic-bay-interlock-system",
      },
    ],
  },
  {
    title: "ESP32 Smart Cube (IoT)",
    category: "IoT · Hardware",
    group: "iot",
    featured: "secondary",
    description:
      "IoT hardware cube where rotating the device sends a UDP signal to a Python PC server (Windows .exe) that dynamically updates Microsoft Teams status, mirrored visually on onboard LEDs.",
    techStack: ["ESP32", "MPU6050", "UDP", "Python"],
    highlights: [
      "An ESP32 and MPU6050 detect cube rotation.",
      "Rotation updates the PC server over UDP.",
      "The server changes Teams status and mirrors the state on the cube LEDs.",
    ],
    links: [
      {
        label: "Video Demo",
        url: "https://www.youtube.com/shorts/Vhd2I8Dg2P8",
      },
      {
        label: "GitHub",
        url: "https://github.com/nashid64/HobbyPR/tree/main/ESP32SmartCube",
      },
    ],
  },
  {
    title: "FataShop & FataShop Merchant (Native Android)",
    category: "Native Android",
    group: "android",
    description:
      "Dual native Android applications for customers and merchants running on a shared Firebase backend, featuring Firebase Authentication and strict input validation.",
    techStack: ["Kotlin", "Firebase", "Android SDK"],
    highlights: [
      "Separate customer and merchant Android applications.",
      "Both apps use a shared Firebase backend and Firebase Authentication.",
      "Includes strict input validation.",
    ],
    links: [
      {
        label: "Customer App",
        url: "https://github.com/nashid64/Android/tree/main/Fatashop",
      },
      {
        label: "Merchant App",
        url: "https://github.com/nashid64/Android/tree/main/FatashopMerchant",
      },
    ],
  },
  {
    title: "Android Equalizer",
    category: "Native Android",
    group: "android",
    description:
      "Custom multi-band audio equalizer application engineered for enhancing phone speaker output.",
    techStack: ["Kotlin", "Java", "Android SDK"],
    highlights: ["Native Android app with a custom multi-band audio equalizer."],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/nashid64/Android/tree/main/Equalizer",
      },
    ],
  },
  {
    title: "PhotoHub (Java Swing)",
    category: "Java Swing",
    group: "web",
    description:
      "Photographer-hiring desktop application supporting client, manager, and photographer roles alongside an administrative panel for user moderation.",
    techStack: ["Java", "Java Swing", "OOP"],
    highlights: [
      "Supports client, manager, and photographer roles.",
      "Includes an administrative panel for user moderation.",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/nashid64/PhotoHub-Java/tree/main",
      },
    ],
  },
];

// Featured publication shown in the Research section.
export const research = {
  title:
    "Assessing the Practicality of Increased Power Output in Fuel Engines for Auxiliary Energy Production",
  venue: "7th IEOM International Conference, Dhaka",
  date: "Dec 2024",
  url: "https://www.researchgate.net/publication/390599342_Assessing_the_Practicality_of_Increased_Power_Output_in_Fuel_Engines_for_Auxiliary_Energy_Production",
};

// Skill group order must match skillIcons in components/Portfolio.jsx.
export const skillGroups = [
  {
    title: "Languages",
    skills: [
      "C",
      "C++",
      "Java",
      "Kotlin",
      "C#",
      "PHP",
      "JavaScript",
      "TypeScript",
      "Python",
    ],
  },
  {
    title: "Frameworks & platforms",
    skills: [
      "ASP.NET MVC",
      "Entity Framework Core",
      "Android SDK",
      "Next.js",
      "React",
      "FastAPI",
      "Firebase",
      "pytest",
      "XAMPP",
    ],
  },
  {
    title: "Databases",
    skills: ["MS SQL Server", "MySQL", "SQLite"],
  },
  {
    title: "Networking",
    skills: ["Cisco Packet Tracer", "VLSM"],
  },
  {
    title: "Cloud & AI",
    skills: ["Microsoft Azure", "LLM APIs (Gemini)", "CodeBERT"],
  },
  {
    title: "Embedded & IoT",
    skills: ["ESP32", "MPU6050", "UDP"],
  },
  {
    title: "Architecture & engineering",
    skills: [
      "REST API",
      "3-Tier Architecture",
      "MVC",
      "OOP",
      "SDLC",
      "Requirement Engineering",
      "AJAX",
      "Git/GitHub",
      "Auth Systems",
    ],
  },
];

// Education details shown in the About section.
export const education = {
  degree: "B.Sc. in Computer Science and Engineering (CSE)",
  institution: "American International University-Bangladesh (AIUB)",
};

// Certification details shown in the About section.
export const certification = {
  title: "IT Essentials: PC Hardware & Software",
  issuer: "Cisco Networking Academy (Certified)",
  date: "Aug 2022",
};