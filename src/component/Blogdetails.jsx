import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./BlogDetails.css";

const blogContent = {
  1: {
    title: "My Experience at Google DevFest — Learning, Networking & Growth",
    date: "2025",
    content: "Google DevFest was one of those events I walked into not fully knowing what to expect, and walked out of with a much clearer sense of where I want to take my career. Sitting in sessions on web and AI tooling, I kept noticing how much of what practising developers talked about connected back to the fundamentals — clean API design, thinking about the user first, not over-engineering a solution before you've validated it's needed.\n\nThe networking side ended up being just as valuable as the talks. Talking to developers who were a few years ahead of me about their actual day-to-day work — the debugging, the trade-offs, the unglamorous parts — gave me a much more honest picture than any tutorial does. It also pushed me to be more deliberate about the projects I take on: build things that solve a real problem for someone, not just things that look good on a resume.\n\nI came back from DevFest and started DevAPI Lite not long after — a lot of the thinking around \"what does a developer actually need in their workflow\" traces back to conversations I had that day."
  },
  2: {
    title: "My Journey at BIT Mesra InnovateoThon Hackathon",
    date: "2025",
    content: "InnovateoThon at BIT Mesra was my first real hackathon under proper time pressure, and it taught me more about scoping a project than any classroom assignment had. Our team went in with an ambitious idea and, within the first few hours, had to cut it down to something we could actually ship in the time we had — a lesson that's stuck with me since: a working, narrow solution beats a half-built ambitious one every time.\n\nWorking in a small team meant constantly renegotiating who owned what — frontend, the core logic, and the pitch — while the clock kept moving. What I remember most isn't the final demo, it's the debugging at 3 AM when something that worked an hour ago suddenly didn't, and the discipline it took to stay calm and methodical instead of just guessing at fixes.\n\nWe didn't walk away with the top prize, but I walked away with a much sharper sense of how to scope a project under a deadline — something that's directly shaped how I plan every project I've built since, including DevAPI Lite and the Crapplet Innovations backend."
  },
  3: {
    title: "Building DevAPI Lite — Shipping One Codebase to Three Platforms",
    date: "2026",
    content: "DevAPI Lite started from a genuinely annoying problem: I was testing REST APIs across a browser extension, VS Code, and a desktop app, and none of the existing tools worked cleanly across all three without re-configuring everything each time. So I decided to build one.\n\nThe hardest engineering decision wasn't the UI — it was making one React + Vite + Tailwind codebase run as a Chrome Extension (Manifest V3), a VS Code extension, and a standalone desktop app without three separate maintenance burdens. The trickiest part was storage: a Chrome extension can't use plain localStorage the way a web app can, so I built a dual storage adapter — chrome.storage.local for the extension, localStorage everywhere else — behind one consistent interface, so the rest of the app never had to know which environment it was running in.\n\nFrom there it was about cutting friction for the actual testing workflow: OpenAPI/Swagger auto-import and one-click cURL generation to take setup from manual configuration to under 60 seconds, a response viewer with syntax-highlighted JSON and saved collections, and a 3-tier field-visibility system for handling public, private, and protected fields cleanly. I also built a small Three.js-animated marketing site to support distribution once it was ready to ship.\n\nThe biggest takeaway: building for three runtimes at once forces you to actually separate your core logic from your platform code — which turned out to be good architecture regardless of how many platforms you're targeting."
  },
  4: {
    title: "Making My Portfolio — Design Decisions Behind the Terminal Aesthetic",
    date: "2026",
    content: "I rebuilt my portfolio in Vite + React because I wanted something that felt like it was actually built by someone who ships code, not a generic template. The direction I landed on — a dark terminal/AI aesthetic with Space Grotesk and JetBrains Mono, a purple-cyan palette — came from wanting the site itself to double as a small demonstration of frontend craft, not just a list of links to my work.\n\nA few of the details I'm most proud of: a Three.js particle canvas in the hero that reacts subtly to the cursor, a custom lagging cursor for a bit of personality, and a sticky-scroll project stack where each case study card overlaps the last as you scroll — instead of the usual flat grid of project thumbnails.\n\nThe real lesson from this rebuild was restraint. It's easy to keep adding animation and motion until a portfolio feels busy instead of polished. I ended up removing more Framer Motion transitions than I added, and the site is better for it — every animation on the final version is there because it earns its place, not because it was possible to add."
  },
};

export default function BlogDetails() {
  const { id } = useParams();
  const blog = blogContent[id] || { title: "Blog not found", date: "", content: "This blog post does not exist yet." };

  return (
    <div className="blog-details-page">
      <motion.div
        className="blog-details-inner"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/blog" className="back-link">← Back to blogs</Link>
        <span className="blog-details-date">{blog.date}</span>
        <h1 className="blog-details-title">{blog.title}</h1>
        <div className="blog-details-divider" />
        {blog.content.split("\n\n").map((para, i) => (
          <p key={i} className="blog-details-content">{para}</p>
        ))}
      </motion.div>
    </div>
  );
}
