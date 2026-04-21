// Country profile page — mirrors the Figma frame /Page-2/Country-Profile.
// Shows a destination-specific hero, requirements, airlines, pull-quote.

function CountryHero({ country = "USA", flag = "🇺🇸" }) {
  return (
    <section style={{
      padding: "60px 80px 80px", background: "var(--pbp-cream)",
      position: "relative",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto",
                    display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10,
                        background: "var(--pbp-yellow)", borderRadius: 999,
                        padding: "7px 16px 7px 10px", fontSize: 14, fontWeight: 700,
                        color: "var(--pbp-ink-brown)" }}>
            <span style={{ fontSize: 18 }}>{flag}</span> Flying pets to {country}
          </div>
          <Display as="h1" size={78} style={{ marginTop: 22, maxWidth: "13ch" }}>
            Premium pet travel <Scribble>to the {country}.</Scribble>
          </Display>
          <p style={{ marginTop: 24, fontSize: 21, lineHeight: 1.45,
                      color: "var(--pbp-ink-mid)", maxWidth: "50ch" }}>
            Door-to-door. Paperwork-handled. IATA-approved crates. We've moved
            2,000+ pets to the {country} — yours is next.
          </p>
          <div style={{ marginTop: 30, display: "flex", gap: 18, alignItems: "center" }}>
            <ButtonPrimary icon="arrow">Get a {country} quote</ButtonPrimary>
            <ButtonGhost>Book a free call →</ButtonGhost>
          </div>
          <div style={{ marginTop: 40, display: "flex", gap: 32, alignItems: "center" }}>
            <Stat big="2,000+" small="pets flown to the USA" />
            <Stat big="5–10"   small="days door-to-door" />
            <Stat big="£3,400" small="from · medium dog" />
          </div>
        </div>
        <div style={{
          position: "relative", aspectRatio: "4/5",
          borderRadius: 24, overflow: "hidden",
          background: "var(--pbp-mint)",
        }}>
          <img src="../../assets/images/illustration-hero-dog-window.png"
               alt="" style={{ position: "absolute", inset: 0,
                               width: "100%", height: "100%", objectFit: "cover" }}/>
          <div style={{
            position: "absolute", left: 20, bottom: 20,
            background: "var(--pbp-white)", borderRadius: 12,
            padding: "10px 14px", fontSize: 13,
            boxShadow: "0 8px 24px -12px rgba(0,0,0,0.3)",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <Icon name="plane" size={14} stroke="var(--pbp-orange)"/>
            <div>
              <div style={{ fontWeight: 700, color: "var(--pbp-ink)" }}>BA 223</div>
              <div style={{ fontSize: 11, color: "var(--pbp-ink-mid)" }}>LHR → JFK · Tomorrow 10:40</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ big, small }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                    fontSize: 36, color: "var(--pbp-ink)", lineHeight: 1 }}>{big}</div>
      <div style={{ fontSize: 13, color: "var(--pbp-ink-mid)", marginTop: 4, fontWeight: 600 }}>{small}</div>
    </div>
  );
}

function Requirements({ country = "USA" }) {
  const items = [
    { icon: "certificates-color.svg", title: "Microchip",
      body: "Your pet needs an ISO-standard 15-digit microchip implanted before their rabies vaccination." },
    { icon: "certificates-color.svg", title: "Rabies vaccination",
      body: "A valid rabies jab administered at least 21 days before travel, signed off by a USDA-accredited vet." },
    { icon: "certificates-color.svg", title: "Health certificate",
      body: "USDA APHIS Form 7001, issued within 10 days of flight by an accredited veterinarian." },
    { icon: "agent-color.svg", title: "CDC import permit",
      body: "For dogs entering from high-risk rabies regions. We handle the CDC DogBot filing for you." },
  ];
  return (
    <section style={{ padding: "100px 80px", background: "var(--pbp-cream-2)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Eyebrow>Requirements · {country}</Eyebrow>
        <Display size={48} style={{ marginTop: 14, maxWidth: "18ch" }}>
          Regulated import, <Scribble>sorted.</Scribble>
        </Display>
        <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
          {items.map((r, i) => (
            <div key={i} style={{
              background: "var(--pbp-white)", borderRadius: 20,
              padding: "30px 32px", display: "flex", gap: 22, alignItems: "flex-start",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            }}>
              <div style={{ width: 64, height: 64, borderRadius: 14, background: "var(--pbp-yellow-soft)",
                            display: "grid", placeItems: "center", flexShrink: 0 }}>
                <img src={`../../assets/icons/${r.icon}`} style={{ width: 42, height: 42, objectFit: "contain" }}/>
              </div>
              <div>
                <div style={{ fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                              fontSize: 24, color: "var(--pbp-ink)", lineHeight: 1.1 }}>{r.title}</div>
                <div style={{ marginTop: 10, fontSize: 17, lineHeight: 1.5,
                              color: "var(--pbp-ink-brown-2)" }}>{r.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Airlines() {
  const airlines = [
    { name: "British Airways", tag: "Cabin + hold" },
    { name: "Virgin Atlantic", tag: "Hold · direct" },
    { name: "Lufthansa",       tag: "Cabin + hold" },
    { name: "KLM",             tag: "Hold · direct" },
    { name: "Air France",      tag: "Cabin + hold" },
    { name: "United",          tag: "Hold · direct" },
  ];
  return (
    <section style={{ padding: "100px 80px", background: "var(--pbp-cream)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <Eyebrow>Airlines we work with</Eyebrow>
        <Display size={48} style={{ marginTop: 14, maxWidth: "20ch" }}>
          Pet-safe carriers, <Scribble>hand-picked.</Scribble>
        </Display>
        <div style={{ marginTop: 50, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {airlines.map((a, i) => (
            <div key={i} style={{
              background: "var(--pbp-white)", borderRadius: 16,
              padding: "22px 26px", display: "flex", alignItems: "center", gap: 18,
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 999,
                            background: "var(--pbp-cream-2)", display: "grid", placeItems: "center" }}>
                <Icon name="plane" size={20} stroke="var(--pbp-ink-brown)"/>
              </div>
              <div>
                <div style={{ fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                              fontSize: 20, color: "var(--pbp-ink)" }}>{a.name}</div>
                <div style={{ fontSize: 13, color: "var(--pbp-ink-mid)", marginTop: 2 }}>{a.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BigQuote() {
  return (
    <section style={{ padding: "120px 80px", background: "var(--pbp-periwinkle)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <div style={{
          fontFamily: "var(--pbp-font-display)", fontWeight: 700,
          fontSize: 72, lineHeight: 1.02, color: "var(--pbp-ink)",
          letterSpacing: "-0.01em",
        }}>
          The worry that your pet won't be looked after?<br/>
          <Scribble style={{ color: "var(--pbp-orange)", fontSize: "0.92em" }}>Gone.</Scribble>
        </div>
        <div style={{ marginTop: 28, fontSize: 20, color: "var(--pbp-ink-brown-2)", maxWidth: 650, margin: "28px auto 0" }}>
          Every pet is tracked through customs, photographed at the crate door,
          and walked to your address by a vetted partner agent. No silence. No guessing.
        </div>
        <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
          <ButtonDark icon="arrow">Speak to a travel advisor</ButtonDark>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { CountryHero, Requirements, Airlines, BigQuote });
