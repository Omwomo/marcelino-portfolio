import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Experience", "Skills", "Contact"];

const EXPERIENCE = [
  {
    role: "Staff Diagnostic Radiologist",
    org: "Springfield Radiology Associates",
    location: "Springfield, MO",
    period: "Sep 2023 – Nov 2025",
    badge: "Staff",
    color: "#9b1c2e",
    highlights: [
      "Interpreted full range of diagnostic imaging — CT, MRI, ultrasound, radiography, and fluoroscopy — across hospital-based and outpatient settings.",
      "Provided same-day and STAT reporting for emergency department and inpatient imaging studies.",
      "Conducted and analyzed fluoroscopic studies including upper GI series, barium enemas, and arthrograms.",
      "Communicated critical findings to referring physicians in accordance with patient safety protocols.",
      "Participated in peer review programs and departmental quality improvement initiatives.",
    ],
  },
  {
    role: "Neuroradiology Fellow",
    org: "Saint Luke Hospital of Kansas City",
    location: "Kansas City, MO",
    period: "Jul 2021 – Jun 2023",
    badge: "Fellowship",
    color: "#b91c1c",
    highlights: [
      "Completed advanced subspecialty training in brain, spine, and head & neck imaging.",
      "Interpreted complex MRI, CT angiography, and perfusion studies for neurological conditions.",
      "Attended neurology and neurosurgery multidisciplinary case conferences.",
      "Contributed to resident instruction and teaching in diagnostic radiology.",
      "Supported protocol optimization for neuroimaging research initiatives.",
    ],
  },
  {
    role: "Diagnostic Radiology Resident",
    org: "University of Tennessee Medical Center",
    location: "Knoxville, TN",
    period: "Jul 2016 – Jun 2021",
    badge: "Residency · 5 Yrs",
    color: "#c2410c",
    highlights: [
      "Completed full diagnostic radiology training across musculoskeletal, chest, abdominal, breast, pediatric, emergency, and neuroradiology rotations.",
      "Acquired hands-on experience in image-guided procedures and fluoroscopy.",
      "Provided 24-hour on-call coverage for trauma and stroke imaging.",
      "Developed strong clinical correlation skills through direct engagement with referring services.",
    ],
  },
];

const SKILLS = [
  // Core Imaging
  { name: "CT Interpretation", level: 98, category: "Core Imaging" },
  { name: "MRI Interpretation", level: 97, category: "Core Imaging" },
  { name: "Plain Film / Radiography", level: 98, category: "Core Imaging" },
  { name: "Ultrasound & Doppler Studies", level: 93, category: "Core Imaging" },
  { name: "Fluoroscopy (GI / Arthrograms)", level: 91, category: "Core Imaging" },
  // Neuroradiology
  { name: "Neuroimaging & Stroke Imaging", level: 96, category: "Neuroradiology" },
  { name: "CT Angiography & Perfusion Studies", level: 95, category: "Neuroradiology" },
  { name: "Brain, Spine & Head/Neck MRI", level: 96, category: "Neuroradiology" },
  { name: "Emergency & Trauma Radiology", level: 94, category: "Neuroradiology" },
  // Systems & Workflow
  { name: "PACS & RIS Workflow", level: 95, category: "Systems & Workflow" },
  { name: "Structured Reporting", level: 93, category: "Systems & Workflow" },
  { name: "Radiation Safety & Dose Optimization", level: 94, category: "Systems & Workflow" },
  // Clinical & Leadership
  { name: "Multidisciplinary Collaboration", level: 96, category: "Clinical & Leadership" },
  { name: "Quality Improvement & Peer Review", level: 92, category: "Clinical & Leadership" },
  { name: "Resident & Student Education", level: 90, category: "Clinical & Leadership" },
  { name: "Patient Safety & Compliance", level: 95, category: "Clinical & Leadership" },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView();
  const colors = {
    "Core Imaging":         "#9b1c2e",
    "Neuroradiology":       "#b91c1c",
    "Systems & Workflow":   "#92400e",
    "Clinical & Leadership":"#78350f",
  };
  const color = colors[skill.category] || "#9b1c2e";
  return (
    <div ref={ref} style={{ marginBottom: "1.1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-primary)" }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color, fontWeight: 600 }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ background: "rgba(155,28,46,0.1)", height: "2px", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: inView ? `${skill.level}%` : "0%",
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
        }} />
      </div>
    </div>
  );
}

// Animated MRI-ring pulse in hero background
function PulseRings() {
  return (
    <div style={{
      position: "absolute", right: "5%", top: "50%",
      transform: "translateY(-50%)",
      width: "min(45vw, 520px)", height: "min(45vw, 520px)",
      pointerEvents: "none", zIndex: 0,
    }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{
          position: "absolute", inset: `${(i - 1) * 10}%`,
          borderRadius: "50%",
          border: `1px solid rgba(155,28,46,${0.12 - i * 0.018})`,
          animation: `ringPulse ${3 + i * 0.6}s ease-in-out ${i * 0.3}s infinite alternate`,
        }} />
      ))}
      <style>{`
        @keyframes ringPulse {
          from { transform: scale(0.97); opacity: 0.6; }
          to   { transform: scale(1.03); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExp, setOpenExp] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      NAV_LINKS.forEach((l) => {
        const sec = document.getElementById(l.toLowerCase());
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom >= 110) setActiveSection(l);
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  const catColors = {
    "Core Imaging": "#9b1c2e",
    "Neuroradiology": "#b91c1c",
    "Systems & Workflow": "#92400e",
    "Clinical & Leadership": "#78350f",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Inconsolata:wght@300;400;500&family=Source+Sans+3:wght@300;400;600&display=swap');

        :root {
          --bg:           #faf7f2;
          --bg-2:         #f3ede3;
          --surface:      #ffffff;
          --surface-2:    #fdf9f4;
          --accent:       #9b1c2e;
          --accent-2:     #7f1d1d;
          --accent-light: rgba(155,28,46,0.07);
          --accent-mid:   rgba(155,28,46,0.14);
          --text-primary:   #1c1410;
          --text-secondary: #7a6a5a;
          --border:         rgba(155,28,46,0.12);
          --border-soft:    rgba(28,20,16,0.08);
          --font-display: 'Spectral', Georgia, serif;
          --font-mono:    'Inconsolata', monospace;
          --font-body:    'Source Sans 3', sans-serif;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.75;
          overflow-x: hidden;
        }
        ::selection { background: var(--accent); color: #fff; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: rgba(155,28,46,0.35); }

        /* NAV */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.1rem 3.5rem;
          background: rgba(250,247,242,0.93);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-soft);
        }
        .nav-brand { display: flex; flex-direction: column; gap: 1px; }
        .nav-name {
          font-family: var(--font-display);
          font-size: 1.05rem; font-weight: 700;
          color: var(--text-primary); letter-spacing: 0.01em; line-height: 1;
        }
        .nav-cred {
          font-family: var(--font-mono); font-size: 0.58rem;
          letter-spacing: 0.2em; color: var(--accent); text-transform: uppercase;
        }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.08em; color: var(--text-secondary);
          transition: color 0.2s; text-transform: uppercase;
        }
        .nav-links button:hover, .nav-links button.active { color: var(--accent); }
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; background: none; border: none;
        }
        .hamburger span { display: block; width: 22px; height: 1.5px; background: var(--accent); }
        .mobile-menu {
          display: none; position: fixed; top: 65px; left: 0; right: 0;
          background: rgba(250,247,242,0.98); border-bottom: 1px solid var(--border-soft);
          flex-direction: column; z-index: 199; padding: 0.5rem 0;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.85rem; letter-spacing: 0.08em;
          color: var(--text-secondary); padding: 1rem 2rem;
          text-align: left; text-transform: uppercase; transition: color 0.2s;
        }
        .mobile-menu button:hover { color: var(--accent); }

        /* HERO */
        #home {
          min-height: 100vh; position: relative;
          display: flex; align-items: center; overflow: hidden;
          background: var(--bg);
        }
        /* Subtle paper texture lines */
        #home::before {
          content: '';
          position: absolute; inset: 0;
          background-image: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 39px,
            rgba(155,28,46,0.04) 39px,
            rgba(155,28,46,0.04) 40px
          );
          pointer-events: none;
        }
        .hero-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 10rem 3.5rem 6rem;
          width: 100%; position: relative; z-index: 1;
        }
        /* Large editorial issue number */
        .hero-vol {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.28em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 2rem;
          display: flex; align-items: center; gap: 1rem;
        }
        .hero-vol::after {
          content: ''; flex: 1; max-width: 80px; height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
        }
        /* Giant display name */
        h1.hero-name {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 8vw, 8.5rem);
          font-weight: 300; line-height: 0.95;
          color: var(--text-primary); margin-bottom: 0.5rem;
          letter-spacing: -0.03em;
        }
        h1.hero-name strong {
          font-weight: 700; display: block;
        }
        .hero-md-line {
          display: flex; align-items: center; gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .hero-md {
          font-family: var(--font-display); font-style: italic;
          font-size: clamp(1.2rem, 2.5vw, 2rem);
          font-weight: 300; color: var(--accent);
        }
        .hero-divider {
          flex: 1; max-width: 200px; height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
        }
        .hero-spec {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.2em; color: var(--text-secondary);
          text-transform: uppercase;
        }
        .hero-tagline {
          font-size: 1.1rem; color: var(--text-secondary);
          line-height: 1.85; max-width: 600px;
          font-weight: 300; margin-bottom: 2.5rem;
        }
        .hero-pills {
          display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 2.5rem;
        }
        .pill {
          font-family: var(--font-mono); font-size: 0.67rem;
          letter-spacing: 0.1em; color: var(--accent);
          background: var(--accent-light); border: 1px solid var(--border);
          padding: 0.28rem 0.8rem; text-transform: uppercase;
        }
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
        .btn-fill {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.82rem 2rem; background: var(--accent);
          color: #fff; border: none; cursor: pointer; font-weight: 600;
          transition: all 0.25s;
        }
        .btn-fill:hover { background: var(--accent-2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(155,28,46,0.25); }
        .btn-stroke {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.82rem 2rem; background: transparent;
          color: var(--accent); border: 1px solid rgba(155,28,46,0.35);
          cursor: pointer; transition: all 0.25s;
        }
        .btn-stroke:hover { background: var(--accent-light); border-color: var(--accent); }

        /* SECTIONS */
        .wrap { max-width: 1200px; margin: 0 auto; padding: 6.5rem 3.5rem; }
        .sh { margin-bottom: 3.5rem; }
        .snum {
          font-family: var(--font-mono); font-size: 0.65rem;
          letter-spacing: 0.22em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 0.5rem;
        }
        .stitle {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 300; color: var(--text-primary); line-height: 1.05;
        }
        .stitle strong { font-weight: 700; }
        .stitle em { font-style: italic; color: var(--accent); }
        .srule {
          width: 40px; height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
          margin-top: 1rem;
        }

        /* ABOUT */
        #about { background: var(--bg-2); }
        .about-cols {
          display: grid; grid-template-columns: 1fr 1.15fr; gap: 5rem; align-items: start;
        }
        /* Photo with ornamental frame */
        .photo-area { position: relative; aspect-ratio: 3/4; max-height: 480px; }
        .photo-area::before {
          content: '';
          position: absolute; top: 12px; left: 12px; right: -12px; bottom: -12px;
          border: 1px solid rgba(155,28,46,0.2); pointer-events: none; z-index: 0;
        }
        .photo-box {
          width: 100%; height: 100%;
          border: 1px solid var(--border-soft); overflow: hidden;
          position: relative; z-index: 1; background: var(--surface);
        }
        .photo-box img { width:100%; height:100%; object-fit:cover; filter: sepia(0.08) contrast(1.05); }
        .photo-ph {
          width:100%; height:100%;
          display:flex; flex-direction:column; align-items:center;
          justify-content:center; gap:0.75rem; color:var(--text-secondary);
          font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.1em;
          background: var(--surface-2);
        }
        .photo-ph span:first-child { font-size:2.5rem; opacity:0.2; }

        .about-copy p {
          color: var(--text-secondary); font-weight: 300;
          font-size: 1.05rem; line-height: 1.9; margin-bottom: 1.3rem;
        }
        .about-copy p strong { color: var(--text-primary); font-weight: 600; }
        .about-copy p em { color: var(--accent); font-style: normal; }

        /* Pullquote */
        .pullquote {
          border-left: 3px solid var(--accent);
          padding: 0.75rem 1.25rem;
          margin: 1.5rem 0;
          background: var(--accent-light);
        }
        .pullquote p {
          font-family: var(--font-display); font-style: italic;
          font-size: 1.05rem; color: var(--accent) !important;
          margin: 0 !important; line-height: 1.6;
        }

        /* Education */
        .edu-stack { margin-top: 1.75rem; display: flex; flex-direction: column; gap: 0.7rem; }
        .edu-item {
          display: flex; gap: 1.25rem; align-items: flex-start;
          padding: 1rem 1.25rem;
          background: var(--surface); border: 1px solid var(--border-soft);
          transition: border-color 0.2s;
        }
        .edu-item:hover { border-color: rgba(155,28,46,0.25); }
        .edu-yr-badge {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.06em; color: var(--accent);
          background: var(--accent-light); padding: 0.3rem 0.6rem;
          border: 1px solid var(--border); flex-shrink: 0;
          white-space: nowrap; margin-top: 2px;
        }
        .edu-deg {
          font-family: var(--font-display); font-size: 0.97rem;
          font-weight: 700; color: var(--text-primary); margin-bottom: 0.15rem;
        }
        .edu-inst {
          font-family: var(--font-mono); font-size: 0.66rem;
          letter-spacing: 0.05em; color: var(--text-secondary);
        }

        /* EXPERIENCE */
        #experience { background: var(--bg); }
        .exp-list { display: flex; flex-direction: column; gap: 1rem; }
        .exp-card {
          border: 1px solid var(--border-soft);
          background: var(--surface); overflow: hidden;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .exp-card.open {
          border-color: rgba(155,28,46,0.25);
          box-shadow: 0 4px 20px rgba(155,28,46,0.06);
        }
        .exp-trigger {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.6rem 2rem; cursor: pointer; gap: 1rem;
          transition: background 0.2s;
        }
        .exp-trigger:hover { background: var(--accent-light); }
        .exp-left { display: flex; flex-direction: column; gap: 0.28rem; }
        .exp-role {
          font-family: var(--font-display); font-size: 1.15rem;
          font-weight: 700; color: var(--text-primary); line-height: 1.2;
        }
        .exp-org-l {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.1em; color: var(--accent); text-transform: uppercase;
        }
        .exp-right { display: flex; align-items: center; gap: 1rem; flex-shrink: 0; }
        .exp-meta-r { display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; }
        .exp-period-r {
          font-family: var(--font-mono); font-size: 0.67rem;
          color: var(--text-secondary); letter-spacing: 0.04em; white-space: nowrap;
        }
        .exp-badge {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.1em; color: #fff;
          padding: 0.18rem 0.65rem;
        }
        .chevron {
          font-size: 0.68rem; color: var(--text-secondary);
          transition: transform 0.3s, color 0.2s; flex-shrink: 0;
        }
        .exp-card.open .chevron { transform: rotate(180deg); color: var(--accent); }
        .exp-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.45s cubic-bezier(0.4,0,0.2,1);
          border-top: 1px solid transparent;
        }
        .exp-card.open .exp-body { max-height: 420px; border-top-color: var(--border-soft); }
        .exp-body-inner { padding: 1.5rem 2rem 2rem; }
        .exp-loc {
          font-family: var(--font-mono); font-size: 0.64rem;
          color: var(--text-secondary); letter-spacing: 0.05em; margin-bottom: 1rem;
        }
        .exp-body-inner ul { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
        .exp-body-inner li {
          display: flex; gap: 0.75rem;
          font-size: 0.97rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.7;
        }
        .exp-body-inner li::before {
          content: '—'; color: var(--accent);
          font-family: var(--font-mono); flex-shrink: 0; margin-top: 1px;
        }

        /* SKILLS */
        #skills { background: var(--bg-2); }
        .cats { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2.5rem; }
        .cat {
          font-family: var(--font-mono); font-size: 0.64rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.26rem 0.75rem; border: 1px solid; cursor: default;
          background: transparent;
        }
        .skills-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 5rem; }

        /* Competency tags */
        .competencies {
          margin-top: 3rem; padding-top: 2.5rem;
          border-top: 1px solid var(--border-soft);
        }
        .comp-label {
          font-family: var(--font-mono); font-size: 0.65rem;
          letter-spacing: 0.18em; color: var(--text-secondary);
          text-transform: uppercase; margin-bottom: 1rem;
        }
        .comp-tags { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .comp-tag {
          font-family: var(--font-body); font-size: 0.88rem; font-weight: 300;
          color: var(--text-secondary); padding: 0.35rem 1rem;
          border: 1px solid var(--border-soft); background: var(--surface);
          transition: all 0.2s;
        }
        .comp-tag:hover { color: var(--accent); border-color: var(--border); background: var(--accent-light); }

        /* CONTACT */
        #contact { background: var(--bg); }
        .contact-cols { display: grid; grid-template-columns: 1fr 1.6fr; gap: 5rem; align-items: start; }
        .contact-intro {
          font-size: 1rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.88; margin-bottom: 2rem;
        }
        .c-row { display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: flex-start; }
        .c-icon {
          width: 38px; height: 38px; background: var(--surface);
          border: 1px solid var(--border-soft); display: flex;
          align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.95rem;
        }
        .c-label {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.15em; color: var(--text-secondary);
          text-transform: uppercase; margin-bottom: 0.2rem;
        }
        .c-val { font-size: 0.95rem; color: var(--text-primary); }
        .c-val a { color: var(--accent); text-decoration: none; }
        .c-val a:hover { text-decoration: underline; }
        form.cform { display: flex; flex-direction: column; gap: 1rem; }
        .fg { display: flex; flex-direction: column; gap: 0.38rem; }
        .fl {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.15em; color: var(--text-secondary); text-transform: uppercase;
        }
        .fi, .fta {
          background: var(--surface); border: 1px solid var(--border-soft);
          color: var(--text-primary); font-family: var(--font-body);
          font-size: 0.95rem; padding: 0.8rem 1rem; outline: none;
          transition: border-color 0.2s; resize: vertical; font-weight: 300;
        }
        .fi:focus, .fta:focus {
          border-color: rgba(155,28,46,0.35);
          box-shadow: 0 0 0 3px rgba(155,28,46,0.06);
        }
        .fta { min-height: 128px; }
        .fsub {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.9rem; background: var(--accent); color: #fff;
          border: none; cursor: pointer; font-weight: 600; transition: all 0.25s;
        }
        .fsub:hover { background: var(--accent-2); box-shadow: 0 6px 20px rgba(155,28,46,0.22); }
        .fsub.sent { background: #15803d; }

        /* FOOTER */
        footer {
          background: var(--text-primary);
          padding: 2rem 3.5rem;
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 1rem;
        }
        .f-name {
          font-family: var(--font-display); font-size: 1rem;
          font-weight: 700; color: var(--bg);
        }
        .f-copy {
          font-family: var(--font-mono); font-size: 0.62rem;
          color: rgba(250,247,242,0.45); letter-spacing: 0.08em;
        }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          nav { padding: 1rem 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .hero-inner { padding: 8rem 1.5rem 4rem; }
          .about-cols { grid-template-columns: 1fr; gap: 2.5rem; }
          .photo-area { max-height: 280px; aspect-ratio: 16/9; }
          .skills-cols { grid-template-columns: 1fr; gap: 0; }
          .contact-cols { grid-template-columns: 1fr; gap: 3rem; }
          .wrap { padding: 4.5rem 1.5rem; }
          footer { padding: 1.5rem; }
          .exp-trigger { padding: 1.25rem 1.5rem; }
          .exp-body-inner { padding: 1.2rem 1.5rem 1.5rem; }
        }
        @media (max-width: 480px) {
          h1.hero-name { font-size: 3rem; }
          .hero-md { font-size: 1.2rem; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-brand">
          <span className="nav-name">Marcelino Puente</span>
          <span className="nav-cred">MD · Neuroradiology · Diagnostic Radiology</span>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button className={activeSection === l ? "active" : ""} onClick={() => scrollTo(l)}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => <button key={l} onClick={() => scrollTo(l)}>{l}</button>)}
      </div>

      {/* HERO */}
      <section id="home">
        <PulseRings />
        <div className="hero-inner" style={{ animation: "heroIn 1s ease both" }}>
          <style>{`@keyframes heroIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
          <p className="hero-vol">Board-Eligible · Diagnostic Radiology · Neuroradiology</p>
          <h1 className="hero-name">
            Marcelino<br /><strong>Puente</strong>
          </h1>
          <div className="hero-md-line">
            <span className="hero-md">MD</span>
            <div className="hero-divider" />
            <span className="hero-spec">Neuroradiology Fellow · Staff Radiologist</span>
          </div>
          <p className="hero-tagline">
            Diagnostic Radiologist with advanced neuroradiology subspecialty training — expert in CT, MRI, CT angiography, stroke imaging, and emergency radiology across inpatient and outpatient settings.
          </p>
          <div className="hero-pills">
            {["CT · MRI · Fluoroscopy", "Neuroradiology", "Stroke Imaging", "Emergency Radiology", "PACS & RIS", "Structured Reporting"].map((p) => (
              <span key={p} className="pill">{p}</span>
            ))}
          </div>
          <div className="hero-btns">
            <button className="btn-fill" onClick={() => scrollTo("Experience")}>View Experience</button>
            <button className="btn-stroke" onClick={() => scrollTo("Contact")}>Get In Touch</button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">01 · Profile</p>
              <h2 className="stitle">About <em>Dr. Puente</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="about-cols">
            <Reveal>
              <div className="photo-area">
                <div className="photo-box">
                  {/* REPLACE: change false → true and set src="/images/profile.jpg" */}
                  {true ? (
                    <img src="/images/neurology-about.PNG" alt="Dr. Marcelino Puente" />
                  ) : (
                    <div className="photo-ph">
                      <span>👤</span>
                      <span>ADD PHOTO</span>
                      <span style={{ fontSize: "0.6rem", opacity: 0.4 }}>src="/images/profile.jpg"</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="about-copy">
                <p>
                  Dr. Marcelino Puente is a <strong>board-eligible Diagnostic Radiologist</strong> with advanced subspecialty training in neuroradiology, bringing over nine years of progressive clinical experience across residency, fellowship, and staff practice in Missouri and Tennessee.
                </p>
                <div className="pullquote">
                  <p>"Advanced neuroradiology specialist — brain, spine, CT angiography, perfusion imaging, and stroke diagnostics."</p>
                </div>
                <p>
                  Following a rigorous <em>five-year diagnostic radiology residency</em> at the University of Tennessee Medical Center, Dr. Puente completed a <strong>Neuroradiology Fellowship at Saint Luke Hospital of Kansas City</strong> — gaining advanced expertise in brain, spine, and head & neck MRI, CT angiography, perfusion studies, and neurovascular imaging.
                </p>
                <p>
                  As a <em>Staff Radiologist at Springfield Radiology Associates</em>, he delivers same-day and STAT reporting, conducts fluoroscopic studies, and actively contributes to quality improvement and peer review — while maintaining a strong commitment to <strong>patient safety and interdisciplinary collaboration</strong>.
                </p>
                <div className="edu-stack">
                  {[
                    { deg: "Doctor of Medicine (MD)", inst: "University of Missouri-Kansas City School of Medicine · Kansas City, MO", yr: "2012 – 2016" },
                    { deg: "B.S. Biomedical Sciences", inst: "Middle Tennessee State University · Murfreesboro, TN", yr: "2008 – 2012" },
                  ].map((e) => (
                    <div className="edu-item" key={e.deg}>
                      <span className="edu-yr-badge">{e.yr}</span>
                      <div>
                        <div className="edu-deg">{e.deg}</div>
                        <div className="edu-inst">{e.inst}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">02 · Career</p>
              <h2 className="stitle">Clinical <em>Experience</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="exp-list">
            {EXPERIENCE.map((exp, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`exp-card ${openExp === i ? "open" : ""}`}>
                  <div className="exp-trigger" onClick={() => setOpenExp(openExp === i ? -1 : i)}>
                    <div className="exp-left">
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-org-l">{exp.org}</div>
                    </div>
                    <div className="exp-right">
                      <div className="exp-meta-r">
                        <span className="exp-period-r">{exp.period}</span>
                        <span className="exp-badge" style={{ background: exp.color }}>{exp.badge}</span>
                      </div>
                      <span className="chevron">▼</span>
                    </div>
                  </div>
                  <div className="exp-body">
                    <div className="exp-body-inner">
                      <div className="exp-loc">📍 {exp.location}</div>
                      <ul>
                        {exp.highlights.map((h, j) => <li key={j}>{h}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">03 · Expertise</p>
              <h2 className="stitle">Clinical <strong>Skills</strong></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="cats">
              {Object.entries(catColors).map(([c, col]) => (
                <span key={c} className="cat" style={{ borderColor: col, color: col }}>{c}</span>
              ))}
            </div>
          </Reveal>
          <div className="skills-cols">
            {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 60} />)}
          </div>
          <Reveal delay={200}>
            <div className="competencies">
              <p className="comp-label">// Professional Competencies</p>
              <div className="comp-tags">
                {[
                  "High-Volume Diagnostic Interpretation",
                  "Emergency Radiology Decision-Making",
                  "Multidisciplinary Collaboration",
                  "Patient Safety & Compliance",
                  "Resident & Student Education",
                  "Protocol Optimization",
                  "STAT & Same-Day Reporting",
                  "24-Hour On-Call Coverage",
                ].map((t) => (
                  <span key={t} className="comp-tag">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">04 · Contact</p>
              <h2 className="stitle">Get In <em>Touch</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="contact-cols">
            <Reveal>
              <div>
                <p className="contact-intro">
                  Open to diagnostic radiology and neuroradiology opportunities across academic and private practice settings. Board-eligible with fellowship-level neuroradiology expertise and active Missouri licensure.
                </p>
                {[
                  { icon: "✉️", label: "Email", val: <a href="mailto:marcelinopuente411@gmail.com">marcelinopuente411@gmail.com</a> },
                  { icon: "📞", label: "Phone", val: <a href="tel:+19492046052">(949) 204-6052</a> },
                  { icon: "📍", label: "Location", val: "Joplin, Missouri 64801" },
                  { icon: "🏥", label: "Subspecialty", val: "Neuroradiology (Brain · Spine · Head & Neck)" },
                ].map(({ icon, label, val }) => (
                  <div className="c-row" key={label}>
                    <div className="c-icon">{icon}</div>
                    <div>
                      <div className="c-label">{label}</div>
                      <div className="c-val">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={140}>
              <form className="cform" onSubmit={handleSubmit}>
                <div className="fg">
                  <label className="fl">Name</label>
                  <input className="fi" type="text" required placeholder="Your name"
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Email</label>
                  <input className="fi" type="email" required placeholder="your@email.com"
                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Message</label>
                  <textarea className="fta" required placeholder="Your message..."
                    value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <button className={`fsub ${submitted ? "sent" : ""}`} type="submit">
                  {submitted ? "✓ Message Sent!" : "Send Message →"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <span className="f-name">Marcelino Puente, MD</span>
        <span className="f-copy">© 2025 · DIAGNOSTIC RADIOLOGIST & NEURORADIOLOGY FELLOW · JOPLIN, MO</span>
      </footer>
    </>
  );
}
