import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, ArrowLeft, Copy, Menu, X, Github, Linkedin, Twitter, SlidersHorizontal } from "lucide-react";
import { HeroScene, MiniScene } from "./components/Scene";
import { experience, projects, skills, type Project } from "./data";

const EMAIL = "hello@adrianpratama.dev";
const categories = ["All", "Frontend", "Backend", "AI / CV", "Infrastructure"];

function useClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(new Date()));
    tick(); const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function Preloader() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / 1150) * 100));
      setProgress(p);
      if (p < 100) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <AnimatePresence>
    {progress < 100 && <motion.div className="preloader" exit={{ y: "-100%" }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
      <div className="preloader-top"><span>AP® — PORTFOLIO</span><span>EST. 2020</span></div>
      <div className="preloader-center"><span>FORM FOLLOWS FUNCTION.</span><strong>{String(progress).padStart(2, "0")}%</strong></div>
      <div className="loader-line"><span style={{ width: `${progress}%` }} /></div>
    </motion.div>}
  </AnimatePresence>;
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      setLabel(el?.dataset.cursor || ""); setActive(!!el);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);
  return <div className={`cursor ${active ? "cursor-active" : ""}`} style={{ transform: `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)` }}>
    {label && <span>{label}</span>}
  </div>;
}

function Header() {
  const time = useClock();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["01.", "WORK", "#work"], ["02.", "ABOUT", "#about"], ["03.", "LABS", "#labs"], ["04.", "CONTACT", "#contact"]];
  return <header className="header">
    <a href="#top" className="brand">AP<span>®</span></a>
    <nav className={menuOpen ? "nav nav-open" : "nav"}>
      {links.map(([n, t, href]) => <a key={t} href={href} onClick={() => setMenuOpen(false)}><small>{n}</small>{t}</a>)}
    </nav>
    <div className="header-meta"><span className="local-time">BALI, ID&nbsp; {time}</span><span className="availability"><i /> AVAILABLE FOR SELECT PROJECTS</span></div>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
  </header>;
}

function ProjectModal({ project, close }: { project: Project | null; close: () => void }) {
  useEffect(() => {
    if (!project) return;
    const old = document.body.style.overflow; document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = old; window.removeEventListener("keydown", esc); };
  }, [project, close]);
  return <AnimatePresence>
    {project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && close()}>
      <motion.article className="case-modal" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 35, opacity: 0 }} transition={{ type: "spring", damping: 28, stiffness: 220 }}>
        <div className="modal-bar"><span>CASE STUDY / {project.number}</span><button onClick={close}><X size={18} /> CLOSE</button></div>
        <div className="case-heading"><p className="eyebrow">{project.category} — {project.year}</p><h2>{project.title}</h2><p className="case-role">{project.role}</p></div>
        <img className="case-image" src={project.image} alt={`${project.title} project visual`} />
        <div className="case-copy-grid">
          <div><p className="eyebrow">01 / THE CHALLENGE</p><p>{project.challenge}</p></div>
          <div><p className="eyebrow">02 / THE SYSTEM</p><p>{project.solution}</p></div>
        </div>
        <div className="impact-block"><p className="eyebrow">03 / SELECTED OUTCOMES</p><div className="impact-list">{project.impact.map(x => <p key={x}><span>↗</span>{x}</p>)}</div></div>
        <div className="case-bottom"><div className="tag-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div><div className="case-links"><a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={16}/></a><a href={project.source} target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={16}/></a></div></div>
      </motion.article>
    </motion.div>}
  </AnimatePresence>;
}

function Works({ onSelect }: { onSelect: (p: Project) => void }) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  return <section className="section works-section" id="work" onMouseMove={e => setPointer({ x: e.clientX, y: e.clientY })}>
    <div className="section-top"><span className="eyebrow">01 — SELECTED WORKS</span><span className="mono">2024 — 2025 / 04 PROJECTS</span></div>
    <div className="works-list">
      {projects.map(p => <button className="work-row" key={p.id} onClick={() => onSelect(p)} onMouseEnter={() => setHovered(p)} onMouseLeave={() => setHovered(null)} data-cursor="VIEW CASE">
        <span className="work-index">{p.number}</span><span className="work-title">{p.title}</span><span className="work-category">{p.category}</span><span className="work-year">{p.year}</span><ArrowUpRight className="work-arrow" />
      </button>)}
    </div>
    <AnimatePresence>{hovered && <motion.div className="floating-preview" style={{ left: Math.min(pointer.x + 24, window.innerWidth - 350), top: Math.min(pointer.y + 18, window.innerHeight - 250) }} initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .2 }}>
      <img src={hovered.image} alt="" /><div><span>{hovered.year} / {hovered.role}</span><p>{hovered.stack.join(" · ")}</p></div>
    </motion.div>}</AnimatePresence>
    <div className="works-foot"><span>AN EXERCISE IN MAKING COMPLEXITY FEEL SIMPLE.</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}

function About() {
  const [category, setCategory] = useState("All");
  const [wireframe, setWireframe] = useState(false);
  const [roughness, setRoughness] = useState(0.24);
  const [speed, setSpeed] = useState(1);
  const filtered = useMemo(() => category === "All" ? skills : skills.filter(s => s.category === category), [category]);
  return <section className="section about-section" id="about">
    <div className="section-top"><span className="eyebrow">02 — ABOUT / CAPABILITIES</span><span className="mono">A SYSTEMS-ORIENTED PRACTICE</span></div>
    <div className="bento">
      <div className="bento-cell bio-cell"><span className="cell-index">A / PROFILE</span><h2>BUILDING AT THE INTERSECTION OF <em>CODE,</em> CULTURE & MACHINES.</h2><p>I’m Adrian — a creative technologist and software engineer working across digital products, intelligent systems, and expressive interfaces. I turn complex technical ideas into useful, considered experiences.</p><a href="#contact" className="text-link">LET’S WORK TOGETHER <ArrowUpRight size={15}/></a></div>
      <div className="bento-cell stats-cell"><span className="cell-index">B / AT A GLANCE</span><div className="stat"><strong>05<span>+</span></strong><small>YEARS BUILDING</small></div><div className="stat"><strong>18</strong><small>SHIPPED EXPERIMENTS</small></div><div className="stat"><strong>03</strong><small>CORE DISCIPLINES</small></div></div>
      <div className="bento-cell skills-cell"><span className="cell-index">C / TECHNICAL MATRIX</span><div className="filter-row">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="skill-list">{filtered.map((s, i) => <motion.div layout key={s.name} className="skill-item"><span className="skill-num">{String(i + 1).padStart(2, "0")}</span><strong>{s.name}</strong><span>{s.level}</span></motion.div>)}</div></div>
      <div className="bento-cell lab-cell" id="labs"><div className="lab-head"><span className="cell-index">D / LIVE SANDBOX</span><span className="mono">R3F — INTERACTIVE STUDY</span></div><div className="mini-canvas" data-cursor="DRAG"><MiniScene wireframe={wireframe} roughness={roughness} speed={speed}/></div><div className="lab-controls"><label><input type="checkbox" checked={wireframe} onChange={e => setWireframe(e.target.checked)}/> WIREFRAME</label><label>ROUGHNESS <input type="range" min="0.05" max="0.95" step="0.05" value={roughness} onChange={e => setRoughness(Number(e.target.value))}/></label><label>ROTATION <input type="range" min="0" max="3" step="0.1" value={speed} onChange={e => setSpeed(Number(e.target.value))}/></label></div></div>
    </div>
  </section>;
}

function Timeline() {
  const [open, setOpen] = useState(0);
  return <section className="section timeline-section">
    <div className="section-top"><span className="eyebrow">03 — EXPERIENCE</span><span className="mono">A SHORT HISTORY OF MAKING</span></div>
    <div className="timeline-list">{experience.map((item, i) => <div className={`timeline-row ${open === i ? "expanded" : ""}`} key={item.period}>
      <button onClick={() => setOpen(open === i ? -1 : i)}><span className="timeline-period">{item.period}</span><span className="timeline-role">{item.role}</span><span className="timeline-company">{item.company}</span><span className="timeline-plus">{open === i ? "−" : "+"}</span></button>
      <AnimatePresence initial={false}>{open === i && <motion.div className="timeline-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{item.detail}</p></motion.div>}</AnimatePresence>
    </div>)}</div>
  </section>;
}

function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${EMAIL}`; }
  };
  return <footer className="footer section" id="contact">
    <div className="section-top"><span className="eyebrow">04 — CONTACT</span><span className="mono">GOOD WORK STARTS WITH A CONVERSATION</span></div>
    <div className="footer-main"><p className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p><h2>LET’S MAKE<br/><em>IT MATTER.</em></h2><button className="copy-button" onClick={copy} data-cursor="COPY EMAIL"><span>{copied ? "COPIED TO CLIPBOARD" : EMAIL}</span>{copied ? <span>✓</span> : <Copy size={17}/>}</button></div>
    <div className="footer-bottom"><div className="socials"><a href="https://github.com" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14}/></a><a href="https://x.com" target="_blank" rel="noreferrer">X / TWITTER <ArrowUpRight size={14}/></a></div><span className="mono">DESIGNED & BUILT WITH INTENTION · © 2025</span></div>
    <div className="footer-wordmark">ADRIAN<span>®</span></div>
  </footer>;
}

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
    let raf = 0;
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return <>
    <Preloader />
    <Cursor />
    <Header />
    <main id="top">
      <section className="hero">
        <div className="hero-topline"><span>INDEPENDENT CREATIVE TECHNOLOGIST</span><span>BASED IN BALI, INDONESIA ↗</span></div>
        <div className="hero-title-wrap"><motion.h1 initial={reduceMotion ? false : { y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.1, duration: .9, ease: [.2,.7,.2,1] }}>DESIGNING<br/><span>THE</span> <em>INVISIBLE.</em></motion.h1></div>
        <div className="hero-scene" data-cursor="EXPLORE"><HeroScene /></div>
        <div className="hero-bottom"><p>ENGINEERING DIGITAL EXPERIENCES<br/>THAT FEEL INEVITABLE.</p><a href="#work" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={17}/></a><span className="hero-coordinate">08°39' S / 115°13' E</span></div>
        <div className="hero-index">PORTFOLIO<br/>2025 — 2026</div>
      </section>
      <Works onSelect={setSelected}/>
      <About/>
      <Timeline/>
      <Footer/>
    </main>
    <ProjectModal project={selected} close={() => setSelected(null)}/>
  </>;
}
