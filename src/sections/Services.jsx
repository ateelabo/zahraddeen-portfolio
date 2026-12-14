
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  MonitorSmartphone,
  Gauge,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building modern, responsive, and functional websites using HTML, CSS, JavaScript, and React.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Website Design",
    description:
      "Creating clean, attractive, and user-friendly website interfaces that make a lasting impression.",
    icon: Palette,
  },
  {
    number: "03",
    title: "React Development",
    description:
      "Developing interactive web applications with reusable components and modern React practices.",
    icon: MonitorSmartphone,
  },
  {
    number: "04",
    title: "Website Optimization",
    description:
      "Improving website responsiveness, usability, and frontend performance across different devices.",
    icon: Gauge,
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <span>WHAT I OFFER</span>
        <h2>My <span>Services</span></h2>
        <p>
          I help turn ideas into engaging digital experiences
          through thoughtful design and frontend development.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="service-card-top">
                <div className="service-icon">
                  <Icon size={28} />
                </div>
                <span>{service.number}</span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-bottom">
                <span>Explore Service</span>
                <ArrowUpRight size={18} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
