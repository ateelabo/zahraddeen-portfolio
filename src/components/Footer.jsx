
import { ArrowUp, ArrowUpRight, GitBranch, User, Mail } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              ZAHRADDEEN<span>.</span>
            </a>

            <p>
              Building modern digital experiences through creativity,
              technology, and intelligent solutions.
            </p>

            <span className="footer-role">
              SOFTWARE DEVELOPER <span>·</span> PROBLEM SOLVER
            </span>
          </div>

          <div className="footer-navigation">
            <h3>Explore</h3>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <p>
              Have an idea or project in mind? Let's create something
              meaningful together.
            </p>

            <a href="#contact" className="footer-contact-link">
              Get in touch <ArrowUpRight size={16} />
            </a>

            <div className="footer-socials">
              <a
                href="https://github.com/ateelabo"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitBranch size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/zahraddeensanee/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <User size={18} />
              </a>

              <a href="mailto:zahraddeensanee18@gmail.com" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Zahraddeen Sanee. All rights reserved.
          </p>

          <span>
            Designed & Built with <span className="footer-heart">♥</span>
          </span>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
