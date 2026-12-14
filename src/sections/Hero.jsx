
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Sparkles,
} from "lucide-react";

import profileImage from "../assets/profile.png";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* LEFT: INTRODUCTION */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-tag">
            <span className="status-dot"></span>
            FRONTEND DEVELOPER
          </div>

          <h1>
            Turning ideas into
            <span className="gradient-text">
              digital experiences.
            </span>
          </h1>

          <h2>
            Hi, I'm <span>Zahraddeen Sanee.</span>
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-focused web
            experiences using React and modern frontend
            technologies. I enjoy turning creative ideas into
            functional digital products.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Talk
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span>CONNECT WITH ME</span>

            <a
              href="https://github.com/ateelabo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GitBranch size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/zahraddeensanee/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <ArrowUpRight size={19} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: CODE BACKGROUND + PORTRAIT */}
        <div className="hero-visual">

          {/* Stationary code background */}
          <div className="code-background">
            <div className="code-topbar">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>developer.jsx</span>
              <GitBranch size={17} />
            </div>

            <div className="code-lines">
              <p><span className="code-purple">const</span> developer = {"{"}</p>
              <p className="code-indent">
                name: <span className="code-green">"Zahraddeen"</span>,
              </p>
              <p className="code-indent">
                role: <span className="code-green">"Frontend Developer"</span>,
              </p>
              <p className="code-indent">skills: [</p>
              <p className="code-indent code-more">
                <span className="code-yellow">"React"</span>,
              </p>
              <p className="code-indent code-more">
                <span className="code-yellow">"JavaScript"</span>,
              </p>
              <p className="code-indent code-more">
                <span className="code-yellow">"Tailwind CSS"</span>
              </p>
              <p className="code-indent">],</p>
              <p className="code-indent">
                passion: <span className="code-green">"Building ideas"</span>
              </p>
              <p>{"};"}</p>
              <p className="code-purple">export default developer;</p>
            </div>
          </div>

          {/* Blue glow behind portrait */}
          <div className="profile-glow"></div>

          {/* Portrait slides in independently */}
          <motion.div
            className="profile-frame"
            initial={{ opacity: 0, x: 130, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={profileImage}
              alt="Portrait of Zahraddeen Sanee"
            />
          </motion.div>

          {/* Floating labels */}
          <motion.div
            className="floating-card floating-top"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <Sparkles size={17} />
            <span>Creative thinking</span>
          </motion.div>

          <motion.div
            className="profile-label"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            <span className="status-dot"></span>
            Founder & CEO of Ateelabo AI
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
