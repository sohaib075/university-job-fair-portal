import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import JobList from './JobList';
import './JobDashboard.css';

// Mock Data representing Job Listings (solves Stale Data UI requirement)
const MOCK_JOBS = [
  {
    id: 1,
    title: 'Frontend React Developer',
    company: 'TechNova Solutions',
    location: 'Remote',
    type: 'Full-Time',
    category: 'Engineering',
    description: 'Looking for an experienced React developer to build scalable UI components.',
  },
  {
    id: 2,
    title: 'UX/UI Designer Intern',
    company: 'Creative Studio X',
    location: 'Lahore, PK',
    type: 'Internship',
    category: 'Design',
    description: 'Assist in designing wireframes and prototypes for mobile applications.',
  },
  {
    id: 3,
    title: 'Data Analyst',
    company: 'DataCorp',
    location: 'Islamabad, PK',
    type: 'Full-Time',
    category: 'Data Science',
    description: 'Analyze complex datasets to provide actionable business insights.',
  },
  {
    id: 4,
    title: 'Backend Node.js Engineer',
    company: 'CloudSync',
    location: 'Karachi, PK',
    type: 'Contract',
    category: 'Engineering',
    description: 'Design and implement RESTful APIs using Node.js and Express.',
  },
  {
    id: 5,
    title: 'Marketing Specialist',
    company: 'BrandBoost',
    location: 'Faisalabad, PK',
    type: 'Part-Time',
    category: 'Marketing',
    description: 'Drive social media campaigns and engage with digital audiences.',
  }
];

const CATEGORIES = ['All', 'Engineering', 'Design', 'Data Science', 'Marketing'];

/**
 * JobDashboard Component
 * Purpose: Container for job listings and controls. Manages state for search and filtering.
 * Highlights: Implements dynamic data features (Real-time Search & Category Filtering).
 */
const JobDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [liveVisitors, setLiveVisitors] = useState(124);

  // Simulation of Live Updates (Dynamic Feature 3)
  React.useEffect(() => {
    const interval = setInterval(() => {
      setLiveVisitors(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Derived state: Filter jobs based on search term AND category (Dynamic Features)
  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="job-dashboard fade-in">
      <div className="dashboard-header text-center mb-4">
        <div className="live-status mb-4" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(74, 222, 128, 0.1)', color: '#4ade80', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
          <span style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 8px #4ade80', animation: 'pulse 1.5s infinite' }}></span>
          {liveVisitors} Students Active Now
        </div>
        <h1>Available Opportunities</h1>
        <p>Find your next big step. Filter by category or search directly.</p>
      </div>

      {/* Constraints & Filtering UI */}
      <div className="job-controls glass-panel">
        <div className="search-bar">
          <Search size={20} className="control-icon" />
          <input
            type="text"
            placeholder="Search by title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input search-input"
          />
        </div>

        <div className="category-filter">
          <Filter size={20} className="control-icon" />
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-select"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Render the list of jobs passed as props */}
      <JobList jobs={filteredJobs} />
    </div>
  );
};

export default JobDashboard;
