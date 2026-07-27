import { motion } from "framer-motion";
import "./Testimonial.css";

const testimonials = [
  { name: "Manish Verma", role: "Associate Consultant, Samishti Infotech private limited", text: "My sister builds things that actually work — not just look good. As a consultant, I know how rare that combination is." },
  { name: "Ankit Verma", role: "Founder, Crapplet Innovations", text: "She built and deployed our backend independently — it's been live and stable since day one. Rare to see that level of ownership from someone this early in their career." },
  { name: "Sonali Mehta", role: "Project Collaborator, DigiTace Assignment", text: "Jaya's UI work on the Reply-Intent Classifier made a fairly technical tool feel genuinely usable. Great attention to detail under a tight deadline." },
  
];

export default function Testimonial() {
  return (
    <section className="testimonial-section">
      <motion.h2
        className="test-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        What people say
      </motion.h2>

      <div className="test-grid">
        {testimonials.map(({ name, role, text }, i) => (
          <motion.div
            key={name}
            className="test-card"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <p className="test-quote">"</p>
            <p className="test-text">{text}</p>
            <div className="test-author">
              <div className="test-avatar">{name[0]}</div>
              <div>
                <p className="test-name">{name}</p>
                <p className="test-role">{role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
