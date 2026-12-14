
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 160) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          ZAHRADDEEN<span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={
                activeSection === link.href.slice(1) ? "active" : ""
              }
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}
          <nav
  id="mobile-navigation"
  className={`nav-links ${menuOpen ? "nav-open" : ""}`}
></nav>
        </nav>

        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          Let's Talk <ArrowUpRight size={17} />
        </a>

        
<button
  className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label={menuOpen ? "Close menu" : "Open menu"}
  aria-expanded={menuOpen}
  aria-controls="mobile-navigation"
>
  <span></span>
  <span></span>
  <span></span>
</button>

      </div>
    </header>
  );
}

export default Navbar;
