import React from 'react';
import './LandingPage.css';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToAiAgent: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToLogin, onNavigateToAiAgent }) => {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <span className="logo-emoji">⚖️</span>
            </div>
            <span className="logo-text">LegalEase AI</span>
          </div>
          <nav className="navigation">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <button className="login-signup-btn" onClick={onNavigateToLogin}>
              Login / Sign Up
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🚀 Powered by Ware wizards</span>
            </div>
            <h1 className="hero-title">
              Turn Complex Legal Documents Into
              <br />
              <span className="hero-title-highlight">Clear Guidance</span>
            </h1>
            <p className="hero-description">
              Stop struggling with confusing legal jargon. Our AI-powered platform instantly translates rental agreements, loan contracts, and terms of service into plain English, helping students and professionals make informed decisions.
            </p>
            <button className="hero-cta-button" onClick={onNavigateToAiAgent}>
              Analyze Document Free
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="features-header">
            <h2 className="features-title">Everything You Need to Understand Legal Documents</h2>
            <p className="features-subtitle">
              Comprehensive AI-powered analysis designed specifically for students, professionals, and anyone dealing with complex legal language.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3 className="feature-title">Document Analysis</h3>
              <p className="feature-description">
                Upload PDFs, images, or paste text. Our AI scans every clause and identifies what matters most to you.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚠️</div>
              <h3 className="feature-title">Risk Detection</h3>
              <p className="feature-description">
                Automatically highlights unfavorable terms, hidden fees, and potential legal pitfalls before you sign.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h3 className="feature-title">Plain English Translation</h3>
              <p className="feature-description">
                Complex legal jargon converted into clear, simple language that anyone can understand.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Privacy First</h3>
              <p className="feature-description">
                Your documents are processed securely and never stored. Complete privacy and confidentiality guaranteed.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3 className="feature-title">Smart Recommendations</h3>
              <p className="feature-description">
                Get specific advice on what to negotiate, what to avoid, and what questions to ask.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Mobile Friendly</h3>
              <p className="feature-description">
                Access from anywhere on any device. Perfect for busy students and professionals on the go.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="container">
          <div className="how-it-works-header">
            <h2 className="how-it-works-title">How LegalEase AI Works</h2>
            <p className="how-it-works-subtitle">
              Three simple steps to transform any legal document into clear, actionable insights
            </p>
          </div>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">Upload Your Document</h3>
                <p className="step-description">
                  Drag and drop any legal document - rental agreements, loan contracts, terms of service, or employment contracts.
                </p>
              </div>
            </div>
            
            <div className="step-connector"></div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">AI Analysis in Seconds</h3>
                <p className="step-description">
                  Our advanced AI powered by Google Cloud analyzes complex legal language and identifies key terms, risks, and obligations.
                </p>
              </div>
            </div>
            
            <div className="step-connector"></div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">Get Clear Explanations</h3>
                <p className="step-description">
                  Receive plain-English summaries, risk assessments, and actionable insights you can understand and act upon.
                </p>
              </div>
            </div>
          </div>
          
          <div className="example-analysis">
            <h3 className="example-title">Real Example: Rental Agreement Analysis</h3>
            <div className="analysis-items">
              <div className="analysis-item risk">
                <div className="analysis-icon">!</div>
                <div className="analysis-content">
                  <strong>Risk Detected:</strong> Clause 12.3 allows landlord to increase rent by up to 15% with only 30 days notice, which exceeds local rent control limits.
                </div>
              </div>
              
              <div className="analysis-item unclear">
                <div className="analysis-icon">?</div>
                <div className="analysis-content">
                  <strong>Unclear Term:</strong> Normal wear and tear is not clearly defined. Request specific examples to avoid security deposit disputes.
                </div>
              </div>
              
              <div className="analysis-item good">
                <div className="analysis-icon">✓</div>
                <div className="analysis-content">
                  <strong>Good News:</strong> Security deposit is held in an interest-bearing escrow account as required by state law.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Situations Section */}
      <section className="student-situations-section">
        <div className="container">
          <div className="student-situations-header">
            <h2 className="student-situations-title">Perfect for Every Student Situation</h2>
            <p className="student-situations-subtitle">
              From dorm contracts to internship agreements, we have got you covered
            </p>
          </div>
          
          <div className="situations-grid">
            <div className="situation-card">
              <div className="situation-icon">🏠</div>
              <h3 className="situation-title">Housing & Rentals</h3>
              <p className="situation-description">
                Apartment leases, dorm contracts, subletting agreements. Understand your rights, responsibilities, and what you are really paying for.
              </p>
              <div className="situation-features">
                ✓ Security deposit terms ✓ Rent increase policies ✓ Maintenance responsibilities
              </div>
            </div>
            
            <div className="situation-card">
              <div className="situation-icon">💰</div>
              <h3 className="situation-title">Student Loans & Finance</h3>
              <p className="situation-description">
                Federal loans, private loans, credit card agreements. Know your interest rates, repayment terms, and forgiveness options.
              </p>
              <div className="situation-features">
                ✓ Interest rate changes ✓ Deferment options ✓ Early payment penalties
              </div>
            </div>
            
            <div className="situation-card">
              <div className="situation-icon">💼</div>
              <h3 className="situation-title">Internships & Jobs</h3>
              <p className="situation-description">
                Employment contracts, internship agreements, NDAs. Understand compensation, intellectual property, and non-compete clauses.
              </p>
              <div className="situation-features">
                ✓ Compensation structure ✓ IP ownership ✓ Non-compete restrictions
              </div>
            </div>
            
            <div className="situation-card">
              <div className="situation-icon">📱</div>
              <h3 className="situation-title">Digital Services</h3>
              <p className="situation-description">
                Terms of service, privacy policies, software licenses. Know how your data is used and what rights you are giving up.
              </p>
              <div className="situation-features">
                ✓ Data collection ✓ Account termination ✓ Liability limitations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">maintained and developed by WARE WIZRARDS</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

