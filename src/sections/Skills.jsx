
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Braces,
  Atom,
  Wind,
} from "lucide-react";

const skills = [
  {
    name: "HTML",
    level: "Web Structure",
    icon: Code2,
    description: "Building clean and accessible web structures.",
  },
  {
    name: "CSS",
    level: "Web Styling",
    icon: Palette,
    description: "Creating responsive and attractive interfaces.",
  },
  {
    name: "JavaScript",
    level: "Programming",
    icon: Braces,
    description: "Adding interactive features and functionality.",
  },
  {
    name: "React",
    level: "Frontend Library",
    icon: Atom,
    description: "Building dynamic and reusable user interfaces.",
  },
  {
    name: "Tailwind CSS",
    level: "CSS Framework",
    icon: Wind,
    description: "Designing modern interfaces efficiently.",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <span>MY EXPERTISE</span>
        <h2>Technologies I <span>Work With</span></h2>
        <p>
          The tools and technologies I use to turn ideas
          into functional and beautiful digital experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-icon">
                <Icon size={28} />
              </div>

              <span className="skill-level">{skill.level}</span>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>

              <div className="skill-card-line"></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
