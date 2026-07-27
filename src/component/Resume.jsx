import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import "./Resume.css";

const fw = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: d },
});

export default function Resume() {
  return (
    <div className="resume-page">
      <div className="resume-header">
        <motion.span className="page-tag" {...fw(0.05)}>Curriculum Vitae</motion.span>
        <motion.h1 className="resume-title" {...fw(0.1)}>Resume</motion.h1>
        <motion.p className="resume-intro" {...fw(0.2)}>
          B.Tech CSE graduate (8.11 CGPA) with hands-on experience building and integrating
          REST APIs, web services, and full-stack applications.
        </motion.p>
        <motion.a
          href="/Jaya_Agarwal_Resume.pdf"
          download="Jaya_Agarwal_Resume.pdf"
          className="resume-download-btn"
          {...fw(0.3)}
        >
          <FiDownload size={16} /> Download Resume (PDF)
        </motion.a>
      </div>

      <div className="resume-grid">
        {/* LEFT */}
        <div className="resume-left">
          <motion.div className="resume-card" {...fw(0.1)}>
            <h2 className="section-title">Summary</h2>
            <p className="summary-name">Jaya Agarwal</p>
            <p className="summary-body">
              B.Tech CSE graduate (8.11 CGPA) with hands-on experience building and integrating
              REST APIs, web services, and full-stack applications across Java, Python, and
              JavaScript ecosystems. Independently architected and shipped a cross-platform API
              testing tool (Chrome Extension + desktop app) and a production backend system
              currently serving live users. Skilled in SQL/NoSQL databases and Microsoft Azure,
              with practical exposure to AI/ML fundamentals. Seeking to grow into integration
              technologies like MuleSoft and RPA in a collaborative, mentorship-driven environment.
            </p>
          </motion.div>

          <motion.div className="resume-card" {...fw(0.15)}>
            <h2 className="section-title">Education</h2>
            <div className="timeline">
              {[
                { title: "B.Tech – Computer Science & Engineering", org: "Amity University, Jharkhand", time: "2027 (Expected)", detail: "CGPA: 8.11" },
                { title: "Class XII (ISC)", org: "West End High School, Jhargram", time: "2022", detail: "Score: 80%" },
                { title: "Class X (ICSE)", org: "West End High School, Jhargram", time: "2020", detail: "Score: 88%" },
              ].map(({ title, org, time, detail }) => (
                <div key={title} className="timeline-item">
                  <h3 className="tl-title">{title}</h3>
                  <p className="tl-org">{org}</p>
                  <p className="tl-time">{time}</p>
                  <p className="tl-detail">{detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="resume-card" {...fw(0.2)}>
            <h2 className="section-title">Certifications</h2>
            <ul className="cert-list">
              {[
                "Fundamentals of Object-Oriented Programming — NPTEL, IIT Roorkee",
                "InnovateoThon — BIT Mesra Hackathon",
                "HackerRank Frontend Developer (React.js)",
                "Postman API Fundamentals — Student Expert",
              ].map(c => (
                <li key={c} className="cert-item"><span className="cert-dot">◆</span>{c}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="resume-card" {...fw(0.25)}>
            <h2 className="section-title">Experience</h2>
            <div className="timeline">
              <div className="timeline-item">
                <h3 className="tl-title">Web Development Apprentice</h3>
                <p className="tl-org">366 Pi Technologies</p>
                <p className="tl-time">Jul 2025 – Jan 2026</p>
                <p className="tl-detail">
                  Built a responsive ASP.NET Core + Bootstrap 5 dashboard for the Planters platform;
                  built the complete React.js frontend for LifeSaver (a live emergency support
                  platform) integrating Strapi CMS via REST APIs. Promoted from Web Development Intern.
                </p>
              </div>
              <div className="timeline-item">
                <h3 className="tl-title">Grassroots Innovation Intern</h3>
                <p className="tl-org">Jharkhand Grassroots Innovation Internship Scheme</p>
                <p className="tl-time">Jun 2026 – Jul 2026</p>
                <p className="tl-detail">
                  Selected as one of 17,380 students statewide for an 8-week Government of Jharkhand
                  field internship — conducted on-ground research across rural panchayats and
                  compiled findings into formal policy reports.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="resume-right">
          <motion.div className="resume-card" {...fw(0.1)}>
            <h2 className="section-title">Skills</h2>
            <div className="skills-sections">
              {[
                { label: "Languages", items: ["Java", "Python", "JavaScript", "C", "C++"] },
                { label: "APIs & Web Services", items: ["REST API Design", "OpenAPI/Swagger", "Postman", "cURL"] },
                { label: "Web Development", items: ["Node.js", "Express.js", "React.js", "ASP.NET Core", "Bootstrap 5", "Tailwind CSS"] },
                { label: "Databases", items: ["MySQL", "SQL Server", "MongoDB"] },
                { label: "Cloud & Tools", items: ["Microsoft Azure", "Git", "GitHub", "VS Code", "Visual Studio", "Vite"] },
                { label: "AI/ML", items: ["Model Training Fundamentals", "Data Preprocessing", "Model Evaluation"] },
                { label: "CMS", items: ["Strapi", "Nodemailer"] },
              ].map(({ label, items }) => (
                <div key={label} className="skill-group">
                  <p className="skill-group-label">{label}</p>
                  <div className="skill-chips">
                    {items.map(item => <span key={item} className="skill-chip">{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="resume-card" {...fw(0.15)}>
            <h2 className="section-title">Projects</h2>
            <div className="project-list">
              {[
                { name: "DevAPI Lite — Cross-Platform API Testing Tool", tech: "React.js, Node.js, Vite, Tailwind, Three.js, Chrome & VS Code Extensions" },
                { name: "Crapplet Innovations — Company Website Backend", tech: "Node.js, Express.js, MongoDB, Nodemailer" },
                { name: "Reply-Intent Classifier", tech: "Python, Streamlit, Groq API" },
                { name: "Smart Udhaar Khaata", tech: "React.js, Node.js/Express, IndexedDB, WhatsApp Cloud API" },
              ].map(({ name, tech }) => (
                <div key={name} className="resume-project">
                  <p className="rp-name">{name}</p>
                  <p className="rp-tech">{tech}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="resume-card" {...fw(0.2)}>
            <h2 className="section-title">Hackathons & Events</h2>
            <div className="events-list">
              {[
                { name: "InnovateoThon — BIT Mesra Hackathon", role: "Participant" },
                { name: "Google DevFest", role: "Attendee — workshops & networking" },
              ].map(({ name, role }) => (
                <div key={name} className="event-item">
                  <p className="event-name">{name}</p>
                  <p className="event-role">{role}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
