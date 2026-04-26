import React from 'react';
import JobCard from './JobCard';
import './JobList.css';

/**
 * JobList Component
 * Purpose: Iterates over the array of filtered jobs and renders them in a grid.
 * Displays an empty state message if no jobs match filters.
 * Props used:
 * - jobs (array): The filtered list of jobs to display.
 */
const JobList = ({ jobs }) => {
  if (jobs.length === 0) {
    return (
      <div className="empty-state glass-panel text-center">
        <h3>No jobs found!</h3>
        <p>Try adjusting your search or category filters to find more opportunities.</p>
      </div>
    );
  }

  return (
    <div className="job-list-grid">
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobList;
