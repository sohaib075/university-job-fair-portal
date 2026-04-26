import React from 'react';
import { Briefcase, UserPlus, MessageSquare, Home } from 'lucide-react';
import './Navbar.css';

/**
 * Navbar Component
 * Purpose: Provides global navigation across the application.
 * Highlights UX improvements: Clear active states, distinct icons, accessible layout.
 * Props used:
 * - activePage (string): The currently active page id.
 * - setActivePage (function): State setter to change the active page.
 */
const Navbar = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: 'dashboard', label: 'Job Dashboard', icon: Home },
    { id: 'register', label: 'Student Registration', icon: UserPlus },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  ];

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand" onClick={() => setActivePage('dashboard')}>
        <Briefcase className="brand-icon" size={28} />
        <span>NUCES Job Fair</span>
      </div>
      
      <div className="navbar-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              className={`nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <Icon size={18} />
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
