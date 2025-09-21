import React, { useState, useRef, useEffect } from 'react';
import './aiagent.css';

// Interface definitions for type safety
interface ChatMessage {
  sender: 'user' | 'ai';
  message: string;
}

interface AnalysisResult {
  summary: string;
  full_text: string;
}

interface AiAgentProps {
  onNavigateToLanding: () => void;
}

const AiAgent: React.FC<AiAgentProps> = ({ onNavigateToLanding }) => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat on new messages
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleFileSelectClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setChatHistory([]);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: AnalysisResult = await response.json();
      setAnalysisResult(data);
      setChatHistory([{ sender: 'ai', message: `Summary of the document:\n\n${data.summary}` }]);

    } catch (e) {
      setError('Failed to analyze the document. Please ensure the backend server is running and the file is valid.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentQuestion.trim() || !analysisResult) return;

    const newQuestion: ChatMessage = { sender: 'user', message: currentQuestion };
    setChatHistory(prev => [...prev, newQuestion]);
    setCurrentQuestion('');
    setIsLoading(true);

    try {
        const response = await fetch('http://localhost:5000/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                question: currentQuestion,
                context: analysisResult.full_text
            }),
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({ error: 'An unknown error occurred.' }));
            throw new Error(errData.error || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const aiResponse: ChatMessage = { sender: 'ai', message: data.answer };
        setChatHistory(prev => [...prev, aiResponse]);

    } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to get an answer. Please try again.');
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setAnalysisResult(null);
    setChatHistory([]);
    setError(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


  return (
    <div className="ai-agent-page">
      <header className="ai-agent-header">
        <div className="header-logo-section">
          <span className="header-logo-emoji">⚖️</span>
          <span className="header-logo-text">LegalEase AI</span>
        </div>
        <nav className="header-nav">
          <button className="header-nav-btn" onClick={handleFileSelectClick}>Try AI Agents</button>
          <button className="header-home-btn" onClick={onNavigateToLanding}>Home</button>
        </nav>
      </header>

      <main className="ai-agent-main">
        {!analysisResult ? (
          <div className="upload-container">
            <h1 className="upload-title">Analyze Your Legal Document</h1>
            <p className="upload-subtitle">Upload a .pdf, .docx, or .txt file to get started.</p>
            <div className="upload-box">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept=".pdf,.docx,.txt"
              />
              <button className="upload-button" onClick={handleFileSelectClick} disabled={isLoading}>
                {isLoading ? 'Analyzing...' : 'Choose File'}
              </button>
            </div>
            {isLoading && <div className="loading-indicator">Processing document, please wait...</div>}
            {error && <div className="error-message">{error}</div>}
          </div>
        ) : (
          <div className="chat-container-wrapper">
            <div className="document-summary">
              <h2 className="summary-title">Document Summary</h2>
              <p className="summary-text">{analysisResult.summary}</p>
              <button className="reset-button" onClick={handleReset}>Analyze Another Document</button>
            </div>
            <div className="chat-interface">
                <div className="chat-messages" ref={chatContainerRef}>
                    {chatHistory.map((chat, index) => (
                        <div key={index} className={`chat-bubble ${chat.sender}`}>
                            <p>{chat.message.split('\n').map((line, i) => <span key={i}>{line}<br/></span>)}</p>
                        </div>
                    ))}
                    {isLoading && chatHistory.length > 0 && chatHistory[chatHistory.length - 1].sender === 'user' && (
                      <div className="typing-indicator">AI is typing...</div>
                    )}
                </div>
                <form className="chat-input-form" onSubmit={handleQuestionSubmit}>
                    <input
                        type="text"
                        className="chat-input"
                        value={currentQuestion}
                        onChange={(e) => setCurrentQuestion(e.target.value)}
                        placeholder="Ask a question about the document..."
                        disabled={isLoading}
                    />
                    <button type="submit" className="chat-submit-btn" disabled={isLoading || !currentQuestion.trim()}>
                        Send
                    </button>
                </form>
                {error && <div className="error-message chat-error">{error}</div>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AiAgent;

