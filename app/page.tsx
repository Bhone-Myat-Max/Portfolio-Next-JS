"use client";

import { useEffect, useState } from "react";

// --- Icons (Clean, crisp 1.75px stroke engineering icons) ---
function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 1.5v2m0 13v2m8.5-8.5h-2m-13 0h-2m14.51-6.01-1.42 1.42M5.41 14.59l-1.42 1.42m12.02 0-1.42-1.42M5.41 5.41 3.99 3.99" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M17.2 12.2A7.5 7.5 0 0 1 7.8 2.8 7.5 7.5 0 1 0 17.2 12.2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// --- Data ---
const projects = [
  {
    id: "01",
    title: "E-commerce Management Dashboard",
    category: "Company Product · E-commerce",
    summary:
      "A management dashboard for my current company’s e-commerce product, with a Next.js frontend and a Laravel backend using Inertia.js. My focus is stock and order management.",
    highlights: [
      "Focused on dashboard management for stock workflows",
      "Focused on order management workflows for the e-commerce product",
    ],
    stack: ["Next.js", "TypeScript", "shadcn/ui", "Inertia.js", "Laravel"],
    githubUrl: null,
    liveUrl: null,
    previewType: "architecture",
  },
  {
    id: "02",
    title: "Event & Guest Operations Portal",
    category: "Web Application",
    summary:
      "End-to-end event management dashboard featuring dynamic guest capacity calculations, bulk spreadsheet imports, and payment verification flows.",
    highlights: [
      "Implemented JWT authentication and strict Zod form validation",
      "Automated duplicate detection during bulk CSV/XLSX guest imports",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Laravel API"],
    githubUrl: null,
    liveUrl: null,
    previewType: "dashboard",
  },
  {
    id: "03",
    title: "RESTful API & Service Layer",
    category: "Backend Engineering",
    summary:
      "Modular backend architecture utilizing the Repository Pattern, custom response macros, and automated milestone triggers.",
    highlights: [
      "Structured granular authorization policies and Form Requests",
      "Wrapped multi-step financial mutations in atomic DB transactions",
    ],
    stack: ["PHP", "Laravel", "Eloquent ORM", "MySQL", "REST API"],
    githubUrl: null,
    liveUrl: null,
    previewType: "api",
  },
];

type PersonalProject = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  githubLinks: { label: string; url: string }[];
  liveUrl?: string;
};

const personalProjects: PersonalProject[] = [
  {
    id: "wild-heart",
    title: "Wild Heart Animal Rescue Center",
    summary: "An animal rescue center project with separate frontend and backend repositories.",
    stack: ["TypeScript"],
    githubLinks: [
      {
        label: "Frontend source",
        url: "https://github.com/Bhone-Myat-Max/Wild_Heart_Animal_Rescue_Center_Frontend",
      },
      {
        label: "Backend source",
        url: "https://github.com/Bhone-Myat-Max/Wild_Heart_Animal_Rescue_Center_Backend",
      },
    ],
  },
  {
    id: "social-campaign",
    title: "Social Media Campaign Website",
    summary:
      "A responsive campaign website with campaign details and participation flows.",
    stack: ["HTML", "PHP"],
    githubLinks: [
      {
        label: "Source code",
        url: "https://github.com/Bhone-Myat-Max/Social_Media_Campaign-Website",
      },
    ],
  },
  {
    id: "camping-website",
    title: "Camping Store Website",
    summary:
      "A responsive storefront concept for camping products.",
    stack: ["HTML", "CSS"],
    githubLinks: [
      {
        label: "Source code",
        url: "https://github.com/Bhone-Myat-Max/Camping-Website-Using-HTML-and-CSS",
      },
    ],
  },
  {
    id: "dinosaur-game",
    title: "JavaScript Dinosaur Game",
    summary: "A small dinosaur game built with vanilla JavaScript.",
    stack: ["JavaScript"],
    githubLinks: [
      {
        label: "Source code",
        url: "https://github.com/Bhone-Myat-Max/JS-Dinosaur-game",
      },
    ],
  },
];

const stackGroups = [
  {
    label: "Frontend & UI",
    description: "Type-safe, responsive interfaces with predictable state.",
    items: ["Next.js (App Router)", "React", "TypeScript", "Inertia.js", "Tailwind CSS", "shadcn/ui", "React Hook Form + Zod"],
  },
  {
    label: "Backend & Data",
    description: "Clean APIs, relational modeling, and role-based security.",
    items: ["Laravel", "PHP", "MySQL", "RESTful APIs", "Eloquent ORM", "JWT / Auth Policies"],
  },
  {
    label: "Workflow & Tooling",
    description: "Version control, API testing, and collaborative shipping.",
    items: ["Git & GitHub", "Linux / CLI", "Postman / Bruno", "DBeaver", "Docker basics"],
  },
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showAllPersonalProjects, setShowAllPersonalProjects] = useState(false);

  const email = "garaa6590@gmail.com";
  const visiblePersonalProjects = showAllPersonalProjects
    ? personalProjects
    : personalProjects.slice(0, 3);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-400 transition-colors duration-200 font-sans">
        {/* Subtle Engineering Dot Grid Background */}
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.4] dark:opacity-[0.18]"
          style={{
            backgroundImage: "radial-gradient(#71717a 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Sticky Glass Header */}
        <header className="sticky top-0 z-50 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-[#09090B]/80 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="#home" className="font-mono text-sm font-semibold tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
              <span>Bhone Myat Tin Tun Khaing</span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-600 dark:text-zinc-400" aria-label="Main navigation">
              <a href="#work" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Projects</a>
              <a href="#stack" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Stack</a>
              <a href="#experience" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Experience</a>
              <a href="#contact" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Contact</a>
            </nav>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to opportunities
              </span>
              <button
                type="button"
                onClick={() => setDark(!dark)}
                aria-label="Toggle color theme"
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
        </header>

        <main className="relative max-w-5xl mx-auto px-6">
          {/* Hero Section */}
          <section id="home" className="py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <span>Software Developer · Age 22</span>
                <span>•</span>
                <span>6 Months Experience</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-zinc-950 dark:text-white">
                Engineering reliable web applications from{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                  database to UI.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                I’m a software developer focused on building type-safe React & Next.js interfaces backed by clean, scalable Laravel APIs. Focused on shipping maintainable code and solving real operational problems.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
                >
                  Explore Projects
                  <ArrowUpRight />
                </a>
              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Contact me directly
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                  >
                    <span>Email</span>
                    <span className="font-mono text-xs">{email}</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/phone-myat-6aa704295"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-zinc-800"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://github.com/Bhone-Myat-Max"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-zinc-800"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Developer Code/System Card instead of decorative illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-xl overflow-hidden font-mono text-xs">
                <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-100/70 dark:bg-zinc-950/60">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-zinc-400">developer.config.ts</span>
                </div>
                <div className="p-5 space-y-2.5 text-zinc-700 dark:text-zinc-300 overflow-x-auto leading-relaxed">
                  <div>
                    <span className="text-purple-500">export const</span>{" "}
                    <span className="text-blue-500">engineer</span> = {"{"}
                  </div>
                  <div className="pl-4">
                    name: <span className="text-emerald-600 dark:text-emerald-400">&quot;Bhone Myat Tin Tun Khaing&quot;</span>,
                  </div>
                  <div className="pl-4">
                    role: <span className="text-emerald-600 dark:text-emerald-400">&quot;Software Developer&quot;</span>,
                  </div>
                  <div className="pl-4">
                    age: <span className="text-amber-500">22</span>,
                  </div>
                  <div className="pl-4">
                    experience: <span className="text-emerald-600 dark:text-emerald-400">&quot;6 months&quot;</span>,
                  </div>
                  <div className="pl-4">
                    coreStack: [
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;TypeScript&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Laravel&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Inertia.js&quot;</span>],
                  </div>
                  <div className="pl-4">
                    focus: [
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;REST APIs&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Relational DBs&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;UI Systems&quot;</span>],
                  </div>
                  <div className="pl-4">
                    shippingDaily: <span className="text-amber-500">true</span>,
                  </div>
                  <div>{"};"}</div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Work Section */}
          <section id="work" className="py-16 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                  01 / Selected Work
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Featured Engineering Projects</h2>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                Production features, full-stack architectures, and backend systems I’ve built.
              </p>
            </div>

            <div className="space-y-8">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                >
                  <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Technical Breakdown */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                          {project.id}
                        </span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.summary}
                      </p>

                      <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300 pt-1">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-500 font-mono mt-0.5">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: Wireframe / System Preview + Action Links */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4">
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs">
                        {project.previewType === "architecture" && (
                          <div className="space-y-3">
                            <div className="flex justify-between text-zinc-400">
                              <span>NEXT.JS FRONTEND</span>
                              <span>LARAVEL + INERTIA.JS</span>
                            </div>
                            <div className="p-2.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                              E-COMMERCE MANAGEMENT DASHBOARD
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="p-2.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500">
                                Stock management
                              </div>
                              <div className="p-2.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500">
                                Order management
                              </div>
                            </div>
                          </div>
                        )}
                        {project.previewType === "dashboard" && (
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                              <span className="font-semibold">Guest Import Pipeline</span>
                              <span className="text-emerald-500">Validated</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center">
                              <div className="p-2 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                                <div className="text-zinc-400">Rows</div>
                                <div className="font-bold mt-0.5">1,240</div>
                              </div>
                              <div className="p-2 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                                <div className="text-zinc-400">Dupes</div>
                                <div className="font-bold text-amber-500 mt-0.5">0</div>
                              </div>
                              <div className="p-2 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                                <div className="text-zinc-400">Latency</div>
                                <div className="font-bold text-emerald-500 mt-0.5">180ms</div>
                              </div>
                            </div>
                          </div>
                        )}
                        {project.previewType === "api" && (
                          <div className="space-y-2 text-zinc-400">
                            <div className="text-zinc-300">GET /api/v1/orders?include=items</div>
                            <div className="p-2.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] leading-relaxed">
                              {"{"} <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-emerald-400">&quot;success&quot;</span>,{" "}
                              <span className="text-blue-400">&quot;policy&quot;</span>: <span className="text-emerald-400">&quot;OrderPolicy@view&quot;</span> {"}"}
                            </div>
                          </div>
                        )}
                      </div>

                      {(project.githubUrl || project.liveUrl) && (
                        <div className="flex items-center gap-3 pt-1">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              Source Code
                            </a>
                          )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 transition-opacity"
                          >
                            Live Demo
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="personal-projects" className="py-16 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  02 / Personal Projects
                </p>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Projects beyond work</h2>
                <p className="mt-2 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
                  My personal projects include a GitHub link and, when available, a live demo.
                </p>
              </div>
              <a
                href="https://github.com/Bhone-Myat-Max"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 sm:self-auto"
              >
                See more on GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {personalProjects.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
                <h3 className="font-semibold">More personal projects coming soon</h3>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  Browse my GitHub profile for repositories and updates.
                </p>
              </div>
            ) : (
              <>
                <div id="personal-project-list" className="grid gap-6 md:grid-cols-2">
                  {visiblePersonalProjects.map((project) => (
                    <article
                      key={project.id}
                      className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Personal Project
                      </p>
                      <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {project.githubLinks.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            {link.label}
                          </a>
                        ))}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-zinc-100 dark:text-zinc-950"
                          >
                            Live Demo
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
                {personalProjects.length > 3 && (
                  <button
                    type="button"
                    aria-controls="personal-project-list"
                    aria-expanded={showAllPersonalProjects}
                    onClick={() => setShowAllPersonalProjects((showAll) => !showAll)}
                    className="mt-8 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                  >
                    {showAllPersonalProjects ? "Show fewer projects" : "See more projects"}
                  </button>
                )}
              </>
            )}
          </section>

          {/* Bento Tech Stack Section */}
          <section id="stack" className="py-16 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                03 / Technical Toolkit
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Technologies & Architecture</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{group.label}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">{group.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Timeline */}
          <section id="experience" className="py-16 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                04 / Experience
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Work History</h2>
            </div>

            <div className="relative pl-6 border-l border-zinc-200 dark:border-zinc-800 space-y-8">
              <div className="relative">
                <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-zinc-50 dark:ring-[#09090B]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold">Software Developer</h3>
                  <span className="font-mono text-xs px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    6 Months
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  Current Company • Ace Plus Solution
                </p>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300 max-w-2xl">
                  <li>• Focused on dashboard management for stock and order workflows.</li>
                  <li>• Built the e-commerce product’s frontend with Next.js and its backend with Laravel and Inertia.js.</li>
                  <li>• Used TypeScript and shadcn/ui for frontend development.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-20 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-lg">
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  05 / Next Steps
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Let’s build reliable software together.
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  Whether you’re hiring for a full-stack role or want to discuss a technical project, feel free to reach out directly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-mono border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? "Copied!" : email}</span>
                </button>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                >
                  Send Email
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8">
          <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>© {new Date().getFullYear()} Bhone Myat Tin Tun Khaing. Built with Next.js & Tailwind CSS.</span>
            <div className="flex items-center gap-6">
              <a href={`mailto:${email}`} className="hover:text-zinc-900 dark:hover:text-white">
                {email}
              </a>
              <a href="https://github.com/Bhone-Myat-Max" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/phone-myat-6aa704295" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white">
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}