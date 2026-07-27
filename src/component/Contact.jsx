import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiInstagram, FiTwitter, FiArrowRight } from "react-icons/fi";
import "./Contact.css";

const fw = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d },
});

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // connect EmailJS or FormSubmit here
  };

  return (
    <div className="contact-page">
      <div className="contact-inner">
        {/* Left */}
        <div className="contact-left">
          <motion.span className="page-tag" {...fw(0.05)}>Get in touch</motion.span>

          <motion.h1 className="contact-heading" {...fw(0.15)}>
            Say hello and<br />let's work{" "}
            <span className="gradient-text">together!</span>
          </motion.h1>

          <motion.p className="contact-tagline" {...fw(0.25)}>
            Got an idea, project, or just want to say hi? I'm always open to
            collaborations, hackathons, freelance work, or just nerding out about tech!
          </motion.p>

          <motion.form className="contact-form" onSubmit={handleSubmit} {...fw(0.35)}>
            <div className="form-row">
              <div className="form-field">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-field">
              <label>Message</label>
              <textarea
                name="message"
                rows={5}
                placeholder="Describe your project or say hi..."
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="submit-btn">
              Send Message <FiArrowRight />
            </button>
          </motion.form>
        </div>

        {/* Right */}
        <motion.div
          className="contact-right"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="contact-info-card">
            <div className="contact-status">
              <span className="status-dot" />
              Open to full-time opportunities
            </div>

            <div className="contact-email-row">
              <FiMail />
              <a href="mailto:jayaagarwal712@gmail.com">jayaagarwal712@gmail.com</a>
            </div>

            <div className="social-links">
              {[
                { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/jaya-agarwal-990b4b27b", label: "LinkedIn" },
                { icon: <FiGithub />, href: "https://github.com/", label: "GitHub" },
                { icon: <FiInstagram />, href: "https://www.instagram.com/jaya.agarwal._", label: "Instagram" },
                { icon: <FiTwitter />, href: "#", label: "Twitter" },
              ].map(({ icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="social-link">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-orbit">
            <div className="orbit-ring orbit-1" />
            <div className="orbit-ring orbit-2" />
            <div className="orbit-center">
              <FiMail size={28} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
