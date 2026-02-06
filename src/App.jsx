import { useState } from 'react';
import './App.css';
import ContextDemo from './components/ContextDemo';
import ClosuresDemo from './components/ClosuresDemo';
import OOPDemo from './components/OOPDemo';
import AsyncDemo from './components/AsyncDemo';

function App() {
  const [activeTab, setActiveTab] = useState('context');

  const tabs = [
    { id: 'context', label: 'Function Magic', icon: '🎯' },
    { id: 'closures', label: 'Secret Vaults', icon: '🔒' },
    { id: 'oop', label: 'Building Objects', icon: '🏗️' },
    { id: 'async', label: 'Time Travel', icon: '⚡' }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">
            <span className="title-icon">🚀</span>
            Let's Master JavaScript Together!
          </h1>
          <p className="subtitle">Learn by doing - Click, explore, and watch the magic happen ✨</p>
        </div>
      </header>

      <nav className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="main-content">
        {activeTab === 'context' && <ContextDemo />}
        {activeTab === 'closures' && <ClosuresDemo />}
        {activeTab === 'oop' && <OOPDemo />}
        {activeTab === 'async' && <AsyncDemo />}
      </main>

      <footer className="footer">
        <p>Made with 💜 to help you ace JavaScript • Keep experimenting and learning!</p>
      </footer>
    </div>
  );
}

export default App;
