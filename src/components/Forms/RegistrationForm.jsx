import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import './FormStyles.css';

/**
 * RegistrationForm Component (Form 1)
 * Purpose: Allows students to register for the job fair.
 * Highlights: Controlled inputs, validation, event handling, dynamic UI updates.
 */
const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    major: '',
    graduationYear: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Event handler for input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validation logic
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.major.trim()) newErrors.major = 'Major is required';
    if (!formData.graduationYear.trim()) newErrors.graduationYear = 'Graduation year is required';
    return newErrors;
  };

  // Event handler for form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload (Core React concept)
    
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Process submission (mock API call)
    console.log('Registration Submitted:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success glass-panel text-center fade-in">
        <CheckCircle size={64} className="success-icon" />
        <h2>Registration Successful!</h2>
        <p>Thank you, {formData.name}. We look forward to seeing you at the fair!</p>
        <button className="btn btn-primary mt-4" onClick={() => setSubmitted(false)}>
          Register Another Student
        </button>
      </div>
    );
  }

  return (
    <div className="form-container glass-panel fade-in">
      <div className="form-header">
        <h2>Student Registration</h2>
        <p>Sign up to participate in the upcoming job fair.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-input ${errors.name ? 'input-error' : ''}`}
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., John Doe"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">University Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'input-error' : ''}`}
            value={formData.email}
            onChange={handleChange}
            placeholder="john@nu.edu.pk"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="major" className="form-label">Major/Degree</label>
          <input
            id="major"
            name="major"
            type="text"
            className={`form-input ${errors.major ? 'input-error' : ''}`}
            value={formData.major}
            onChange={handleChange}
            placeholder="e.g., BS Computer Science"
          />
          {errors.major && <span className="error-text">{errors.major}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="graduationYear" className="form-label">Graduation Year</label>
          <select
            id="graduationYear"
            name="graduationYear"
            className={`form-select ${errors.graduationYear ? 'input-error' : ''}`}
            value={formData.graduationYear}
            onChange={handleChange}
          >
            <option value="">Select Year</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
          </select>
          {errors.graduationYear && <span className="error-text">{errors.graduationYear}</span>}
        </div>

        <button type="submit" className="btn btn-primary submit-btn">
          <Send size={18} />
          Complete Registration
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
