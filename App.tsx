
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Dashboard from './pages/Dashboard';
import SendPostcard from './pages/SendPostcard';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  // Handle Hash Routing manually for simplicity in this environment
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '') || 'home';
      setActiveTab(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: string) => {
    window.location.hash = `#/${tab}`;
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onGetStarted={() => navigateTo('send')} />;
      case 'gallery':
        return <Gallery />;
      case 'dashboard':
        return <Dashboard />;
      case 'send':
        return <SendPostcard />;
      case 'about':
        return (
          <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-8">
            <h1 className="font-serif text-5xl text-[#4a5d4e]">Our Mission</h1>
            <p className="text-xl text-gray-600 leading-relaxed italic">
              "To slow down the digital world and rediscover the simple, tactile joy of a handwritten note crossing oceans."
            </p>
            <div className="h-px bg-gray-200 w-24 mx-auto"></div>
            <p className="text-gray-500 max-w-xl mx-auto">
              In an age of instant gratification, we celebrate the wait. The anticipation of checking the mailbox. 
              The unique handwriting of a stranger. The smell of paper and the stories hidden in postage stamps.
            </p>
            <button 
              onClick={() => navigateTo('home')}
              className="text-[#c96e58] font-bold hover:underline"
            >
              Back to Home
            </button>
          </div>
        );
      default:
        return <Home onGetStarted={() => navigateTo('send')} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={navigateTo}>
      {renderContent()}
    </Layout>
  );
};

export default App;
