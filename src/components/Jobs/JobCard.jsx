import React from 'react';
import { MapPin, Briefcase, Building2 } from 'lucide-react';
import './JobCard.css';

/**
 * JobCard Component
 * Purpose: Renders information for a single job listing in a visually pleasing card.
 * Props used:
 * - job (object): The job data object (title, company, location, type, description).
 */
const JobCard = ({ job }) => {
  return (
    <div className="job-card glass-panel">
      <div className="job-card-header">
        <h3 className="job-title">{job.title}</h3>
        <span className={`job-type type-${job.type.toLowerCase().replace(' ', '-')}`}>
          {job.type}
        </span>
      </div>
      
      <div className="job-meta">
        <span className="meta-item">
          <Building2 size={16} />
          {job.company}
        </span>
        <span className="meta-item">
          <MapPin size={16} />
          {job.location}
        </span>
      </div>
      
      <p className="job-description">{job.description}</p>
      
      <div className="job-card-footer">
        <button className="btn btn-secondary apply-btn" onClick={() => alert(`Applying for ${job.title} at ${job.company}`)}>
          Quick Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;
