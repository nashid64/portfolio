"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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

// These keys must match the social link labels in portfolioData.js.
const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  ResearchGate: BookOpen,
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
      className={`glass-control inline-flex items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
        compact ? "p-2" : "px-3.5 py-2 text-sm"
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
        <p className={`mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] ${accentClass || "accent-text-soft"}`}>
          <span className={`h-px w-6 ${accentLineClass || "accent-line"}`} />
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-zinc-100 sm:text-3xl" id={titleId}>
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
        className={`project-card flex h-full flex-col p-5 ${
          highlighted ? "project-card-highlighted" : ""
        } ${hasSkillFilter && !highlighted ? "project-card-muted" : ""}`}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
            <span className="project-category-dot h-1.5 w-1.5 rounded-full" />
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.status && (
              <span className="status-badge rounded-full px-2.5 py-1 font-mono text-[11px]">
                {project.status}
              </span>
            )}
            {project.featured && (
              <span className="project-selected rounded-full px-2 py-1 font-mono text-[10px] uppercase tracking-wider">
                Selected
              </span>
            )}
            <span className="font-mono text-[11px] text-zinc-500">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <h3 className="mb-2 text-lg font-semibold leading-snug tracking-tight text-zinc-100">
          {project.title}
        </h3>
        <p className="line-clamp-3 flex-1 text-sm leading-6 text-zinc-400">
          {project.description}
        </p>
        <ul aria-label={`${project.title} technologies`} className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((technology) => (
            <li
              className="project-tech-pill rounded-full px-2.5 py-0.5 text-xs text-zinc-300"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        {project.statusNote && (
          <p className="mt-3 border-l-2 accent-border pl-3 text-xs leading-5 text-zinc-400">
            {project.statusNote}
          </p>
        )}
        <div className="project-card-footer mt-4 flex flex-wrap gap-1.5 border-t pt-3">
          {project.links.map((link) => (
            <a
              className="project-link inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium"
              href={link.url}
              key={link.label}
              rel="noreferrer"
              target="_blank"
              title={`${project.title} — ${link.label}`}
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
          <button
            aria-haspopup="dialog"
            className="project-link project-link-secondary inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium"
            onClick={() => onInspect(project)}
            title={`View architecture and highlights for ${project.title}`}
            type="button"
          >
            Architecture & highlights
            <ArrowUpRight aria-hidden="true" size={14} />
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
      setFeedback("Email copied to clipboard.");
    } catch {
      setFeedback("Could not copy automatically. Please use the email link.");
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
    const nextTheme =
      root.dataset.theme === "dark" ? "light" : "dark";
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

      {/* Edit the sticky site navigation here; its links are configured above. */}
      <header className="site-nav nav-surface sticky top-0 z-50 border-b border-zinc-800/70 print:hidden">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8"
        >
          <a
            aria-label={`${personalInfo.name}, home`}
            className="group flex items-center gap-2.5"
            href="#home"
          >
            <span className="glass-control grid h-8 w-8 place-items-center rounded-lg text-[10px] font-semibold tracking-wide accent-text">
              {personalInfo.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-zinc-200 sm:block">
              {personalInfo.name}
            </span>
          </a>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-4 overflow-x-auto pl-2 sm:gap-7">
            {navigation.map(([label, href]) => (
              <a
                className="whitespace-nowrap py-2 text-xs font-medium text-zinc-400 transition hover:text-zinc-100 sm:text-sm"
                href={href}
                key={label}
                title={`Jump to ${label}`}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            aria-label="Toggle light and dark mode"
            className="glass-control accent-hover grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={toggleTheme}
            title="Toggle light and dark mode"
            type="button"
          >
            <Sun
              aria-hidden="true"
              className="theme-icon-dark"
              size={17}
            />
            <Moon
              aria-hidden="true"
              className="theme-icon-light"
              size={17}
            />
          </button>
          <button
            aria-haspopup="dialog"
            aria-label="Open quick-jump menu (Ctrl+K or Command+K)"
            className="glass-control accent-hover inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-medium text-zinc-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => {
              setCommandQuery("");
              setCommandOpen(true);
            }}
            title="Quick jump (Ctrl+K / Command+K)"
            type="button"
          >
            <Search aria-hidden="true" size={15} />
            <span className="hidden sm:inline">Quick jump</span>
            <kbd className="hidden font-mono text-[10px] sm:inline">Ctrl K</kbd>
          </button>
        </nav>
      </header>

      <main id="main">
        {/* Hero: portrait, introduction, CV access action, and primary action. */}
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-[70svh] items-center overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:py-12"
          id="home"
        >
          <div aria-hidden="true" className="hero-wallpaper">
            <div className="hero-sky hero-sky-night" />
            <div className="hero-sky hero-sky-day" />
            <svg
              className="hero-celestial-art"
              fill="none"
              viewBox="0 0 600 600"
            >
              <defs>
                <radialGradient id="hero-sun-glow">
                  <stop offset="0" stopColor="#fbbf24" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hero-sun-core" cx="35%" cy="30%">
                  <stop offset="0" stopColor="#fff7cc" />
                  <stop offset="1" stopColor="#f59e0b" />
                </radialGradient>
                <radialGradient id="hero-moon-glow">
                  <stop offset="0" stopColor="#93c5fd" stopOpacity="0.24" />
                  <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g className="hero-celestial-sun">
                <circle cx="300" cy="300" r="238" fill="url(#hero-sun-glow)" />
                <path
                  className="hero-sun-rays"
                  d="M300 184v-30m0 292v-30m116-116h30m-292 0h30m198-82 21-21m-206 206 21-21m164 0 21 21M219 219l-21-21"
                />
                <circle
                  cx="300"
                  cy="300"
                  r="72"
                  fill="url(#hero-sun-core)"
                />
              </g>
              <g className="hero-celestial-moon">
                <circle cx="300" cy="300" r="238" fill="url(#hero-moon-glow)" />
                <path
                  className="hero-moon-shape"
                  d="M363 191c-29-24-72-22-99 5-34 34-31 90 7 121 37 31 89 20 111-18-27 22-68 18-91-9-28-33-15-80 21-100 16-9 35-10 51 1Z"
                />
                <g className="hero-night-stars">
                  <path d="M398 310v12m-6-6h12M206 302v9m-4.5-4.5h9M437 179v8m-4-4h8" />
                </g>
              </g>
            </svg>
          </div>
          <div
            className="relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-6 md:flex-row md:gap-9"
          >
            <div className="w-full max-w-[11rem] shrink-0 sm:max-w-[13rem] lg:max-w-[14rem]">
              <div className="glass-frame relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-900">
                {portraitFailed ? (
                  <div
                    aria-label={`Portrait unavailable for ${personalInfo.name}`}
                    className="grid h-full w-full place-items-center text-center"
                    role="img"
                  >
                    <span className="font-mono text-2xl font-semibold tracking-widest accent-text">
                      {personalInfo.initials}
                    </span>
                  </div>
                ) : (
                  <Image
                    alt={`Portrait of ${personalInfo.name}`}
                    className="object-cover object-[50%_18%] contrast-[1.03] saturate-[0.95]"
                    fill
                    onError={() => setPortraitFailed(true)}
                    priority
                    sizes="(min-width: 1024px) 224px, (min-width: 640px) 208px, 176px"
                    src={portraitImage}
                  />
                )}
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500 sm:text-[11px]">
                Dhaka, Bangladesh <span aria-hidden="true">·</span> AIUB CSE
              </p>
            </div>
            <div className="w-full max-w-2xl text-center md:text-left">
              <p className="hero-location glass-badge mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium sm:mb-2">
                <MapPin aria-hidden="true" className="accent-text" size={14} />
                {personalInfo.location}
              </p>
              <p className="hero-tagline mb-2 text-xs font-medium tracking-wide accent-text sm:text-sm">
                {personalInfo.tagline}
              </p>
              <h1
                className="name-display max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl"
                id="hero-title"
              >
                {personalInfo.name.split(" ").slice(0, 2).join(" ")}
                <br />
                <span>
                  {personalInfo.name.split(" ").slice(2).join(" ")}
                </span>
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-zinc-400 md:mx-0 sm:text-base">
                {personalInfo.bio}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <button
                  aria-haspopup="dialog"
                  className="glass-primary inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  onClick={openCvDialog}
                  title="Open CV sharing options"
                  type="button"
                >
                  <Printer aria-hidden="true" size={17} />
                  View / print CV
                </button>
                <a
                  className="glass-control inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  href="#work"
                >
                  Explore my work
                  <ArrowDown aria-hidden="true" size={15} />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {personalInfo.socialLinks.map((social) => (
                  <SocialLink {...social} key={social.label} />
                ))}
                <a
                  aria-label={`Email ${personalInfo.name}`}
                  className="glass-control inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-zinc-300"
                  href={`mailto:${personalInfo.email}`}
                  title={`Email ${personalInfo.name}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Project cards are generated from the projects array in portfolioData.js. */}
        <section
          aria-labelledby="work-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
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
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
            {activeSkill ? ` · Highlighted skill: ${activeSkill}` : ""}
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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

        {/* Skill cards are generated from skillGroups in portfolioData.js. */}
        <section
          aria-labelledby="expertise-heading"
          className="glass-band section-anchor border-y"
          id="expertise"
        >
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
            <Reveal>
              <SectionHeading
                description="Languages, frameworks, hardware, and systems used in projects and coursework."
                eyebrow="Technical focus"
                number="02 / 05"
                title="Tools and systems"
                titleId="expertise-heading"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];
                return (
                  <Reveal delay={(index % 3) * 0.06} key={group.title}>
                    <article className="editorial-panel h-full p-4 sm:p-5">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="glass-badge grid h-9 w-9 place-items-center rounded-xl">
                          <Icon aria-hidden="true" size={17} />
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-100">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <li key={skill}>
                            <button
                              aria-pressed={activeSkill === skill}
                              className={`skill-chip min-h-9 rounded-full px-3 py-1 text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                                activeSkill === skill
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
                    </article>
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
                  <strong className="font-semibold text-zinc-100">{activeSkill}:</strong>{" "}
                  {relatedProjects.length
                    ? `used in ${relatedProjects.map((project) => project.title).join(", ")}.`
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
        <section
          aria-labelledby="research-section-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
          id="research"
        >
          <Reveal>
            <SectionHeading
              eyebrow="Research"
              number="03 / 05"
              title="Published work"
              titleId="research-section-heading"
            />
          </Reveal>
          <Reveal>
            <article className="editorial-panel p-5 sm:p-6">
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-3xl">
                  <span className="glass-badge mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs">
                    <BookOpen aria-hidden="true" className="accent-text" size={14} />
                    {research.venue}
                  </span>
                  <h3
                    className="text-lg font-semibold leading-snug tracking-tight text-zinc-100 sm:text-xl"
                    id="research-heading"
                  >
                    {research.title}
                  </h3>
                  <p className="mt-3 text-xs text-zinc-500">{research.date}</p>
                </div>
                <a
                  className="glass-control accent-hover inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  href={research.url}
                  rel="noreferrer"
                  target="_blank"
                  title="Open the published paper on ResearchGate"
                >
                  Read paper
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          </Reveal>
        </section>

        {/* Education and certification details come from portfolioData.js. */}
        <section
          aria-labelledby="about-heading"
          className="glass-band section-anchor border-y"
          id="about"
        >
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
            <Reveal>
              <SectionHeading
                eyebrow="Background"
                number="04 / 05"
                title="Education and certification"
                titleId="about-heading"
              />
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="editorial-panel h-full p-5">
                  <span className="glass-badge mb-4 grid h-9 w-9 place-items-center rounded-xl">
                    <GraduationCap aria-hidden="true" size={19} />
                  </span>
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.17em] text-zinc-500">
                    Education
                  </p>
                  <h3 className="text-base font-semibold leading-snug text-zinc-100">
                    {education.degree}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {education.institution}
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.08}>
                <article className="editorial-panel h-full p-5">
                  <span className="glass-badge mb-4 grid h-9 w-9 place-items-center rounded-xl">
                    <Award aria-hidden="true" size={19} />
                  </span>
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.17em] text-zinc-500">
                    Certification
                  </p>
                  <h3 className="text-base font-semibold leading-snug text-zinc-100">
                    {certification.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {certification.issuer}
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">{certification.date}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Update contact copy and links here; profile details come from portfolioData.js. */}
        <section
          aria-labelledby="contact-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
          id="contact"
        >
          <Reveal>
            <div className="relative border-t border-zinc-700 py-6 sm:py-8">
              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] accent-text-soft">
                    <span className="h-px w-6 accent-line" />
                    Contact
                  </p>
                  <h2
                    className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-zinc-100 sm:text-4xl"
                    id="contact-heading"
                  >
                    Software, systems, and engineering.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                    Open to conversations about software, hardware, and engineering opportunities.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {personalInfo.socialLinks.map((social) => (
                      <SocialLink {...social} compact key={social.label} />
                    ))}
                  </div>
                </div>
                <div className="w-full space-y-3 lg:w-[320px]">
                  <a
                    className="glass-control flex h-11 w-full min-w-0 items-center gap-3 rounded-2xl px-4 text-sm text-zinc-200"
                    href={`mailto:${personalInfo.email}`}
                    title={`Email ${personalInfo.name}`}
                  >
                    <Mail aria-hidden="true" className="shrink-0 accent-text" size={17} />
                    <span className="min-w-0 truncate" title={personalInfo.email}>
                      {personalInfo.email}
                    </span>
                  </a>
                  <button
                    aria-label="Copy email address"
                    className="glass-primary flex h-11 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    onClick={copyEmail}
                    title="Copy email address to clipboard"
                    type="button"
                  >
                    {notice === "Email copied to clipboard." ? (
                      <Check aria-hidden="true" size={16} />
                    ) : (
                      <Copy aria-hidden="true" size={16} />
                    )}
                    {notice === "Email copied to clipboard." ? "Email copied" : "Copy email"}
                  </button>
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
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent("Requesting a copy of your CV")}`}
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
            <p className="max-w-3xl text-sm leading-7 text-zinc-400" id="project-dialog-description">
              {selectedProject.description}
            </p>
            <h3 className="mb-3 mt-5 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Architecture / key highlights
            </h3>
            <ul className="space-y-3">
              {selectedProject.highlights.map((highlight) => (
                <li className="flex gap-3 text-sm leading-6 text-zinc-400" key={highlight}>
                  <span aria-hidden="true" className="accent-fill mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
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
            <Search aria-hidden="true" className="shrink-0 text-zinc-500" size={17} />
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
            <kbd className="hidden font-mono text-[10px] text-zinc-500 sm:inline">ESC</kbd>
          </label>
          <ul aria-label="Quick-jump results" className="max-h-[55vh] space-y-1 overflow-y-auto">
            {filteredCommands.map((command) => (
              <li key={command.id}>
                <button
                  className="glass-control flex min-h-10 w-full items-center justify-between gap-4 rounded-xl px-3 text-left focus-visible:outline focus-visible:outline-2"
                  onClick={() => runCommand(command)}
                  title={command.label}
                  type="button"
                >
                  <span className="text-sm font-medium">{command.label}</span>
                  <span className="text-right text-xs text-zinc-500">{command.description}</span>
                </button>
              </li>
            ))}
            {filteredCommands.length === 0 && (
              <li className="px-3 py-5 text-sm text-zinc-500">No matching commands.</li>
            )}
          </ul>
        </div>
      </dialog>

      {/* Footer name and year are generated from the current date and profile data. */}
      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs text-zinc-400 sm:px-8">
          <p>© {new Date().getFullYear()} {personalInfo.name} · Built with care.</p>
        </div>
      </footer>

      <div
        aria-live="polite"
        className={`glass-control no-print fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full px-4 py-3 text-sm text-zinc-100 ${
          notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        role="status"
      >
        {notice}
      </div>
    </>
  );
}
