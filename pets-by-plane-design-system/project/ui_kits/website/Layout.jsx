// Site header, footer, reviews banner.
const { useState: useStateHdr } = React;

function Header({ active = "home", onNav }) {
  const [open, setOpen] = useStateHdr(false);
  const items = [
    { id: "destinations", label: "Destinations" },
    { id: "how",          label: "How it works" },
    { id: "pricing",      label: "Pricing" },
    { id: "about",        label: "About" },
    { id: "faq",          label: "FAQ" },
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 20,
      background: "rgba(241,239,232,0.92)",
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid rgba(63,46,32,0.08)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "18px 80px",
        display: "flex", alignItems: "center", gap: 40,
      }}>
        <a href="#" onClick={e => { e.preventDefault(); onNav && onNav("home"); }}
           style={{ display: "flex", alignItems: "center" }}>
          <img src="../../assets/images/logo-pets-by-plane-transparent.png"
               alt="Pets By Plane"
               style={{ height: 30, objectFit: "contain" }}/>
        </a>
        <nav style={{ display: "flex", gap: 28, flex: 1 }}>
          {items.map(it => (
            <a key={it.id} href="#"
               onClick={e => { e.preventDefault(); onNav && onNav(it.id); }}
               style={{
                 fontFamily: "var(--pbp-font-body)", fontWeight: 600, fontSize: 15,
                 color: active === it.id ? "var(--pbp-ink)" : "var(--pbp-ink-brown-2)",
                 textDecoration: "none",
                 borderBottom: active === it.id ? "2px solid var(--pbp-orange)" : "2px solid transparent",
                 paddingBottom: 2,
               }}>{it.label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="tel:+442000000000" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            color: "var(--pbp-ink-brown-2)", textDecoration: "none",
            fontSize: 14, fontWeight: 600,
          }}>
            <Icon name="phone" size={14}/> +44 20 0000 0000
          </a>
          <ButtonPrimary icon="arrow" style={{ padding: "11px 20px", fontSize: 15 }}>
            Get a quote
          </ButtonPrimary>
        </div>
      </div>
    </header>
  );
}

function ReviewsBar() {
  return (
    <div style={{
      background: "var(--pbp-cream-2)",
      padding: "14px 80px",
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 30, flexWrap: "wrap",
      borderBottom: "1px solid rgba(63,46,32,0.06)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", gap: 2, color: "var(--pbp-yellow-deep)", fontSize: 18 }}>★★★★★</div>
        <div style={{ fontSize: 14, color: "var(--pbp-ink-brown-2)" }}>
          <b>4.9 / 5</b> from 1,200+ pet parents on Trustindex
        </div>
      </div>
      <div style={{ fontSize: 14, color: "var(--pbp-ink-brown-2)" }}>
        ✦ <b>IPATA</b> member &nbsp;·&nbsp; ✦ <b>DEFRA</b> registered &nbsp;·&nbsp; ✦ <b>5,000+</b> pets flown
      </div>
    </div>
  );
}

function Footer() {
  const cols = [
    { h: "Destinations", items: ["USA", "Australia", "Japan", "UAE", "Canada", "See all 150+"] },
    { h: "How it works",  items: ["The process", "Pricing", "Crates & welfare", "Paperwork", "Book a call"] },
    { h: "About",         items: ["Our story", "Meet the team", "Press", "Careers", "Contact"] },
  ];
  return (
    <footer style={{
      background: "var(--pbp-ink-brown)",
      color: "rgba(241,239,232,0.85)",
      padding: "80px 80px 40px",
      fontFamily: "var(--pbp-font-body)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid",
                    gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48 }}>
        <div>
          <div style={{
            fontFamily: "var(--pbp-font-display)", fontWeight: 700,
            fontSize: 32, lineHeight: 1, color: "#fff",
            letterSpacing: "-0.01em",
          }}>
            Flown with care. <Scribble style={{ color: "var(--pbp-yellow)", fontSize: "0.88em" }}>every time.</Scribble>
          </div>
          <div style={{ marginTop: 20, fontSize: 15, lineHeight: 1.55, maxWidth: 360, color: "rgba(241,239,232,0.7)" }}>
            Pets By Plane is an IPATA-registered, DEFRA-approved pet travel specialist based in London.
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <a style={{ width: 40, height: 40, borderRadius: 999, background: "rgba(255,255,255,0.08)",
                        display: "grid", placeItems: "center", color: "#fff" }}><Icon name="insta" size={18}/></a>
            <a style={{ width: 40, height: 40, borderRadius: 999, background: "rgba(255,255,255,0.08)",
                        display: "grid", placeItems: "center", color: "#fff" }}><Icon name="fb" size={18}/></a>
            <a style={{ width: 40, height: 40, borderRadius: 999, background: "rgba(255,255,255,0.08)",
                        display: "grid", placeItems: "center", color: "#fff" }}><Icon name="mail" size={18}/></a>
          </div>
        </div>
        {cols.map(c => (
          <div key={c.h}>
            <div style={{ fontSize: 13, letterSpacing: "0.18em", fontWeight: 700,
                          color: "var(--pbp-yellow)", marginBottom: 20 }}>{c.h.toUpperCase()}</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {c.items.map(it => (
                <li key={it}>
                  <a style={{ color: "rgba(241,239,232,0.8)", textDecoration: "none", fontSize: 15, cursor: "pointer" }}>{it}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1280, margin: "60px auto 0", paddingTop: 24,
                    borderTop: "1px solid rgba(241,239,232,0.1)",
                    display: "flex", justifyContent: "space-between",
                    color: "rgba(241,239,232,0.5)", fontSize: 13 }}>
        <div>© 2026 Pets By Plane Ltd. All rights reserved.</div>
        <div style={{ display: "flex", gap: 20 }}>
          <a style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
          <a style={{ color: "inherit", textDecoration: "none" }}>Terms</a>
          <a style={{ color: "inherit", textDecoration: "none" }}>Cookies</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Header, ReviewsBar, Footer });
