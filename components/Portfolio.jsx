"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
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
  Phone,
  Terminal,
} from "lucide-react";
import {
  certification,
  education,
  personalInfo,
  projects,
  research,
  skillGroups,
} from "../data/portfolioData";

const navigation = [
  ["Work", "#work"],
  ["Expertise", "#expertise"],
  ["Research", "#research"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  ResearchGate: BookOpen,
};

const skillIcons = [Code2, Layers3, Database, Network, Cpu, Terminal];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/70 text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200 ${
        compact ? "p-2.5" : "px-4 py-2.5 text-sm"
      }`}
      href={url}
      rel="noreferrer"
      target="_blank"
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
        <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-teal-200/80">
          <span className="h-px w-6 bg-teal-200/60" />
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

function ProfileBackdrop({ hasProfileImage }) {
  const [imageAvailable, setImageAvailable] = useState(hasProfileImage);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 right-0 sm:right-[40%]">
        {imageAvailable && (
          <Image
            alt=""
            className="object-cover object-[35%_58%] sm:object-[38%_62%]"
            fill
            priority
            sizes="(min-width: 640px) 60vw, 100vw"
            src="/profile.jpg"
            onError={() => setImageAvailable(false)}
          />
        )}
      </div>
      <div className="absolute inset-0 bg-[#09090b]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/70 to-transparent sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-l from-[#09090b] from-40% to-transparent sm:block" />
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={(index % 2) * 0.08}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#121215]/90 p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-200/30 hover:shadow-[0_20px_60px_-28px_rgba(74,222,198,0.22)] sm:p-7">
        <div className="relative mb-7 flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-200/70" />
            {project.category}
          </span>
          <span className="font-mono text-xs text-zinc-600">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="relative mb-3 text-xl font-semibold tracking-tight text-zinc-100 transition group-hover:text-teal-50 sm:text-[1.35rem]">
          {project.title}
        </h3>
        <p className="relative flex-1 text-sm leading-7 text-zinc-400">
          {project.description}
        </p>
        <ul aria-label={`${project.title} technologies`} className="relative mt-6 flex flex-wrap gap-2">
          {project.techStack.map((technology) => (
            <li
              className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-400"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="relative mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
            {project.links.map((link) => (
              <a
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-700/80 px-3.5 text-xs font-medium text-zinc-200 transition hover:border-teal-200/50 hover:bg-teal-200/[0.06] hover:text-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
                href={link.url}
                key={link.label}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}

export default function Portfolio({ hasProfileImage }) {
  const [notice, setNotice] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setNotice("Email copied to clipboard.");
    } catch {
      setNotice("Could not copy automatically. Please use the email link.");
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-zinc-800/70 bg-[#09090b]/80 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a
            aria-label={`${personalInfo.name}, home`}
            className="group flex items-center gap-2.5"
            href="#home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-700/80 bg-zinc-900 text-[10px] font-semibold tracking-wide text-teal-100 transition group-hover:border-teal-200/50">
              ASN
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-zinc-200 sm:block">
              Abu Sofian Nashid
            </span>
          </a>
          <div className="flex items-center gap-4 overflow-x-auto pl-4 sm:gap-7">
            {navigation.map(([label, href]) => (
              <a
                className="whitespace-nowrap py-2 text-xs font-medium text-zinc-400 transition hover:text-white sm:text-sm"
                href={href}
                key={label}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="main">
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
          id="home"
        >
          <ProfileBackdrop hasProfileImage={hasProfileImage} />
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto flex w-full max-w-6xl justify-end"
          >
            <div className="ml-auto max-w-3xl text-right">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-2 text-xs font-medium text-zinc-300">
                <MapPin aria-hidden="true" className="text-teal-200" size={14} />
                {personalInfo.location}
              </p>
              <p className="mb-4 text-sm font-medium tracking-wide text-teal-200/90">
                {personalInfo.tagline}
              </p>
              <h1
                className="name-gradient max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-zinc-50 sm:text-6xl md:text-7xl"
                id="hero-title"
              >
                {personalInfo.name.split(" ").slice(0, 2).join(" ")}
                <br />
                <span>
                  {personalInfo.name.split(" ").slice(2).join(" ")}
                </span>
              </h1>
              <p className="mt-7 ml-auto max-w-2xl text-base leading-8 text-white transition-colors duration-700 ease-in-out sm:text-lg sm:leading-8 sm:text-zinc-400">
                {personalInfo.bio}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-zinc-100 px-5 text-sm font-semibold text-[#09090b] transition hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200"
                  href="/cv.pdf"
                  rel="noreferrer"
                  style={{ color: "#09090b" }}
                  target="_blank"
                >
                  <ArrowDownToLine aria-hidden="true" size={17} />
                  Download CV
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/50 px-5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
                  href="#work"
                >
                  Explore my work
                  <ArrowDown aria-hidden="true" size={15} />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap justify-end gap-2">
                {personalInfo.socialLinks.map((social) => (
                  <SocialLink {...social} key={social.label} />
                ))}
                <a
                  aria-label="Email Abu Sofian Nashid"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-900/70 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
                  href={`mailto:${personalInfo.email}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  Email
                </a>
              </div>
            </div>
          </motion.div>
          <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-zinc-600 lg:flex">
            Scroll to explore
            <span className="h-8 w-px bg-zinc-600" />
          </div>
        </section>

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
              title="Projects with purpose."
              titleId="work-heading"
            />
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard index={index} key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="expertise-heading"
          className="section-anchor border-y border-zinc-800/50 bg-zinc-950/40"
          id="expertise"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal>
              <SectionHeading
                description="A practical toolkit built through coursework, research, and hands-on projects."
                eyebrow="Technical expertise"
                number="02 / 05"
                title="Tools of the trade."
                titleId="expertise-heading"
              />
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];
                return (
                  <Reveal delay={(index % 3) * 0.06} key={group.title}>
                    <article className="glass-panel h-full rounded-2xl p-5 transition duration-300 hover:border-zinc-700 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-700/80 bg-zinc-900 text-teal-200">
                          <Icon aria-hidden="true" size={17} />
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-100">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <li
                            className="rounded-lg bg-zinc-800/60 px-2.5 py-1.5 text-xs text-zinc-400"
                            key={skill}
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="research-section-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
          id="research"
        >
          <Reveal>
            <SectionHeading
              eyebrow="Research & publication"
              number="03 / 05"
              title="Curiosity, in print."
              titleId="research-section-heading"
            />
          </Reveal>
          <Reveal>
            <article className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-9">
              <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-3xl">
                  <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/70 px-3 py-1.5 text-xs text-zinc-300">
                    <BookOpen aria-hidden="true" className="text-teal-200" size={14} />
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
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-700 px-4 text-sm font-medium text-zinc-200 transition hover:border-teal-200/40 hover:bg-teal-200/[0.06] hover:text-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
                  href={research.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  Read paper
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          </Reveal>
        </section>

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
                title="A little about me."
                titleId="about-heading"
              />
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="glass-panel h-full rounded-2xl p-6 sm:p-8">
                  <span className="mb-6 grid h-10 w-10 place-items-center rounded-xl border border-zinc-700/80 bg-zinc-900 text-teal-200">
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
                <article className="glass-panel h-full rounded-2xl p-6 sm:p-8">
                  <span className="mb-6 grid h-10 w-10 place-items-center rounded-xl border border-zinc-700/80 bg-zinc-900 text-teal-200">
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

        <section
          aria-labelledby="contact-heading"
          className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
          id="contact"
        >
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-[#121215] p-6 sm:p-10 lg:p-12">
              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-teal-200/80">
                    <span className="h-px w-6 bg-teal-200/60" />
                    Get in touch · 05 / 05
                  </p>
                  <h2
                    className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-zinc-100 sm:text-5xl"
                    id="contact-heading"
                  >
                    Have a project in mind?
                    <span> Let’s talk.</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                    I’m always glad to connect about software, ideas, and opportunities to build something useful.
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
                  >
                    <Mail aria-hidden="true" className="shrink-0 text-teal-200" size={17} />
                    <span className="min-w-0 truncate" title={personalInfo.email}>
                      {personalInfo.email}
                    </span>
                  </a>
                  <button
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200"
                    onClick={copyEmail}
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
                    <a
                      className="inline-flex items-center gap-2 transition hover:text-zinc-300"
                      href={`tel:${personalInfo.phone.replaceAll("-", "")}`}
                    >
                      <Phone aria-hidden="true" size={14} />
                      {personalInfo.phone}
                    </a>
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

      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Built with care.</p>
          <a
            className="inline-flex items-center gap-1.5 transition hover:text-zinc-300"
            href="#home"
          >
            Back to top
            <ArrowRight aria-hidden="true" className="-rotate-45" size={13} />
          </a>
        </div>
      </footer>

      <div
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 shadow-2xl transition ${
          notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        role="status"
      >
        {notice}
      </div>
    </>
  );
}
