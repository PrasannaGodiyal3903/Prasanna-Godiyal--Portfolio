import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  achievements,
  aiSummaryLinks,
  certifications,
  education,
  navLinks,
  personalInfo,
  projects,
  skills,
  themes,
  work,
} from "../data/portfolio";
import {
  IconCheck,
  IconCopy,
  IconExternal,
  IconFile,
  IconGitHub,
  IconLeetCode,
  IconLinkedIn,
  IconMail,
  IconMoon,
  IconPhone,
  IconPlus,
  IconSearch,
  IconSpark,
  IconSun,
  IconTrend,
  OrgBadge,
} from "./Icons";
import {
  CommandMenu,
  LocationModal,
  ProjectModal,
  ReviewAIPreview,
  StatsModal,
  TimelineModal,
} from "./Modals";

function useLocalTime(timeZone) {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone,
      })
        .format(new Date())
        .toLowerCase();

    const tick = () => setLabel(format());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return label;
}

function spotlight(event) {
  const node = event.currentTarget;
  const rect = node.getBoundingClientRect();
  node.style.setProperty("--x", `${event.clientX - rect.left}px`);
  node.style.setProperty("--y", `${event.clientY - rect.top}px`);
}

function CustomCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;
    let x = -100;
    let y = -100;

    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      el.style.opacity = "1";
      const interactive = event.target?.closest?.("a, button, [role='button'], input");
      el.classList.toggle("is-hover", Boolean(interactive));
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-follower" style={{ opacity: 0 }} aria-hidden="true" />;
}

function ConfettiBurst({ burstId }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!burstId) return undefined;
    const colors = ["#22c55e", "#38bdf8", "#a855f7", "#f59e0b", "#f43f5e", "#fafafa"];
    const next = Array.from({ length: 42 }, (_, i) => ({
      id: `${burstId}-${i}`,
      x: 20 + Math.random() * 60,
      dx: (Math.random() - 0.5) * 420,
      dy: -(180 + Math.random() * 340),
      rot: Math.random() * 720 - 360,
      color: colors[i % colors.length],
      size: 6 + Math.random() * 6,
      delay: Math.random() * 0.14,
    }));
    setPieces(next);
    const timer = setTimeout(() => setPieces([]), 1900);
    return () => clearTimeout(timer);
  }, [burstId]);

  if (pieces.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ left: `${p.x}%`, bottom: "12%", opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 }}
          animate={{ x: p.dx, y: [0, p.dy, 220], opacity: [1, 1, 0], rotate: p.rot, scale: 0.75 }}
          transition={{ duration: 1.45, delay: p.delay, ease: [0.2, 0.75, 0.35, 1] }}
          className="absolute rounded-[2px]"
          style={{ width: p.size, height: p.size * 0.65, background: p.color }}
        />
      ))}
    </div>
  );
}

function Avatar({ size = "md" }) {
  const dims = size === "lg" ? "h-16 w-16 text-lg" : "h-7 w-7 text-[11px]";
  const [failed, setFailed] = useState(false);

  if (personalInfo.avatar && !failed) {
    return (
      <img
        src={personalInfo.avatar}
        alt={personalInfo.name}
        onError={() => setFailed(true)}
        className={`shrink-0 rounded-full object-cover object-top shadow-md select-none ${dims}`}
        style={{
          boxShadow: "0 0 0 1px var(--border-strong), 0 8px 22px -10px rgba(0,0,0,0.45)",
        }}
      />
    );
  }

  return (
    <span
      className={`wordmark inline-flex shrink-0 items-center justify-center rounded-full shadow-md select-none ${dims}`}
      style={{
        background: "var(--cta-bg)",
        color: "var(--cta-ink)",
        boxShadow: "0 8px 22px -10px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.4)",
      }}
      aria-hidden="true"
    >
      {personalInfo.initials}
    </span>
  );
}

function EntryCard({
  id,
  title,
  org,
  badge,
  href,
  description,
  when,
  where,
  year,
  onOpenTimeline,
  onOpenLocation,
}) {
  const orgNode = href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-underline truncate text-sm transition-colors"
      style={{ color: "var(--muted)" }}
    >
      {org}
    </a>
  ) : (
    <p className="truncate text-sm" style={{ color: "var(--muted)" }}>
      {org}
    </p>
  );

  return (
    <article className="squircle-panel px-4 py-3.5 sm:px-5 sm:py-4" onMouseMove={spotlight}>
      <div className="flex items-start justify-between gap-4 sm:gap-6">
        <div className="min-w-0">
          <h3 className="truncate text-[14px] font-medium" style={{ color: "var(--ink)" }}>
            {title}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <OrgBadge type={badge} />
            {orgNode}
          </div>
          {description && (
            <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              {description}
            </p>
          )}
        </div>
        <div className="hidden shrink-0 text-right text-[13px] sm:block" style={{ color: "var(--faint)" }}>
          {year && onOpenTimeline ? (
            <button
              type="button"
              onClick={() => onOpenTimeline({ id, year })}
              className="link-underline block ml-auto cursor-pointer transition-colors hover:text-[var(--ink)]"
              title="View activity timeline"
            >
              {when}
            </button>
          ) : (
            <p>{when}</p>
          )}
          {where && onOpenLocation ? (
            <button
              type="button"
              onClick={() => onOpenLocation(where)}
              className="link-underline mt-1 block ml-auto cursor-pointer transition-colors hover:text-[var(--ink)]"
              title={`See activities in ${where}`}
            >
              {where}
            </button>
          ) : (
            <p className="mt-1">{where}</p>
          )}
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 text-[12.5px] sm:hidden" style={{ color: "var(--faint)" }}>
        {year && onOpenTimeline ? (
          <button
            type="button"
            onClick={() => onOpenTimeline({ id, year })}
            className="link-underline cursor-pointer hover:text-[var(--ink)]"
          >
            {when}
          </button>
        ) : (
          <span>{when}</span>
        )}
        <span aria-hidden="true">/</span>
        {where && onOpenLocation ? (
          <button
            type="button"
            onClick={() => onOpenLocation(where)}
            className="link-underline cursor-pointer hover:text-[var(--ink)]"
          >
            {where}
          </button>
        ) : (
          <span>{where}</span>
        )}
      </div>
    </article>
  );
}

function PromptRow({ children, href, label }) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
      style={{ borderColor: "var(--divider)" }}
    >
      <p className="text-[13.5px]" style={{ color: "var(--muted)" }}>
        {children}
      </p>
      <a className="cta-solid cta-solid-sm" href={href}>
        <IconMail color="var(--accent-green)" />
        {label}
      </a>
    </div>
  );
}

export default function Site() {
  const time = useLocalTime(personalInfo.timeZone);
  const reduced = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("pg-theme");
      if (saved === "light" || saved === "dark" || saved === "sunny" || saved === "night") return saved;
    } catch {
      // ignore storage errors
    }
    return "dark";
  });
  const [scrolled, setScrolled] = useState(false);
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [timelineSelection, setTimelineSelection] = useState(null);
  const [locationSelection, setLocationSelection] = useState(null);
  const [statsOpen, setStatsOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(0);

  const applyTheme = useCallback((next) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const colors = { dark: "#18181b", light: "#fafafa", sunny: "#f7f4ec", night: "#0f131b" };
      meta.setAttribute("content", colors[next] || "#18181b");
    }
    try {
      localStorage.setItem("pg-theme", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const cycleTheme = useCallback(() => {
    const idx = themes.findIndex((t) => t.id === theme);
    const next = themes[(idx + 1) % themes.length];
    applyTheme(next.id);
  }, [theme, applyTheme]);

  const triggerConfetti = useCallback(() => {
    setConfettiBurst((n) => n + 1);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  }, []);

  // Scroll listener for sticky navbar & floating pills reveal (matches avi-aggarwal.com)
  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > 240;
      setScrolled(pastHero);
      if (!pastHero) setNavMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracker
  useEffect(() => {
    const ids = ["work", "projects", "education", "skills", "achievements", "connect"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: [0.1, 0.25] }
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  // Global keyboard shortcut (⌘K / Ctrl+K)
  useEffect(() => {
    const onKey = (event) => {
      const key = event.key.toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === "k") {
        event.preventDefault();
        setMenuOpen((open) => !open);
      } else if (key === "escape") {
        setMenuOpen(false);
        setNavMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function jump(event, href) {
    event.preventDefault();
    setNavMenuOpen(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  const mailto = `mailto:${personalInfo.email}`;
  const currentThemeObj = themes.find((t) => t.id === theme) || themes[0];
  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div id="top" className="relative min-h-screen">
      <div className="theme-atmosphere" aria-hidden="true" />
      <CustomCursor />
      <ConfettiBurst burstId={confettiBurst} />

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:px-3 focus:py-2"
        style={{ background: "var(--cta-bg)", color: "var(--cta-ink)" }}
      >
        Skip to content
      </a>

      {/* Sticky frosted-glass pill navbar — appears only after scrolling past the Hero */}
      <AnimatePresence>
        {scrolled && (
          <motion.header
            initial={reduced ? false : { y: -22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? undefined : { y: -18, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-3 left-1/2 z-50 w-[min(94vw,52rem)] -translate-x-1/2"
          >
            <nav
              aria-label="Primary"
              className="glass-surface flex items-center justify-between gap-2 rounded-full px-2 py-1.5 shadow-xl shadow-black/25"
            >
              <a
                href="#top"
                onClick={(e) => jump(e, "#top")}
                className="flex shrink-0 items-center gap-2 rounded-full py-0.5 pr-2 pl-0.5"
                aria-label="Back to top"
              >
                <Avatar size="sm" />
                <span className="wordmark text-[13.5px]" style={{ color: "var(--ink)" }}>
                  {personalInfo.wordmark}
                </span>
              </a>

              <div className="nav-scroll hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto md:flex">
                {navLinks.slice(0, 4).map((link) => {
                  const isCurrent = activeSection === link.href.slice(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => jump(e, link.href)}
                      aria-current={isCurrent ? "true" : undefined}
                      className="shrink-0 rounded-full px-2.5 py-1 text-[12.5px] transition-colors"
                      style={{
                        color: isCurrent ? "var(--ink)" : "var(--muted)",
                        background: isCurrent ? "var(--pill-bg)" : "transparent",
                      }}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={mailto}
                  className="cta-solid cta-solid-sm"
                >
                  <IconMail color="var(--accent-green)" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={() => setNavMenuOpen((o) => !o)}
                  aria-label="Toggle section menu"
                  aria-expanded={navMenuOpen}
                  className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:opacity-90"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--pill-bg)",
                    color: "var(--ink)",
                  }}
                >
                  <IconPlus open={navMenuOpen} />
                </button>
              </div>
            </nav>

            <AnimatePresence>
              {navMenuOpen && (
                <motion.div
                  initial={reduced ? false : { y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduced ? undefined : { y: -6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="glass-surface absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl p-1.5 shadow-2xl"
                >
                  {navLinks.map((link) => {
                    const isCurrent = activeSection === link.href.slice(1);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => jump(e, link.href)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px] transition-colors"
                        style={{
                          color: isCurrent ? "var(--ink)" : "var(--muted)",
                          background: isCurrent ? "var(--pill-bg)" : "transparent",
                        }}
                      >
                        <span>{link.label}</span>
                        {isCurrent && (
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-green)" }} />
                        )}
                      </a>
                    );
                  })}
                  <div className="my-1 border-t" style={{ borderColor: "var(--divider)" }} />
                  <a
                    href={personalInfo.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px]"
                    style={{ color: "var(--muted)" }}
                  >
                    <span>Resume PDF</span>
                    <IconExternal />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main Content Column (matches avi-aggarwal.com max-w-3xl single column) */}
      <main id="content" className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-20 pb-16 sm:px-8 lg:px-4">
        {/* Hero */}
        <section aria-label="Introduction" className="pb-20">
          <motion.div className="flex items-center gap-4" {...fadeUp(0)}>
            <Avatar size="lg" />
            <div>
              <h1 className="text-[15.5px] font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
                {personalInfo.name}
              </h1>
              <p className="mt-0.5 text-[13.5px]" style={{ color: "var(--muted)" }}>
                {personalInfo.title}
              </p>
            </div>
          </motion.div>

          <motion.p
            className="mt-7 max-w-[66ch] text-[14px] leading-[1.72]"
            style={{ color: "var(--muted)" }}
            {...fadeUp(0.06)}
          >
            I&apos;m a computer science undergraduate at{" "}
            <a href="https://www.jiit.ac.in/" target="_blank" rel="noopener noreferrer" className="inline-link">
              JIIT Noida
            </a>
            , and I build backend services, AI tools, and full-stack software. Recent work includes{" "}
            <button
              type="button"
              onClick={() => setSelectedProject(projects[0])}
              className="inline-link cursor-pointer"
            >
              InsightFlow AI
            </button>{" "}
            for natural-language CSV analytics,{" "}
            <button
              type="button"
              onClick={() => setSelectedProject(projects[1])}
              className="inline-link cursor-pointer"
            >
              ReviewAI
            </button>
            , a zero-execution Python code reviewer, and{" "}
            <button
              type="button"
              onClick={() => setSelectedProject(projects[2])}
              className="inline-link cursor-pointer"
            >
              airIQ
            </button>
            . I&apos;ve solved 400+ DSA problems and contributed to{" "}
            <a href="https://github.com/bpmn-io/bpmn-js" target="_blank" rel="noopener noreferrer" className="inline-link">
              bpmn-js
            </a>
            .{" "}
            <a href={mailto} className="inline-link">
              Email me anytime
            </a>
            , or find me on{" "}
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-link">
              GitHub
            </a>{" "}
            and{" "}
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
              LinkedIn
            </a>
            .
          </motion.p>

          {/* Signature Hero Action Row */}
          <motion.div className="mt-7 flex flex-wrap items-center gap-2.5" {...fadeUp(0.12)}>
            <a href={mailto} className="cta-solid cta-solid-lg">
              <IconMail color="var(--accent-green)" />
              Email me
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary"
            >
              <IconGitHub />
              GitHub
            </a>
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary"
            >
              <IconFile />
              Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--pill-bg)]"
                style={{ color: "var(--muted)" }}
              >
                <IconLinkedIn />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--pill-bg)]"
                style={{ color: "var(--muted)" }}
              >
                <IconLeetCode />
              </a>
            </div>
          </motion.div>

          {/* Live Location / Time */}
          <motion.p
            className="mt-5 flex items-center gap-2 text-[12.5px]"
            style={{ color: "var(--faint)" }}
            {...fadeUp(0.18)}
          >
            <span
              className="status-dot inline-block h-2 w-2 rounded-full"
              style={{ background: "var(--accent-green)" }}
              aria-hidden="true"
            />
            {time ? `${time} in ${personalInfo.placeLabel}` : personalInfo.placeLabel}
          </motion.p>
        </section>

        <div className="space-y-20">
          {/* Work */}
          <section id="work" className="scroll-mt-24">
            <h2 className="mb-5 text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
              Work
            </h2>
            <div className="flex flex-col gap-2.5">
              {work.map((item) => (
                <EntryCard
                  key={item.id}
                  {...item}
                  title={item.role}
                  onOpenTimeline={setTimelineSelection}
                  onOpenLocation={setLocationSelection}
                />
              ))}
            </div>
            <div className="mt-7">
              <PromptRow href={mailto} label="Email me">
                Want to talk about any of this?
              </PromptRow>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
                Projects
              </h2>
              <button
                type="button"
                onClick={() => setStatsOpen(true)}
                aria-label="Open project statistics"
                title="By the numbers"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:bg-[var(--pill-bg)]"
                style={{ borderColor: "transparent", color: "var(--muted)" }}
              >
                <IconTrend />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2">
              {projects.map((project) => (
                <article key={project.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block h-44 w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-all duration-300 group-hover:border-[var(--border-strong)]"
                    style={{ borderColor: "var(--border)" }}
                    aria-label={`Inspect ${project.title}`}
                  >
                    {project.image ? (
                      <>
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 group-hover:from-black/55" />
                        <span className="absolute bottom-3 left-3.5 text-[14px] font-semibold tracking-tight text-white drop-shadow-sm">
                          {project.title}
                        </span>
                        <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[10.5px] font-medium text-zinc-100 backdrop-blur-md">
                          {project.metric}
                        </span>
                      </>
                    ) : (
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                        <ReviewAIPreview compact />
                      </div>
                    )}
                  </button>

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="link-underline cursor-pointer text-left text-[14px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {project.title}
                    </button>
                    <span className="text-[11.5px]" style={{ color: "var(--faint)" }}>
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
                    {project.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12.5px]" style={{ color: "var(--muted)" }}>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
                      >
                        <IconExternal />
                        Website
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
                      >
                        <IconGitHub />
                        Repository
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="link-underline inline-flex cursor-pointer items-center gap-1 hover:text-[var(--ink)]"
                    >
                      Details
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Down to talk + Social Promo banner matching avi-aggarwal.com */}
            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                className="squircle-panel flex flex-col items-center justify-center px-6 py-7 text-center"
                onMouseMove={spotlight}
              >
                <h3 className="text-[14px] font-semibold" style={{ color: "var(--ink)" }}>
                  Down to talk?
                </h3>
                <p className="mt-2 max-w-[26ch] text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  Internships, backend systems, AI tooling, or a project worth shipping.
                </p>
                <a className="cta-solid cta-solid-sm mt-4" href={mailto}>
                  <IconMail color="var(--accent-green)" />
                  Email me
                </a>
              </div>

              <div
                className="squircle-panel flex flex-col justify-between px-5 py-6"
                onMouseMove={spotlight}
              >
                <div className="flex items-center gap-3">
                  <Avatar size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold" style={{ color: "var(--ink)" }}>
                      {personalInfo.name}
                    </p>
                    <p className="truncate text-[12px]" style={{ color: "var(--faint)" }}>
                      {personalInfo.handle}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[13.5px] font-medium" style={{ color: "var(--ink)" }}>
                    I ship what I build on GitHub
                  </p>
                  <p className="mt-0.5 text-[12.5px]" style={{ color: "var(--muted)" }}>
                    Open source fixes, APIs, and experiments.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-solid cta-solid-sm"
                  >
                    <IconGitHub />
                    Follow on GitHub
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-secondary cta-secondary-sm"
                  >
                    <IconLinkedIn />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="scroll-mt-24">
            <h2 className="mb-5 text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
              Education
            </h2>
            <div className="flex flex-col gap-2.5">
              {education.map((item) => (
                <EntryCard
                  key={item.id}
                  {...item}
                  onOpenTimeline={setTimelineSelection}
                  onOpenLocation={setLocationSelection}
                />
              ))}
            </div>
            <div className="mt-7">
              <PromptRow href={mailto} label="Email me">
                Building something? I&apos;d love to hear about it.
              </PromptRow>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24">
            <h2 className="mb-5 text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
              Skills
            </h2>
            <div className="squircle-panel" onMouseMove={spotlight}>
              {skills.map((group, idx) => (
                <div
                  key={group.label}
                  className="grid gap-1 px-4 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4 sm:px-5"
                  style={idx > 0 ? { borderTop: "1px solid var(--divider)" } : undefined}
                >
                  <p className="text-[13px]" style={{ color: "var(--faint)" }}>
                    {group.label}
                  </p>
                  <p className="text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements & Certifications */}
          <section id="achievements" className="scroll-mt-24">
            <h2 className="mb-5 text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
              Achievements &amp; Certifications
            </h2>
            <div className="flex flex-col gap-2.5">
              {achievements.map((item) => (
                <EntryCard
                  key={item.id}
                  {...item}
                  description={item.detail}
                  onOpenTimeline={setTimelineSelection}
                  onOpenLocation={setLocationSelection}
                />
              ))}
              {certifications.map((item) => (
                <EntryCard key={item.id} {...item} />
              ))}
            </div>
          </section>

          {/* Connect */}
          <section id="connect" className="scroll-mt-24">
            <h2 className="mb-4 text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
              Connect
            </h2>
            <p className="max-w-xl text-[14px] leading-relaxed" style={{ color: "var(--muted)" }}>
              <a href={mailto} className="inline-link">
                Email me anytime
              </a>
              , or copy{" "}
              <button type="button" onClick={copyEmail} className="inline-link cursor-pointer">
                {personalInfo.email}
              </button>
              . I read every message.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a className="cta-solid cta-solid-sm" href={mailto}>
                <IconMail color="var(--accent-green)" />
                Email me
              </a>
              <button type="button" onClick={copyEmail} className="cta-secondary cta-secondary-sm cursor-pointer">
                {copiedEmail ? <IconCheck /> : <IconCopy />}
                {copiedEmail ? "Copied" : "Copy email"}
              </button>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary cta-secondary-sm"
              >
                <IconGitHub />
                GitHub
                <IconExternal />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary cta-secondary-sm"
              >
                <IconLinkedIn />
                LinkedIn
                <IconExternal />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary cta-secondary-sm"
              >
                <IconLeetCode />
                LeetCode
                <IconExternal />
              </a>
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary cta-secondary-sm"
              >
                <IconFile />
                Resume
              </a>
              <a href={personalInfo.phoneHref} className="cta-secondary cta-secondary-sm">
                <IconPhone />
                {personalInfo.phone}
              </a>
            </div>
          </section>

          {/* Closing CTA matching avi-aggarwal.com */}
          <section className="pt-4 pb-6">
            <h2 className="text-[18px] font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
              That&apos;s pretty much everything.
            </h2>
            <p className="mt-2 max-w-md text-[14px]" style={{ color: "var(--muted)" }}>
              If anything here caught your eye, send a quick note. A short email is enough.
            </p>
            <div className="mt-5">
              <a href={mailto} className="cta-solid cta-solid-lg">
                <IconMail color="var(--accent-green)" />
                Email me
              </a>
            </div>
            <p className="mt-4 text-[13px]" style={{ color: "var(--faint)" }}>
              Or find me on{" "}
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                GitHub
              </a>{" "}
              and{" "}
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
                LinkedIn
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      {/* Footer with AI summary links, theme cycle, socials & oversized outlined watermark */}
      <footer className="relative z-10 border-t" style={{ borderColor: "var(--divider)" }}>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-6 pt-7 pb-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px]" style={{ color: "var(--faint)" }}>
            <span>© {new Date().getFullYear()} {personalInfo.name}</span>
            <span className="hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-2">
              {aiSummaryLinks.map((ai) => (
                <a
                  key={ai.id}
                  href={ai.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Ask ${ai.label} about Prasanna`}
                  className="rounded-md border px-1.5 py-0.5 text-[11px] transition-colors hover:text-[var(--ink)]"
                  style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                >
                  {ai.label}
                </a>
              ))}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              className="cta-secondary cta-secondary-sm cursor-pointer"
              aria-label={`Switch theme (current: ${currentThemeObj.label})`}
              title="Cycle theme (Dark / Light / Sunny / Night)"
            >
              {theme === "light" || theme === "sunny" ? <IconSun /> : theme === "night" ? <IconSpark /> : <IconMoon />}
              {currentThemeObj.label}
            </button>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--pill-bg)]"
              style={{ color: "var(--muted)" }}
            >
              <IconGitHub />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--pill-bg)]"
              style={{ color: "var(--muted)" }}
            >
              <IconLinkedIn />
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--pill-bg)]"
              style={{ color: "var(--muted)" }}
            >
              <IconLeetCode />
            </a>
          </div>
        </div>

        <div className="overflow-hidden pt-2 pb-4" aria-hidden="true">
          <p className="footer-watermark">{personalInfo.wordmark}</p>
        </div>
      </footer>

      {/* Floating Bottom-Right Action Cluster (⌘ K at top; expands after scroll) */}
      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-5">
        <AnimatePresence>
          {scrolled && (
            <motion.div
              initial={reduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="hidden items-center gap-2 sm:flex"
            >
              <a href={mailto} className="cta-solid cta-solid-sm">
                <IconMail color="var(--accent-green)" />
                Email me
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-medium transition hover:opacity-90"
                style={{ color: "var(--ink-soft)" }}
              >
                <IconGitHub />
                GitHub
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open all sections and quick search (Ctrl+K / Cmd+K)"
          title="All sections & quick search (Ctrl+K / Cmd+K)"
          className="glass-surface inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium shadow-lg shadow-black/20 transition hover:scale-[1.03] hover:text-[var(--ink)]"
          style={{ color: "var(--muted)" }}
        >
          <IconSearch />
          <span>All sections</span>
        </button>
      </div>

      {/* Interactive Modals */}
      <CommandMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        theme={theme}
        onSetTheme={applyTheme}
        onCelebrate={triggerConfetti}
        onOpenProject={setSelectedProject}
      />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <TimelineModal selection={timelineSelection} onClose={() => setTimelineSelection(null)} />
      <LocationModal location={locationSelection} onClose={() => setLocationSelection(null)} />
      <StatsModal open={statsOpen} onClose={() => setStatsOpen(false)} />
    </div>
  );
}
