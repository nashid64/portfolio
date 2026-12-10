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
  Network,
  Printer,
  Search,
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
      initial={reduceMotion ? false : { y: 8 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.24, delay, ease: "easeOut" }}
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
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/70 text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
        compact ? "p-2.5" : "px-4 py-2.5 text-sm"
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

function SectionHeading({ eyebrow, title, description, number, titleId }) {
  return (
    <div className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-teal-700/80">
          <span className="h-px w-6 bg-teal-700/60" />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.045em] text-zinc-100 sm:text-4xl" id={titleId}>
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-7 text-zinc-400 sm:text-right">
          {description}
        </p>
      )}
      {number && (
        <span className="hidden font-mono text-sm text-zinc-600 sm:block">
          {number}
        </span>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  gridClass,
  highlighted,
  hasSkillFilter,
  onInspect,
}) {
  return (
    <Reveal className={gridClass} delay={(index % 2) * 0.04}>
      <article
        className={`flex h-full flex-col border-t-2 bg-white p-6 transition-colors duration-200 sm:p-8 ${
          highlighted
            ? "border-teal-700 bg-teal-50/60"
            : hasSkillFilter
              ? "border-zinc-800 opacity-50"
              : project.featured
                ? "border-teal-700"
                : "border-zinc-800"
        }`}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-700/70" />
            {project.category}
          </span>
          <div className="flex items-center gap-3">
            {project.status && (
              <span className="rounded-full bg-amber-50 px-2.5 py-1 font-mono text-[11px] text-amber-900">
                {project.status}
              </span>
            )}
            {project.featured && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-teal-800">
                Selected
              </span>
            )}
            <span className="font-mono text-xs text-zinc-500">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-zinc-100 sm:text-[1.35rem]">
          {project.title}
        </h3>
        <p className="flex-1 text-sm leading-7 text-zinc-400">
          {project.description}
        </p>
        <ul aria-label={`${project.title} technologies`} className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((technology) => (
            <li
              className="rounded-sm bg-zinc-900 px-2 py-1 font-mono text-[11px] text-zinc-500"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        {project.statusNote && (
          <p className="mt-5 border-l-2 border-amber-500 pl-3 text-sm leading-6 text-zinc-500">
            {project.statusNote}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800 pt-5">
          {project.links.map((link) => (
            <a
              className="inline-flex min-h-10 items-center gap-2 bg-zinc-900 px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-teal-50 hover:text-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
            className="inline-flex min-h-10 items-center gap-2 px-3.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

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
      <header className="site-nav sticky top-0 z-50 border-b border-zinc-800/70 bg-white/95 print:hidden">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8"
        >
          <a
            aria-label={`${personalInfo.name}, home`}
            className="group flex items-center gap-2.5"
            href="#home"
          >
            <span className="grid h-8 w-8 place-items-center border border-zinc-700/80 bg-zinc-900 text-[10px] font-semibold tracking-wide text-teal-800 transition group-hover:border-teal-700/50">
              {personalInfo.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-zinc-200 sm:block">
              {personalInfo.name}
            </span>
          </a>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-4 overflow-x-auto pl-2 sm:gap-7">
            {navigation.map(([label, href]) => (
              <a
                className="whitespace-nowrap py-2 text-xs font-medium text-zinc-400 transition hover:text-zinc-950 sm:text-sm"
                href={href}
                key={label}
                title={`Jump to ${label}`}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            aria-haspopup="dialog"
            aria-label="Open quick-jump menu (Ctrl+K or Command+K)"
            className="inline-flex h-10 shrink-0 items-center gap-2 border border-zinc-800 px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-3"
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
          className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden px-5 py-14 sm:px-8 lg:py-20"
          id="home"
        >
          <div
            className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-8 md:flex-row md:gap-12 lg:gap-16"
          >
            <div className="w-full max-w-[11rem] shrink-0 sm:max-w-[13rem] lg:max-w-[14rem]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
                {portraitFailed ? (
                  <div
                    aria-label={`Portrait unavailable for ${personalInfo.name}`}
                    className="grid h-full w-full place-items-center text-center"
                    role="img"
                  >
                    <span className="font-mono text-2xl font-semibold tracking-widest text-teal-800">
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
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-xs font-medium text-zinc-300 sm:mb-2 sm:px-2 sm:py-1 sm:text-[11px] lg:mb-5 lg:px-3.5 lg:py-2 lg:text-xs">
                <MapPin aria-hidden="true" className="text-teal-700" size={14} />
                {personalInfo.location}
              </p>
              <p className="mb-4 text-sm font-medium tracking-wide text-teal-700/90 sm:mb-2 sm:text-xs sm:leading-4 lg:mb-4 lg:text-sm lg:leading-normal">
                {personalInfo.tagline}
              </p>
              <h1
                className="name-display max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-4xl md:text-5xl lg:text-7xl"
                id="hero-title"
              >
                {personalInfo.name.split(" ").slice(0, 2).join(" ")}
                <br />
                <span>
                  {personalInfo.name.split(" ").slice(2).join(" ")}
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-600 md:mx-0 lg:text-lg lg:leading-8">
                {personalInfo.bio}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-3 sm:gap-2 md:justify-start lg:mt-8 lg:gap-3">
                <button
                  aria-haspopup="dialog"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:min-h-10 sm:px-3 sm:text-xs lg:min-h-12 lg:px-5 lg:text-sm"
                  onClick={openCvDialog}
                  title="Open CV sharing options"
                  type="button"
                >
                  <Printer aria-hidden="true" size={17} />
                  View / print CV
                </button>
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/50 px-5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400 sm:min-h-10 sm:px-3 sm:text-xs lg:min-h-12 lg:px-5 lg:text-sm"
                  href="#work"
                >
                  Explore my work
                  <ArrowDown aria-hidden="true" size={15} />
                </a>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-2 md:justify-start">
                {personalInfo.socialLinks.map((social) => (
                  <SocialLink {...social} key={social.label} />
                ))}
                <a
                  aria-label={`Email ${personalInfo.name}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/70 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-950"
                  href={`mailto:${personalInfo.email}`}
                  title={`Email ${personalInfo.name}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  Email
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-zinc-600 lg:flex">
            Scroll to explore
            <span className="h-8 w-px bg-zinc-600" />
          </div>
        </section>

        {/* Project cards are generated from the projects array in portfolioData.js. */}
        <section
          aria-labelledby="work-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
          id="work"
        >
          <Reveal>
            <SectionHeading
              description="A selection of things I’ve built across developer tooling, mobile, web, and connected devices."
              eyebrow="Selected work"
              number="01 / 05"
              title="Selected engineering work"
              titleId="work-heading"
            />
          </Reveal>
          <div
            aria-label="Filter projects by area"
            className="mb-8 flex flex-wrap gap-2"
            role="group"
          >
            {projectFilters.map((filter) => (
              <button
                aria-pressed={projectFilter === filter.value}
                className={`min-h-10 border px-3.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  projectFilter === filter.value
                    ? "border-teal-800 bg-teal-800 text-white"
                    : "border-zinc-800 bg-white text-zinc-600 hover:border-teal-700 hover:text-teal-800"
                }`}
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
          <p aria-live="polite" className="mb-4 font-mono text-xs text-zinc-500">
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
            {activeSkill ? ` · Highlighted skill: ${activeSkill}` : ""}
          </p>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
            {visibleProjects.map((project) => {
              const isFiltered = projectFilter !== "all";
              const gridClass =
                visibleProjects.length === 1
                  ? "md:col-span-2 lg:col-span-12"
                  : isFiltered
                    ? "md:col-span-1 lg:col-span-6"
                    : project.featured === "primary"
                      ? "md:col-span-2 lg:col-span-8"
                      : project.featured === "secondary"
                        ? "md:col-span-1 lg:col-span-4"
                        : "md:col-span-1 lg:col-span-6";

              return (
                <ProjectCard
                  gridClass={gridClass}
                  highlighted={Boolean(
                    activeSkill && project.techStack.includes(activeSkill),
                  )}
                  hasSkillFilter={Boolean(activeSkill && relatedProjects.length > 0)}
                  index={projects.indexOf(project)}
                  key={project.title}
                  onInspect={setSelectedProject}
                  project={project}
                />
              );
            })}
          </div>
        </section>

        {/* Skill cards are generated from skillGroups in portfolioData.js. */}
        <section
          aria-labelledby="expertise-heading"
          className="section-anchor border-y border-zinc-800/50 bg-zinc-950/40"
          id="expertise"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal>
              <SectionHeading
                description="Languages, frameworks, hardware, and systems used in projects and coursework."
                eyebrow="Technical focus"
                number="02 / 05"
                title="Tools and systems"
                titleId="expertise-heading"
              />
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];
                return (
                  <Reveal delay={(index % 3) * 0.06} key={group.title}>
                    <article className="editorial-panel h-full border-t-2 border-zinc-800 p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center bg-teal-50 text-teal-800">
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
                              className={`min-h-9 border px-2.5 py-1.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                                activeSkill === skill
                                  ? "border-teal-800 bg-teal-800 text-white"
                                  : "border-zinc-800 bg-white text-zinc-600 hover:border-teal-700 hover:text-teal-800"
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
                className="mt-8 flex flex-col gap-3 border-l-2 border-teal-700 pl-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm leading-6 text-zinc-600">
                  <strong className="font-semibold text-zinc-100">{activeSkill}:</strong>{" "}
                  {relatedProjects.length
                    ? `used in ${relatedProjects.map((project) => project.title).join(", ")}.`
                    : "no listed project currently uses this skill."}
                </p>
                {relatedProjects.length > 0 && (
                  <button
                    className="min-h-9 shrink-0 text-left text-sm font-medium text-teal-800 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-950 sm:text-right"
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
          className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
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
            <article className="editorial-panel border-y border-zinc-800 py-6 sm:py-8">
              <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-3xl">
                  <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300">
                    <BookOpen aria-hidden="true" className="text-teal-700" size={14} />
                    {research.venue}
                  </span>
                  <h3
                    className="text-xl font-semibold leading-snug tracking-tight text-zinc-100 sm:text-2xl"
                    id="research-heading"
                  >
                    {research.title}
                  </h3>
                  <p className="mt-4 text-sm text-zinc-500">{research.date}</p>
                </div>
                <a
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-700 px-4 text-sm font-medium text-zinc-200 transition hover:border-teal-700/40 hover:bg-teal-700/[0.06] hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
          className="section-anchor border-y border-zinc-800/50 bg-zinc-950/40"
          id="about"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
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
                <article className="editorial-panel h-full border-t-2 border-zinc-800 p-6 sm:p-8">
                  <span className="mb-6 grid h-10 w-10 place-items-center bg-teal-50 text-teal-800">
                    <GraduationCap aria-hidden="true" size={19} />
                  </span>
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.17em] text-zinc-500">
                    Education
                  </p>
                  <h3 className="text-lg font-semibold leading-snug text-zinc-100">
                    {education.degree}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {education.institution}
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.08}>
                <article className="editorial-panel h-full border-t-2 border-zinc-800 p-6 sm:p-8">
                  <span className="mb-6 grid h-10 w-10 place-items-center bg-teal-50 text-teal-800">
                    <Award aria-hidden="true" size={19} />
                  </span>
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.17em] text-zinc-500">
                    Certification
                  </p>
                  <h3 className="text-lg font-semibold leading-snug text-zinc-100">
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
          className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
          id="contact"
        >
          <Reveal>
            <div className="relative border-t border-zinc-700 py-8 sm:py-10">
              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-teal-700/80">
                    <span className="h-px w-6 bg-teal-700/60" />
                    Contact
                  </p>
                  <h2
                    className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-zinc-100 sm:text-5xl"
                    id="contact-heading"
                  >
                    Software, systems, and engineering.
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                    Open to conversations about software, hardware, and engineering opportunities.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {personalInfo.socialLinks.map((social) => (
                      <SocialLink {...social} compact key={social.label} />
                    ))}
                  </div>
                </div>
                <div className="w-full space-y-3 lg:w-[320px]">
                  <a
                    className="flex h-12 w-full min-w-0 items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 text-sm text-zinc-200 transition hover:border-zinc-600"
                    href={`mailto:${personalInfo.email}`}
                    title={`Email ${personalInfo.name}`}
                  >
                    <Mail aria-hidden="true" className="shrink-0 text-teal-700" size={17} />
                    <span className="min-w-0 truncate" title={personalInfo.email}>
                      {personalInfo.email}
                    </span>
                  </a>
                  <button
                    aria-label="Copy email address"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200"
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
          className="no-print m-auto max-h-[85vh] w-[min(92vw,34rem)] overflow-y-auto rounded-xl border border-zinc-800 bg-white p-0 text-zinc-100 shadow-none backdrop:bg-zinc-950/40"
          id="cv-dialog"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onClose={() => setCvDialogOpen(false)}
          ref={cvDialogRef}
          role="dialog"
        >
          <div className="p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-5">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-teal-800">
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
                className="grid h-10 w-10 shrink-0 place-items-center border border-zinc-800 text-zinc-600 transition-colors hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                onClick={() => cvDialogRef.current?.close()}
                title="Close CV sharing options"
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <p
              className="text-sm leading-7 text-zinc-600"
              id="cv-dialog-description"
            >
              I share my full, print-ready CV on request. Email or message me on
              LinkedIn, and I’ll send it directly.
            </p>
            <div className="mt-6 border border-zinc-800 bg-zinc-50 p-4">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Email
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  className="break-all text-sm font-medium text-teal-800 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-950"
                  href={`mailto:${personalInfo.email}`}
                  title={`Email ${personalInfo.name}`}
                >
                  {personalInfo.email}
                </a>
                <button
                  aria-label={`Copy ${personalInfo.email} to clipboard`}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 border border-zinc-700 bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
              className="min-h-5 pt-2 text-xs text-teal-800"
              role="status"
            >
              {cvCopyStatus}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                aria-label="Request a copy of my CV by email"
                className="inline-flex min-h-10 items-center gap-2 bg-teal-800 px-4 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
                    className="inline-flex min-h-10 items-center gap-2 border border-zinc-700 px-4 text-sm font-medium text-zinc-700 transition-colors hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
          className="no-print m-auto max-h-[85vh] w-[min(92vw,44rem)] overflow-y-auto border border-zinc-800 bg-white p-0 text-zinc-100 shadow-2xl backdrop:bg-zinc-950/50"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onClose={() => setSelectedProject(null)}
          ref={projectDialogRef}
        >
          <div className="p-6 sm:p-9">
            <div className="mb-7 flex items-start justify-between gap-6">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-teal-800">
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
                className="grid h-10 w-10 shrink-0 place-items-center border border-zinc-800 text-zinc-600 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                onClick={() => projectDialogRef.current?.close()}
                title="Close project details"
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <p className="max-w-3xl text-sm leading-7 text-zinc-600" id="project-dialog-description">
              {selectedProject.description}
            </p>
            <h3 className="mb-3 mt-8 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Architecture / key highlights
            </h3>
            <ul className="space-y-3">
              {selectedProject.highlights.map((highlight) => (
                <li className="flex gap-3 text-sm leading-6 text-zinc-400" key={highlight}>
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-teal-700" />
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-zinc-800 pt-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Technologies
              </h3>
              <ul className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((technology) => (
                  <li
                    className="bg-zinc-900 px-2.5 py-1.5 font-mono text-xs text-zinc-400"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              {selectedProject.statusNote && (
                <p className="mt-5 border-l-2 border-amber-500 pl-3 text-sm leading-6 text-zinc-600">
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
        className="no-print m-auto max-h-[85vh] w-[min(92vw,38rem)] overflow-y-auto border border-zinc-800 bg-white p-0 text-zinc-100 shadow-2xl backdrop:bg-zinc-950/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setCommandOpen(false)}
        ref={commandDialogRef}
      >
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-semibold" id="command-dialog-title">
              Quick jump
            </h2>
            <button
              aria-label="Close quick-jump menu"
              className="grid h-9 w-9 place-items-center text-zinc-500 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
                  className="flex min-h-12 w-full items-center justify-between gap-4 px-3 text-left hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700"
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
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs text-zinc-600 sm:px-8">
          <p>© {new Date().getFullYear()} {personalInfo.name} · Built with care.</p>
        </div>
      </footer>

      <div
        aria-live="polite"
        className={`no-print fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 shadow-xl transition ${
          notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        role="status"
      >
        {notice}
      </div>
    </>
  );
}
