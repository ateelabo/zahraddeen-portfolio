
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Recycle,
  BrainCircuit,
  GraduationCap,
  ArrowDown,
  ArrowUp,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    period: "ONGOING",
    role: "Frontend Developer",
    company: "Independent Developer",
    description:
      "Designing and developing responsive websites and interactive web applications using modern frontend technologies.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    icon: Code2,
  },
  {
    number: "02",
    period: "CAPSTONE PROJECT",
    role: "Frontend Lead",
    company: "RecycleConnect",
    description:
      "Leading frontend development for a recycling pickup and rewards platform, collaborating with a multidisciplinary team to build an interactive user experience.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    icon: Recycle,
  },
  {
    number: "03",
    period: "PERSONAL PRODUCT",
    role: "Founder & Developer",
    company: "Ateelabo AI",
    description:
      "Building an AI-powered application that helps users explore ideas, solve problems, and create solutions through an intelligent conversational interface.",
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    icon: BrainCircuit,
  },
  {
    number: "04",
    period: "NEW PRODUCT — IN DEVELOPMENT",
    role: "Product Creator",
    company: "AI Trading Guardian (ATG)",
    description:
      "Developing an AI-powered trading intelligence platform featuring advanced Smart Money Concepts market analysis, forex intelligence, and news and social monitoring.",
    technologies: [
      "Artificial Intelligence",
      "Forex",
      "Smart Money Concepts",
      "Market Analysis",
      "Fintech",
    ],
    icon: BrainCircuit,
  },
  {
    number: "05",
    period: "CONTINUOUS LEARNING",
    role: "Developer & Learner",
    company: "Personal Growth",
    description:
      "Continuously improving programming skills through practical projects, experimentation, problem-solving, and exploring emerging technologies.",
    technologies: ["Frontend Development", "React", "AI", "Web Development"],
    icon: GraduationCap,
  },
];

function Experience() {
  const [showAll, setShowAll] = useState(false);

  const visibleExperiences = showAll
    ? experiences
    : experiences.slice(0, 1);

  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY JOURNEY</span>
          <h2>
            Experience & <span>Growth.</span>
          </h2>
          <p>
            My journey as a developer, from building personal projects
            to leading development and creating technology products.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {visibleExperiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-card"
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="experience-number">{item.number}</div>

                <div className="experience-icon">
                  <Icon size={23} />
                </div>

                <div className="experience-details">
                  <span className="experience-period">{item.period}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>

                  <div className="experience-tech">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="experience-arrow">
                  <Icon size={20} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {experiences.length > 1 && (
          <div className="experience-toggle-wrapper">
            <button
              className="experience-toggle"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "View More"}
              {showAll ? (
                <ArrowUp size={17} />
              ) : (
                <ArrowDown size={17} />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Experience;
