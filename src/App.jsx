import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════ */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-size: 16px; }
    body {
      background: #000;
      color: #fff;
      overflow-x: hidden;
      font-family: 'DM Sans', sans-serif;
      line-height: 1.6;
    }
    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; border: none; background: none; font-family: inherit; }
    img { display: block; max-width: 100%; }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: #000; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(#a855f7, #06b6d4); border-radius: 3px; }

    /* ── Layout ── */
    .container {
      width: 100%;
      max-width: 1080px;
      margin-left: auto;
      margin-right: auto;
      padding-left: 32px;
      padding-right: 32px;
    }
    section { width: 100%; }

    /* ── Navbar ── */
    .nav-link {
      font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
      color: rgba(255,255,255,0.42); transition: color 0.22s;
      background: none; border: none; cursor: pointer;
      font-family: 'DM Sans', sans-serif; padding: 4px 0;
    }
    .nav-link:hover { color: #fff; }

    /* ── Glass ── */
    .glass {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 18px;
      position: relative;
      overflow: hidden;
    }
    .glass::after {
      content: '';
      position: absolute; inset: 0; border-radius: 18px;
      background: linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 55%);
      pointer-events: none;
    }

    /* ── Skill cards ── */
    .skill-card {
      transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
      cursor: default;
    }
    .skill-card:hover {
      transform: translateY(-6px) scale(1.02);
      box-shadow: 0 20px 56px rgba(168,85,247,0.18);
      border-color: rgba(168,85,247,0.3);
    }

    /* ── Buttons ── */
    .btn {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 13px 30px; border-radius: 50px;
      font-size: 14px; font-weight: 600; font-family: 'DM Sans', sans-serif;
      cursor: pointer; border: none;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .btn:hover { transform: translateY(-3px) scale(1.04); }

    .btn-contact {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 13px 28px; border-radius: 50px;
      font-size: 14px; font-weight: 600; font-family: 'DM Sans', sans-serif;
      cursor: pointer; border: none; color: #fff;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .btn-contact:hover { transform: translateY(-3px) scale(1.06); }

    /* ── Stack pills ── */
    .pill {
      display: inline-flex; align-items: center;
      padding: 10px 20px; border-radius: 50px;
      font-size: 13px; font-weight: 600; font-family: 'DM Sans', sans-serif;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: default;
    }
    .pill:hover { transform: translateY(-4px) scale(1.1); }

    /* ── Section label ── */
    .section-label {
      font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
      font-family: 'DM Sans', sans-serif; margin-bottom: 14px; display: block;
    }
    .section-title {
      font-family: 'Syne', sans-serif; font-weight: 900;
      line-height: 1.05;
    }

    /* ── Grid patterns ── */
    .grid-bg {
      background-image:
        linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
      background-size: 64px 64px;
    }

    /* ── Animations ── */
    @keyframes pdot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
    @keyframes sbounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(10px)} }
    .pdot { animation: pdot 1.9s ease-in-out infinite; }
    .sbounce { animation: sbounce 1.7s ease-in-out infinite; }

    /* ══ RESPONSIVE BREAKPOINTS ══ */

    /* Large tablet — ≤ 1024px */
    @media (max-width: 1024px) {
      .container { padding-left: 28px; padding-right: 28px; }
    }

    /* Tablet — ≤ 900px */
    @media (max-width: 900px) {
      .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
      .projects-grid { grid-template-columns: 1fr !important; }
      .hero-h1 { font-size: 70px !important; }
      .section-title { font-size: 38px !important; }
      .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
    }

    /* Mobile — ≤ 640px */
    @media (max-width: 640px) {
      .container { padding-left: 18px; padding-right: 18px; }
      .hero-h1 { font-size: 46px !important; }
      .section-title { font-size: 30px !important; }
      .skills-grid { grid-template-columns: 1fr 1fr !important; }
      .stats-grid { grid-template-columns: 1fr 1fr !important; }
      .contact-btns { flex-direction: column !important; align-items: stretch !important; }
      .btn-contact { width: 100% !important; justify-content: center !important; }
      .hero-btns { flex-direction: column !important; align-items: center !important; }
      .btn { width: 100% !important; max-width: 280px !important; }
    }

    /* Small mobile — ≤ 400px */
    @media (max-width: 400px) {
      .container { padding-left: 14px; padding-right: 14px; }
      .hero-h1 { font-size: 36px !important; }
      .skills-grid { grid-template-columns: 1fr !important; }
      .stats-grid { grid-template-columns: 1fr !important; }
    }

    /* Desktop nav / mobile burger toggle */
    .desk-nav { display: flex; }
    .burger { display: none; }
    @media (max-width: 768px) {
      .desk-nav { display: none !important; }
      .burger { display: flex !important; }
    }
  `}</style>
);

/* ═══════════════════════════════════════
   HELPERS
═══════════════════════════════════════ */
const G = (a, b, d = 135) => `linear-gradient(${d}deg,${a},${b})`;

const Gt = ({ children, from = "#a855f7", to = "#06b6d4" }) => (
  <span style={{
    background: G(from, to),
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }}>{children}</span>
);

const FadeUp = ({ children, delay = 0, full = false }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      style={full ? { width: "100%" } : {}}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

/* ═══════════════════════════════════════
   NAVBAR
═══════════════════════════════════════ */
const NAV = ["About", "Skills", "Projects", "Stack", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(0,0,0,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(28px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <div style={{
        maxWidth: 1080, marginLeft: "auto", marginRight: "auto", padding: "18px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 18,
            background: G("#a855f7", "#06b6d4"),
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            letterSpacing: "-0.3px", flexShrink: 0,
          }}>
          Mohamedsalman
        </button>

        {/* Desktop */}
        <div className="desk-nav" style={{ gap: 40 }}>
          {NAV.map(n => <button key={n} className="nav-link" onClick={() => go(n)}>{n}</button>)}
        </div>

        {/* Burger */}
        <button className="burger" onClick={() => setOpen(!open)}
          style={{ flexDirection: "column", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: 24, height: 1.5,
              background: "rgba(255,255,255,0.75)", borderRadius: 2, transition: "all .3s",
              transform: open && i === 0 ? "rotate(45deg) translateY(6.5px)" : open && i === 2 ? "rotate(-45deg) translateY(-6.5px)" : "none",
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            style={{
              background: "rgba(0,0,0,0.97)", borderBottom: "1px solid rgba(255,255,255,0.07)",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 26, padding: "28px 0",
            }}>
            {NAV.map(n => (
              <button key={n} className="nav-link"
                style={{ fontSize: 14, letterSpacing: "0.16em" }}
                onClick={() => go(n)}>{n}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
const Hero = () => {
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, 130]);

  return (
    <section id="hero" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#000", overflow: "hidden",
    }}>
      {/* Orbs */}
      <motion.div style={{ y: orbY, position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: "14%", left: "10%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(168,85,247,.26) 0%,transparent 70%)",
          filter: "blur(70px)",
        }} />
        <div style={{
          position: "absolute", bottom: "16%", right: "10%",
          width: 420, height: 420, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(6,182,212,.2) 0%,transparent 70%)",
          filter: "blur(70px)",
        }} />
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          width: 700, height: 700, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(236,72,153,.07) 0%,transparent 70%)",
          filter: "blur(90px)",
        }} />
      </motion.div>

      {/* Grid */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0 }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "100px 24px 80px", width: "100%", maxWidth: 900, margin: "0 auto" }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "8px 18px", borderRadius: 50, marginBottom: 36,
            background: "rgba(168,85,247,.1)", border: "1px solid rgba(168,85,247,.38)",
            color: "#c084fc", fontSize: 11, letterSpacing: ".15em", textTransform: "uppercase",
            fontFamily: "'DM Sans',sans-serif",
          }}>
          <span className="pdot" style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", flexShrink: 0 }} />
          Available for Projects
        </motion.div>

        {/* Name */}
        <motion.h1
          className="hero-h1"
          initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 88,
            lineHeight: 1.0, marginBottom: 20,
            textShadow: "0 0 100px rgba(168,85,247,.22)",
          }}>
          <Gt from="#fff" to="#a855f7">Mohamed</Gt>
          <br />
          <Gt from="#a855f7" to="#06b6d4">salman</Gt>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{
            fontSize: 13, color: "rgba(255,255,255,.35)",
            letterSpacing: ".26em", textTransform: "uppercase",
            marginBottom: 44, fontFamily: "'DM Sans',sans-serif",
          }}>
          AI Developer &nbsp;·&nbsp; Prompt Engineer
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="hero-btns"
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: G("#a855f7", "#06b6d4"), color: "#fff", boxShadow: "0 0 36px rgba(168,85,247,.45)" }}>
            View My Work
          </button>
          <button className="btn"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: "rgba(255,255,255,.04)", color: "rgba(255,255,255,.75)", border: "1px solid rgba(255,255,255,.14)" }}>
            Contact Me
          </button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
          style={{ marginTop: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ color: "rgba(255,255,255,.15)", fontSize: 10, letterSpacing: ".2em", textTransform: "uppercase" }}>Scroll</span>
          <div className="sbounce" style={{ width: 1, height: 44, background: "linear-gradient(to bottom,rgba(255,255,255,.18),transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   DIVIDER
═══════════════════════════════════════ */
const Divider = () => (
  <div style={{ width: "100%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
);

/* ═══════════════════════════════════════
   ABOUT
═══════════════════════════════════════ */
const About = () => (
  <section id="about" style={{ padding: "100px 0", background: "#000" }}>
    <div className="container">
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        {/* Text */}
        <FadeUp>
          <span className="section-label" style={{ color: "#a855f7" }}>— About Me</span>
          <h2 className="section-title" style={{ fontSize: 46, marginBottom: 22, textShadow: "0 0 50px rgba(168,85,247,.15)" }}>
            Building the <Gt from="#a855f7" to="#06b6d4">Future</Gt><br />with AI
          </h2>
          <p style={{ color: "rgba(255,255,255,.46)", lineHeight: 1.88, fontSize: 15, marginBottom: 16 }}>
            I'm a passionate AI developer specializing in Prompt Engineering and intelligent application development. With hands-on experience in Python, API integrations, and building AI-powered systems with full backend connectivity, I craft solutions that are both smart and scalable.
          </p>
          <p style={{ color: "rgba(255,255,255,.3)", lineHeight: 1.88, fontSize: 15 }}>
            I focus on creating real-world solutions that merge human creativity with machine intelligence — from LLM pipelines to interactive frontends.
          </p>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={0.14}>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { label: "Focus Area", value: "AI & LLMs" },
              { label: "Experience", value: "Hands-On" },
              { label: "Projects", value: "10+" },
              { label: "Approach", value: "Solution-First" },
            ].map(s => (
              <div key={s.label} className="glass" style={{
                padding: "26px 18px", textAlign: "center",
                boxShadow: "0 0 36px rgba(168,85,247,.07),inset 0 1px 0 rgba(255,255,255,.05)",
              }}>
                <div style={{
                  fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 20,
                  background: G("#a855f7", "#06b6d4"),
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text", marginBottom: 5,
                }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,.3)", fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   SKILLS
═══════════════════════════════════════ */
const SKILLS = [
  { name: "Python", icon: "🐍", desc: "Core language for AI & automation" },
  { name: "LLM / Generative AI", icon: "🤖", desc: "GPT, Claude, open-source models" },
  { name: "Prompt Engineering", icon: "✍️", desc: "Crafting precise, effective prompts" },
  { name: "Frontend Dev", icon: "🌐", desc: "HTML, CSS, JavaScript" },
  { name: "Flutter", icon: "📱", desc: "Cross-platform mobile basics" },
  { name: "Data Analysis", icon: "📊", desc: "Pandas, Matplotlib, insights" },
  { name: "Linux", icon: "🐧", desc: "Command line & server management" },
  { name: "Git & GitHub", icon: "⚙️", desc: "Version control & collaboration" },
  { name: "Cron", icon: "⏰", desc: "Task scheduling & automation" },
  { name: "Backend Development", icon: "🖥️", desc: "APIs, servers & database connectivity" },
];

const Skills = () => (
  <section id="skills" style={{ padding: "100px 0", background: "rgba(255,255,255,.008)" }}>
    <div className="container">
      <FadeUp>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label" style={{ color: "#06b6d4" }}>— What I Know</span>
          <h2 className="section-title" style={{ fontSize: 46, textShadow: "0 0 50px rgba(6,182,212,.14)" }}>
            <Gt from="#06b6d4" to="#a855f7">Skills &</Gt> Expertise
          </h2>
        </div>
      </FadeUp>

      <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {SKILLS.map((s, i) => (
          <motion.div key={s.name} className="glass skill-card"
            initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.48, delay: i * 0.06 }}
            style={{ padding: "24px 22px" }}>
            <div style={{ fontSize: 26, marginBottom: 10, filter: "drop-shadow(0 0 10px rgba(168,85,247,.5))" }}>{s.icon}</div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 14, color: "#fff", marginBottom: 5 }}>{s.name}</h3>
            <p style={{ color: "rgba(255,255,255,.36)", fontSize: 12.5, lineHeight: 1.6 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   PROJECTS
═══════════════════════════════════════ */
const PROJECTS = [
  {
    num: "01", glow: "#a855f7",
    title: "Muigen — AI Chatbot",
    desc: "A next-generation conversational AI chatbot with multi-turn memory, dynamic persona switching, and real-time responses. Built with a sleek interface and powered by LLM backends for intelligent, context-aware dialogue.",
    tags: ["Python", "LLM", "Prompt Engineering", "API", "Backend"],
  },
  {
    num: "02", glow: "#06b6d4",
    title: "Saloon Billing Software",
    desc: "A smart billing and management system designed for saloon shops — featuring service tracking, customer records, invoice generation, staff management, and revenue analytics in a clean, intuitive dashboard.",
    tags: ["Python", "Backend", "Data Analysis", "REST API"],
  },
  {
    num: "03", glow: "#ec4899",
    title: "SmartSafe AI",
    desc: "A real-time accident alert system that instantly detects incidents in high-risk zones and notifies emergency responders and government agencies. Leverages AI to analyze live data streams, trigger location-based alerts, and coordinate rapid response — reducing reaction time and saving lives.",
    tags: ["Real-Time Alerts", "AI", "Python", "Backend", "Gov. Integration"],
  },
  {
    num: "04", glow: "#f59e0b",
    title: "SmartNotes AI",
    desc: "An AI-powered note-taking and learning assistant for students. Automatically summarizes lectures, generates flashcards, suggests study plans, and tracks progress — enhancing retention and boosting academic performance.",
    tags: ["Generative AI", "Prompt Engineering", "Python", "Frontend"],
  },
];

const Projects = () => (
  <section id="projects" style={{ padding: "100px 0", background: "#000" }}>
    <div className="container">
      <FadeUp>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label" style={{ color: "#ec4899" }}>— What I've Built</span>
          <h2 className="section-title" style={{ fontSize: 46, textShadow: "0 0 50px rgba(236,72,153,.13)" }}>
            Featured <Gt from="#ec4899" to="#a855f7">Projects</Gt>
          </h2>
        </div>
      </FadeUp>

      <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {PROJECTS.map((p, i) => (
          <motion.div key={p.title}
            initial={{ opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.58, delay: i * 0.09 }}
            whileHover={{ y: -7, boxShadow: `0 0 50px ${p.glow}25`, borderColor: `${p.glow}40` }}
            style={{
              background: "rgba(255,255,255,.025)",
              border: "1px solid rgba(255,255,255,.07)",
              backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
              borderRadius: 20, padding: "30px 26px",
              display: "flex", flexDirection: "column", position: "relative", overflow: "hidden",
              transition: "all 0.28s ease",
            }}>
            {/* Top accent */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${p.glow},transparent)` }} />
            {/* Big number */}
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 48, color: p.glow, opacity: .1, lineHeight: 1, marginBottom: 14, userSelect: "none" }}>{p.num}</div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 19, color: "#fff", marginBottom: 10 }}>{p.title}</h3>
            <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13.5, lineHeight: 1.75, flex: 1, marginBottom: 20 }}>{p.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontSize: 11, padding: "4px 11px", borderRadius: 50,
                  background: `${p.glow}14`, color: p.glow, border: `1px solid ${p.glow}30`,
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                }}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   TECH STACK
═══════════════════════════════════════ */
const STACK = [
  { label: "Python", color: "#3b82f6" },
  { label: "Pandas", color: "#06b6d4" },
  { label: "Figma", color: "#f97316" },
  { label: "Git", color: "#ef4444" },
  { label: "Linux", color: "#eab308" },
  { label: "Flutter", color: "#0ea5e9" },
  { label: "Cron", color: "#a855f7" },
  { label: "REST APIs", color: "#ec4899" },
  { label: "VS Code", color: "#60a5fa" },
  { label: "Backend Dev", color: "#10b981" },
  { label: "Prompt Eng.", color: "#f59e0b" },
  { label: "Data Analysis", color: "#8b5cf6" },
];

const Stack = () => (
  <section id="stack" style={{ padding: "100px 0", background: "rgba(255,255,255,.008)" }}>
    <div className="container">
      <FadeUp>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label" style={{ color: "#3b82f6" }}>— Tools & Technologies</span>
          <h2 className="section-title" style={{ fontSize: 46, textShadow: "0 0 50px rgba(59,130,246,.13)" }}>
            My <Gt from="#3b82f6" to="#a855f7">Tech Stack</Gt>
          </h2>
        </div>
      </FadeUp>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
        {STACK.map((item, i) => (
          <motion.div key={item.label} className="pill"
            initial={{ opacity: 0, scale: 0.55 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.38, delay: i * 0.045 }}
            style={{
              background: `${item.color}12`,
              border: `1px solid ${item.color}35`,
              color: item.color,
            }}>
            {item.label}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
const Contact = () => (
  <section id="contact" style={{ padding: "100px 0", background: "#000" }}>
    <div className="container" style={{ maxWidth: 680, textAlign: "center" }}>
      <FadeUp>
        <span className="section-label" style={{ color: "#a855f7" }}>— Get in Touch</span>
        <h2 className="section-title" style={{ fontSize: 46, marginBottom: 18, textShadow: "0 0 50px rgba(168,85,247,.15)" }}>
          Let's <Gt from="#a855f7" to="#06b6d4">Collaborate</Gt>
        </h2>
        <p style={{ color: "rgba(255,255,255,.36)", fontSize: 15.5, lineHeight: 1.82, marginBottom: 48 }}>
          Whether you have a project idea, want to discuss AI solutions,<br />
          or just want to connect — my inbox is always open.
        </p>
      </FadeUp>

      <FadeUp delay={0.14}>
        <div className="contact-btns" style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          {[
            { label: "Email", href: "mailto:mohamedsalman1609@gmail.com", icon: "✉", from: "#a855f7", to: "#06b6d4" },
            { label: "GitHub", href: "https://github.com/Mohamedsalman1609", icon: "⚡", from: "#06b6d4", to: "#3b82f6" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-salman-89411a313", icon: "🔗", from: "#3b82f6", to: "#a855f7" },
          ].map(c => (
            <motion.a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className="btn-contact"
              whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: .97 }}
              style={{ background: G(c.from, c.to), boxShadow: `0 0 28px ${c.from}42` }}>
              <span style={{ fontSize: 15 }}>{c.icon}</span>{c.label}
            </motion.a>
          ))}
        </div>
      </FadeUp>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   FOOTER
═══════════════════════════════════════ */
const Footer = () => (
  <footer style={{
    padding: "28px 32px", textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,.05)", background: "#000",
  }}>
    <p style={{ color: "rgba(255,255,255,.16)", fontSize: 13 }}>
      © 2024{" "}
      <span style={{ color: "rgba(168,85,247,.72)" }}>Mohamedsalman</span>
      . Crafted with AI & ❤️
    </p>
  </footer>
);

/* ═══════════════════════════════════════
   APP
═══════════════════════════════════════ */
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <Stack />
      <Divider />
      <Contact />
      <Footer />
    </>
  );
}