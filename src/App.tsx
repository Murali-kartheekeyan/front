import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import AiAgent from './components/aiagent';
import './App.css';

type PageType = 'landing' | 'login' | 'aiagent';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');

  const handleNavigateToLogin = () => setCurrentPage('login');
  const handleNavigateToLanding = () => setCurrentPage('landing');
  const handleNavigateToAiAgent = () => setCurrentPage('aiagent');

  return (
    <div className="app">
      {currentPage === 'landing' && (
        <LandingPage 
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToAiAgent={handleNavigateToAiAgent} 
        />
      )}
      {currentPage === 'login' && (
        <LoginPage
          onNavigateToLanding={handleNavigateToLanding}
          onLoginSuccess={handleNavigateToAiAgent}
        />
      )}
      {currentPage === 'aiagent' && (
        <AiAgent onNavigateToLanding={handleNavigateToLanding} />
      )}
    </div>
  );
};

export default App;

