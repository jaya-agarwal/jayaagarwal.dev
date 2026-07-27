import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import * as THREE from "three";
import image from "../assets/profesiional.jpg";
import "./Home.css";

// ── Three.js particle canvas ───────────────────────────────────────────────
function ParticleCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    const W = el.offsetWidth;
    const H = el.offsetHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.z = 5;

    // Particles
    const COUNT = 1800;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const palette = [
      new THREE.Color("#a855f7"),
      new THREE.Color("#7c3aed"),
      new THREE.Color("#06b6d4"),
      new THREE.Color("#e4e4e7"),
    ];

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      points.rotation.y += 0.0006;
      points.rotation.x += 0.0002;
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.03;
      camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const nW = el.offsetWidth, nH = el.offsetHeight;
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
      renderer.setSize(nW, nH);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="particle-canvas" />;
}

// ── 3-D tilt photo card ─────────────────────────────────────────────────────
function TiltCard() {
  const cardRef = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    rotY.set(x * 14);
    rotX.set(-y * 14);
  };

  const handleLeave = () => { rotX.set(0); rotY.set(0); };

  return (
    <motion.div
      ref={cardRef}
      className="tilt-card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: sRotX,
        rotateY: sRotY,
        transformStyle: "preserve-3d",
        perspective: 800,
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div className="card-glow-border" />
      <div className="card-inner">
        <img src={image} alt="Jaya Agarwal" className="hero-portrait" />
        <div className="card-badge">
          <span className="badge-dot" />
          Open to full-time roles
        </div>
      </div>
      {/* floating status panel */}
      <motion.div
        className="float-status"
        style={{ translateZ: 30 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="status-label">System.status</span>
        <span className="status-value online">Online</span>
      </motion.div>
    </motion.div>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

// ── Main component ──────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="home-page">
      <ParticleCanvas />

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <motion.p className="eyebrow" {...fadeUp(0.1)}>
            <span className="eyebrow-dot" />
            PORTFOLIO · JAYA AGARWAL
          </motion.p>

          <motion.h1 className="hero-heading" {...fadeUp(0.2)}>
            Building<br />
            <span className="gradient-text">robust systems</span><br />
            for the future.
          </motion.h1>

          <motion.p className="hero-body" {...fadeUp(0.35)}>
            I'm Jaya Agarwal — a B.Tech Computer Science student at Amity
            University Jharkhand, working at the intersection of AI, full-stack
            web, and machine learning. I design clean, modern websites and
            capture stories through code and creativity.
          </motion.p>

          <motion.div className="hero-cta-row" {...fadeUp(0.45)}>
            <Link to="/projects" className="btn-primary">
              View Projects <span className="arrow-icon">→</span>
            </Link>
            <Link to="/contact" className="btn-ghost">
              Let's collaborate
            </Link>
          </motion.div>

          {/* stat grid */}
          <motion.div className="hero-stats" {...fadeUp(0.55)}>
            {[
              { v: "8.11", l: "CGPA" },
              { v: "4+", l: "Projects shipped" },
              { v: "100+", l: "DSA problems" },
              { v: "15+", l: "Languages & tools" },
            ].map(({ v, l }) => (
              <div key={l} className="stat-item">
                <span className="stat-value">{v}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="hero-right">
          <TiltCard />
        </div>
      </section>

      {/* Scrolling tech strip */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {["Java", "Python", "JavaScript", "C++", "React.js", "Node.js",
            "ASP.NET Core", "REST APIs", "SQL / MongoDB", "Microsoft Azure",
            "Git & GitHub", "AI / ML",
            "Java", "Python", "JavaScript", "C++", "React.js", "Node.js",
            "ASP.NET Core", "REST APIs", "SQL / MongoDB", "Microsoft Azure",
            "Git & GitHub", "AI / ML"
          ].map((t, i) => (
            <span key={i} className="ticker-item">◆ {t}</span>
          ))}
        </div>
      </div>

      {/* Info cards */}
      <section className="info-section">
        {[
          { label: "Location", value: "Ranchi, IN" },
          { label: "Institution", value: "Amity University JH" },
          { label: "Program", value: "B.Tech CSE · 2023–27" },
          { label: "Focus", value: "AI · Web · ML" },
        ].map(({ label, value }, i) => (
          <motion.div
            key={label}
            className="info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="info-label">{label}</span>
            <span className="info-value">{value}</span>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
