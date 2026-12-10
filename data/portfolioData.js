// Edit profile text, contact information, and social links here.
export const personalInfo = {
  name: "Abu Sofian Nashid",
  initials: "ASN",
  tagline: "Software Engineer | Full-Stack, Mobile, AI Tooling & IoT",
  bio: "Final-year B.Sc. in CSE student at AIUB with hands-on experience in full-stack web development, native Android apps, AI-assisted developer tools, and IoT hardware systems. Skilled in system troubleshooting, network setup, multi-OS environments (Windows, Linux, macOS), and Python scripting.",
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
      "VS Code extension that detects race conditions, deadlocks, and thread-safety bugs in Java code and flags them inline. Powered by a FastAPI backend with four detection modes: rule-based, LLM, fine-tuned CodeBERT classifier, and a hybrid of model + LLM. Evaluated on 2,000 synthetic and 38 Juliet samples.",
    techStack: ["TypeScript", "Python", "FastAPI", "LLM", "CodeBERT"],
    highlights: [
      "VS Code extension backed by a FastAPI service.",
      "Supports rule-based, LLM, CodeBERT, and hybrid detection modes.",
      "Evaluated on 2,000 synthetic samples and 38 Juliet samples.",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/nashid64/concurrency-checker",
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
    title: "NextGen Bank (Full-Stack Web App)",
    category: "Full-stack web app",
    group: "web",
    status: "In Progress",
    statusNote:
      "Repository and demo link coming soon. This project is actively under development.",
    description:
      "Secure bank management web application built using PHP and MVC architecture, utilizing AJAX for real-time responsiveness and robust user authentication.",
    techStack: ["PHP", "XAMPP", "MVC", "AJAX", "MySQL"],
    highlights: [
      "PHP application organized with MVC architecture.",
      "Uses AJAX for real-time responsiveness.",
      "Includes user authentication.",
    ],
    links: [],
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
      "FastAPI",
      "Firebase",
      "XAMPP",
    ],
  },
  {
    title: "Databases",
    skills: ["MS SQL Server", "MySQL"],
  },
  {
    title: "Networking",
    skills: ["Cisco Packet Tracer", "VLSM"],
  },
  {
    title: "Cloud & AI",
    skills: ["Microsoft Azure", "LLM APIs"],
  },
  {
    title: "Embedded & IoT",
    skills: ["ESP32", "MPU6050", "UDP"],
  },
  {
    title: "Architecture & engineering",
    skills: [
      "3-Tier",
      "MVC",
      "OOP",
      "SDLC",
      "Requirement Engineering",
      "AJAX",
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
