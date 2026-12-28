"use client";

import { useEffect, useRef, useState } from "react";
// Replace public/picture.jpg to update the portrait; this import gives it a content-hashed URL.
import portraitImage from "../public/picture.jpg";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Network,
  Printer,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import {
  certification,
  education,
  personalInfo,
  projects,
  research,
  skillGroups,
} from "../data/portfolioData";

// Labels and anchor targets for the top navigation.
const navigation = [
  ["Work", "#work"],
  ["Expertise", "#expertise"],
  ["Research", "#research"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const projectFilters = [
  { label: "All", value: "all" },
  { label: "AI & Tooling", value: "tooling" },
  { label: "IoT & Hardware", value: "iot" },
  { label: "Android", value: "android" },
  { label: "Web & Desktop", value: "web" },
];

function GitHubBrandIcon({ size = 16, ...props }) {
  return (
    <svg
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInBrandIcon({ size = 16 }) {
  return (
    <img
      alt="LinkedIn"
      className="object-contain"
      height={size}
      src="/linkedin.png"
      width={size}
    />
  );
}

function ResearchGateBrandIcon({ size = 16, ...props }) {
  return (
    <svg
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.121 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.677.565.376 1.255.565 2.073.565.818 0 1.508-.19 2.073-.565.563-.374.97-.934 1.214-1.677.043-.134.08-.28.113-.438a8.3 8.3 0 0 0 .077-.53 9 9 0 0 0 .05-.727c.01-.282.014-.621.014-1.017 0-.395-.004-.734-.014-1.016a9 9 0 0 0-.05-.727 8.365 8.365 0 0 0-.077-.53 3.193 3.193 0 0 0-.113-.437c-.244-.744-.65-1.303-1.214-1.68C21.094.19 20.404 0 19.586 0zm0 1.202c.393 0 .722.104.988.313.266.208.458.504.574.888.046.153.081.337.105.55.023.214.035.468.035.762 0 .295-.012.55-.035.763a2.65 2.65 0 0 1-.105.55c-.116.384-.308.68-.574.888-.266.209-.595.313-.988.313-.393 0-.722-.104-.988-.313-.266-.208-.458-.504-.574-.888a2.65 2.65 0 0 1-.105-.55 7.456 7.456 0 0 1-.035-.763c0-.294.012-.548.035-.762.024-.213.06-.397.105-.55.116-.384.308-.68.574-.888.266-.209.595-.313.988-.313zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z" />
    </svg>
  );
}

// These keys must match the social link labels in portfolioData.js.
const socialIcons = {
  GitHub: GitHubBrandIcon,
  LinkedIn: LinkedInBrandIcon,
  ResearchGate: ResearchGateBrandIcon,
};

// Icon order matches the skillGroups array in portfolioData.js.
const skillIcons = [Code2, Layers3, Database, Network, Cpu, Terminal, Cpu];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileInView={{ opacity: 1, y: 0 }}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SocialLink({ label, url, compact = false }) {
  const Icon = socialIcons[label];
  if (!Icon) return null;

  return (
    <a
      aria-label={label}
      className={`glass-control inline-flex items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${compact ? "p-2" : "px-3.5 py-2 text-sm"
        }`}
      href={url}
      rel="noreferrer"
      target="_blank"
      title={label}
    >
      <Icon aria-hidden="true" size={compact ? 17 : 16} />
      {!compact && <span>{label}</span>}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  number,
  titleId,
  accentClass,
  accentLineClass,
}) {
  return (
    <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p
          className={`mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] ${accentClass || "accent-text-soft"
            }`}
        >
          <span className={`h-px w-6 ${accentLineClass || "accent-line"}`} />
          {eyebrow}
        </p>
        <h2
          className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-zinc-100 sm:text-3xl"
          id={titleId}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-6 text-zinc-400 sm:text-right">
          {description}
        </p>
      )}
      {number && (
        <span className="hidden font-mono text-sm text-zinc-400 sm:block">
          {number}
        </span>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  highlighted,
  hasSkillFilter,
  onInspect,
}) {
  return (
    <Reveal delay={(index % 2) * 0.04}>
      <article
        className={`project-card flex h-full flex-col p-5 ${highlighted ? "project-card-highlighted" : ""
          } ${hasSkillFilter && !highlighted ? "project-card-muted" : ""}`}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
            <span className="project-category-dot h-1.5 w-1.5 rounded-full" />
            {project.category}
          </span>
          {project.status && (
            <span className="status-badge rounded-full px-2.5 py-0.5 font-mono text-[10px]">
              {project.status}
            </span>
          )}
        </div>
        <h3 className="mb-2 text-base font-semibold leading-snug tracking-tight text-zinc-100">
          {project.title}
        </h3>
        <p className="line-clamp-3 flex-1 text-sm leading-6 text-zinc-400">
          {project.description}
        </p>
        {project.note && (
          <p className="mt-2 text-xs font-medium text-red-500 dark:text-red-400">
            {project.note}
          </p>
        )}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.techStack.slice(0, 4).map((technology) => (
            <li
              className="project-tech-pill rounded-full px-2.5 py-0.5 text-[11px] text-zinc-300"
              key={technology}
            >
              {technology}
            </li>
          ))}
          {project.techStack.length > 4 && (
            <li className="project-tech-pill rounded-full px-2 py-0.5 font-mono text-[11px] text-zinc-400">
              +{project.techStack.length - 4}
            </li>
          )}
        </ul>
        <div className="project-card-footer mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <div className="flex flex-wrap gap-1.5">
            {project.links.map((link) => {
              const isHighlight =
                link.label === "Live Demo" || link.label === "Video Demo";
              return (
                <a
                  className={
                    isHighlight
                      ? "hero-gradient-btn inline-flex min-h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold shadow-sm"
                      : "project-link inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                  }
                  href={link.url}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                  title={`${project.title} — ${link.label}`}
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              );
            })}
          </div>
          <button
            aria-haspopup="dialog"
            className="project-link inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
            onClick={() => onInspect(project)}
            title={`View architecture and highlights for ${project.title}`}
            type="button"
          >
            Details
            <ArrowUpRight aria-hidden="true" size={13} />
          </button>
        </div>
      </article>
    </Reveal>
  );
}

export default function Portfolio() {
  const [notice, setNotice] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const portraitRef = useRef(null);

  useEffect(() => {
    if (!portraitOpen) return;
    const timer = setTimeout(() => setPortraitOpen(false), 3000);
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPortraitOpen(false);
    };
    const onPointerDown = (e) => {
      if (portraitRef.current && !portraitRef.current.contains(e.target)) {
        setPortraitOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [portraitOpen]);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [cvDialogOpen, setCvDialogOpen] = useState(false);
  const [cvCopyStatus, setCvCopyStatus] = useState("");
  const [portraitFailed, setPortraitFailed] = useState(false);
  const projectDialogRef = useRef(null);
  const commandDialogRef = useRef(null);
  const commandSearchRef = useRef(null);
  const cvDialogRef = useRef(null);
  const themeTransitionTimeoutRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(
    () => () => {
      if (themeTransitionTimeoutRef.current !== null) {
        window.clearTimeout(themeTransitionTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const dialog = projectDialogRef.current;
    if (selectedProject && dialog && !dialog.open) dialog.showModal();
  }, [selectedProject]);

  useEffect(() => {
    const dialog = commandDialogRef.current;
    if (commandOpen && dialog && !dialog.open) {
      dialog.showModal();
      commandSearchRef.current?.focus();
    }
  }, [commandOpen]);

  useEffect(() => {
    const dialog = cvDialogRef.current;
    if (cvDialogOpen && dialog && !dialog.open) dialog.showModal();
  }, [cvDialogOpen]);

  useEffect(() => {
    if (!cvDialogOpen) return undefined;

    function closeCvDialogOnEscape(event) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      cvDialogRef.current?.close();
    }

    window.addEventListener("keydown", closeCvDialogOnEscape, true);
    return () => window.removeEventListener("keydown", closeCvDialogOnEscape, true);
  }, [cvDialogOpen]);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandQuery("");
        setCommandOpen(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  async function copyEmail(setFeedback = setNotice) {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setNotice("Email copied to clipboard.");
    } catch {
      setNotice("Could not copy automatically. Please use the email link.");
    }
  }

  function openCvDialog() {
    setCvCopyStatus("");
    setCvDialogOpen(true);
  }

  function jumpToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  }

  function selectSkill(skill) {
    setActiveSkill((currentSkill) => (currentSkill === skill ? null : skill));
    setProjectFilter("all");
  }

  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.themeTransitioning = "true";
    root.dataset.theme = nextTheme;

    if (themeTransitionTimeoutRef.current !== null) {
      window.clearTimeout(themeTransitionTimeoutRef.current);
    }
    themeTransitionTimeoutRef.current = window.setTimeout(() => {
      delete root.dataset.themeTransitioning;
      themeTransitionTimeoutRef.current = null;
    }, 300);

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      setNotice("Theme changed, but your preference could not be saved.");
    }
  }

  const visibleProjects = projects.filter(
    (project) => projectFilter === "all" || project.group === projectFilter,
  );
  const relatedProjects = activeSkill
    ? projects.filter((project) => project.techStack.includes(activeSkill))
    : [];
  const commandItems = [
    ...navigation.map(([label, href]) => ({
      id: href,
      label: `Go to ${label}`,
      description: "Jump to section",
      action: () => jumpToSection(href.slice(1)),
    })),
    {
      id: "copy-email",
      label: "Copy email address",
      description: "Copy contact email to clipboard",
      action: copyEmail,
    },
    {
      id: "cv-options",
      label: "CV sharing options",
      description: "Request my full CV by email or LinkedIn",
      action: openCvDialog,
    },
    {
      id: "print",
      label: "Print portfolio",
      description: "Open the print dialog",
      action: () => window.print(),
    },
    ...projectFilters.map((filter) => ({
      id: `filter-${filter.value}`,
      label: `Show ${filter.label} projects`,
      description: "Set a project filter and jump to Selected Work",
      action: () => {
        setProjectFilter(filter.value);
        setActiveSkill(null);
        jumpToSection("work");
      },
    })),
  ];
  const filteredCommands = commandItems.filter((command) =>
    `${command.label} ${command.description}`
      .toLowerCase()
      .includes(commandQuery.trim().toLowerCase()),
  );

  function runCommand(command) {
    commandDialogRef.current?.close();
    command.action();
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Right-aligned separate-pill site navigation */}
      <header className="sticky top-4 z-50 mx-auto max-w-[90rem] px-5 sm:px-8 print:hidden">
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center justify-end gap-1.5"
        >
          {navigation.map(([label, href]) => (
            <a
              className="liquid-glass-pill shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold tracking-tight text-zinc-100 transition hover:scale-[1.03] hover:text-white sm:px-5 sm:py-2.5 sm:text-[15px]"
              href={href}
              key={label}
              title={`Jump to ${label}`}
            >
              {label}
            </a>
          ))}
          <button
            aria-label="Toggle light and dark mode"
            className="liquid-glass-pill accent-hover grid h-8 w-8 shrink-0 place-items-center rounded-full text-zinc-100 transition hover:scale-[1.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-11 sm:w-11"
            onClick={toggleTheme}
            title="Toggle light and dark mode"
            type="button"
          >
            <Sun aria-hidden="true" className="theme-icon-dark" size={18} />
            <Moon aria-hidden="true" className="theme-icon-light" size={18} />
          </button>
        </nav>
      </header>

      <main id="main">
        {/* Hero: full-width introduction, CV access action, and primary action. */}
        <section
          aria-label="Introduction"
          className="relative mt-4 overflow-hidden px-5 pt-0 pb-10 sm:px-8 sm:pb-14 md:-mt-4 lg:-mt-6 lg:pb-16"
          id="home"
        >
          <div className="relative z-10 mx-auto flex w-full max-w-[90rem] min-w-0 flex-col items-center justify-between gap-8 md:flex-row md:gap-8 lg:gap-12">
            <div className="min-w-0 flex-1 text-left">
              <div className="mb-3 flex items-center gap-3 sm:gap-4">
                <div className="relative shrink-0" ref={portraitRef}>
                  <button
                    aria-expanded={portraitOpen}
                    aria-label={
                      portraitOpen
                        ? `Close photo of ${personalInfo.name}`
                        : `Zoom photo of ${personalInfo.name}`
                    }
                    className={`relative h-[clamp(3.25rem,6vw,5rem)] w-[clamp(3.25rem,6vw,5rem)] origin-top-left overflow-hidden rounded-full border border-zinc-700/60 shadow-md transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      portraitOpen
                        ? "z-40 translate-x-4 translate-y-4 scale-[2.35] cursor-zoom-out shadow-2xl"
                        : "z-10 cursor-zoom-in hover:opacity-90"
                    }`}
                    onClick={() => setPortraitOpen((prev) => !prev)}
                    type="button"
                  >
                    <img
                      alt={personalInfo.name}
                      className="h-full w-full object-cover object-top"
                      src="/nashid-portrait.png"
                    />
                  </button>
                  {portraitOpen && (
                    <button
                      aria-label="Close zoomed photo"
                      className="absolute top-2 -right-3 z-50 grid h-7 w-7 translate-x-12 translate-y-1 place-items-center rounded-full border border-white/40 bg-neutral-900 text-white shadow-lg transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-300 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                      onClick={() => setPortraitOpen(false)}
                      type="button"
                    >
                      <X aria-hidden="true" size={14} />
                    </button>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="hero-location glass-badge mb-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[clamp(0.65rem,1vw,0.75rem)] font-medium">
                    <MapPin aria-hidden="true" className="accent-text" size={13} />
                    {personalInfo.location}
                  </p>
                  <h1 className="hero-greeting-gradient text-[clamp(1.25rem,2.6vw,2.25rem)] font-bold tracking-tight">
                    Hello, I&apos;m Nashid
                  </h1>
                </div>
              </div>
              <p className="hero-tagline mb-2 text-[clamp(0.75rem,1.2vw,0.9rem)] font-medium tracking-wide accent-text">
                {personalInfo.tagline}
              </p>
              <p className="hero-description mt-3 whitespace-pre-line">
                {personalInfo.bio}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  aria-haspopup="dialog"
                  className="download-cv-btn box-border inline-flex h-12 w-full items-center justify-center rounded-full py-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-[220px]"
                  onClick={openCvDialog}
                  title="Download CV"
                  type="button"
                >
                  <img
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 object-contain"
                    src="/pdf.png"
                  />
                  <span>DOWNLOAD CV</span>
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#005B00] text-white"
                  >
                    <svg
                      fill="none"
                      height="14"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.75"
                      viewBox="0 0 24 24"
                      width="14"
                    >
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <a
                  className="glass-control box-border inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-0 text-sm font-medium whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-[220px]"
                  href="#work"
                >
                  Explore my work
                  <ArrowDown aria-hidden="true" size={15} />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {personalInfo.socialLinks.map((social) => (
                  <SocialLink {...social} compact key={social.label} />
                ))}
                <a
                  aria-label={`Email ${personalInfo.name}`}
                  className="glass-control inline-flex items-center justify-center rounded-full p-2 text-zinc-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  href={`mailto:${personalInfo.email}`}
                  title={`Email ${personalInfo.name}`}
                >
                  <img
                    alt="Email"
                    className="h-[17px] w-[17px] object-contain"
                    src="/mail.png"
                  />
                </a>
              </div>
            </div>
            <div className="relative flex w-full max-w-md shrink-0 flex-col items-center justify-center md:-mt-4 md:w-[42%] md:max-w-xl lg:-mt-8 lg:w-[45%]">
              <p className="horizon-h mb-2 flex w-full flex-col items-start text-left text-[clamp(1.35rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-[0.14em] md:mt-12 md:-mb-6 md:translate-y-6">
                <span className="leading-none">
                  <span className="text-[1.35em] leading-none">H</span>ORIZON
                </span>
                <span className="leading-none">
                  <span className="text-[1.35em] leading-none">H</span>EADQUARTER
                </span>
              </p>
              <img
                alt="Team collaborating with AI around a laptop"
                className="relative z-10 h-auto w-full object-contain drop-shadow-2xl"
                src="/hero-illustration.png"
              />
              <p className="relative z-10 mt-3 w-full text-center text-[clamp(0.85rem,1.45vw,1.25rem)] font-light italic tracking-[0.04em] text-zinc-600 dark:text-zinc-300">
                Where ideas take shape and look beyond the horizon...
              </p>
            </div>
          </div>
        </section>

        {/* Project cards are generated from the projects array in portfolioData.js. */}
        <section
          aria-labelledby="work-heading"
          className="section-anchor mx-auto max-w-[90rem] px-5 py-12 sm:px-8 sm:py-16"
          id="work"
        >
          <Reveal>
            <SectionHeading
              description="A selection of things I’ve built across developer tooling, mobile, web, and connected devices."
              eyebrow="Selected work"
              number="01 / 05"
              title="Selected engineering work"
              titleId="work-heading"
              accentClass="accent-text-soft"
              accentLineClass="accent-line"
            />
          </Reveal>
          <div
            aria-label="Filter projects by area"
            className="mb-5 flex flex-wrap gap-2"
            role="group"
          >
            {projectFilters.map((filter) => (
              <button
                aria-pressed={projectFilter === filter.value}
                className="project-filter min-h-10 rounded-full px-3.5 text-sm transition-colors"
                key={filter.value}
                onClick={() => {
                  setProjectFilter(filter.value);
                  setActiveSkill(null);
                }}
                title={`Show ${filter.label} projects`}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mb-3 font-mono text-xs text-zinc-500">
            {visibleProjects.length}{" "}
            {visibleProjects.length === 1 ? "project" : "projects"}
            {activeSkill ? ` · Highlighted skill: ${activeSkill}` : ""}
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            {visibleProjects.map((project) => (
              <ProjectCard
                highlighted={Boolean(
                  activeSkill && project.techStack.includes(activeSkill),
                )}
                hasSkillFilter={Boolean(activeSkill && relatedProjects.length > 0)}
                index={projects.indexOf(project)}
                key={project.title}
                onInspect={setSelectedProject}
                project={project}
              />
            ))}
          </div>
        </section>

        {/* Skill groups are rendered as compact rows instead of large cards. */}
        <section
          aria-labelledby="expertise-heading"
          className="section-anchor"
          id="expertise"
        >
          <div className="mx-auto max-w-[90rem] px-5 py-12 sm:px-8 sm:py-16">
            <Reveal>
              <SectionHeading
                description="Languages, frameworks, hardware, and systems used in projects and coursework."
                eyebrow="Technical focus"
                number="02 / 05"
                title="Tools and systems"
                titleId="expertise-heading"
              />
            </Reveal>
            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];
                return (
                  <Reveal delay={index * 0.03} key={group.title}>
                    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-6">
                      <div className="flex shrink-0 items-center gap-2.5 sm:w-56">
                        <span className="glass-badge grid h-8 w-8 shrink-0 place-items-center rounded-lg">
                          <Icon aria-hidden="true" size={15} />
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-100">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="flex flex-1 flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <li key={skill}>
                            <button
                              aria-pressed={activeSkill === skill}
                              className={`skill-chip min-h-8 rounded-full px-3 py-1 text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${activeSkill === skill
                                ? "skill-chip-active"
                                : "glass-control accent-hover"
                                }`}
                              onClick={() => selectSkill(skill)}
                              title={`Highlight projects using ${skill}`}
                              type="button"
                            >
                              {skill}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            {activeSkill && (
              <div
                aria-live="polite"
                className="mt-6 flex flex-col gap-3 border-l-2 accent-border pl-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm leading-6 text-zinc-400">
                  <strong className="font-semibold text-zinc-100">
                    {activeSkill}:
                  </strong>{" "}
                  {relatedProjects.length
                    ? `used in ${relatedProjects
                      .map((project) => project.title)
                      .join(", ")}.`
                    : "no listed project currently uses this skill."}
                </p>
                {relatedProjects.length > 0 && (
                  <button
                    className="min-h-9 shrink-0 text-left text-sm font-medium accent-text underline accent-decoration underline-offset-4 sm:text-right"
                    onClick={() => jumpToSection("work")}
                    title={`Show projects using ${activeSkill}`}
                    type="button"
                  >
                    View highlighted projects
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Publication details come from the research object in portfolioData.js. */}
        {/* Combined Background & Academics + Contact section */}
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-start gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-12 md:gap-12">
          <section
            aria-labelledby="about-heading"
            className="section-anchor md:col-span-7"
            id="about"
          >
            <div className="max-w-3xl">
            <Reveal>
              <SectionHeading
                eyebrow="Background"
                number="03 / 05"
                title="Background & Academics"
                titleId="about-heading"
              />
            </Reveal>
            <div className="flex flex-col gap-8">
            <Reveal>
              <article className="py-2">
                <div className="mb-2.5 flex items-center gap-2">
                  <GraduationCap
                    aria-hidden="true"
                    className="accent-text"
                    size={15}
                  />
                  <p className="text-xs font-medium uppercase tracking-[0.17em] text-zinc-400">
                    Education
                  </p>
                </div>
                <h3 className="text-base font-semibold leading-snug text-zinc-100 sm:text-lg">
                  {education.degree}
                </h3>
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/90 p-1.5 shadow-sm sm:h-11 sm:w-11">
                    <img
                      alt="AIUB logo"
                      className="h-full w-full object-contain"
                      src="/AIUB.png"
                    />
                  </span>
                  <p className="text-sm font-medium text-zinc-200 sm:text-base">
                    {education.institution}
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="py-2">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Award
                      aria-hidden="true"
                      className="accent-text"
                      size={15}
                    />
                    <p className="text-xs font-medium uppercase tracking-[0.17em] text-zinc-400">
                      Certification
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-zinc-500 sm:text-sm">
                    {certification.date}
                  </p>
                </div>
                <h3 className="text-base font-semibold leading-snug text-zinc-100 sm:text-lg">
                  {certification.title}
                </h3>
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/90 p-1.5 shadow-sm sm:h-11 sm:w-11">
                    <img
                      alt="Cisco logo"
                      className="h-full w-full object-contain"
                      src="/Cisco.png"
                    />
                  </span>
                  <p className="text-sm font-medium text-zinc-200 sm:text-base">
                    {certification.issuer}
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="group py-2">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <BookOpen
                      aria-hidden="true"
                      className="accent-text"
                      size={15}
                    />
                    <p className="text-xs font-medium uppercase tracking-[0.17em] text-zinc-400">
                      Published work
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-zinc-500 sm:text-sm">
                    {research.date}
                  </p>
                </div>
                <h3
                  className="text-base font-semibold leading-snug text-zinc-100 sm:text-lg"
                  id="research-heading"
                >
                  {research.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/90 p-1.5 shadow-sm sm:h-11 sm:w-11">
                      <img
                        alt="IEOM logo"
                        className="h-full w-full object-contain"
                        src="/IEOM.png"
                      />
                    </span>
                    <p className="text-sm font-medium text-zinc-200 sm:text-base">
                      {research.venue}
                    </p>
                  </div>
                  <a
                    className="accent-text inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    href={research.url}
                    rel="noreferrer"
                    target="_blank"
                    title="Open the published paper on ResearchGate"
                  >
                    Read paper
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={16}
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
          </div>
          </section>

          {/* Update contact copy and links here; profile details come from portfolioData.js. */}
          <section
            aria-labelledby="contact-heading"
            className="section-anchor md:col-span-5"
            id="contact"
          >
            <Reveal>
              <div className="relative border-t border-zinc-700 py-6 md:border-t-0 md:py-0">
                <div className="relative space-y-6">
                  <div className="min-w-0">
                    <p className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] accent-text-soft">
                      <span className="h-px w-6 accent-line" />
                      Contact
                    </p>
                    <h2
                      className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-zinc-100 sm:text-3xl"
                      id="contact-heading"
                    >
                      Software, systems, and engineering.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                      Open to conversations about software, hardware, and
                      engineering opportunities.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {personalInfo.socialLinks.map((social) => (
                        <SocialLink {...social} compact key={social.label} />
                      ))}
                    </div>
                  </div>
                  <div className="w-full space-y-3">
                    <div className="glass-badge inline-flex w-fit items-center gap-3 rounded-full px-4 py-2.5 text-sm">
                      <a
                        className="inline-flex items-center gap-2.5 text-black transition-opacity hover:opacity-75 dark:text-white"
                        href={`mailto:${personalInfo.email}`}
                        title={`Email ${personalInfo.name}`}
                      >
                        <img
                          alt="Email"
                          className="h-[17px] w-[17px] shrink-0 object-contain"
                          src="/mail.png"
                        />
                        <span>{personalInfo.email}</span>
                      </a>
                      <button
                        aria-label="Copy email address"
                        className="ml-1 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-neutral-400 dark:hover:text-neutral-100"
                        onClick={copyEmail}
                        title="Copy email address to clipboard"
                        type="button"
                      >
                        {notice === "Email copied to clipboard." ? (
                          <>
                            <Check aria-hidden="true" className="text-emerald-500" size={15} />
                            <span className="text-xs font-medium text-emerald-500">
                              Copied!
                            </span>
                          </>
                        ) : (
                          <Copy aria-hidden="true" size={15} />
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 px-1 pt-2 text-xs text-zinc-500">
                      <span className="inline-flex items-center gap-2">
                        <MapPin aria-hidden="true" size={14} />
                        {personalInfo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      {cvDialogOpen && (
        <dialog
          aria-describedby="cv-dialog-description"
          aria-labelledby="cv-dialog-title"
          aria-modal="true"
          className="glass-dialog no-print m-auto max-h-[85vh] w-[min(92vw,34rem)] overflow-y-auto p-0 text-zinc-100 backdrop:bg-zinc-950/70"
          id="cv-dialog"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onClose={() => setCvDialogOpen(false)}
          ref={cvDialogRef}
          role="dialog"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider accent-text">
                  CV access
                </p>
                <h2
                  className="text-2xl font-semibold tracking-tight text-zinc-100"
                  id="cv-dialog-title"
                >
                  Request my full CV
                </h2>
              </div>
              <button
                aria-label="Close CV sharing options"
                autoFocus
                className="glass-control grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => cvDialogRef.current?.close()}
                title="Close CV sharing options"
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <p
              className="text-sm leading-7 text-zinc-400"
              id="cv-dialog-description"
            >
              I share my full, print-ready CV on request. Email or message me on
              LinkedIn, and I’ll send it directly.
            </p>
            <div className="editorial-panel mt-5 p-4">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Email
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  className="break-all text-sm font-medium accent-text underline accent-decoration underline-offset-4"
                  href={`mailto:${personalInfo.email}`}
                  title={`Email ${personalInfo.name}`}
                >
                  {personalInfo.email}
                </a>
                <button
                  aria-label={`Copy ${personalInfo.email} to clipboard`}
                  className="glass-control accent-hover inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  onClick={() => copyEmail(setCvCopyStatus)}
                  title="Copy email address to clipboard"
                  type="button"
                >
                  <Copy aria-hidden="true" size={15} />
                  Copy email
                </button>
              </div>
            </div>
            <p
              aria-live="polite"
              className="min-h-5 pt-2 text-xs accent-text"
              role="status"
            >
              {cvCopyStatus}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                aria-label="Request a copy of my CV by email"
                className="glass-primary inline-flex min-h-9 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                  "Requesting a copy of your CV",
                )}`}
                title="Request a copy of my CV by email"
              >
                Request CV via email
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              {personalInfo.socialLinks
                .filter((social) => social.label === "LinkedIn")
                .map((social) => (
                  <a
                    aria-label={`Contact ${personalInfo.name} on LinkedIn`}
                    className="glass-control accent-hover inline-flex min-h-9 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    href={social.url}
                    key={social.label}
                    rel="noreferrer"
                    target="_blank"
                    title={`Contact ${personalInfo.name} on LinkedIn`}
                  >
                    Contact on LinkedIn
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                ))}
            </div>
          </div>
        </dialog>
      )}

      {selectedProject && (
        <dialog
          aria-labelledby="project-dialog-title"
          aria-describedby="project-dialog-description"
          aria-modal="true"
          className="glass-dialog no-print m-auto max-h-[85vh] w-[min(92vw,44rem)] overflow-y-auto p-0 text-zinc-100 backdrop:bg-zinc-950/70"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onClose={() => setSelectedProject(null)}
          ref={projectDialogRef}
        >
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider accent-text">
                  {selectedProject.category}
                  {selectedProject.status ? ` · ${selectedProject.status}` : ""}
                </p>
                <h2
                  className="text-2xl font-semibold leading-tight tracking-tight"
                  id="project-dialog-title"
                >
                  {selectedProject.title}
                </h2>
              </div>
              <button
                aria-label={`Close details for ${selectedProject.title}`}
                autoFocus
                className="glass-control grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => projectDialogRef.current?.close()}
                title="Close project details"
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <p
              className="max-w-3xl text-sm leading-7 text-zinc-400"
              id="project-dialog-description"
            >
              {selectedProject.description}
            </p>
            <h3 className="mb-3 mt-5 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Architecture / key highlights
            </h3>
            <ul className="space-y-3">
              {selectedProject.highlights.map((highlight) => (
                <li
                  className="flex gap-3 text-sm leading-6 text-zinc-400"
                  key={highlight}
                >
                  <span
                    aria-hidden="true"
                    className="accent-fill mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-zinc-800 pt-4">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Technologies
              </h3>
              <ul className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((technology) => (
                  <li
                    className="glass-badge rounded-full px-2.5 py-1 font-mono text-xs"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              {selectedProject.statusNote && (
                <p className="mt-4 border-l-2 accent-border pl-3 text-sm leading-6 text-zinc-400">
                  {selectedProject.statusNote}
                </p>
              )}
            </div>
          </div>
        </dialog>
      )}

      <dialog
        aria-labelledby="command-dialog-title"
        aria-modal="true"
        className="glass-dialog no-print m-auto max-h-[85vh] w-[min(92vw,38rem)] overflow-y-auto p-0 text-zinc-100 backdrop:bg-zinc-950/70"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setCommandOpen(false)}
        ref={commandDialogRef}
      >
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-semibold" id="command-dialog-title">
              Quick jump
            </h2>
            <button
              aria-label="Close quick-jump menu"
              className="glass-control grid h-9 w-9 place-items-center rounded-full text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => commandDialogRef.current?.close()}
              title="Close quick-jump menu"
              type="button"
            >
              <X aria-hidden="true" size={17} />
            </button>
          </div>
          <label className="mb-4 flex items-center gap-3 border border-zinc-700 px-3">
            <Search
              aria-hidden="true"
              className="shrink-0 text-zinc-500"
              size={17}
            />
            <input
              aria-label="Search quick-jump commands"
              autoComplete="off"
              className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
              onChange={(event) => setCommandQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && filteredCommands[0]) {
                  event.preventDefault();
                  runCommand(filteredCommands[0]);
                }
              }}
              placeholder="Search sections and actions"
              ref={commandSearchRef}
              type="search"
              value={commandQuery}
            />
            <kbd className="hidden font-mono text-[10px] text-zinc-500 sm:inline">
              ESC
            </kbd>
          </label>
          <ul
            aria-label="Quick-jump results"
            className="max-h-[55vh] space-y-1 overflow-y-auto"
          >
            {filteredCommands.map((command) => (
              <li key={command.id}>
                <button
                  className="glass-control flex min-h-10 w-full items-center justify-between gap-4 rounded-xl px-3 text-left focus-visible:outline focus-visible:outline-2"
                  onClick={() => runCommand(command)}
                  title={command.label}
                  type="button"
                >
                  <span className="text-sm font-medium">{command.label}</span>
                  <span className="text-right text-xs text-zinc-500">
                    {command.description}
                  </span>
                </button>
              </li>
            ))}
            {filteredCommands.length === 0 && (
              <li className="px-3 py-5 text-sm text-zinc-500">
                No matching commands.
              </li>
            )}
          </ul>
        </div>
      </dialog>

      {/* Footer name and year are generated from the current date and profile data. */}
      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 pt-6 pb-20 text-xs text-zinc-400 sm:px-8 sm:pb-10">
          <p>
            © {new Date().getFullYear()} {personalInfo.name} · Built with care.
          </p>
        </div>
      </footer>

      <div
        aria-live="polite"
        className={`glass-control no-print fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full px-4 py-3 text-sm text-zinc-100 ${notice
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
          }`}
        role="status"
      >
        {notice}
      </div>
    </>
  );
}