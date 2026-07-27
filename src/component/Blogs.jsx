import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Blogs.css";
import devfest from "../assets/dev.png";
import bit from "../assets/bit.png";

const PI = "https://placehold.co/900x560";
const devapiImg = `${PI}/0d0d10/a855f7?text=Building+DevAPI+Lite&font=roboto-mono`;
const portfolioImg = `${PI}/0d0d10/06b6d4?text=Making+My+Portfolio&font=roboto-mono`;

const blogs = [
  { id: 1, title: "My Experience at Google DevFest — Learning, Networking & Growth", date: "2025", image: devfest },
  { id: 2, title: "My Journey at BIT Mesra InnovateoThon Hackathon", date: "2025", image: bit },
  { id: 3, title: "Building DevAPI Lite — Shipping One Codebase to Three Platforms", date: "2026", image: devapiImg },
  { id: 4, title: "Making My Portfolio — Design Decisions Behind the Terminal Aesthetic", date: "2026", image: portfolioImg },
];

export default function Blogs() {
  const [featured, ...rest] = blogs;

  return (
    <div className="blogs-page">
      <div className="blogs-header">
        <motion.span
          className="page-tag"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          My Writing
        </motion.span>
        <motion.h1
          className="blogs-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          My blogs
        </motion.h1>
        <motion.p
          className="blogs-intro"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A space where I share learnings from my projects, tech experiments,
          hackathons and UI/UX journeys.
        </motion.p>
      </div>

      {/* Featured */}
      <motion.section
        className="featured-blog"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <div className="featured-img-wrap">
          <img src={featured.image} alt={featured.title} className="featured-img" />
          <div className="featured-overlay" />
        </div>
        <div className="featured-content">
          <span className="featured-label">Featured Post</span>
          <h2 className="featured-title">{featured.title}</h2>
          <p className="featured-date">{featured.date}</p>
          <Link to={`/blogs/${featured.id}`} className="read-link">
            Read article →
          </Link>
        </div>
      </motion.section>

      {/* Grid */}
      <div className="blogs-grid">
        {rest.map((blog, i) => (
          <motion.div
            key={blog.id}
            className="blog-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <div className="blog-img-wrap">
              <img src={blog.image} alt={blog.title} className="blog-img" />
            </div>
            <div className="blog-card-body">
              <p className="blog-card-title">{blog.title}</p>
              <p className="blog-card-date">{blog.date}</p>
              <Link to={`/blogs/${blog.id}`} className="read-link-sm">
                Read more →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
