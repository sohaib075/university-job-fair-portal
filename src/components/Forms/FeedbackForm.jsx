import React, { useState } from 'react';
import { MessageSquare, ThumbsUp } from 'lucide-react';
import './FormStyles.css';

/**
 * FeedbackForm Component (Form 2)
 * Purpose: Allows students/companies to submit feedback about the Job Fair.
 * Highlights: Controlled components, native event handling, clear empty states.
 */
const FeedbackForm = () => {
  const [feedback, setFeedback] = useState({
    rating: '5',
    comments: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  // Controlled component handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback.comments.trim()) {
      alert("Please enter some comments before submitting.");
      return;
    }
    
    console.log('Feedback Submitted:', feedback);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success glass-panel text-center fade-in">
        <ThumbsUp size={64} className="success-icon" />
        <h2>Feedback Received!</h2>
        <p>Thank you for helping us improve the Job Fair experience.</p>
        <button className="btn btn-secondary mt-4" onClick={() => {
          setSubmitted(false);
          setFeedback({ rating: '5', comments: '' });
        }}>
          Submit Another Response
        </button>
      </div>
    );
  }

  return (
    <div className="form-container glass-panel fade-in">
      <div className="form-header">
        <h2>Job Fair Feedback</h2>
        <p>Your opinion matters! Let us know how we did.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="rating" className="form-label">Overall Rating (1-5)</label>
          <select
            id="rating"
            name="rating"
            className="form-select"
            value={feedback.rating}
            onChange={handleChange}
          >
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Good</option>
            <option value="3">3 - Average</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Terrible</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="comments" className="form-label">Additional Comments</label>
          <textarea
            id="comments"
            name="comments"
            className="form-textarea"
            rows="5"
            value={feedback.comments}
            onChange={handleChange}
            placeholder="Tell us what you liked or what could be improved..."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary submit-btn">
          <MessageSquare size={18} />
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
