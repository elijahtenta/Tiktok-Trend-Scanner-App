import { useState, useMemo } from "react";

const SAMPLE_TRENDS = [
  { name: "Slow-motion pour transitions", category: "format", score: 91, growth: [3, 5, 9, 14, 22, 34, 52, 74], views: "1.2M", firstSeen: "3 days ago" },
  { name: "#quietluxuryoffice", category: "hashtag", score: 87, growth: [4, 6, 8, 13, 19, 29, 44, 63], views: "890K", firstSeen: "4 days ago" },
  { name: "Chopped reverb lo-fi remix", category: "sound", score: 84, growth: [2, 4, 7, 11, 18, 27, 40, 58], views: "2.1M", firstSeen: "2 days ago" },
  { name: "Desk plant unboxing kit", category: "product", score: 76, growth: [5, 7, 10, 14, 19, 25, 32, 41], views: "640K", firstSeen: "5 days ago" },
  { name: "#deskcerealbowl", category: "hashtag", score: 72, growth: [6, 8, 11, 15, 20, 26, 33, 42], views: "510K", firstSeen: "6 days ago" },
  { name: "Vintage synth stab drop", category: "sound", score: 68, growth: [8, 10, 13, 17, 22, 28, 35, 44], views: "3.4M", firstSeen: "9 days ago" },
  { name: "One-take room reveal", category: "format", score: 58, growth: [10, 12, 15, 19, 24, 30, 37, 45], views: "5.8M", firstSeen: "12 days ago" },
  { name: "Mini waffle maker hack", category: "product", score: 45, growth: [12, 15, 19, 24, 30, 37, 44, 52], views: "7.2M", firstSeen: "15 days ago" },
  { name: "#officeplantsclub", category: "hashtag", score: 38, growth: [15, 18, 22, 27, 33, 40, 47, 55], views: "9.1M", firstSeen: "18 days ago" },
];

const STATUS_STYLES = {
  early: { label: "Early signal", bg: "#2b0a28", fg: "#ff95d1" },
  rising: { label: "Rising fast", bg: "#26101e", fg: "#ff79c6" },
  viral: { label: "Near viral", bg: "#260f16", fg: "#ff5fa8" },
};

function statusFor(score) {
  if (score >= 80) return STATUS_STYLES.early;
  if (score >= 55) return STATUS_STYLES.rising;
  return STATUS_STYLES.viral;
}

function Sparkline({ growth }) {
  const w = 88;
  const h = 28;
  const max = Math.max(...growth);
  const points = growth
    .map((v, i) => `${(i / (growth.length - 1)) * w},${h - (v / max) * h}`)
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", flexShrink: 0 }}>
      <polyline
        points={points}
        fill="none"
        stroke="#3979b8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TrendScanner({ trends = SAMPLE_TRENDS }) {
  const [category, setCategory] = useState("all");
  const [minScore, setMinScore] = useState(80);
  const [openCreators, setOpenCreators] = useState(null);

  const filtered = useMemo(() => {
    return trends
      .filter((t) => (category === "all" || t.category === category) && t.score >= minScore)
      .sort((a, b) => b.score - a.score);
  }, [trends, category, minScore]);

  function getTopCreators(name) {
    // deterministic mock creators based on trend name
    const base = name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toLowerCase();
    return [
      `@${base}_official`,
      `@${base}_daily`,
      `@the_${base}`,
    ];
  }

  const earlyCount = trends.filter((t) => t.score >= 80).length;

  const creatorsButtonStyle = {
    background: "#2b1630",
    color: "#ffd6f0",
    border: "1px solid rgba(255,255,255,0.06)",
    padding: "8px 10px",
    borderRadius: 18,
    cursor: "pointer",
    fontSize: 13,
  };

  const creatorsListWrapper = {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    background: "#161019",
    border: "1px solid rgba(255,255,255,0.04)",
  };

  const creatorsListTitle = {
    margin: "0 0 6px",
    color: "#f3d9f0",
    fontSize: 14,
  };

  const creatorsListStyle = {
    margin: 0,
    padding: 0,
    listStyle: "none",
    display: "flex",
    gap: 10,
  };

  const creatorItemStyle = {
    padding: "6px 10px",
    borderRadius: 12,
    background: "#211223",
    color: "#e9d6ee",
    fontSize: 13,
  };

  return (
    <div style={pageStyle}>
      <div style={glowTop} />
      <div style={glowBottom} />
      <div style={cardStyle}>
        <header style={headerStyle}>
          <p style={eyebrowStyle}>Spatial trend intelligence</p>
          <h1 style={titleStyle}>Early trend scanner</h1>
          <p style={subtitleStyle}>Spot TikTok momentum before it breaks with velocity-focused signal scoring and glassy soft shadows.</p>
        </header>

        <section style={filtersStyle}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={selectStyle}>
            <option value="all">All categories</option>
            <option value="sound">Sounds</option>
            <option value="hashtag">Hashtags</option>
            <option value="format">Video formats</option>
            <option value="product">Products</option>
          </select>
          <select value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} style={selectStyle}>
            <option value={0}>Any velocity</option>
            <option value={40}>Velocity 40+</option>
            <option value={60}>Velocity 60+</option>
            <option value={80}>Velocity 80+ (early only)</option>
          </select>
        </section>

        <section style={metricGridStyle}>
          <MetricCard label="Tracked signals" value={trends.length} />
          <MetricCard label="Early alerts" value={earlyCount} />
          <MetricCard label="Showing" value={filtered.length} />
        </section>

        <section style={listStyle}>
          {filtered.length === 0 && <p style={emptyStyle}>No signals match these filters.</p>}
          {filtered.map((t) => {
            const s = statusFor(t.score);
            return (
              <div key={t.name} style={trendItemStyle}>
                <div style={trendInfoStyle}>
                  <p style={trendNameStyle}>{t.name}</p>
                  <p style={trendMetaStyle}>{t.views} views · first seen {t.firstSeen}</p>
                </div>
                <div style={sparklineWrapperStyle}>
                  <Sparkline growth={t.growth} />
                </div>
                <span style={{ ...statusStyle, background: s.bg, color: s.fg }}>{s.label}</span>
                <span style={scoreStyle}>{t.score}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      onClick={() => setOpenCreators(openCreators === t.name ? null : t.name)}
                      style={creatorsButtonStyle}
                    >
                      Top creators
                    </button>
                  </div>
              </div>
            );
          })}
          {openCreators && (
            <div style={creatorsListWrapper}>
              <h4 style={creatorsListTitle}>Top creators for {openCreators}</h4>
              <ul style={creatorsListStyle}>
                {getTopCreators(openCreators).map((c) => (
                  <li key={c} style={creatorItemStyle}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div style={metricCardStyle}>
      <p style={metricLabelStyle}>{label}</p>
      <p style={metricValueStyle}>{value}</p>
    </div>
  );
}

const pageStyle = {
  fontFamily: "system-ui, sans-serif",
  width: "100%",
  maxWidth: 940,
  margin: "0 auto",
  padding: "1.5rem 1rem 2rem",
  position: "relative",
};

const cardStyle = {
  position: "relative",
  zIndex: 1,
  borderRadius: 34,
  padding: "2rem 2rem 2.5rem",
  background: "#14101b",
  boxShadow: "20px 20px 60px rgba(0, 0, 0, 0.35), -14px -14px 45px rgba(70, 20, 66, 0.15)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const glowTop = {
  content: "",
  position: "absolute",
  pointerEvents: "none",
  width: 180,
  height: 180,
  borderRadius: "50%",
  background: "rgba(255, 89, 180, 0.18)",
  top: -30,
  right: -40,
  filter: "blur(40px)",
};

const glowBottom = {
  content: "",
  position: "absolute",
  pointerEvents: "none",
  width: 220,
  height: 220,
  borderRadius: "50%",
  background: "rgba(255, 118, 203, 0.12)",
  bottom: -40,
  left: -30,
  filter: "blur(40px)",
};

const headerStyle = {
  marginBottom: "2rem",
};

const eyebrowStyle = {
  margin: 0,
  fontSize: 12,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#ff7fcf",
};

const titleStyle = {
  margin: "0.65rem 0 0.75rem",
  fontSize: 34,
  lineHeight: 1.05,
  color: "#f8f2ff",
};

const subtitleStyle = {
  margin: 0,
  maxWidth: 590,
  color: "#c6bdd4",
  fontSize: 15,
  lineHeight: 1.7,
};

const filtersStyle = {
  display: "flex",
  gap: 14,
  flexWrap: "wrap",
  marginBottom: "1.75rem",
};

const selectStyle = {
  flex: 1,
  minWidth: 170,
  padding: "14px 16px",
  borderRadius: 22,
  border: "1px solid rgba(255, 96, 183, 0.35)",
  background: "#1d1525",
  fontSize: 14,
  color: "#f5e6ff",
  outline: "none",
  boxShadow: "inset 6px 6px 16px rgba(0, 0, 0, 0.35), inset -6px -6px 16px rgba(108, 35, 93, 0.16)",
};

const metricGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 14,
  marginBottom: "1.75rem",
};

const metricCardStyle = {
  background: "#1b1122",
  borderRadius: 26,
  padding: "1.35rem 1.25rem",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  boxShadow: "10px 10px 26px rgba(0, 0, 0, 0.32), -10px -10px 24px rgba(145, 43, 121, 0.12)",
};

const metricLabelStyle = {
  margin: 0,
  fontSize: 13,
  color: "#dba8e6",
};

const metricValueStyle = {
  margin: "0.5rem 0 0",
  fontSize: 28,
  fontWeight: 700,
  color: "#fff2ff",
};

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

const emptyStyle = {
  margin: 0,
  color: "#728093",
  fontSize: 14,
};

const trendItemStyle = {
  display: "grid",
  gridTemplateColumns: "1.9fr 1fr auto auto",
  gap: 16,
  alignItems: "center",
  padding: "1rem 1.2rem",
  borderRadius: 24,
  background: "#17121f",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "10px 10px 24px rgba(0, 0, 0, 0.28), -10px -10px 24px rgba(146, 33, 111, 0.12)",
};

const trendInfoStyle = {
  minWidth: 0,
};

const trendNameStyle = {
  margin: "0 0 6px",
  fontSize: 15,
  fontWeight: 600,
  color: "#f9e7ff",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const trendMetaStyle = {
  margin: 0,
  fontSize: 13,
  color: "#b499c5",
};

const sparklineWrapperStyle = {
  display: "flex",
  justifyContent: "center",
};

const statusStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 12,
  fontWeight: 600,
  borderRadius: 999,
  padding: "6px 12px",
  whiteSpace: "nowrap",
};

const scoreStyle = {
  fontSize: 16,
  fontWeight: 700,
  color: "#243447",
  textAlign: "right",
};
 
