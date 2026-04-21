// Sections used across pages: Process, Testimonials, FAQ, Destinations grid.

function Process() {
  const steps = [
    { n: 1, title: "Quote",  tone: "var(--pbp-yellow)",
      body: "Tell us where, when and which pet. You'll have a clear, all-in price within the hour." },
    { n: 2, title: "Plan",   tone: "var(--pbp-peach)",
      body: "We organise vaccinations, paperwork, the crate fitting and a vet exam — all on a single timeline." },
    { n: 3, title: "Fly",    tone: "var(--pbp-mint)",
      body: "An IATA-approved flight with updates sent to you before take-off, at the layover and on landing." },
    { n: 4, title: "Arrive", tone: "var(--pbp-periwinkle)",
      body: "A local agent meets the flight, clears customs, and delivers your pet to your door." },
  ];
  return (
    <section style={{ padding: "120px 80px", background: "var(--pbp-cream)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Eyebrow>How it works</Eyebrow>
        <Display size={56} style={{ marginTop: 14, maxWidth: 20 + "ch" }}>
          Four steps, <Scribble>no surprises.</Scribble>
        </Display>
        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, position: "relative" }}>
          {/* Dashed connector line */}
          <svg style={{ position: "absolute", top: 30, left: "12%", right: "12%", width: "76%", height: 6, pointerEvents: "none" }} viewBox="0 0 100 2" preserveAspectRatio="none">
            <path d="M0 1 L100 1" stroke="var(--pbp-orange-line)" strokeWidth="0.6" strokeDasharray="2 2" strokeLinecap="round"/>
          </svg>
          {steps.map(s => (
            <div key={s.n} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", position: "relative" }}>
              <div style={{
                width: 60, height: 60, borderRadius: 999, background: s.tone,
                display: "grid", placeItems: "center",
                fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                fontSize: 26, color: "var(--pbp-ink)",
                border: "4px solid var(--pbp-cream)",
              }}>{s.n}</div>
              <div style={{ marginTop: 24, fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                            fontSize: 28, color: "var(--pbp-ink)", letterSpacing: "-0.01em" }}>{s.title}</div>
              <div style={{ marginTop: 12, fontSize: 17, lineHeight: 1.45,
                            color: "var(--pbp-ink-mid)" }}>{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { text: "Mia met us at the airport in Tokyo with our cat in her arms. We cried.",
      name: "George & Marlowe", route: "London → Tokyo",
      avatar: "../../assets/images/illustration-cat-periwinkle.png", tone: "var(--pbp-periwinkle)" },
    { text: "Paperwork I would've spent a month on. Sorted in four days. That's the magic.",
      name: "Amelia & Biscuit", route: "London → Dubai",
      avatar: "../../assets/images/illustration-dog-peach.png", tone: "var(--pbp-peach)" },
    { text: "The crate arrived with a blanket that smelled like me. Our dog didn't even notice the flight.",
      name: "Thomas & Rey", route: "Paris → Sydney",
      avatar: "../../assets/images/illustration-cat-suitcase.png", tone: "var(--pbp-mint)" },
  ];
  return (
    <section style={{ padding: "120px 80px", background: "var(--pbp-cream-2)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
          <div>
            <Eyebrow>Loved by pet parents</Eyebrow>
            <Display size={56} style={{ marginTop: 14, maxWidth: 18 + "ch" }}>
              5,000+ reunions, <Scribble>and counting.</Scribble>
            </Display>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div style={{ display: "flex", gap: 4, color: "var(--pbp-yellow-deep)", fontSize: 26 }}>★★★★★</div>
            <div style={{ fontSize: 15, color: "var(--pbp-ink-mid)", marginTop: 4 }}>
              <b style={{ color: "var(--pbp-ink)" }}>4.9 / 5</b> on Trustindex · 1,200+ reviews
            </div>
          </div>
        </div>
        <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {quotes.map((q, i) => (
            <div key={i} style={{
              background: "var(--pbp-white)", borderRadius: 20, padding: "28px 28px 24px",
              display: "flex", flexDirection: "column", gap: 20,
              boxShadow: "0 1px 2px rgba(0,0,0,0.06), 0 8px 24px -12px rgba(63,46,32,0.18)",
            }}>
              <div style={{ display: "flex", gap: 3, color: "var(--pbp-yellow-deep)", fontSize: 18 }}>★★★★★</div>
              <div style={{ fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                            fontSize: 22, lineHeight: 1.25, color: "var(--pbp-ink)" }}>
                "{q.text}"
              </div>
              <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 999, background: q.tone,
                              display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <img src={q.avatar} style={{ width: "92%", height: "92%", objectFit: "contain" }}/>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "var(--pbp-ink)" }}>{q.name}</div>
                  <div style={{ fontSize: 13, color: "var(--pbp-ink-mid)" }}>{q.route}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_DATA = [
  { q: "Is my pet big enough to fly in-cabin?",
    a: "Most airlines allow cats and small dogs (under 8kg incl. carrier) in the cabin. Medium and large dogs travel in the temperature-controlled hold in an IATA-approved crate we supply and fit in advance." },
  { q: "How long does customs take on arrival?",
    a: "Typically 2–4 hours depending on the destination. Our on-the-ground partner agent meets the flight, starts the paperwork the moment wheels are down, and delivers your pet to your door." },
  { q: "When should I start planning?",
    a: "For most destinations we recommend 4–6 weeks. For the USA, if your pet's rabies vaccination is up to date, we can arrange travel in as little as a few days. Earlier is easier, but we work to your timeline." },
  { q: "Can I fly on the same flight as my pet?",
    a: "Yes, and we encourage it. We'll book your pet's hold travel alongside your ticket so you land together. In-cabin pets stay with you throughout." },
  { q: "What if my pet has a medical condition?",
    a: "Our in-house vets review every pet's file before travel. For pets with conditions we coordinate with your vet to ensure medications, fit-to-fly certificates and any special handling are in place." },
  { q: "How much does it cost?",
    a: "Prices start at £1,800 for cabin pets within Europe and from £3,400 for medium dogs to the USA. Every quote is door-to-door and all-in — no surprise surcharges." },
];

function FAQ({ showHeader = true }) {
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ padding: "120px 80px", background: "var(--pbp-cream)" }} id="faq">
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        {showHeader && <>
          <Eyebrow>Answers</Eyebrow>
          <Display size={56} style={{ marginTop: 14, maxWidth: 18 + "ch" }}>
            Questions, <Scribble>asked &amp; answered.</Scribble>
          </Display>
        </>}
        <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQ_DATA.map((row, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{
                background: "var(--pbp-yellow)", borderRadius: 12,
                boxShadow: "0 1px 2px rgba(0,0,0,0.06)", overflow: "hidden",
                transition: "box-shadow .2s ease",
              }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                  width: "100%", border: 0, background: "transparent", cursor: "pointer",
                  textAlign: "left", padding: "22px 28px",
                  display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
                  fontFamily: "var(--pbp-font-body)", fontWeight: 700, fontSize: 20,
                  color: "var(--pbp-ink-brown)",
                }}>
                  {row.q}
                  <span style={{ display: "grid", placeItems: "center", width: 32, height: 32,
                                 borderRadius: 999, background: "rgba(63,46,32,0.08)",
                                 transform: isOpen ? "rotate(180deg)" : "none",
                                 transition: "transform .25s cubic-bezier(.4,0,.2,1)" }}>
                    <Icon name="chevron" size={18} stroke="var(--pbp-ink-brown)"/>
                  </span>
                </button>
                <div style={{
                  maxHeight: isOpen ? 400 : 0,
                  transition: "max-height .35s cubic-bezier(.4,0,.2,1)",
                  overflow: "hidden",
                }}>
                  <div style={{ padding: "0 28px 26px", fontSize: 17, lineHeight: 1.5,
                                color: "var(--pbp-ink-brown-2)", maxWidth: 780 }}>
                    {row.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const DESTINATIONS = [
  { flag: "🇺🇸", name: "USA",        from: 3400, days: "5–10 days",  bg: "var(--pbp-peach)" },
  { flag: "🇦🇺", name: "Australia",  from: 5200, days: "4–6 weeks",   bg: "var(--pbp-mint)" },
  { flag: "🇯🇵", name: "Japan",      from: 4100, days: "6–8 weeks",   bg: "var(--pbp-periwinkle)" },
  { flag: "🇦🇪", name: "UAE",        from: 2400, days: "1–2 weeks",   bg: "var(--pbp-yellow)" },
  { flag: "🇨🇦", name: "Canada",     from: 3200, days: "5–10 days",   bg: "var(--pbp-peach)" },
  { flag: "🇸🇬", name: "Singapore",  from: 4500, days: "4–6 weeks",   bg: "var(--pbp-mint)" },
  { flag: "🇫🇷", name: "France",     from: 1200, days: "5 days",      bg: "var(--pbp-yellow)" },
  { flag: "🇳🇿", name: "New Zealand", from: 5500, days: "6–8 weeks",  bg: "var(--pbp-periwinkle)" },
];

function DestinationsGrid({ onPick }) {
  return (
    <section style={{ padding: "120px 80px", background: "var(--pbp-cream-2)" }} id="destinations">
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <Eyebrow>Where we fly</Eyebrow>
            <Display size={56} style={{ marginTop: 14 }}>
              150+ destinations. <Scribble>all with care.</Scribble>
            </Display>
          </div>
          <ButtonGhost>See the full list →</ButtonGhost>
        </div>
        <div style={{ marginTop: 60, display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {DESTINATIONS.map((d, i) => (
            <button key={i} onClick={() => onPick && onPick(d)} style={{
              appearance: "none", border: 0, cursor: "pointer", textAlign: "left",
              background: "var(--pbp-white)", borderRadius: 20, padding: 24,
              display: "flex", flexDirection: "column", gap: 14,
              boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
              transition: "transform .18s ease, box-shadow .18s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)";
                                 e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.06), 0 10px 28px -14px rgba(63,46,32,0.22)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";
                                 e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.06)"; }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14, background: d.bg,
                display: "grid", placeItems: "center", fontSize: 28,
              }}>{d.flag}</div>
              <div style={{ fontFamily: "var(--pbp-font-display)", fontWeight: 700, fontSize: 26,
                            color: "var(--pbp-ink)", letterSpacing: "-0.01em" }}>{d.name}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 4 }}>
                <div style={{ fontSize: 13, color: "var(--pbp-ink-mid)", fontWeight: 600 }}>{d.days}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "var(--pbp-ink-brown)" }}>
                  from £{d.from.toLocaleString()}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Process, Testimonials, FAQ, FAQ_DATA, DestinationsGrid, DESTINATIONS });
