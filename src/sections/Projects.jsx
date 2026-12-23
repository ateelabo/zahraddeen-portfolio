
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  Recycle,
  Utensils,
  Camera,
  GraduationCap,
  MessageSquareText,
  ArrowDown,
  ArrowUp,
  BarChart,
} from "lucide-react";

import RateMyWork from "./RateMyWork";

const projects = [
  {
    number: "01",
    title: "Ateelabo AI",
    category: "AI APPLICATION",
    description:
      "An AI-powered assistant designed to help people explore ideas, ask questions, create content, and solve problems.",
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
    icon: Sparkles,
    status: "Completed",
    link: "https://ateelabo-ai-sandy.vercel.app/",
  },
    {
    number: "02",
    title: "AI Trading Guardian",
    category: "AI FINTECH PLATFORM",
    description:
      "An intelligent trading platform designed to help individual and professional traders analyze Forex markets, understand advanced Smart Money Concepts, and monitor financial news and social signals.",
    technologies: [
      "Artificial Intelligence",
      "Forex",
      "Advanced SMC",
      "Market Analysis",
      "Fintech",
    ],
    icon: BarChart,
    status: "In Development",
    link: "",
  },
  {
    number: "03",
    title: "RecycleConnect",
    category: "CAPSTONE PROJECT",
    description:
      "A recycling platform concept connecting people with recycling services through collection and reward features.",
    technologies: ["HTML5", "JavaScript", "Tailwind CSS v4"],
    icon: Recycle,
    status: "Completed",
    link: "https://recycleconnect-five.vercel.app/",
  },
  {
    number: "04",
    title: "JollofJoy Restaurant",
    category: "RESTAURANT WEBSITE",
    description:
      "A restaurant website designed to showcase food, present the brand, and create an engaging customer experience.",
    technologies: ["React", "JavaScript", "CSS"],
    icon: Utensils,
    status: "Completed",
    link: "",
  },
  {
    number: "05",
    title: "Xaures Photography",
    category: "PHOTOGRAPHY WEBSITE",
    description:
      "A creative photography portfolio for presenting photographs and showcasing visual work.",
    technologies: ["React", "JavaScript", "CSS"],
    icon: Camera,
    status: "Completed",
    link: "",
  },
  {
    number: "06",
    title: "School Website",
    category: "EDUCATION WEBSITE",
    description:
      "An educational website designed to present school information, academic services, and useful resources.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: GraduationCap,
    status: "Completed",
    link: "https://mahez-science-schools.netlify.app/",
  },
  {
    number: "07",
    title: "Students Feedback Management System",
    category: "WEB APPLICATION",
    description:
      "A web application for collecting, organizing, and managing student feedback.",
    technologies: ["HTML", "JavaScript", "CSS", "PHP", "MySQL"],
    icon: MessageSquareText,
    status: "Completed",
    link: "",
  },
];

function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, 3);

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <span>MY PORTFOLIO</span>
        <h2>Projects I've <span>Built</span></h2>
        <p>
          A collection of projects that reflect my creativity,
          problem-solving skills, and passion for building
          digital experiences.
        </p>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className="project-card-top">
                <div className="project-icon">
                  <Icon size={27} />
                </div>

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-card-bottom">
                <span
                  className={`project-status ${
                                project.status === "Completed"
              ? "status-completed"
              : "status-progress"
                  }`}
                >
                  {project.status}
                </span>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Preview <ExternalLink size={15} />
                  </a>
                ) : (
                  <span className="project-coming-soon">
                    Preview coming soon
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="projects-toggle">
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All Projects"}

          {showAll ? (
            <ArrowUp size={18} />
          ) : (
            <ArrowDown size={18} />
          )}
        </button>

        <span>
          {showAll
            ? `Showing all ${projects.length} projects`
            : `Showing 3 of ${projects.length} projects`}
        </span>
      </div>

      <div className="projects-rate-wrapper">
        <RateMyWork />
      </div>
    </section>
  );
}

export default Projects;
