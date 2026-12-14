
import { motion } from "framer-motion";
import {
  Mail,
  GitBranch,
  User,
  MessageCircle,
  ArrowUpRight,
  Send,
} from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    detail: "Let's discuss your project",
    link: "mailto:zahraddeensanee18@gmail.com",
  },
  {
    icon: GitBranch,
    title: "GitHub",
    detail: "Explore my code and projects",
    link: "https://github.com/ateelabo",
  },
  {
    icon: User,
    title: "LinkedIn",
    detail: "Connect professionally",
    link: "https://www.linkedin.com/in/zahraddeensanee/",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "Let's have a conversation",
    link: "https://wa.me/+2347086231023",
  },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2>
            Let's Build Something <span>Great Together.</span>
          </h2>
          <p>
            Have a project, an opportunity, or an idea? I'd love to hear
            from you. Let's turn your vision into reality.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-message"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="contact-small-label">OPEN TO OPPORTUNITIES</span>
            <h3>Let's work together.</h3>
            <p>
              I'm available for freelance projects, collaborations,
              and exciting opportunities in frontend development.
            </p>

            <a
              href="mailto:zahraddeensanee18@gmail.com"
              className="contact-main-button"
            >
              Send me an email <Send size={17} />
            </a>
          </motion.div>

          <div className="contact-links">
            {contactLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="contact-link-icon">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>

                  <ArrowUpRight size={18} className="contact-arrow" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
