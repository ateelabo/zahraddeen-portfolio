
import { motion } from "framer-motion";
import { MessageSquareQuote, ShieldCheck, Star } from "lucide-react";

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">KIND WORDS</span>
          <h2>
            What People <span>Say.</span>
          </h2>
          <p>
            Honest feedback and experiences from people I've worked
            with and those who have experienced my projects.
          </p>
        </motion.div>

        <motion.div
          className="testimonial-empty-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="testimonial-quote-icon">
            <MessageSquareQuote size={27} />
          </div>

          <div className="testimonial-stars" aria-label="No ratings yet">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={17} />
            ))}
          </div>

          <h3>Real experiences. Genuine voices.</h3>

          <p>
            I'm building this space to showcase honest feedback
            from clients, teammates, collaborators, and users
            who have experienced my work.
          </p>

          <div className="testimonial-coming-soon">
            <ShieldCheck size={16} />
            <span>Genuine testimonials coming soon</span>
          </div>

          <span className="testimonial-note">
            No invented reviews. Every testimonial will be shared
            with permission.
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
