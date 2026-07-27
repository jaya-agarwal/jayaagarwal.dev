// src/component/Projects.jsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import "./Projects.css";

const PI = "https://placehold.co";
const devapi1   = `${PI}/900x560/0d0d10/a855f7?text=DevAPI+Lite&font=roboto-mono`;
const devapi2   = `${PI}/440x140/0d0d10/06b6d4?text=Chrome+Extension&font=roboto-mono`;
const devapi3   = `${PI}/440x140/0d0d10/a855f7?text=VS+Code+Extension&font=roboto-mono`;
const crapplet1 = `${PI}/900x560/0d0d10/06b6d4?text=Crapplet+Innovations&font=roboto-mono`;
const crapplet2 = `${PI}/440x140/0d0d10/a855f7?text=MongoDB+Schemas&font=roboto-mono`;
const crapplet3 = `${PI}/440x140/0d0d10/06b6d4?text=Nodemailer+Service&font=roboto-mono`;
const classifier1 = `${PI}/900x560/0d0d10/a855f7?text=Reply-Intent+Classifier&font=roboto-mono`;
const classifier2 = `${PI}/440x140/0d0d10/06b6d4?text=Streamlit+UI&font=roboto-mono`;
const classifier3 = `${PI}/440x140/0d0d10/a855f7?text=Groq+API&font=roboto-mono`;
const udhaar1 = `${PI}/900x560/0d0d10/06b6d4?text=Smart+Udhaar+Khaata&font=roboto-mono`;
const udhaar2 = `${PI}/440x140/0d0d10/a855f7?text=Offline-First+Sync&font=roboto-mono`;
const udhaar3 = `${PI}/440x140/0d0d10/06b6d4?text=WhatsApp+Reminders&font=roboto-mono`;

const CARD_H   = 540;   // px — visible card height
const TOP_BASE = 80;    // px — first card's sticky top
const STACK_OFFSET = 18; // px — each subsequent card peeks further down

const projects = [
  {
    id: 1, num: "01",
    title: "DevAPI Lite",
    category: "Developer Tooling",
    description: "A full-featured REST API testing tool architected and shipped as a Chrome Extension, a VS Code Extension, and a standalone desktop app — all from a single React + Vite + Tailwind codebase. Supports GET, POST, PUT, PATCH, and DELETE, with OpenAPI/Swagger auto-import and one-click cURL generation that cuts setup time to under 60 seconds.",
    tech: ["React.js", "Node.js", "Vite", "Tailwind CSS", "Three.js", "Chrome APIs (Manifest V3)", "VS Code API"],
    features: [
      "Dual storage adapter — chrome.storage.local for the extension, localStorage for the web app — for seamless state persistence across runtimes",
      "Response viewer with status codes, response time, payload size, and syntax-highlighted JSON",
      "Saved collections with a 3-tier field-visibility system (public / private / protected)",
      "Three.js-animated marketing site built to support product distribution and adoption",
    ],
    color: "#a855f7",
    main: devapi1, sides: [devapi2, devapi3],
    live: "#", git: "#",
  },
  {
    id: 2, num: "02",
    title: "Crapplet Innovations — Backend",
    category: "Backend Engineering",
    description: "Production backend designed and deployed independently for Crapplet Innovations, currently live and serving real users. Handles full CRUD operations across every site form, with MongoDB schemas engineered for reliability under production load and automated email notifications via Nodemailer.",
    tech: ["Node.js", "Express.js", "MongoDB", "Nodemailer", "REST APIs"],
    features: [
      "Full CRUD across all site forms with production-grade error handling",
      "MongoDB schemas designed for reliability under live production load",
      "Automated email notifications on every form submission via Nodemailer — no manual follow-up needed",
    ],
    color: "#06b6d4",
    main: crapplet1, sides: [crapplet2, crapplet3],
    live: "#", git: "#",
  },
  {
    id: 3, num: "03",
    title: "Reply-Intent Classifier",
    category: "AI / ML — College Assignment",
    description: "A Streamlit app that classifies creator DM/email replies into five intents using the Groq API's openai/gpt-oss-20b reasoning model. Built and owned the UI layer end-to-end while integrating the backend classification logic into a clean, animated interface.",
    tech: ["Python", "Streamlit", "Groq API", "LLM Reasoning Models"],
    features: [
      "Robust JSON extraction from model output via regex for reliable parsing",
      "Tuned reasoning-model token budget (max_completion_tokens + low reasoning effort) for fast, cost-efficient inference",
      "Animated UI — pulsing status indicators, shine-sweep buttons, staggered table reveals, and live confidence bars",
    ],
    color: "#a855f7",
    main: classifier1, sides: [classifier2, classifier3],
    live: "#", git: "#",
  },
  {
    id: 4, num: "04",
    title: "Smart Udhaar Khaata",
    category: "Full-Stack / Offline-First PWA",
    description: "A digital credit ledger for small shopkeepers who extend informal credit (udhaar) to regular customers — replacing the paper notebook with a simple, low-literacy-friendly PWA. Designed offline-first from the ground up, since the target users are in areas with patchy connectivity.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "IndexedDB (Dexie.js)", "WhatsApp Cloud API", "JWT"],
    features: [
      "One-tap credit entries per customer with a running, timestamped ledger balance",
      "Offline-first sync via IndexedDB — entries queue locally with no connectivity and sync automatically once online",
      "Append-only entry design (event-sourcing style) so offline/online sync never produces write conflicts",
      "WhatsApp reminder integration with pre-filled due-amount messages for customers",
    ],
    color: "#06b6d4",
    main: udhaar1, sides: [udhaar2, udhaar3],
    live: "#", git: "#",
  },
];

function StackCard({ p, index }) {
  const ref = useRef(null);

  // track how far we've scrolled within this card's scroll slot
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // the card itself doesn't move — it's sticky.
  // we only animate scale + a slight Y push as it gets buried
  const scaleOut = useTransform(scrollYProgress, [0.6, 1], [1, 0.94]);
  const opacityOut = useTransform(scrollYProgress, [0.65, 1], [1, 0.5]);

  const stickyTop = TOP_BASE + index * STACK_OFFSET;

  return (
    // tall scroll slot — gives room for the next card to slide over
    <div
      ref={ref}
      className="proj-slot"
      style={{ height: `${CARD_H + 260}px` }}
    >
      <motion.div
        className="proj-card"
        style={{
          top: stickyTop,
          scale: scaleOut,
          opacity: opacityOut,
          zIndex: index + 1,
          "--accent": p.color,
        }}
      >
        {/* image half */}
        <div className="proj-img-col">
          <div className="proj-img-main-wrap">
            <img src={p.main} alt={p.title} className="proj-img-main" />
            <div className="proj-img-fade" />
          </div>
          <div className="proj-img-strip">
            {p.sides.map((s, i) => (
              <img key={i} src={s} alt="" className="proj-img-thumb" />
            ))}
          </div>
        </div>

        {/* info half */}
        <div className="proj-info-col">
          <div className="proj-meta-row">
            <span className="proj-cat">{p.category}</span>
            <span className="proj-num">{p.num} / 04</span>
          </div>

          <h2 className="proj-title">{p.title}</h2>
          <p className="proj-desc">{p.description}</p>

          {p.features && (
            <ul className="proj-features">
              {p.features.map((f) => (
                <li key={f}>
                  <span className="proj-feat-dot" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="proj-tech-row">
            {p.tech.map((t) => (
              <span key={t} className="proj-badge">{t}</span>
            ))}
          </div>

          <div className="proj-btns">
            <a href={p.live} target="_blank" rel="noreferrer" className="proj-btn-live">
              Live demo <FiArrowUpRight size={15} />
            </a>
            <a href={p.git} target="_blank" rel="noreferrer" className="proj-btn-git">
              <FiGithub size={15} /> Source
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="proj-page">
      {/* header */}
      <motion.div
        className="proj-header"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="proj-eyebrow">Selected Work</span>
        <h1 className="proj-h1">My projects</h1>
        <p className="proj-sub">
          Scroll down — cards stack as you go. Four projects across
          developer tooling, backend engineering, and AI/ML.
        </p>
      </motion.div>

      {/* stack */}
      <div className="proj-stack">
        {projects.map((p, i) => (
          <StackCard key={p.id} p={p} index={i} />
        ))}
      </div>

      <div style={{ height: "8vh" }} />
    </div>
  );
}