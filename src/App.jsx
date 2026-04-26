import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import JobDashboard from './components/Jobs/JobDashboard';
import RegistrationForm from './components/Forms/RegistrationForm';
import FeedbackForm from './components/Forms/FeedbackForm';

/**
 * App Component (Root)
 * Purpose: Manages the global state representing the current page route.
 * Renders the correct child component based on navigation state.
 */
function App() {
  const [activePage, setActivePage] = useState('dashboard');

  // Simple routing mechanism based on component state
  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <JobDashboard />;
      case 'register':
        return <RegistrationForm />;
      case 'feedback':
        return <FeedbackForm />;
      default:
        return <JobDashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* 
        Data Flow (Props): 
        Passing state and state-setter down to Navbar 
        so it can read active state and trigger view updates.
      */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="content-area">
        {renderContent()}
      </main>

      <footer className="app-footer text-center mt-4" style={{ padding: '2rem 0', opacity: 0.6, fontSize: '0.9rem' }}>
        <p>&copy; 2026 NUCES Faisalabad-Chiniot Campus. Designed for Future Leaders.</p>
      </footer>
    </div>
  );
}

export default App;
