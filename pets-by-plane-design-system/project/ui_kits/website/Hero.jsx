// Homepage hero with embedded sketched 3D globe + journey ticker.
const { useEffect: useEffectHero, useRef: useRefHero, useState: useStateHero } = React;

const JOURNEYS = [
  { name: "George", pet: "cat",        from: "London", to: "Tokyo",        tone: "mint"   },
  { name: "Amelia", pet: "dog",        from: "London", to: "Dubai",        tone: "peach"  },
  { name: "Noah",   pet: "golden retriever", from: "Madrid", to: "Toronto", tone: "yellow" },
  { name: "Priya",  pet: "two cats",   from: "Mumbai", to: "Singapore",    tone: "mint"   },
  { name: "Thomas", pet: "labrador",   from: "Paris",  to: "Sydney",       tone: "peach"  },
  { name: "Sofia",  pet: "beagle",     from: "London", to: "Los Angeles",  tone: "peach"  },
  { name: "Mia",    pet: "Persian",    from: "London", to: "New York",     tone: "mint"   },
  { name: "Oliver", pet: "spaniel",    from: "London", to: "Hong Kong",    tone: "peach"  },
  { name: "Chloe",  pet: "cat",        from: "Johannesburg", to: "Auckland", tone: "mint" },
];
const ABBR = {
  "London":"UK","New York":"USA","Los Angeles":"USA","Dubai":"UAE","Sydney":"Australia",
  "Singapore":"Singapore","Tokyo":"Japan","Toronto":"Canada","Paris":"France","Madrid":"Spain",
  "Johannesburg":"South Africa","Mumbai":"India","Auckland":"New Zealand","Hong Kong":"Hong Kong",
};

function Hero() {
  const canvasRef = useRefHero(null);
  const wrapRef   = useRefHero(null);
  const globeApi  = useRefHero(null);
  const [idx, setIdx] = useStateHero(0);

  useEffectHero(() => {
    let mounted = true;
    window.mountGlobe(canvasRef.current, wrapRef.current).then(api => {
      if (!mounted) return;
      globeApi.current = api;
    });
    return () => { mounted = false; };
  }, []);

  useEffectHero(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % JOURNEYS.length), 3600);
    return () => clearInterval(t);
  }, []);

  useEffectHero(() => {
    if (!globeApi.current) return;
    const j = JOURNEYS[idx];
    globeApi.current.fly(j.from, j.to);
  }, [idx]);

  const toneBg = {
    peach:  "var(--pbp-peach)",
    mint:   "var(--pbp-mint)",
    yellow: "var(--pbp-yellow)",
  };

  return (
    <section style={{
      position: "relative", padding: "60px 80px 100px",
      background: "var(--pbp-cream)", overflow: "hidden",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "grid", gridTemplateColumns: "minmax(380px, 1fr) 1.15fr",
        gap: 60, alignItems: "center",
      }}>
          <div style={{
            marginTop: 32, background: "var(--pbp-white)",
            border: "1.5px solid rgba(63,46,32,0.1)",
            borderRadius: 16, padding: "16px 20px",
            boxShadow: "0 1px 0 rgba(63,46,32,0.06), 0 8px 24px -12px rgba(63,46,32,0.18)",
            maxWidth: 480,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{
                width: 10, height: 10, borderRadius: 999,
                background: "#22c55e",
                boxShadow: "0 0 0 4px rgba(34,197,94,0.2)",
              }}/>
              <span style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
                             fontWeight: 700, color: "var(--pbp-ink-mid)" }}>
              </span>
            </div>
            <div style={{ height: 54, position: "relative" }}>
              {JOURNEYS.map((j, i) => (
                <div key={i} style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", gap: 14,
                  opacity: idx === i ? 1 : 0,
                  transform: idx === i ? "translateY(0)" : "translateY(12px)",
                  transition: "opacity .5s ease, transform .5s ease",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 999,
                    background: toneBg[j.tone],
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--pbp-font-display)", fontWeight: 700,
                    fontSize: 20, color: "var(--pbp-ink)",
                  }}>{j.name[0]}</div>
                  <div style={{ fontSize: 16, lineHeight: 1.35, color: "var(--pbp-ink-brown-2)" }}>
                    <b style={{ color: "var(--pbp-ink)" }}>{j.name}</b> moved their {j.pet}{" "}
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6,
                                   color: "var(--pbp-orange)", fontWeight: 700, whiteSpace: "nowrap" }}>
                      {ABBR[j.from]}
                      <svg width="18" height="10" viewBox="0 0 20 12" fill="none">
                        <path d="M1 6 L17 6 M12 1 L17 6 L12 11" stroke="currentColor"
                              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {ABBR[j.to]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 32, display: "flex", gap: 18, alignItems: "center" }}>
            <ButtonPrimary icon="arrow">Get a quote</ButtonPrimary>
            <ButtonGhost>See all destinations →</ButtonGhost>
          </div>
        </div>

        <div ref={wrapRef} style={{
          position: "relative", width: "100%",
          aspectRatio: "1 / 1", maxWidth: 640, marginLeft: "auto",
          cursor: "grab",
        }}>
          <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }}/>
          <div style={{
            position: "absolute", right: 12, bottom: 12,
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 13, color: "var(--pbp-ink-mid)",
            background: "rgba(255,255,255,0.7)",
            padding: "6px 12px", borderRadius: 999,
            backdropFilter: "blur(4px)", pointerEvents: "none", opacity: 0.9,
          }}>
            <Icon name="globe" size={13}/> drag to spin
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
