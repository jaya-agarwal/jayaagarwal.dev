import { Link } from "react-router-dom";
import { FiMail, FiLinkedin, FiGithub, FiInstagram, FiTwitter } from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-left">
            <Link to="/" className="footer-logo">J.AGARWAL<span>_</span></Link>
            <p className="footer-desc">
              Computer Science undergrad building software that's clear, tested, and shipped.
              Currently open for Summer &amp; Winter 2026 internships.
            </p>
            <div className="footer-email">
              <FiMail />
              <a href="mailto:jayaagarwal712@gmail.com">jayaagarwal712@gmail.com</a>
            </div>
            <div className="footer-socials">
              {[
                { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/jaya-agarwal-990b4b27b" },
                { icon: <FiGithub />, href: "https://github.com/" },
                { icon: <FiInstagram />, href: "https://www.instagram.com/jaya.agarwal._" },
                { icon: <FiTwitter />, href: "#" },
              ].map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" className="footer-social-link">{icon}</a>
              ))}
            </div>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-nav-title">Navigate</h4>
            {["/about", "/skills", "/projects", "/resume"].map(p => (
              <Link key={p} to={p} className="footer-nav-link">
                {p.slice(1).charAt(0).toUpperCase() + p.slice(2)}
              </Link>
            ))}
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-nav-title">More</h4>
            {["/blog", "/contact"].map(p => (
              <Link key={p} to={p} className="footer-nav-link">
                {p.slice(1).charAt(0).toUpperCase() + p.slice(2)}
              </Link>
            ))}
          </div>

          <div className="footer-form-col">
            <h4 className="footer-nav-title">Quick message</h4>
            <input type="email" placeholder="Your email address" className="footer-input" />
            <textarea placeholder="Describe your project" rows={3} className="footer-input footer-textarea" />
            <button className="footer-btn">Submit</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Jaya Agarwal · Ranchi, India</span>
          <span className="footer-bottom-right">Amity University Jharkhand · B.Tech CSE 2023–2027</span>
        </div>
      </div>
    </footer>
  );
}
