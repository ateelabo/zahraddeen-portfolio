
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send, MessageSquare } from "lucide-react";
import { supabase } from "../lib/supabase";

function RateMyWork() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0 || loading) return;

    setLoading(true);
    setError("");

    const { error: submitError } = await supabase
      .from("portfolio_feedback")
      .insert({
        rating,
        feedback: feedback.trim() || null,
      });

    setLoading(false);

    if (submitError) {
      console.error("Feedback submission failed:", submitError);
      setError("Unable to submit feedback. Please try again.");
      return;
    }

    setSubmitted(true);
    setRating(0);
    setFeedback("");
  };

  return (
    <motion.div
      className="rate-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="rate-card-heading">
        <div className="rate-card-icon">
          <MessageSquare size={21} />
        </div>

        <div>
          <span>YOUR OPINION MATTERS</span>
          <h3>Rate My Work</h3>
        </div>
      </div>

      {submitted ? (
        <div className="rate-card-success">
          <Star size={25} />
          <h4>Thank you!</h4>
          <p>Your feedback has been submitted successfully.</p>
        </div>
      ) : (
        <form className="rate-card-form" onSubmit={handleSubmit}>
          <p>How would you rate my portfolio?</p>

          <div className="rate-card-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} out of 5 stars`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
              >
                <Star
                  size={25}
                  fill={(hoverRating || rating) >= star ? "#36d9ff" : "none"}
                  color={(hoverRating || rating) >= star ? "#36d9ff" : "#929db2"}
                />
              </button>
            ))}
          </div>

          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback (optional)..."
            maxLength={1000}
            rows={3}
          />

          {error && <p className="rate-card-error">{error}</p>}

          <button
            type="submit"
            className="rate-card-submit"
            disabled={rating === 0 || loading}
          >
            {loading ? "Submitting..." : "Send Feedback"}
            {!loading && <Send size={15} />}
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default RateMyWork;
