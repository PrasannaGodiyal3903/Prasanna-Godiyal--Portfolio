import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  allActivities,
  engineeringStats,
  navLinks,
  personalInfo,
  projects,
  themes,
} from "../data/portfolio";
import {
  IconClose,
  IconExternal,
  IconFile,
  IconGitHub,
  IconLeetCode,
  IconLinkedIn,
  IconMail,
  IconMoon,
  IconPin,
  IconSearch,
  IconSpark,
  IconSun,
} from "./Icons";

function ModalShell({ open, onClose, label, maxWidth = "max-w-xl", children }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.16 }}
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "var(--backdrop)" }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={`relative w-full ${maxWidth} max-h-[85vh] overflow-y-auto rounded-2xl border shadow-2xl`}
            style={{
              background: "var(--bg-modal)",
              borderColor: "var(--border-strong)",
              color: "var(--ink)",
            }}
            initial={reduced ? false : { y: 12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduced ? undefined : { y: 8, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ReviewAI visual preview (when no screenshot PNG exists yet) */
export function ReviewAIPreview({ compact = false }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c1118] text-left font-mono ${
        compact ? "p-3.5 text-[10px]" : "p-5 text-[11.5px]"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(280px circle at 82% 18%, rgba(56, 189, 248, 0.2), transparent 65%), radial-gradient(220px circle at 12% 90%, rgba(16, 185, 129, 0.12), transparent 70%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-zinc-300">reviewai / ast-pass</span>
        </div>
        <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] text-sky-300">
          zero-exec
        </span>
      </div>
      <div className="relative z-10 space-y-1.5 leading-snug">
        <p className="text-emerald-400">✓ zip_guard: blocked slip, symlinks, bombs</p>
        <p className="text-sky-300">✓ ast_scan: 11 rules checked in 14ms</p>
        <p className="text-zinc-300">→ gemini_review: pydantic schema verified</p>
        <p className="text-zinc-500">52/52 automated tests passing</p>
      </div>
      <div className="relative z-10 flex items-center gap-2 text-[9.5px] text-zinc-500">
        <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-zinc-300">
          FastAPI
        </span>
        <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-zinc-300">
          PostgreSQL
        </span>
        <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-zinc-300">
          AST
        </span>
      </div>
    </div>
  );
}

/* Project Detail Modal */
export function ProjectModal({ project, onClose }) {
  return (
    <ModalShell
      open={Boolean(project)}
      onClose={onClose}
      label={project ? `${project.title} details` : "Project details"}
      maxWidth="max-w-2xl"
    >
      {project && (
        <div>
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} interface screenshot`}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <ReviewAIPreview />
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/80"
            >
              <IconClose />
            </button>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold" style={{ color: "var(--ink)" }}>
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>
                  {project.subtitle} · {project.year}
                </p>
              </div>
              <span
                className="rounded-full border px-2.5 py-1 text-xs font-medium"
                style={{ borderColor: "var(--border)", color: "var(--ink-soft)" }}
              >
                {project.metric} {project.metricLabel}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {project.description}
            </p>

            <ul className="mt-4 space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--divider)", color: "var(--ink-soft)" }}>
              {project.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border px-2 py-1 text-[11px]"
                  style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t pt-5" style={{ borderColor: "var(--divider)" }}>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-solid cta-solid-sm"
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
                  className="cta-secondary cta-secondary-sm"
                >
                  <IconGitHub />
                  Repository
                </a>
              )}
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(`About ${project.title}`)}`}
                className="cta-secondary cta-secondary-sm"
              >
                <IconMail color="var(--accent-green)" />
                Ask about it
              </a>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* Timeline Modal (triggered by clicking dates on Work / Education / Achievements cards) */
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const categoryMeta = {
  W: { label: "Work", color: "#38bdf8" },
  P: { label: "Project", color: "#a855f7" },
  E: { label: "Education", color: "#22c55e" },
  A: { label: "Achievement", color: "#f59e0b" },
};

export function TimelineModal({ selection, onClose }) {
  const years = useMemo(
    () => Array.from(new Set(allActivities.map((item) => item.year))).sort((a, b) => b - a),
    []
  );
  const [year, setYear] = useState(selection?.year || 2026);

  useEffect(() => {
    if (selection?.year) setYear(selection.year);
  }, [selection]);

  const items = useMemo(
    () => allActivities.filter((item) => item.year === year),
    [year]
  );

  return (
    <ModalShell
      open={Boolean(selection)}
      onClose={onClose}
      label="Activity timeline"
      maxWidth="max-w-xl"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              Activity timeline
            </p>
            <h3 className="mt-0.5 text-lg font-semibold" style={{ color: "var(--ink)" }}>
              {year} · {items.length} {items.length === 1 ? "entry" : "entries"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timeline"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
            style={{ borderColor: "var(--border)", color: "var(--muted)" }}
          >
            <IconClose />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {years.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className="rounded-full px-3 py-1 text-xs font-medium transition"
              style={
                y === year
                  ? { background: "var(--cta-bg)", color: "var(--cta-ink)" }
                  : { background: "var(--pill-bg)", color: "var(--muted)" }
              }
            >
              {y}
            </button>
          ))}
        </div>

        {/* 12-month activity strip */}
        <div className="mt-5 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
          {monthNames.map((m, idx) => {
            const activeCats = Array.from(
              new Set(items.filter((i) => i.months?.includes(idx)).map((i) => i.category))
            );
            return (
              <div
                key={m}
                className="flex flex-col items-center gap-1 rounded-lg border py-2"
                style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
              >
                <span className="text-[10px]" style={{ color: "var(--faint)" }}>
                  {m}
                </span>
                <div className="flex min-h-[12px] items-center justify-center gap-0.5">
                  {activeCats.length === 0 ? (
                    <span className="h-1.5 w-1.5 rounded-full opacity-20" style={{ background: "var(--faint)" }} />
                  ) : (
                    activeCats.map((cat) => (
                      <span
                        key={cat}
                        title={categoryMeta[cat].label}
                        className="h-2 w-2 rounded-full"
                        style={{ background: categoryMeta[cat].color }}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-[11px]" style={{ color: "var(--muted)" }}>
          {Object.entries(categoryMeta).map(([code, meta]) => (
            <span key={code} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
              {code}: {meta.label}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-2 border-t pt-4" style={{ borderColor: "var(--divider)" }}>
          {items.map((item) => {
            const highlighted = selection?.id === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border p-3.5 transition"
                style={{
                  borderColor: highlighted ? categoryMeta[item.category].color : "var(--border)",
                  background: highlighted ? "var(--bg-card-hover)" : "var(--bg-card)",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[9px] font-bold text-black"
                        style={{ background: categoryMeta[item.category].color }}
                      >
                        {item.category}
                      </span>
                      <p className="truncate text-sm font-medium" style={{ color: "var(--ink)" }}>
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>
                      {item.org} · {item.where}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs" style={{ color: "var(--faint)" }}>
                    {item.when}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModalShell>
  );
}

/* Location Modal (triggered by clicking location on Work / Education / Achievements cards) */
const locationMeta = {
  "Noida, India": { coords: "28.5355° N, 77.3910° E", note: "JIIT Campus & engineering work" },
  "Delhi, India": { coords: "28.7041° N, 77.1025° E", note: "Schooling & hometown" },
  GitHub: { coords: "Remote · Open Source", note: "Contributions, code & DSA streak" },
};

export function LocationModal({ location, onClose }) {
  const items = useMemo(
    () => (location ? allActivities.filter((item) => item.where === location) : []),
    [location]
  );
  const meta = locationMeta[location] || { coords: "India", note: "Activities" };

  return (
    <ModalShell
      open={Boolean(location)}
      onClose={onClose}
      label={location ? `Activities in ${location}` : "Location details"}
      maxWidth="max-w-lg"
    >
      {location && (
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs" style={{ color: "var(--muted)" }}>
                <IconPin />
                {meta.coords}
              </p>
              <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--ink)" }}>
                {location}
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: "var(--faint)" }}>
                {meta.note} · {items.length} {items.length === 1 ? "activity" : "activities"}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close location modal"
              className="flex h-8 w-8 items-center justify-center rounded-full border"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <IconClose />
            </button>
          </div>

          {/* Stylized grid radar card */}
          <div
            className="relative mt-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border"
            style={{
              borderColor: "var(--border)",
              backgroundImage:
                "linear-gradient(to right, var(--divider) 1px, transparent 1px), linear-gradient(to bottom, var(--divider) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          >
            <div className="relative flex flex-col items-center">
              <span
                className="status-dot h-3.5 w-3.5 rounded-full shadow-lg"
                style={{
                  background: "var(--accent-green)",
                  boxShadow: "0 0 0 8px rgba(34,197,94,0.18)",
                }}
              />
              <span
                className="mt-3 rounded-full border px-2.5 py-0.5 text-[11px] backdrop-blur-md"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--bg-nav)",
                  color: "var(--ink)",
                }}
              >
                {location}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-xl border p-3"
                style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium" style={{ color: "var(--ink)" }}>
                    {item.title}
                  </p>
                  <p className="truncate text-xs" style={{ color: "var(--muted)" }}>
                    {item.org}
                  </p>
                </div>
                <span className="shrink-0 text-xs" style={{ color: "var(--faint)" }}>
                  {item.when}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* Engineering Snapshot Modal (triggered by trending icon in Projects header) */
export function StatsModal({ open, onClose }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      label="Engineering snapshot and project metrics"
      maxWidth="max-w-lg"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              Project & problem-solving snapshot
            </p>
            <h3 className="mt-0.5 text-lg font-semibold" style={{ color: "var(--ink)" }}>
              By the numbers
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stats modal"
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--muted)" }}
          >
            <IconClose />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {engineeringStats.map((stat) => (
            <div key={stat.label}>
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                    {stat.label}
                  </p>
                  <p className="text-xs" style={{ color: "var(--faint)" }}>
                    {stat.note}
                  </p>
                </div>
                <span className="text-base font-semibold text-orange-400">
                  {stat.display}
                </span>
              </div>
              <div
                className="mt-2 h-2 w-full overflow-hidden rounded-full"
                style={{ background: "var(--pill-bg)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${stat.pct}%`,
                    background: "linear-gradient(90deg, #f97316, #fb923c)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 border-t pt-4 text-xs" style={{ borderColor: "var(--divider)", color: "var(--faint)" }}>
          All figures come directly from shipped repositories and resume benchmarks.
        </p>
      </div>
    </ModalShell>
  );
}

/* Command Palette (⌘K) */
const placeholders = [
  "Search for projects...",
  "Search for sections...",
  "Switch theme...",
  "Find links or resume...",
];

export function CommandMenu({ open, onClose, theme, onSetTheme, onCelebrate, onOpenProject }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [phIndex, setPhIndex] = useState(0);
  const inputRef = useRef(null);
  const reduced = useReducedMotion();

  const items = useMemo(() => {
    const list = [
      { group: "Quick actions", label: "Email me", hint: personalInfo.email, icon: <IconMail />, action: () => { window.location.href = `mailto:${personalInfo.email}`; } },
      { group: "Quick actions", label: "View Resume", hint: "PDF", icon: <IconFile />, action: () => { window.open(personalInfo.resumePath, "_blank", "noopener,noreferrer"); } },
      { group: "Quick actions", label: "Celebrate", hint: "Trigger confetti", icon: <IconSpark />, action: onCelebrate },
      ...navLinks.map((link) => ({
        group: "Navigation",
        label: link.label,
        hint: "Section",
        icon: <IconPin />,
        action: () => {
          document.querySelector(link.href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        },
      })),
      ...projects.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.metric + " " + p.metricLabel,
        icon: <IconExternal />,
        action: () => onOpenProject(p),
      })),
      ...themes
        .filter((t) => t.id !== theme)
        .map((t) => ({
          group: "Themes",
          label: `Switch to ${t.label}`,
          hint: t.hint,
          icon: t.id === "light" || t.id === "sunny" ? <IconSun /> : <IconMoon />,
          action: () => onSetTheme(t.id),
        })),
      { group: "Socials", label: "GitHub", hint: personalInfo.handle, icon: <IconGitHub />, action: () => { window.open(personalInfo.github, "_blank", "noopener,noreferrer"); } },
      { group: "Socials", label: "LinkedIn", hint: "Profile", icon: <IconLinkedIn />, action: () => { window.open(personalInfo.linkedin, "_blank", "noopener,noreferrer"); } },
      { group: "Socials", label: "LeetCode", hint: "400+ solved", icon: <IconLeetCode />, action: () => { window.open(personalInfo.leetcode, "_blank", "noopener,noreferrer"); } },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) =>
      `${item.group} ${item.label} ${item.hint}`.toLowerCase().includes(q)
    );
  }, [query, theme, reduced, onCelebrate, onOpenProject, onSetTheme]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const ticker = setInterval(() => {
      setPhIndex((i) => (i + 1) % placeholders.length);
    }, 2600);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(ticker);
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function run(item) {
    if (!item) return;
    onClose();
    item.action();
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(items.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(items[active]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-menu"
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.14 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 backdrop-blur-md"
            style={{ background: "var(--backdrop)" }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              background: "var(--bg-modal)",
              borderColor: "var(--border-strong)",
              color: "var(--ink)",
            }}
            initial={reduced ? false : { y: 10, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduced ? undefined : { y: 8, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <div className="flex items-center gap-2.5 border-b px-4 py-3" style={{ borderColor: "var(--divider)" }}>
              <IconSearch className="shrink-0 opacity-60" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={placeholders[phIndex]}
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
                style={{ color: "var(--ink)" }}
              />
              <kbd
                className="hidden shrink-0 rounded border px-1.5 py-0.5 text-[10px] sm:inline"
                style={{ borderColor: "var(--border)", color: "var(--faint)" }}
              >
                ESC
              </kbd>
            </div>
            <ul className="max-h-[360px] overflow-y-auto p-2" role="listbox">
              {items.length === 0 && (
                <li className="px-3 py-6 text-center text-sm" style={{ color: "var(--muted)" }}>
                  Nothing matches &ldquo;{query}&rdquo;.
                </li>
              )}
              {items.map((item, idx) => {
                const showGroup = idx === 0 || items[idx - 1].group !== item.group;
                const isSelected = idx === active;
                return (
                  <li key={`${item.group}-${item.label}`}>
                    {showGroup && (
                      <p
                        className="px-3 pt-2.5 pb-1 text-[11px] font-medium"
                        style={{ color: "var(--faint)" }}
                      >
                        {item.group}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => run(item)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors"
                      style={{
                        background: isSelected ? "var(--pill-hover)" : "transparent",
                        color: isSelected ? "var(--ink)" : "var(--ink-soft)",
                      }}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 opacity-75">{item.icon}</span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 text-xs" style={{ color: "var(--faint)" }}>
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
