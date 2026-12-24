export function IconMail({ className = "", color }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} style={color ? { color } : undefined}>
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.75" stroke="currentColor" strokeWidth="1.4" />
      <path d="m2.2 4.4 5.8 4.4 5.8-4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconGitHub({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 0 1 8 3.87c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function IconLinkedIn({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2.5 1.2A1.3 1.3 0 1 1 2.5 3.8a1.3 1.3 0 0 1 0-2.6ZM1.4 5.2h2.2V14H1.4V5.2Zm3.9 0h2.1v1.2h.03c.3-.56 1.03-1.4 2.5-1.4 2.2 0 3.07 1.35 3.07 3.65V14h-2.2V9.1c0-1.15-.37-1.93-1.45-1.93-.87 0-1.45.59-1.68 1.16-.09.22-.12.52-.12.82V14H5.3V5.2Z" />
    </svg>
  );
}

export function IconLeetCode({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M13.5 4.5 6 12l7.5 7.5" />
      <path d="M10.5 12h9" />
      <path d="M16.5 7.5 14 5" />
      <path d="M16.5 16.5 14 19" />
    </svg>
  );
}

export function IconExternal({ className = "" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconFile({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 2.2h5.2L12.5 5.5v8.3a.8.8 0 0 1-.8.8H4a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M9 2.3V5.7h3.4M5.6 8.5h4.8M5.6 11h3.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function IconPhone({ className = "" }) {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3.3 2.5h2.2l1 2.7-1.4 1.1a9.4 9.4 0 0 0 4.6 4.6l1.1-1.4 2.7 1v2.2a1.2 1.2 0 0 1-1.3 1.2C6.8 13.4 2.6 9.2 2.1 3.8a1.2 1.2 0 0 1 1.2-1.3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function IconTrend({ className = "" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 11.5 6 7.5l2.8 2.8L14 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.5 4.5H14V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconClose({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconPlus({ className = "", open = false }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`${className} transition-transform duration-200 ${open ? "rotate-45" : ""}`}
    >
      <path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconSearch({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconPin({ className = "" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 14s4.5-4.1 4.5-7.6a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="6.4" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function IconCalendar({ className = "" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="3.2" width="12" height="10.8" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 1.8v2.4M11 1.8v2.4M2 6.6h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconSun({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <circle cx="8" cy="8" r="2.8" stroke="currentColor" strokeWidth="1.35" />
      <path d="M8 1.6v1.7M8 12.7v1.7M1.6 8h1.7M12.7 8h1.7M3.5 3.5l1.2 1.2M11.3 11.3l1.2 1.2M12.5 3.5l-1.2 1.2M4.7 11.3l-1.2 1.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconMoon({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M12.8 10.2A5.3 5.3 0 0 1 5.8 3.2a5.5 5.5 0 1 0 7 7Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSpark({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 2 9.4 6.6 14 8l-4.6 1.4L8 14l-1.4-4.6L2 8l4.6-1.4L8 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCopy({ className = "" }) {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M10.5 5.5V3.9a1.4 1.4 0 0 0-1.4-1.4H3.9a1.4 1.4 0 0 0-1.4 1.4v5.2a1.4 1.4 0 0 0 1.4 1.4h1.6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function IconCheck({ className = "" }) {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="m3 8.5 3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OrgBadge({ type }) {
  const imageBadges = {
    jiit: { src: "/logos/jiit.png", alt: "JIIT", bg: "#ffffff", fit: "object-contain p-[1px]" },
    vbps: { src: "/logos/vbps.png", alt: "Vikas Bharati Public School", bg: "#dbeafe", fit: "object-cover" },
    school: { src: "/logos/vbps.png", alt: "Vikas Bharati Public School", bg: "#dbeafe", fit: "object-cover" },
    hackerrank: { src: "/logos/hackerrank.png", alt: "HackerRank", bg: "#14181e", fit: "object-contain p-[2px]" },
    udemy: { src: "/logos/udemy.png", alt: "Udemy", bg: "#ffffff", fit: "object-contain p-[1px]" },
  };

  if (imageBadges[type]) {
    const img = imageBadges[type];
    return (
      <span
        className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center overflow-hidden rounded-[6px] border shadow-sm"
        style={{ background: img.bg, borderColor: "var(--border)" }}
      >
        <img
          src={img.src}
          alt={img.alt}
          className={`h-full w-full ${img.fit}`}
          loading="lazy"
        />
      </span>
    );
  }

  const styles = {
    tp: { bg: "linear-gradient(135deg, #2563eb, #1d4ed8)", text: "TP", color: "#fff" },
    bpmn: { bg: "linear-gradient(135deg, #0ea5e9, #0369a1)", text: "b", color: "#fff" },
    code: { bg: "linear-gradient(135deg, #f59e0b, #d97706)", text: "</>", color: "#18181b" },
    cert: { bg: "linear-gradient(135deg, #10b981, #047857)", text: "✓", color: "#fff" },
  };
  const cfg = styles[type] || styles.cert;

  return (
    <span
      className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] text-[9px] font-bold leading-none shadow-sm"
      style={{ background: cfg.bg, color: cfg.color, fontFamily: "var(--font-display)" }}
      aria-hidden="true"
    >
      {cfg.text}
    </span>
  );
}
