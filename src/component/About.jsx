import { motion } from "framer-motion";
import hack from "../assets/hackathon.jpg";
import "./About.css";

const skillGroups = [
  { title: "Languages", items: ["Java", "Python", "JavaScript", "C", "C++"] },
  { title: "APIs & Web Services", items: ["REST API Design", "OpenAPI / Swagger", "Postman", "cURL"] },
  { title: "Web Development", items: ["React.js", "Node.js", "Express.js", "ASP.NET Core", "Bootstrap 5", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "SQL Server", "MongoDB"] },
  { title: "Cloud & Tools", items: ["Microsoft Azure", "Git & GitHub", "VS Code", "Vite"] },
  { title: "AI / ML", items: ["Model Training Fundamentals", "Data Preprocessing", "Model Evaluation"] },
];

const fw = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-text">
          <motion.span className="page-tag" {...fw(0.05)}>About · Portfolio</motion.span>

          <motion.h1 className="about-heading" {...fw(0.15)}>
            Hi, I'm <span className="gradient-text">Jaya Agarwal</span> —<br />
            a B.Tech CSE student who loves<br />
            building clean &amp; thoughtful UIs.
          </motion.h1>

          <motion.p className="about-body" {...fw(0.25)}>
            I'm a <strong>B.Tech Computer Science & Engineering</strong> graduate (2027) from{" "}
            <strong>Amity University Jharkhand</strong>, with hands-on experience building and
            integrating REST APIs, web services, and full-stack applications across Java, Python,
            and JavaScript ecosystems. I've independently architected and shipped a cross-platform
            API testing tool and a production backend currently serving live users — with practical
            exposure to AI/ML fundamentals along the way.
          </motion.p>

          <motion.div className="about-highlights" {...fw(0.35)}>
            <div className="highlight-card">
              <span className="hl-label">CGPA</span>
              <span className="hl-value">8.11</span>
            </div>
            <div className="highlight-card">
              <span className="hl-label">Loved domains</span>
              <span className="hl-value">Full-Stack · APIs · AI/ML</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-image-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="about-img-glow" />
          <img src={hack} alt="Jaya at hackathon" className="about-img" />
          <div className="about-img-tag">
            <span>Google DevFest</span>
            <span className="year">2024</span>
          </div>
        </motion.div>
      </section>

      {/* Education */}
      <section className="about-section">
        <motion.h2 className="section-heading" {...fw()}>Education</motion.h2>
        <div className="edu-grid">
          {[
            {
              tag: "Undergraduate",
              title: "Amity University Jharkhand",
              sub: "B.Tech – Computer Science & Engineering (Exp. 2027)",
              meta: "CGPA: 8.11",
              note: "Building REST APIs, full-stack applications, and AI/ML fundamentals through real projects and hackathons.",
            },
            {
              tag: "School",
              title: "West End High School, Jhargram",
              sub: "Class X (ICSE) – 88%  ·  Class XII (ISC) – 80%",
              meta: "Board: CISCE",
              note: "Built a strong foundation in maths and science that now powers my problem-solving in code.",
            },
          ].map(({ tag, title, sub, meta, note }, i) => (
            <motion.div key={tag} className="edu-card" {...fw(i * 0.1)}>
              <span className="edu-tag">{tag}</span>
              <h3 className="edu-title">{title}</h3>
              <p className="edu-sub">{sub}</p>
              <p className="edu-meta">{meta}</p>
              <p className="edu-note">{note}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="about-section">
        <motion.h2 className="section-heading" {...fw()}>Skills &amp; Focus Areas</motion.h2>
        <motion.p className="section-intro" {...fw(0.1)}>
          A quick snapshot of what I work with and the kind of projects I love building.
        </motion.p>
        <div className="skills-grid">
          {skillGroups.map(({ title, items }, i) => (
            <motion.div key={title} className="skill-card" {...fw(i * 0.1)}>
              <h3 className="skill-title">{title}</h3>
              <div className="skill-pills">
                {items.map((item) => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
