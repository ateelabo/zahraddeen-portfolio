
import { motion } from "framer-motion";
import {
  Code2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import profileImage from "../assets/profile.png";

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">GET TO KNOW ME</span>
          <h2>
            A little about <span>me.</span>
          </h2>
          <p>
            The person, passion and purpose behind the projects.
          </p>
        </motion.div>

        <div className="about-grid">

          {/* LEFT: YOUR PHOTOGRAPH */}
          <motion.div
            className="about-photo-area"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="about-photo-glow"></div>

            <div className="about-photo-frame">
              <img
                src={profileImage}
                alt="Zahraddeen Sanee - Frontend Developer"
              />
            </div>

            <div className="about-photo-badge">
              <span className="status-dot"></span>
              <span>Frontend Developer</span>
            </div>

            <div className="about-photo-decoration">
              <Code2 size={28} />
              <span>01 / ABOUT ME</span>
            </div>
          </motion.div>

          {/* RIGHT: BIOGRAPHY */}
          <motion.div
            className="about-main"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="about-number">WHO I AM</span>

            <h3>
              I'm Zahraddeen Sanee, a
              <span> Frontend Developer</span>
              {" "}passionate about building for the web.
            </h3>

            <p>
              I enjoy transforming ideas into clean, functional and
              engaging digital experiences. My focus is on creating
              websites that look great, work smoothly and provide
              meaningful experiences for users.
            </p>

            <p>
              I work with HTML, CSS, JavaScript, React and Tailwind CSS.
              I'm continuously learning, improving my skills and
              exploring new ways to build better digital products.
            </p>

            <div className="about-ai-card">
  <div className="about-ai-icon">
    <Code2 size={24} />
  </div>

  <div>
    <span>MY AI PROJECT</span>
    <h4>Ateelabo AI</h4>

    <p>
      I am also building Ateelabo AI, an AI-powered assistant
      designed to help people explore ideas, ask questions,
      create and solve problems using intelligent technology.
    </p>

    <a
      href="https://ateelabo-ai-sandy.vercel.app/"
      target="_blank"
      rel="noreferrer"
    >
      Explore Ateelabo AI ↗
    </a>
  </div>
</div>

            <div className="about-highlights">

              <div className="about-card">
                <div className="about-card-icon">
                  <Code2 size={22} />
                </div>

                <h4>Frontend Development</h4>

                <p>
                  Building responsive and interactive interfaces
                  with modern web technologies.
                </p>
              </div>

              <div className="about-card">
                <div className="about-card-icon">
                  <Sparkles size={22} />
                </div>

                <h4>Creative Problem Solving</h4>

                <p>
                  Turning ideas and challenges into practical
                  digital experiences.
                </p>
              </div>

            </div>

            <a href="#contact" className="about-link">
              Let's work together
              <ArrowUpRight size={18} />
            </a>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
