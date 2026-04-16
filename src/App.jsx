import { useState, useEffect, useRef } from "react";

// ─── TOKENS ───
const T = {
  bg: "#F6F2EC", bgD: "#ECE7DE", ink: "#1B1610", inkS: "#756A5E",
  ac: "#C07D4F", acH: "#A96A3D", acL: "#F2E2CE", gold: "#CCA563",
  wh: "#FFFFFF", brd: "#DED6CA", sh: "rgba(27,22,16,.06)",
  shD: "rgba(27,22,16,.14)", ok: "#5E8E6C", red: "#BF544D",
};
const Fd = "'Cormorant Garamond',Georgia,serif";
const Fb = "'Nunito Sans',sans-serif";

// ─── STYLES ───
function Sty() {
  useEffect(() => {
    if (!document.getElementById("pb4f")) {
      const l = document.createElement("link");
      l.id = "pb4f"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Nunito+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Bebas+Neue&family=Righteous&display=swap";
      document.head.appendChild(l);
    }
    const s = document.createElement("style");
    s.textContent = `*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      body{background:${T.bg}}
      ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:${T.brd};border-radius:3px}
      @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
      @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      @keyframes scaleIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
      @keyframes slideRight{from{opacity:0;transform:translateX(300px)}to{opacity:1;transform:translateX(0)}}
      @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
      @keyframes flipIn{from{opacity:0;transform:rotateY(-12deg)}to{opacity:1;transform:rotateY(0)}}
      @keyframes popIn{from{transform:scale(0)}to{transform:scale(1)}}
      input:focus,textarea:focus{border-color:${T.ac}!important;outline:none}`;
    document.head.appendChild(s);
  }, []);
  return null;
}

// ─── ICONS ───
function Ic({ n, sz = 20, c = T.ink }) {
  const paths = {
    upload: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></>,
    check: <polyline points="20 6 9 17 4 12" />,
    plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
    chevL: <polyline points="15 18 9 12 15 6" />,
    chevR: <polyline points="9 18 15 12 9 6" />,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    truck: <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
    heart: <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />,
    layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>,
    camera: <><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
    trash: <><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
    type: <><polyline points="4 7 4 4 20 4 20 7" /><line x1="9" y1="20" x2="15" y2="20" /><line x1="12" y1="4" x2="12" y2="20" /></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
    cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" /></>,
    save: <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></>,
    folder: <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
    logOut: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  };
  const fill = ["star", "heart"].includes(n) ? c : "none";
  return (
    <svg width={sz} height={sz} viewBox="0 0 24 24" fill={fill}
      stroke={fill !== "none" ? "none" : c} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      {paths[n]}
    </svg>
  );
}

// ─── DATA ───
const COVERS = [
  { id: "travel", label: "Travel", emoji: "✈️", fields: [{ n: "Country Name", t: "text" }, { n: "Year", t: "year" }], bg: "#E85D3A", fg: "#FFF", motif: "coral", desc: "Your adventures" },
  { id: "anniversary", label: "Anniversary", emoji: "💕", fields: [{ n: "Names", t: "text" }, { n: "Year", t: "year" }], bg: "#D4697A", fg: "#FFF", motif: "hearts", desc: "Love story" },
  { id: "birthday", label: "Birthday", emoji: "🎂", fields: [{ n: "Name", t: "text" }, { n: "Age", t: "number" }], bg: "#F5C842", fg: "#1A1A1A", motif: "burst", desc: "Celebrate" },
  { id: "babyshower", label: "Baby Shower", emoji: "🍼", fields: [{ n: "Baby Name", t: "text" }, { n: "Date", t: "text" }], bg: "#A8D8C8", fg: "#1A3A2A", motif: "stars", desc: "Tiny miracles" },
  { id: "school", label: "School", emoji: "🎓", fields: [{ n: "Institution", t: "text" }, { n: "Batch Year", t: "year" }], bg: "#2C3E6B", fg: "#FFF", motif: "geo", desc: "Best years" },
  { id: "wedding", label: "Wedding", emoji: "💍", fields: [{ n: "Couple Names", t: "text" }, { n: "Date", t: "text" }], bg: "#8B1A2B", fg: "#F5D5C8", motif: "floral", desc: "Forever" },
  { id: "graduation", label: "Graduation", emoji: "🎉", fields: [{ n: "Name", t: "text" }, { n: "Year", t: "year" }], bg: "#5B3D8A", fg: "#FFF", motif: "confetti", desc: "You did it!" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧‍👦", fields: [{ n: "Family Name", t: "text" }, { n: "Year", t: "year" }], bg: "#4A7C59", fg: "#FFF", motif: "tree", desc: "Generations" },
  { id: "vacation", label: "Vacation", emoji: "🏖️", fields: [{ n: "Destination", t: "text" }, { n: "Year", t: "year" }], bg: "#1B8FC2", fg: "#FFF", motif: "wave", desc: "Sunsets" },
  { id: "friendship", label: "Friendship", emoji: "🤝", fields: [{ n: "Title", t: "text" }, { n: "Year", t: "year" }], bg: "#E8973D", fg: "#FFF", motif: "burst", desc: "Forever bonds" },
  { id: "newborn", label: "Newborn", emoji: "👶", fields: [{ n: "Baby Name", t: "text" }, { n: "Birth Year", t: "year" }], bg: "#E8BFD4", fg: "#3A1A2A", motif: "stars", desc: "First steps" },
  { id: "retirement", label: "Retirement", emoji: "🌅", fields: [{ n: "Name", t: "text" }, { n: "Year", t: "year" }], bg: "#C8956C", fg: "#FFF", motif: "sun", desc: "Well lived" },
  { id: "pet", label: "Pet", emoji: "🐾", fields: [{ n: "Pet Name", t: "text" }, { n: "Year", t: "year" }], bg: "#6B4E37", fg: "#F5E6D3", motif: "paw", desc: "Pure love" },
  { id: "housewarming", label: "Home", emoji: "🏡", fields: [{ n: "Family", t: "text" }, { n: "Year", t: "year" }], bg: "#5A8F5A", fg: "#FFF", motif: "house", desc: "New chapter" },
  { id: "festival", label: "Festival", emoji: "🪔", fields: [{ n: "Festival", t: "text" }, { n: "Year", t: "year" }], bg: "#D4512A", fg: "#FFF8E0", motif: "diya", desc: "Tradition" },
  { id: "memorial", label: "Memorial", emoji: "🕊️", fields: [{ n: "Name", t: "text" }, { n: "Years", t: "text" }], bg: "#4A4A5E", fg: "#E0DDE8", motif: "dove", desc: "Beautiful life" },
  { id: "sports", label: "Sports", emoji: "🏆", fields: [{ n: "Event", t: "text" }, { n: "Year", t: "year" }], bg: "#1A4D7A", fg: "#F5D842", motif: "trophy", desc: "Victory" },
  { id: "roadtrip", label: "Road Trip", emoji: "🚗", fields: [{ n: "Route", t: "text" }, { n: "Year", t: "year" }], bg: "#B85C38", fg: "#FFF", motif: "road", desc: "Open road" },
];

const SIZES = [
  { id: "mini", label: "Mini", dim: "5×5 in", w: 120, h: 120, sur: 0 },
  { id: "portrait", label: "Portrait", dim: "8.5×11 in", w: 170, h: 220, sur: 50 },
  { id: "square", label: "Square", dim: "10×10 in", w: 200, h: 200, sur: 100 },
  { id: "landscape", label: "Landscape", dim: "11×8.5 in", w: 220, h: 170, sur: 75 },
];

const BINDS = [
  { id: "soft", label: "Soft Bind", desc: "Lightweight & flexible", base: 199, perPage: 8, icon: "📖" },
  { id: "hard", label: "Hard Bind", desc: "Premium hardcover", base: 399, perPage: 12, icon: "📕" },
  { id: "hardflat", label: "Lay-Flat", desc: "No crease image loss", base: 549, perPage: 15, icon: "📗" },
  { id: "spiral", label: "Spiral", desc: "Easy flipping", base: 249, perPage: 10, icon: "🔗" },
];

const LAYOUTS = [
  { id: "full", label: "Full Page", slots: 1 },
  { id: "grid2", label: "2 Photos", slots: 2 },
  { id: "grid3", label: "3 Photos", slots: 3 },
  { id: "grid4", label: "4 Grid", slots: 4 },
  { id: "bordered", label: "Bordered", slots: 1 },
];

const REVIEWS = [
  { name: "Priya S.", r: 5, t: "Lay-flat binding is amazing. My wedding album is stunning!", a: "P" },
  { name: "Arjun M.", r: 5, t: "Japan travel book looks incredible. Full-bleed is the way.", a: "A" },
  { name: "Meera K.", r: 4, t: "Loved the cover design! Baby shower album is beautiful.", a: "M" },
  { name: "Rahul D.", r: 5, t: "Mom cried happy tears. Perfect print quality.", a: "R" },
  { name: "Sneha T.", r: 5, t: "Page-by-page layout control is genius!", a: "S" },
];

// ─── PRICE CALC ───
function calcPrice(bind, size, pc) {
  if (!bind || !size) return { base: 0, pages: 0, sur: 0, total: 0 };
  const base = bind.base;
  const pages = bind.perPage * pc;
  const sur = size.sur;
  return { base, pages, sur, total: base + pages + sur };
}

// ─── STORAGE ───
async function loadSt(key, fallback) {
  try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : fallback; }
  catch { return fallback; }
}
async function saveSt(key, val) {
  try { await window.storage.set(key, JSON.stringify(val)); } catch (e) { console.error(e); }
}

// ─── BUTTON ───
function Btn({ children, v = "primary", onClick, style, disabled, sz = "md" }) {
  const base = {
    fontFamily: Fb, fontWeight: 700, border: "none",
    cursor: disabled ? "not-allowed" : "pointer", borderRadius: 10,
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 7, transition: "all .2s", opacity: disabled ? 0.4 : 1,
    fontSize: sz === "sm" ? 11 : sz === "lg" ? 15 : 13,
    padding: sz === "sm" ? "7px 14px" : sz === "lg" ? "15px 32px" : "11px 22px",
  };
  const vars = {
    primary: { background: T.ac, color: T.wh },
    secondary: { background: "transparent", color: T.ink, border: `1.5px solid ${T.brd}` },
    ghost: { background: "transparent", color: T.inkS },
    dark: { background: T.ink, color: T.wh },
  };
  return (
    <button onClick={disabled ? undefined : onClick}
      style={{ ...base, ...vars[v], ...style }}
      onMouseEnter={e => { if (!disabled) e.target.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.target.style.transform = "none"; }}>
      {children}
    </button>
  );
}

// ─── SECTION TITLE ───
function STitle({ over, title, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      {over && <div style={{ fontFamily: Fb, fontSize: 11, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: T.ac, marginBottom: 8 }}>{over}</div>}
      <h2 style={{ fontFamily: Fd, fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 600, color: T.ink, lineHeight: 1.15 }}>{title}</h2>
      {sub && <p style={{ fontFamily: Fb, fontSize: 14, color: T.inkS, maxWidth: 480, margin: "8px auto 0", lineHeight: 1.6 }}>{sub}</p>}
    </div>
  );
}

// ─── CARD ───
function Card({ children, style, onClick, sel }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: T.wh, borderRadius: 12,
        border: sel ? `2px solid ${T.ac}` : `1px solid ${T.brd}`,
        padding: 18, transition: "all .2s",
        cursor: onClick ? "pointer" : "default",
        transform: h && onClick ? "translateY(-2px)" : "none",
        boxShadow: h && onClick ? `0 8px 24px ${T.sh}` : `0 1px 3px ${T.sh}`,
        position: "relative", ...style,
      }}>
      {children}
      {sel && <div style={{ position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: "50%", background: T.ac, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="check" sz={12} c={T.wh} /></div>}
    </div>
  );
}

// ─── COVER MOTIF SVG ───
function CoverMotif({ motif, color = "rgba(255,255,255,.2)", size = 90 }) {
  const m = {
    coral: <path d="M60 10C60 10,45 35,30 50C20 60,25 80,40 85C50 88,55 75,55 65L55 50M60 10C60 10,75 35,90 50C100 60,95 80,80 85C70 88,65 75,65 65L65 50M60 10L60 95" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />,
    hearts: <><path d="M60 100L20 55C10 35,30 15,60 45C90 15,110 35,100 55Z" fill="none" stroke={color} strokeWidth="3" /><path d="M60 80L40 60C35 50,45 40,60 55C75 40,85 50,80 60Z" fill={color} /></>,
    burst: <>{[...Array(12)].map((_, i) => <line key={i} x1="60" y1="60" x2={60 + 50 * Math.cos(i * Math.PI / 6)} y2={60 + 50 * Math.sin(i * Math.PI / 6)} stroke={color} strokeWidth="2.5" strokeLinecap="round" />)}<circle cx="60" cy="60" r="18" fill="none" stroke={color} strokeWidth="3" /></>,
    stars: <>{[[30, 25, 10], [75, 20, 8], [50, 60, 14], [20, 80, 7], [90, 75, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth="2" />)}</>,
    geo: <><rect x="25" y="25" width="70" height="70" rx="4" fill="none" stroke={color} strokeWidth="2.5" /><rect x="40" y="40" width="40" height="40" rx="4" fill="none" stroke={color} strokeWidth="2" /></>,
    floral: <>{[0, 60, 120, 180, 240, 300].map((a, i) => <ellipse key={i} cx={60 + 25 * Math.cos(a * Math.PI / 180)} cy={60 + 25 * Math.sin(a * Math.PI / 180)} rx="14" ry="8" transform={`rotate(${a},${60 + 25 * Math.cos(a * Math.PI / 180)},${60 + 25 * Math.sin(a * Math.PI / 180)})`} fill="none" stroke={color} strokeWidth="2" />)}<circle cx="60" cy="60" r="8" fill={color} /></>,
    confetti: <>{[[20, 30, 25], [50, 15, -15], [80, 25, 40], [30, 70, -20], [70, 65, 30], [95, 55, -10]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width="8" height="3" rx="1.5" transform={`rotate(${r},${x + 4},${y + 1.5})`} fill={color} />)}</>,
    tree: <><line x1="60" y1="100" x2="60" y2="40" stroke={color} strokeWidth="4" strokeLinecap="round" />{[[60, 40, 28], [45, 55, 16], [75, 55, 16]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth="2" />)}</>,
    wave: <><path d="M0 60Q15 40,30 60T60 60T90 60T120 60" fill="none" stroke={color} strokeWidth="3" /><path d="M0 80Q15 60,30 80T60 80T90 80T120 80" fill="none" stroke={color} strokeWidth="2" opacity=".5" /></>,
    sun: <><circle cx="60" cy="60" r="22" fill="none" stroke={color} strokeWidth="3" />{[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return <line key={i} x1={60 + 28 * Math.cos(a)} y1={60 + 28 * Math.sin(a)} x2={60 + 45 * Math.cos(a)} y2={60 + 45 * Math.sin(a)} stroke={color} strokeWidth="2.5" strokeLinecap="round" />; })}</>,
    paw: <><ellipse cx="60" cy="72" rx="22" ry="18" fill={color} />{[[42, 42, 10], [58, 34, 10], [78, 42, 10]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={color} />)}</>,
    house: <><path d="M60 20L20 55L20 100L100 100L100 55Z" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" /><rect x="48" y="70" width="24" height="30" fill="none" stroke={color} strokeWidth="2.5" rx="2" /></>,
    diya: <><ellipse cx="60" cy="80" rx="30" ry="12" fill="none" stroke={color} strokeWidth="3" /><path d="M42 80Q45 50,60 35Q75 50,78 80" fill="none" stroke={color} strokeWidth="2.5" /><path d="M55 35Q60 15,65 35" fill={color} /></>,
    dove: <path d="M30 70Q45 40,60 50Q70 53,80 45Q85 42,90 45Q85 50,80 52Q90 55,95 65Q85 60,75 62Q65 64,55 75Q45 85,30 85Z" fill="none" stroke={color} strokeWidth="2.5" />,
    trophy: <><path d="M40 30L40 55Q40 75,60 80Q80 75,80 55L80 30Z" fill="none" stroke={color} strokeWidth="3" /><line x1="60" y1="80" x2="60" y2="92" stroke={color} strokeWidth="3" /><rect x="45" y="92" width="30" height="6" rx="2" fill="none" stroke={color} strokeWidth="2.5" /></>,
    road: <><path d="M40 110Q45 70,55 40Q60 20,65 40Q75 70,80 110" fill="none" stroke={color} strokeWidth="3" />{[35, 55, 75, 95].map((y, i) => <line key={i} x1="58" y1={y} x2="62" y2={y} stroke={color} strokeWidth="2.5" strokeLinecap="round" />)}</>,
  };
  return (
    <div style={{ position: "absolute", bottom: 8, right: 8, opacity: .8 }}>
      <svg width={size} height={size} viewBox="0 0 120 120">{m[motif] || m.burst}</svg>
    </div>
  );
}

// ─── COVER RENDERER ───
function CoverRender({ cover, fields, w = 160, h = 210 }) {
  const f1 = fields[cover.fields[0].n] || cover.label;
  const f2 = fields[cover.fields[1]?.n] || "";
  return (
    <div style={{
      width: w, height: h, borderRadius: 5, position: "relative", overflow: "hidden",
      background: cover.bg, color: cover.fg, display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "10%", boxShadow: `4px 4px 16px ${T.shD}`,
      flexShrink: 0,
    }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 4, height: "100%", background: "rgba(0,0,0,.18)" }} />
      <CoverMotif motif={cover.motif} color={`${cover.fg}25`} size={Math.min(w, h) * .6} />
      <div style={{ position: "absolute", top: "6%", left: "10%", fontFamily: "'Bebas Neue',sans-serif", fontSize: w * .035, letterSpacing: 3, opacity: .5, textTransform: "uppercase" }}>Momento</div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontFamily: "'Righteous',sans-serif", fontSize: w * .14, lineHeight: 1, textTransform: "uppercase", letterSpacing: 1, marginBottom: h * .02, wordBreak: "break-word" }}>{f1}</div>
        {f2 && <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: w * .08, letterSpacing: 3, opacity: .85, textTransform: "uppercase" }}>{f2}</div>}
      </div>
      <div style={{ position: "absolute", bottom: "6%", left: "10%", fontFamily: "'Bebas Neue',sans-serif", fontSize: w * .028, letterSpacing: 2, opacity: .4, textTransform: "uppercase" }}>Photo Book</div>
    </div>
  );
}

// ─── PAGE CONTENT RENDERER ───
function PageContent({ page, small = false }) {
  const l = page.layout || LAYOUTS[0];
  const imgs = page.images || [];
  const txt = page.text || "";
  const hasTxt = txt.trim().length > 0;

  function SlotBox({ idx, style }) {
    const img = imgs[idx];
    return (
      <div style={{ background: T.bgD, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
        {img ? <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : !small && <Ic n="image" sz={14} c={T.brd} />}
      </div>
    );
  }

  const textBlock = hasTxt ? (
    <div style={{ padding: small ? 2 : 8, fontFamily: Fd, fontSize: small ? 5 : 12, fontStyle: "italic", color: T.ink, textAlign: "center", lineHeight: small ? 1.1 : 1.5, background: `${T.cream}CC` }}>
      {small ? txt.slice(0, 30) : txt}
    </div>
  ) : null;

  const brd = l.id === "bordered";
  const cols = l.slots === 1 ? 1 : 2;
  const rows = l.slots <= 2 ? 1 : 2;

  return (
    <div style={{ width: "100%", height: "100%", background: T.wh, display: "flex", flexDirection: "column" }}>
      <div style={{
        display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`,
        gridTemplateRows: `repeat(${rows},1fr)`,
        gap: brd ? 0 : small ? 1 : 3, flex: 1,
        padding: brd ? (small ? 3 : 12) : 0,
        border: brd ? `${small ? 1 : 2}px solid ${T.brd}` : undefined,
        borderRadius: brd ? (small ? 2 : 5) : 0,
      }}>
        {Array.from({ length: l.slots }).map((_, si) => (
          <SlotBox key={si} idx={si} style={{
            borderRadius: brd ? (small ? 2 : 4) : 0,
            gridRow: l.id === "grid3" && si === 0 ? "1/3" : undefined,
          }} />
        ))}
      </div>
      {textBlock}
    </div>
  );
}

// ─── GOOGLE & GITHUB LOGOS ───
function GoogleLogo({ sz = 18 }) {
  return (
    <svg width={sz} height={sz} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function GitHubLogo({ sz = 18 }) {
  return (
    <svg width={sz} height={sz} viewBox="0 0 24 24" fill={T.ink}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// ─── AUTH MODAL ───
function AuthModal({ open, onClose, onAuth }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  if (!open) return null;

  function handleSSO(provider) {
    // In production: redirect to OAuth flow
    // For demo: simulate login
    onAuth({ name: provider === "google" ? "Google User" : "GitHub User", email: `user@${provider}.com`, provider, avatar: provider.charAt(0).toUpperCase() });
  }

  function handleEmailAuth() {
    if (!email.trim()) return;
    onAuth({ name: name || email.split("@")[0], email, provider: "email", avatar: (name || email).charAt(0).toUpperCase() });
  }

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 250, animation: "fadeIn .2s" }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 400, maxWidth: "90vw", background: T.wh, borderRadius: 20, zIndex: 251,
        boxShadow: `0 20px 60px ${T.shD}`, animation: "scaleIn .3s", overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{ padding: "28px 28px 0", textAlign: "center" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg,${T.ac},${T.gold})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Ic n="book" sz={22} c={T.wh} />
          </div>
          <h2 style={{ fontFamily: Fd, fontSize: 26, fontWeight: 700, color: T.ink, marginBottom: 4 }}>
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>
          <p style={{ fontFamily: Fb, fontSize: 13, color: T.inkS, marginBottom: 20 }}>
            {mode === "login" ? "Sign in to access your photo books" : "Join Momento to start creating"}
          </p>
        </div>

        {/* SSO Buttons */}
        <div style={{ padding: "0 28px" }}>
          <button onClick={() => handleSSO("google")}
            style={{
              width: "100%", padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${T.brd}`,
              background: T.wh, cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 10, fontFamily: Fb, fontSize: 14, fontWeight: 600,
              color: T.ink, marginBottom: 10, transition: "all .2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.bg; e.currentTarget.style.borderColor = T.ac; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.wh; e.currentTarget.style.borderColor = T.brd; }}>
            <GoogleLogo sz={20} /> Continue with Google
          </button>

          <button onClick={() => handleSSO("github")}
            style={{
              width: "100%", padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${T.brd}`,
              background: T.wh, cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 10, fontFamily: Fb, fontSize: 14, fontWeight: 600,
              color: T.ink, marginBottom: 16, transition: "all .2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.bg; e.currentTarget.style.borderColor = T.ac; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.wh; e.currentTarget.style.borderColor = T.brd; }}>
            <GitHubLogo sz={20} /> Continue with GitHub
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, background: T.brd }} />
            <span style={{ fontFamily: Fb, fontSize: 11, color: T.brd, fontWeight: 600 }}>OR</span>
            <div style={{ flex: 1, height: 1, background: T.brd }} />
          </div>

          {/* Email form */}
          {mode === "signup" && (
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS, display: "block", marginBottom: 3 }}>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${T.brd}`, fontFamily: Fb, fontSize: 13, color: T.ink, outline: "none" }} />
            </div>
          )}
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS, display: "block", marginBottom: 3 }}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" type="email"
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${T.brd}`, fontFamily: Fb, fontSize: 13, color: T.ink, outline: "none" }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS, display: "block", marginBottom: 3 }}>Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password"
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${T.brd}`, fontFamily: Fb, fontSize: 13, color: T.ink, outline: "none" }} />
          </div>

          <Btn sz="lg" onClick={handleEmailAuth} disabled={!email.trim()} style={{ width: "100%", marginBottom: 16 }}>
            {mode === "login" ? "Sign In" : "Create Account"}
          </Btn>
        </div>

        {/* Footer toggle */}
        <div style={{ padding: "14px 28px 20px", textAlign: "center", background: T.bg, borderTop: `1px solid ${T.brd}` }}>
          <span style={{ fontFamily: Fb, fontSize: 12, color: T.inkS }}>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button onClick={() => setMode(mode === "login" ? "signup" : "login")}
            style={{ background: "none", border: "none", cursor: "pointer", fontFamily: Fb, fontSize: 12, fontWeight: 700, color: T.ac }}>
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </div>

        {/* Close button */}
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <Ic n="x" sz={18} c={T.inkS} />
        </button>
      </div>
    </>
  );
}

// ─── CART DRAWER ───
function CartDrawer({ open, onClose, cart, setCart, onCheckout }) {
  const total = cart.reduce((a, c) => a + c.price.total, 0);
  if (!open) return null;

  function removeItem(idx) {
    const n = [...cart]; n.splice(idx, 1); setCart(n); saveSt("momento_cart", n);
  }

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.35)", zIndex: 200, animation: "fadeIn .2s" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: 360, maxWidth: "90vw", background: T.wh, zIndex: 201, boxShadow: `-8px 0 32px ${T.shD}`, display: "flex", flexDirection: "column", animation: "slideRight .3s" }}>
        <div style={{ padding: "18px 18px 14px", borderBottom: `1px solid ${T.brd}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Ic n="cart" sz={18} c={T.ink} />
            <span style={{ fontFamily: Fd, fontSize: 19, fontWeight: 700, color: T.ink }}>Cart</span>
            <span style={{ fontFamily: Fb, fontSize: 11, color: T.inkS }}>({cart.length})</span>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><Ic n="x" sz={18} c={T.inkS} /></button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 16px" }}>
              <Ic n="cart" sz={36} c={T.brd} />
              <p style={{ fontFamily: Fb, fontSize: 13, color: T.inkS, marginTop: 10 }}>Your cart is empty</p>
            </div>
          ) : cart.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: 12, marginBottom: 8, borderRadius: 10, border: `1px solid ${T.brd}`, background: T.bg }}>
              <CoverRender cover={item.cover} fields={item.fields} w={50} h={65} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: Fd, fontSize: 14, fontWeight: 600, color: T.ink }}>{item.fields[item.cover.fields[0].n]}</div>
                <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS }}>{item.size.label} · {item.bind.label} · {item.pc}p</div>
                <div style={{ fontFamily: Fd, fontSize: 15, fontWeight: 700, color: T.ac, marginTop: 3 }}>₹{item.price.total}</div>
              </div>
              <button onClick={() => removeItem(i)} style={{ background: "none", border: "none", cursor: "pointer", alignSelf: "start" }}><Ic n="trash" sz={15} c={T.red} /></button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: 14, borderTop: `1px solid ${T.brd}`, background: T.bg }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontFamily: Fd, fontSize: 16, fontWeight: 600 }}>Total</span>
              <span style={{ fontFamily: Fd, fontSize: 20, fontWeight: 700, color: T.ac }}>₹{total}</span>
            </div>
            <Btn sz="lg" onClick={() => { onClose(); onCheckout(); }} style={{ width: "100%" }}>
              Checkout →
            </Btn>
          </div>
        )}
      </div>
    </>
  );
}

// ─── DRAFTS SECTION ───
function DraftsSection({ drafts, onResume, onDelete }) {
  if (!drafts || drafts.length === 0) return null;
  const steps = ["Theme", "Setup", "Design", "Preview"];
  return (
    <section style={{ padding: "44px 24px", background: T.wh }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <Ic n="folder" sz={20} c={T.ac} />
          <h2 style={{ fontFamily: Fd, fontSize: 22, fontWeight: 600, color: T.ink }}>Your Drafts</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 12 }}>
          {drafts.map((d, i) => {
            const filled = d.pages ? d.pages.reduce((a, p) => a + (p.images?.filter(Boolean).length || 0), 0) : 0;
            const total = d.pages ? d.pages.reduce((a, p) => a + (p.layout?.slots || 0), 0) : 0;
            return (
              <Card key={d.id} style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ display: "flex", gap: 10, padding: 12 }}>
                  {d.cover ? <CoverRender cover={d.cover} fields={d.fields || {}} w={48} h={62} /> :
                    <div style={{ width: 48, height: 62, borderRadius: 4, background: T.bgD, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="book" sz={18} c={T.brd} /></div>}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: Fd, fontSize: 14, fontWeight: 600, color: T.ink }}>{d.cover ? d.fields?.[d.cover.fields[0].n] || d.cover.label : "Untitled"}</div>
                    <div style={{ fontFamily: Fb, fontSize: 9, color: T.inkS, marginTop: 2 }}>Step: {steps[d.step || 0]} · {filled}/{total || "?"} photos</div>
                    {d.savedAt && <div style={{ fontFamily: Fb, fontSize: 8, color: T.brd, marginTop: 2 }}>{new Date(d.savedAt).toLocaleDateString()}</div>}
                  </div>
                </div>
                <div style={{ display: "flex", borderTop: `1px solid ${T.brd}` }}>
                  <button onClick={() => onResume(d)} style={{ flex: 1, padding: "9px 0", background: "none", border: "none", borderRight: `1px solid ${T.brd}`, cursor: "pointer", fontFamily: Fb, fontSize: 11, fontWeight: 700, color: T.ac }}>Resume</button>
                  <button onClick={() => onDelete(d.id)} style={{ padding: "9px 14px", background: "none", border: "none", cursor: "pointer" }}><Ic n="trash" sz={13} c={T.red} /></button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── STEP 1: COVER ───
function Step1({ cover, setCover, fields, setFields, onNext }) {
  const ok = cover && cover.fields.every(f => fields[f.n]?.trim());
  return (
    <div style={{ animation: "fadeUp .5s" }}>
      <STitle over="Step 1 of 4" title="Choose Your Story" sub="Pick a cover theme" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 10, maxWidth: 940, margin: "0 auto" }}>
        {COVERS.map(c => (
          <div key={c.id} onClick={() => { setCover(c); setFields({}); }}
            style={{
              borderRadius: 9, overflow: "hidden", cursor: "pointer",
              background: c.bg, padding: "15px 10px", color: c.fg, textAlign: "center",
              transition: "all .25s",
              border: cover?.id === c.id ? `3px solid ${T.gold}` : "3px solid transparent",
              transform: cover?.id === c.id ? "scale(1.03)" : "none",
              minHeight: 95, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
            }}
            onMouseEnter={e => { if (cover?.id !== c.id) e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { if (cover?.id !== c.id) e.currentTarget.style.transform = "none"; }}>
            <div style={{ fontSize: 24, marginBottom: 3 }}>{c.emoji}</div>
            <div style={{ fontFamily: "'Righteous',sans-serif", fontSize: 11 }}>{c.label}</div>
            <div style={{ fontFamily: Fb, fontSize: 8, opacity: .7, marginTop: 1 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      {cover && (
        <div style={{ maxWidth: 480, margin: "28px auto 0", animation: "slideDown .4s", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <h3 style={{ fontFamily: Fd, fontSize: 16, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Personalise</h3>
            {cover.fields.map(f => (
              <div key={f.n} style={{ marginBottom: 10 }}>
                <label style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS, display: "block", marginBottom: 3 }}>{f.n}</label>
                <input
                  value={fields[f.n] || ""}
                  placeholder={f.t === "year" ? "e.g. 2025" : `Enter ${f.n.toLowerCase()}`}
                  onChange={e => {
                    let v = e.target.value;
                    if (f.t === "year") { v = v.replace(/\D/g, ""); if (v.length > 4) return; }
                    if (f.t === "number") { v = v.replace(/\D/g, ""); }
                    setFields({ ...fields, [f.n]: v });
                  }}
                  inputMode={f.t === "year" || f.t === "number" ? "numeric" : "text"}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 7, border: `1.5px solid ${T.brd}`, fontFamily: Fb, fontSize: 13, color: T.ink, outline: "none" }}
                />
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontFamily: Fd, fontSize: 16, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Preview</h3>
            <CoverRender cover={cover} fields={fields} w={150} h={195} />
          </div>
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: 28 }}>
        <Btn disabled={!ok} onClick={onNext} sz="lg">Continue →</Btn>
      </div>
    </div>
  );
}

// ─── STEP 2: SETUP ───
function Step2({ size, setSize, bind, setBind, pc, setPc, onNext, onBack }) {
  const price = calcPrice(bind, size, pc);
  return (
    <div style={{ animation: "fadeUp .5s" }}>
      <STitle over="Step 2 of 4" title="Book Setup" sub="Size, binding and pages" />
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h3 style={{ fontFamily: Fd, fontSize: 18, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Size</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 28 }}>
          {SIZES.map(s => (
            <Card key={s.id} onClick={() => setSize(s)} sel={size?.id === s.id} style={{ textAlign: "center" }}>
              <div style={{ width: s.w * .26, height: s.h * .26, margin: "0 auto 6px", borderRadius: 3, background: T.bgD, border: `1px solid ${T.brd}` }} />
              <div style={{ fontFamily: Fd, fontSize: 13, fontWeight: 600, color: T.ink }}>{s.label}</div>
              <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS }}>{s.dim}</div>
            </Card>
          ))}
        </div>

        <h3 style={{ fontFamily: Fd, fontSize: 18, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Binding</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 10, marginBottom: 28 }}>
          {BINDS.map(b => (
            <Card key={b.id} onClick={() => setBind(b)} sel={bind?.id === b.id} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 3 }}>{b.icon}</div>
              <div style={{ fontFamily: Fd, fontSize: 13, fontWeight: 600, color: T.ink }}>{b.label}</div>
              <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS, marginBottom: 3 }}>{b.desc}</div>
              <div style={{ fontFamily: Fb, fontSize: 10, color: T.ac }}>₹{b.base} + ₹{b.perPage}/page</div>
            </Card>
          ))}
        </div>

        <h3 style={{ fontFamily: Fd, fontSize: 18, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Pages</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
          <button onClick={() => setPc(Math.max(20, pc - 2))} style={{ width: 38, height: 38, borderRadius: 9, border: `1.5px solid ${T.brd}`, background: T.wh, cursor: "pointer", fontSize: 17, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: Fd, fontSize: 34, fontWeight: 700, color: T.ink }}>{pc}</div>
            <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS }}>pages (min 20)</div>
          </div>
          <button onClick={() => setPc(pc + 2)} style={{ width: 38, height: 38, borderRadius: 9, border: `1.5px solid ${T.brd}`, background: T.wh, cursor: "pointer", fontSize: 17, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
        </div>

        {bind && size && (
          <Card style={{ maxWidth: 320, margin: "18px auto", textAlign: "center", background: T.acL, border: `1.5px solid ${T.ac}` }}>
            <div style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Estimated Price</div>
            <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS }}>₹{price.base} + {pc}×₹{bind.perPage}{price.sur > 0 ? ` + ₹${price.sur}` : ""}</div>
            <div style={{ fontFamily: Fd, fontSize: 24, fontWeight: 700, color: T.ac, marginTop: 3 }}>₹{price.total}</div>
          </Card>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 28 }}>
        <Btn v="secondary" onClick={onBack}>← Back</Btn>
        <Btn disabled={!size || !bind} onClick={onNext} sz="lg">Design Pages →</Btn>
      </div>
    </div>
  );
}

// ─── STEP 3: DESIGN + UPLOAD + TEXT ───
function Step3({ pc, pages, setPages, bookSize, onNext, onBack, onSaveDraft }) {
  const [ap, setAp] = useState(0);
  const fileRef = useRef(null);
  const [slotT, setSlotT] = useState(null);

  useEffect(() => {
    if (pages.length !== pc) {
      setPages(Array.from({ length: pc }, (_, i) => pages[i] || { layout: LAYOUTS[0], images: [], text: "" }));
    }
  }, [pc]);

  const cur = pages[ap] || { layout: LAYOUTS[0], images: [], text: "" };
  const cL = cur.layout || LAYOUTS[0];

  function upd(idx, patch) {
    setPages(p => { const u = [...p]; u[idx] = { ...u[idx], ...patch }; return u; });
  }

  function setLayout(lay) {
    const oi = cur.images || [];
    upd(ap, { layout: lay, images: Array.from({ length: lay.slots }, (_, i) => oi[i] || null) });
  }

  function applyAll() {
    setPages(p => p.map(pg => ({ ...pg, layout: cL, images: Array.from({ length: cL.slots }, (_, i) => (pg.images || [])[i] || null) })));
  }

  function handleFile(file) {
    if (!file || slotT === null) return;
    const reader = new FileReader();
    reader.onload = () => {
      const imgs = [...(cur.images || [])];
      imgs[slotT] = reader.result;
      upd(ap, { images: imgs });
      setSlotT(null);
    };
    reader.readAsDataURL(file);
  }

  function removeImg(si) {
    const imgs = [...(cur.images || [])];
    imgs[si] = null;
    upd(ap, { images: imgs });
  }

  const filled = pages.reduce((a, p) => a + (p.images?.filter(Boolean).length || 0), 0);
  const total = pages.reduce((a, p) => a + (p.layout?.slots || 0), 0);
  const ar = bookSize?.id === "landscape" ? "11/8.5" : (bookSize?.id === "square" || bookSize?.id === "mini") ? "1/1" : "8.5/11";

  return (
    <div style={{ animation: "fadeUp .5s" }}>
      <STitle over="Step 3 of 4" title="Design & Upload" sub={`Layout + photos + text · ${filled}/${total} filled`} />

      <div style={{ maxWidth: 460, margin: "0 auto 18px" }}>
        <div style={{ height: 5, borderRadius: 3, background: T.bgD, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${T.ac},${T.gold})`, width: `${total ? filled / total * 100 : 0}%`, transition: "width .4s" }} />
        </div>
      </div>

      <div style={{ maxWidth: 940, margin: "0 auto", display: "grid", gridTemplateColumns: "170px 1fr", gap: 18 }}>
        {/* Sidebar */}
        <div style={{ background: T.wh, borderRadius: 12, border: `1px solid ${T.brd}`, padding: 10, maxHeight: 500, overflowY: "auto" }}>
          <div style={{ fontFamily: Fb, fontSize: 9, fontWeight: 700, color: T.inkS, marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Pages</div>
          {pages.map((p, i) => {
            const f = p.images?.filter(Boolean).length || 0;
            const t = p.layout?.slots || 0;
            return (
              <div key={i} onClick={() => setAp(i)}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "5px 7px", borderRadius: 6, marginBottom: 2, cursor: "pointer",
                  background: ap === i ? T.acL : "transparent",
                  border: ap === i ? `1.5px solid ${T.ac}` : "1.5px solid transparent",
                }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: f === t && t > 0 ? T.ok : f > 0 ? T.gold : T.brd, flexShrink: 0 }} />
                <span style={{ fontFamily: Fb, fontSize: 10, fontWeight: 600, color: T.ink }}>P{i + 1}</span>
                <span style={{ fontFamily: Fb, fontSize: 8, color: T.inkS }}>{p.layout?.label?.split(" ")[0]}</span>
              </div>
            );
          })}
          <Btn sz="sm" v="ghost" onClick={onSaveDraft} style={{ width: "100%", marginTop: 8, fontSize: 9 }}>
            <Ic n="save" sz={11} c={T.inkS} /> Save Draft
          </Btn>
        </div>

        {/* Editor */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <h3 style={{ fontFamily: Fd, fontSize: 18, fontWeight: 600, color: T.ink }}>Page {ap + 1} <span style={{ fontFamily: Fb, fontSize: 11, color: T.inkS }}>/ {pages.length}</span></h3>
            <div style={{ display: "flex", gap: 4 }}>
              <Btn sz="sm" v="ghost" onClick={() => setAp(Math.max(0, ap - 1))} disabled={ap === 0}><Ic n="chevL" sz={14} /></Btn>
              <Btn sz="sm" v="ghost" onClick={() => setAp(Math.min(pages.length - 1, ap + 1))} disabled={ap === pages.length - 1}><Ic n="chevR" sz={14} /></Btn>
            </div>
          </div>

          {/* Layout picker */}
          <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.inkS }}>Layout:</span>
            {LAYOUTS.map(l => (
              <button key={l.id} onClick={() => setLayout(l)}
                style={{
                  padding: "5px 10px", borderRadius: 7,
                  border: cL.id === l.id ? `2px solid ${T.ac}` : `1.5px solid ${T.brd}`,
                  background: cL.id === l.id ? T.acL : T.wh,
                  fontFamily: Fb, fontSize: 10, fontWeight: 600, color: T.ink, cursor: "pointer",
                }}>
                {l.label}
              </button>
            ))}
            <Btn sz="sm" v="ghost" onClick={applyAll} style={{ fontSize: 9 }}>All pages</Btn>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 170px", gap: 12 }}>
            {/* Canvas */}
            <div style={{ background: T.wh, borderRadius: 10, border: `1px solid ${T.brd}`, padding: 12 }}>
              <div style={{
                aspectRatio: ar, maxHeight: 340, margin: "0 auto",
                borderRadius: 5, overflow: "hidden", border: `1px solid ${T.brd}`,
                boxShadow: `0 2px 8px ${T.sh}`, display: "grid",
                gridTemplateColumns: cL.slots === 1 ? "1fr" : "1fr 1fr",
                gridTemplateRows: cL.slots <= 2 ? "1fr" : "1fr 1fr",
                gap: cL.id === "bordered" ? 0 : 4,
                padding: cL.id === "bordered" ? 12 : 0, background: T.wh,
              }}>
                {Array.from({ length: cL.slots }).map((_, si) => {
                  const img = (cur.images || [])[si];
                  return (
                    <div key={si}
                      onClick={() => { if (!img) { setSlotT(si); fileRef.current?.click(); } }}
                      style={{
                        background: T.bgD, borderRadius: cL.id === "bordered" ? 4 : 2,
                        overflow: "hidden", cursor: img ? "default" : "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        position: "relative",
                        gridRow: cL.id === "grid3" && si === 0 ? "1/3" : undefined,
                        border: !img ? `2px dashed ${T.brd}` : "none",
                      }}>
                      {img ? (
                        <>
                          <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <button onClick={e => { e.stopPropagation(); removeImg(si); }}
                            style={{ position: "absolute", top: 4, right: 4, width: 22, height: 22, borderRadius: "50%", background: "rgba(0,0,0,.5)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Ic n="trash" sz={11} c={T.wh} />
                          </button>
                        </>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                          <div style={{ width: 30, height: 30, borderRadius: 8, background: `${T.ac}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Ic n="upload" sz={13} c={T.ac} />
                          </div>
                          <span style={{ fontFamily: Fb, fontSize: 9, fontWeight: 600, color: T.inkS }}>Photo {si + 1}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
                onChange={e => { if (e.target.files[0]) handleFile(e.target.files[0]); e.target.value = ""; }} />
            </div>

            {/* Text + info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ background: T.wh, borderRadius: 9, border: `1px solid ${T.brd}`, padding: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
                  <Ic n="type" sz={12} c={T.ac} />
                  <span style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.ink }}>Add Text</span>
                </div>
                <textarea value={cur.text || ""} onChange={e => upd(ap, { text: e.target.value })}
                  placeholder="Caption, quote, memory..."
                  rows={3}
                  style={{ width: "100%", padding: "8px 10px", borderRadius: 7, border: `1.5px solid ${T.brd}`, fontFamily: Fd, fontSize: 12, fontStyle: "italic", color: T.ink, outline: "none", resize: "vertical", lineHeight: 1.4 }}
                />
              </div>
              <div style={{ background: T.wh, borderRadius: 9, border: `1px solid ${T.brd}`, padding: 10 }}>
                <div style={{ fontFamily: Fb, fontSize: 9, fontWeight: 700, color: T.inkS, letterSpacing: 1, textTransform: "uppercase", marginBottom: 3 }}>Info</div>
                <div style={{ fontFamily: Fb, fontSize: 11, color: T.ink }}>Layout: <strong>{cL.label}</strong></div>
                <div style={{ fontFamily: Fb, fontSize: 11, color: T.ink }}>Filled: {(cur.images || []).filter(Boolean).length}/{cL.slots}</div>
              </div>
              {ap < pages.length - 1 && <Btn sz="sm" v="secondary" onClick={() => setAp(ap + 1)}>Next Page →</Btn>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 28 }}>
        <Btn v="secondary" onClick={onBack}>← Back</Btn>
        <Btn onClick={onNext} sz="lg">Preview Book →</Btn>
      </div>
    </div>
  );
}

// ─── STEP 4: BOOK PREVIEW ───
function Step4({ cover, fields, pages, size, bind, pc, onBack, onAddToCart, onBuyNow }) {
  const [sp, setSp] = useState(0);
  const price = calcPrice(bind, size, pc);
  const ar = size?.id === "landscape" ? "11/8.5" : (size?.id === "square" || size?.id === "mini") ? "1/1" : "8.5/11";

  const spreads = [];
  spreads.push({ left: "cover", right: pages[0] || null });
  for (let i = 1; i < pages.length; i += 2) {
    spreads.push({ left: pages[i] || null, right: pages[i + 1] || null });
  }

  return (
    <div style={{ animation: "fadeUp .5s" }}>
      <STitle over="Step 4 of 4" title="Your Book" sub="Preview as a spread. Add to cart or buy now!" />
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ background: `linear-gradient(135deg,${T.bgD},${T.bg})`, borderRadius: 14, padding: "22px 14px", marginBottom: 20, boxShadow: `0 6px 24px ${T.sh}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <Btn sz="sm" v="secondary" onClick={() => setSp(Math.max(0, sp - 1))} disabled={sp === 0}><Ic n="chevL" sz={14} /></Btn>
            <span style={{ fontFamily: Fb, fontSize: 12, fontWeight: 600, color: T.ink }}>{sp === 0 ? "Cover + Page 1" : `Pages ${sp * 2} – ${Math.min(sp * 2 + 1, pages.length)}`}</span>
            <Btn sz="sm" v="secondary" onClick={() => setSp(Math.min(spreads.length - 1, sp + 1))} disabled={sp === spreads.length - 1}><Ic n="chevR" sz={14} /></Btn>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 2, perspective: 600 }}>
            <div style={{ width: "50%", maxWidth: 280, aspectRatio: ar, borderRadius: "6px 1px 1px 6px", overflow: "hidden", boxShadow: `-3px 3px 14px ${T.shD}`, animation: "flipIn .4s", border: `1px solid ${T.brd}` }}>
              {spreads[sp].left === "cover" ?
                <CoverRender cover={cover} fields={fields} w={280} h={ar === "1/1" ? 280 : ar === "11/8.5" ? 216 : 362} /> :
                spreads[sp].left ? <div style={{ width: "100%", height: "100%" }}><PageContent page={spreads[sp].left} /></div> :
                  <div style={{ width: "100%", height: "100%", background: T.wh }} />}
            </div>
            <div style={{ width: 3, background: `linear-gradient(180deg,${T.brd},${T.inkS}40,${T.brd})`, borderRadius: 2, alignSelf: "stretch" }} />
            <div style={{ width: "50%", maxWidth: 280, aspectRatio: ar, borderRadius: "1px 6px 6px 1px", overflow: "hidden", boxShadow: `3px 3px 14px ${T.shD}`, animation: "flipIn .4s .08s both", border: `1px solid ${T.brd}` }}>
              {spreads[sp].right ?
                <div style={{ width: "100%", height: "100%" }}><PageContent page={spreads[sp].right} /></div> :
                <div style={{ width: "100%", height: "100%", background: T.wh, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: Fb, fontSize: 11, color: T.brd }}>End</span></div>}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 10 }}>
            {spreads.map((_, i) => <div key={i} onClick={() => setSp(i)} style={{ width: sp === i ? 18 : 6, height: 6, borderRadius: 3, background: sp === i ? T.ac : T.brd, cursor: "pointer", transition: "all .2s" }} />)}
          </div>
        </div>

        <Card style={{ marginBottom: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
            {[["Cover", cover.label], ["Size", size.label], ["Binding", bind.label], ["Pages", `${pc}`]].map(([l, v]) => (
              <div key={l}>
                <div style={{ fontFamily: Fb, fontSize: 9, fontWeight: 700, color: T.inkS }}>{l}</div>
                <div style={{ fontFamily: Fb, fontSize: 12, fontWeight: 500, color: T.ink }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${T.brd}`, paddingTop: 8 }}>
            <div style={{ fontFamily: Fb, fontSize: 10, color: T.inkS, marginBottom: 4 }}>₹{price.base} + {pc}×₹{bind.perPage}{price.sur > 0 ? ` + ₹${price.sur}` : ""}</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: Fd, fontSize: 17, fontWeight: 600 }}>Total</span>
              <span style={{ fontFamily: Fd, fontSize: 24, fontWeight: 700, color: T.ac }}>₹{price.total}</span>
            </div>
          </div>
        </Card>

        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          <Btn v="secondary" onClick={onBack}>← Edit</Btn>
          <Btn v="dark" onClick={onAddToCart} sz="lg"><Ic n="cart" sz={15} c={T.wh} /> Add to Cart</Btn>
          <Btn onClick={onBuyNow} sz="lg">Buy Now →</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT ───
function Checkout({ cart, setCart, onDone }) {
  const [method, setMethod] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pin: "" });
  const total = cart.reduce((a, c) => a + c.price.total, 0);

  function handlePay() {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setDone(true); setCart([]); saveSt("momento_cart", []); }, 2500);
  }

  if (done) return (
    <div style={{ animation: "scaleIn .5s", textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
      <div style={{ width: 68, height: 68, borderRadius: "50%", margin: "0 auto 16px", background: T.ok, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="check" sz={30} c={T.wh} /></div>
      <h2 style={{ fontFamily: Fd, fontSize: 28, fontWeight: 700, color: T.ink, marginBottom: 8 }}>Order Confirmed!</h2>
      <p style={{ fontFamily: Fb, fontSize: 13, color: T.inkS }}>Production team notified. Your book is being crafted!</p>
      <Card style={{ margin: "16px auto", maxWidth: 340, textAlign: "left" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Ic n="truck" sz={16} c={T.ok} />
          <span style={{ fontFamily: Fb, fontSize: 11, fontWeight: 700, color: T.ink }}>Order #MOM-{Math.floor(Math.random() * 90000 + 10000)}</span>
        </div>
        {[["Delivery", "7-10 days"], ["Paid", `₹${total}`]].map(([l, v]) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontFamily: Fb, fontSize: 11, color: T.inkS }}>{l}</span>
            <span style={{ fontFamily: Fb, fontSize: 11, fontWeight: 700, color: T.ink }}>{v}</span>
          </div>
        ))}
      </Card>
      <Btn onClick={onDone} style={{ marginTop: 10 }}>Back to Home</Btn>
    </div>
  );

  return (
    <div style={{ animation: "fadeUp .5s" }}>
      <STitle over="Checkout" title={`${cart.length} ${cart.length === 1 ? "Book" : "Books"} — ₹${total}`} />
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16, padding: 12 }}>
          {cart.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 9, padding: "7px 0", borderBottom: i < cart.length - 1 ? `1px solid ${T.brd}` : "none" }}>
              <CoverRender cover={item.cover} fields={item.fields} w={40} h={52} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: Fb, fontSize: 11, fontWeight: 600, color: T.ink }}>{item.fields[item.cover.fields[0].n]}</div>
                <div style={{ fontFamily: Fb, fontSize: 9, color: T.inkS }}>{item.size.label} · {item.bind.label} · {item.pc}p</div>
              </div>
              <div style={{ fontFamily: Fd, fontSize: 14, fontWeight: 700, color: T.ac }}>₹{item.price.total}</div>
            </div>
          ))}
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <h3 style={{ fontFamily: Fd, fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Shipping</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["name", "Full Name", true], ["email", "Email"], ["phone", "Phone"], ["address", "Address", true], ["city", "City"], ["pin", "PIN"]].map(([k, l, sp]) => (
              <div key={k} style={sp ? { gridColumn: "1/span 2" } : {}}>
                <label style={{ fontFamily: Fb, fontSize: 9, fontWeight: 700, color: T.inkS, display: "block", marginBottom: 2 }}>{l}</label>
                <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} placeholder={l}
                  style={{ width: "100%", padding: "9px 11px", borderRadius: 7, border: `1.5px solid ${T.brd}`, fontFamily: Fb, fontSize: 12, color: T.ink, outline: "none" }} />
              </div>
            ))}
          </div>
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <h3 style={{ fontFamily: Fd, fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Payment</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["upi", "UPI", "📱"], ["card", "Card", "💳"]].map(([id, l, ic]) => (
              <Card key={id} onClick={() => setMethod(id)} sel={method === id} style={{ textAlign: "center", padding: 12 }}>
                <div style={{ fontSize: 22 }}>{ic}</div>
                <div style={{ fontFamily: Fb, fontSize: 12, fontWeight: 700, color: T.ink }}>{l}</div>
              </Card>
            ))}
          </div>
        </Card>

        <Btn sz="lg" onClick={handlePay} disabled={!method || processing}
          style={{ width: "100%", animation: processing ? "pulse 1.5s infinite" : "none" }}>
          {processing ? "Processing..." : `Pay ₹${total}`}
        </Btn>
        <div style={{ textAlign: "center", marginTop: 8 }}><Btn v="ghost" onClick={onDone}>← Cancel</Btn></div>
      </div>
    </div>
  );
}

// ─── MAIN APP ───
export default function App() {
  const [view, setView] = useState("landing");
  const [step, setStep] = useState(0);
  const [cover, setCover] = useState(null);
  const [fields, setFields] = useState({});
  const [size, setSize] = useState(SIZES[1]);
  const [bind, setBind] = useState(null);
  const [pc, setPc] = useState(20);
  const [pages, setPages] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [drafts, setDrafts] = useState([]);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // "start" | "resume"
  const [pendingDraft, setPendingDraft] = useState(null);

  useEffect(() => {
    (async () => {
      const c = await loadSt("momento_cart", []);
      setCart(c);
      const d = await loadSt("momento_drafts", []);
      setDrafts(d);
      const u = await loadSt("momento_user", null);
      if (u) setUser(u);
    })();
  }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(null), 3000); }
  function resetBuilder() { setCover(null); setFields({}); setSize(SIZES[1]); setBind(null); setPc(20); setPages([]); }

  function handleAuth(userData) {
    setUser(userData);
    saveSt("momento_user", userData);
    setAuthOpen(false);
    showToast(`Welcome, ${userData.name}!`);
    // Execute pending action after login
    if (pendingAction === "start") {
      resetBuilder(); setView("builder"); setStep(0); window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (pendingAction === "resume" && pendingDraft) {
      resumeDraft(pendingDraft);
    }
    setPendingAction(null);
    setPendingDraft(null);
  }

  function handleLogout() {
    setUser(null);
    saveSt("momento_user", null);
    setView("landing");
    showToast("Signed out");
  }

  function start() {
    if (!user) {
      setPendingAction("start");
      setAuthOpen(true);
      return;
    }
    resetBuilder(); setView("builder"); setStep(0); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startResumeDraft(d) {
    if (!user) {
      setPendingAction("resume");
      setPendingDraft(d);
      setAuthOpen(true);
      return;
    }
    resumeDraft(d);
  }
  function next() { setStep(s => Math.min(s + 1, 3)); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function back() { setStep(s => Math.max(s - 1, 0)); window.scrollTo({ top: 0, behavior: "smooth" }); }

  useEffect(() => {
    if (step === 2 && pages.length !== pc) {
      setPages(Array.from({ length: pc }, (_, i) => pages[i] || { layout: LAYOUTS[0], images: [], text: "" }));
    }
  }, [step, pc]);

  async function saveDraft() {
    const draft = { id: Date.now().toString(), step, cover, fields, size, bind, pc, pages, savedAt: Date.now() };
    const updated = [draft, ...drafts.filter(d => d.id !== draft.id)];
    setDrafts(updated); await saveSt("momento_drafts", updated);
    showToast("Draft saved!");
  }

  function resumeDraft(d) {
    setCover(d.cover); setFields(d.fields || {}); setSize(d.size || SIZES[1]);
    setBind(d.bind); setPc(d.pc || 20); setPages(d.pages || []);
    setStep(d.step || 0); setView("builder");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteDraft(id) {
    const updated = drafts.filter(d => d.id !== id);
    setDrafts(updated); await saveSt("momento_drafts", updated);
    showToast("Draft deleted");
  }

  async function addToCart() {
    const price = calcPrice(bind, size, pc);
    const item = { id: Date.now().toString(), cover, fields, size, bind, pc, pages, price };
    const updated = [...cart, item]; setCart(updated); await saveSt("momento_cart", updated);
    showToast("Added to cart!"); setCartOpen(true);
  }

  function buyNow() {
    const price = calcPrice(bind, size, pc);
    const item = { id: Date.now().toString(), cover, fields, size, bind, pc, pages, price };
    setCart([item]); saveSt("momento_cart", [item]);
    setView("checkout"); window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const revIdx = useRef(0);
  const [revI, setRevI] = useState(0);

  return (
    <div style={{ fontFamily: Fb, background: T.bg, minHeight: "100vh" }}>
      <Sty />

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 300, background: T.ink, color: T.wh, fontFamily: Fb, fontSize: 13, fontWeight: 600, padding: "12px 24px", borderRadius: 12, boxShadow: `0 8px 24px ${T.shD}`, animation: "scaleIn .3s", display: "flex", alignItems: "center", gap: 8 }}>
          <Ic n="check" sz={16} c={T.ok} />{toast}
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal open={authOpen} onClose={() => { setAuthOpen(false); setPendingAction(null); }} onAuth={handleAuth} />

      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: `${T.bg}F0`, backdropFilter: "blur(12px)", borderBottom: `1px solid ${T.brd}`, padding: "0 18px", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }} onClick={() => { setView("landing"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <div style={{ width: 27, height: 27, borderRadius: 7, background: `linear-gradient(135deg,${T.ac},${T.gold})`, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n="book" sz={13} c={T.wh} /></div>
          <span style={{ fontFamily: Fd, fontSize: 17, fontWeight: 700, color: T.ink }}>Momento</span>
        </div>

        {/* Step indicator (builder only) */}
        {view === "builder" && (
          <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
            {["Theme", "Setup", "Design", "Preview"].map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: Fb, background: i <= step ? T.ac : "transparent", color: i <= step ? T.wh : T.inkS, border: i <= step ? "none" : `1.5px solid ${T.brd}` }}>
                  {i < step ? <Ic n="check" sz={10} c={T.wh} /> : i + 1}
                </div>
                {i < 3 && <div style={{ width: 12, height: 1.5, background: i < step ? T.ac : T.brd }} />}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {/* Save Draft - PROMINENT */}
          {view === "builder" && (
            <button onClick={saveDraft}
              style={{
                display: "flex", alignItems: "center", gap: 5, padding: "6px 14px",
                borderRadius: 8, border: `1.5px solid ${T.ac}`, background: T.acL,
                cursor: "pointer", fontFamily: Fb, fontSize: 11, fontWeight: 700, color: T.ac,
                transition: "all .2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = T.ac; e.currentTarget.style.color = T.wh; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.acL; e.currentTarget.style.color = T.ac; }}>
              <Ic n="save" sz={14} c="currentColor" /> Save Draft
            </button>
          )}

          {/* Cart */}
          <button onClick={() => setCartOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, position: "relative" }}>
            <Ic n="cart" sz={19} c={T.ink} />
            {cart.length > 0 && (
              <div style={{ position: "absolute", top: -4, right: -4, width: 17, height: 17, borderRadius: "50%", background: T.ac, color: T.wh, fontFamily: Fb, fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", animation: "popIn .3s" }}>{cart.length}</div>
            )}
          </button>

          {/* User profile / Login */}
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                background: `linear-gradient(135deg,${T.ac},${T.gold})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: Fd, fontSize: 14, fontWeight: 700, color: T.wh,
                cursor: "pointer", border: `2px solid ${T.wh}`, boxShadow: `0 1px 4px ${T.sh}`,
              }} title={user.name} onClick={handleLogout}>
                {user.avatar}
              </div>
            </div>
          ) : (
            <Btn sz="sm" onClick={() => { if (view === "landing") { setPendingAction("start"); setAuthOpen(true); } else { setAuthOpen(true); } }}>
              {view === "landing" ? "Create" : "Sign In"}
            </Btn>
          )}
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} setCart={setCart} onCheckout={() => { setView("checkout"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />

      {/* LANDING */}
      {view === "landing" && (
        <>
          {/* Hero */}
          <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "76px 24px 48px", background: `linear-gradient(180deg,${T.bg} 0%,${T.acL} 50%,${T.bg} 100%)` }}>
            <div style={{ animation: "fadeUp .8s" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: T.wh, borderRadius: 100, padding: "6px 16px", marginBottom: 24, boxShadow: `0 2px 10px ${T.sh}` }}>
                <Ic n="camera" sz={12} c={T.ac} />
                <span style={{ fontFamily: Fb, fontSize: 10, fontWeight: 700, color: T.ac, letterSpacing: 2 }}>HANDCRAFTED PHOTO BOOKS</span>
              </div>
              <h1 style={{ fontFamily: Fd, fontSize: "clamp(36px,6.5vw,62px)", fontWeight: 700, color: T.ink, lineHeight: 1.08, maxWidth: 680, marginBottom: 16 }}>
                Your Memories,<br /><span style={{ fontStyle: "italic", color: T.ac }}>Beautifully Bound</span>
              </h1>
              <p style={{ fontFamily: Fb, fontSize: "clamp(13px,1.8vw,17px)", color: T.inkS, maxWidth: 500, margin: "0 auto 28px", lineHeight: 1.7 }}>
                Design every page your way. Choose layouts, add captions, preview as a real book.
              </p>
              <Btn sz="lg" onClick={start}>Create Your Book →</Btn>
            </div>
            <div style={{ marginTop: 40, display: "flex", gap: 12, animation: "fadeUp 1s ease .3s both", flexWrap: "wrap", justifyContent: "center" }}>
              {COVERS.slice(0, 4).map((c, i) => (
                <CoverRender key={c.id} cover={c}
                  fields={{ [c.fields[0].n]: ["Japan", "Sarah & Tom", "Emma", "Little Mia"][i], [c.fields[1].n]: ["2025", "2024", "25", "Mar 2025"][i] }}
                  w={105} h={138} />
              ))}
            </div>
          </section>

          <DraftsSection drafts={drafts} onResume={startResumeDraft} onDelete={deleteDraft} />

          {/* How it works */}
          <section style={{ padding: "56px 24px", background: T.wh }}>
            <STitle over="How It Works" title="4 Simple Steps" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, maxWidth: 740, margin: "0 auto" }}>
              {[{ s: "01", t: "Choose Theme", d: "18+ rich covers", i: "heart" }, { s: "02", t: "Setup Book", d: "Size, binding & pages", i: "book" }, { s: "03", t: "Design & Upload", d: "Layout + photos + text", i: "layout" }, { s: "04", t: "Preview & Order", d: "Book spread preview", i: "eye" }].map((s, i) => (
                <div key={i} style={{ textAlign: "center", padding: 14 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, margin: "0 auto 8px", background: T.acL, display: "flex", alignItems: "center", justifyContent: "center" }}><Ic n={s.i} sz={18} c={T.ac} /></div>
                  <div style={{ fontFamily: Fb, fontSize: 9, fontWeight: 700, letterSpacing: 2, color: T.ac, marginBottom: 3 }}>{s.s}</div>
                  <h3 style={{ fontFamily: Fd, fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 2 }}>{s.t}</h3>
                  <p style={{ fontFamily: Fb, fontSize: 11, color: T.inkS, lineHeight: 1.4 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Themes */}
          <section style={{ padding: "56px 24px", background: T.bg }}>
            <STitle over="18+ Themes" title="For Every Occasion" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(125px,1fr))", gap: 8, maxWidth: 840, margin: "0 auto" }}>
              {COVERS.slice(0, 12).map(c => (
                <div key={c.id} onClick={start}
                  style={{ borderRadius: 8, cursor: "pointer", background: c.bg, padding: "13px 8px", color: c.fg, textAlign: "center", transition: "all .25s", minHeight: 75, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                  <div style={{ fontSize: 20, marginBottom: 2 }}>{c.emoji}</div>
                  <div style={{ fontFamily: "'Righteous',sans-serif", fontSize: 10 }}>{c.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section style={{ padding: "56px 24px", background: T.bgD }}>
            <STitle over="Reviews" title="What People Say" />
            <div style={{ maxWidth: 500, margin: "0 auto" }}>
              <Card style={{ padding: 24, textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", gap: 3, marginBottom: 8 }}>
                  {Array.from({ length: 5 }).map((_, i) => <Ic key={i} n="star" sz={14} c={i < REVIEWS[revI].r ? T.gold : T.brd} />)}
                </div>
                <p style={{ fontFamily: Fb, fontSize: 14, color: T.ink, lineHeight: 1.7, fontStyle: "italic", marginBottom: 10 }}>"{REVIEWS[revI].t}"</p>
                <div style={{ fontFamily: Fd, fontSize: 14, fontWeight: 600, color: T.ink }}>{REVIEWS[revI].name}</div>
              </Card>
              <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 12 }}>
                {REVIEWS.map((_, i) => <button key={i} onClick={() => setRevI(i)} style={{ width: i === revI ? 20 : 6, height: 6, borderRadius: 3, border: "none", background: i === revI ? T.ac : T.brd, cursor: "pointer", transition: "all .3s" }} />)}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section style={{ padding: "56px 24px", textAlign: "center", background: `linear-gradient(135deg,${T.ink},#2A2018)`, color: T.wh }}>
            <h2 style={{ fontFamily: Fd, fontSize: "clamp(22px,3.5vw,34px)", fontWeight: 700, marginBottom: 10 }}>Start Preserving <span style={{ fontStyle: "italic", color: T.gold }}>Memories</span></h2>
            <Btn sz="lg" onClick={start} style={{ background: T.gold, color: T.ink, fontWeight: 700, marginTop: 8 }}>Create Now →</Btn>
          </section>

          <footer style={{ padding: "28px 24px", background: T.ink, color: T.wh, textAlign: "center" }}>
            <div style={{ fontFamily: Fd, fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Momento</div>
            <div style={{ fontFamily: Fb, fontSize: 9, opacity: .25 }}>© 2026 Momento</div>
          </footer>
        </>
      )}

      {/* BUILDER */}
      {view === "builder" && (
        <div style={{ paddingTop: 72, paddingBottom: 48, minHeight: "100vh", paddingLeft: 16, paddingRight: 16 }}>
          {step === 0 && <Step1 cover={cover} setCover={setCover} fields={fields} setFields={setFields} onNext={next} />}
          {step === 1 && <Step2 size={size} setSize={setSize} bind={bind} setBind={setBind} pc={pc} setPc={setPc} onNext={next} onBack={back} />}
          {step === 2 && <Step3 pc={pc} pages={pages} setPages={setPages} bookSize={size} onNext={next} onBack={back} onSaveDraft={saveDraft} />}
          {step === 3 && <Step4 cover={cover} fields={fields} pages={pages} size={size} bind={bind} pc={pc} onBack={back} onAddToCart={addToCart} onBuyNow={buyNow} />}
        </div>
      )}

      {/* CHECKOUT */}
      {view === "checkout" && (
        <div style={{ paddingTop: 72, paddingBottom: 48, minHeight: "100vh", paddingLeft: 16, paddingRight: 16 }}>
          <Checkout cart={cart} setCart={setCart} onDone={() => { resetBuilder(); setView("landing"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </div>
      )}
    </div>
  );
}
