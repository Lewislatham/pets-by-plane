// Reusable Pets By Plane brand components. These are thin, mainly cosmetic
// versions of what appears in the Country Profile figma frame.
// Global-scoped (no modules) — attach to window at the bottom.

const { useState } = React;

// ──────────────────────────────────────────────────────────────────────
// Icons (Lucide set, inline SVG so no CDN dependency in the UI kit)
// Stroke-width 1.75, rounded caps + joins to match brand direction.
// ──────────────────────────────────────────────────────────────────────
function Icon({ name, size = 22, stroke = "currentColor", strokeWidth = 1.75, style }) {
  const paths = {
    arrow:    <path d="M5 12h14M13 5l7 7-7 7"/>,
    chevron:  <path d="M6 9l6 6 6-6"/>,
    search:   <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    menu:     <path d="M4 6h16M4 12h16M4 18h16"/>,
    close:    <path d="M18 6 6 18M6 6l12 12"/>,
    plane:    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>,
    pin:      <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
    check:    <path d="M20 6 9 17l-5-5"/>,
    mail:     <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone:    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6A2 2 0 0 1 22 16.9z"/>,
    insta:    <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></>,
    fb:       <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>,
    globe:    <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    shield:   <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={stroke} strokeWidth={strokeWidth}
         strokeLinecap="round" strokeLinejoin="round" style={style}>
      {paths[name]}
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Button primitives
// ──────────────────────────────────────────────────────────────────────
function ButtonPrimary({ children, onClick, style, icon }) {
  return (
    <button onClick={onClick} style={{
      appearance: "none", border: 0, cursor: "pointer",
      background: "var(--pbp-yellow)", color: "var(--pbp-ink-brown)",
      fontFamily: "var(--pbp-font-body)", fontWeight: 700, fontSize: 18,
      padding: "15px 28px", borderRadius: 999,
      boxShadow: "4px 6px 13px 0 rgba(0,0,0,0.25)",
      transition: "transform .15s ease, box-shadow .15s ease",
      display: "inline-flex", alignItems: "center", gap: 10,
      ...style,
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </button>
  );
}

function ButtonGhost({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      background: "transparent", border: 0, cursor: "pointer",
      fontFamily: "var(--pbp-font-body)", fontWeight: 700, fontSize: 17,
      color: "var(--pbp-ink-brown-2)", textDecoration: "underline",
      textUnderlineOffset: "4px", textDecorationThickness: "1.5px",
      padding: "10px 4px",
      ...style,
    }}>
      {children}
    </button>
  );
}

function ButtonDark({ children, onClick, style, icon }) {
  return (
    <button onClick={onClick} style={{
      appearance: "none", border: 0, cursor: "pointer",
      background: "var(--pbp-ink)", color: "#fff",
      fontFamily: "var(--pbp-font-body)", fontWeight: 700, fontSize: 17,
      padding: "14px 24px", borderRadius: 999,
      display: "inline-flex", alignItems: "center", gap: 10,
      ...style,
    }}>
      {children}
      {icon && <Icon name={icon} size={16} />}
    </button>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Eyebrow + Display headline combo (used across every section)
// ──────────────────────────────────────────────────────────────────────
function Eyebrow({ children, style }) {
  return (
    <div style={{
      fontFamily: "var(--pbp-font-body)", fontWeight: 700,
      fontSize: 14, letterSpacing: "0.2em",
      color: "var(--pbp-ink-brown)", opacity: 0.9,
      ...style,
    }}>{children}</div>
  );
}

function Display({ children, size = 56, as = "h2", style }) {
  const Tag = as;
  return (
    <Tag style={{
      fontFamily: "var(--pbp-font-display)", fontWeight: 700,
      fontSize: size, lineHeight: 0.98, letterSpacing: "-0.01em",
      color: "var(--pbp-ink)", margin: 0,
      ...style,
    }}>{children}</Tag>
  );
}

function Scribble({ children, style }) {
  return (
    <span style={{
      fontFamily: "var(--pbp-font-accent)", fontWeight: 500,
      color: "var(--pbp-orange)", fontSize: "0.88em",
      display: "inline-block",
      transform: "translateY(0.04em) rotate(-2deg)",
      ...style,
    }}>{children}</span>
  );
}

Object.assign(window, { Icon, ButtonPrimary, ButtonGhost, ButtonDark, Eyebrow, Display, Scribble });
