
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'send', label: 'Send' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'dashboard', label: 'My Desk' },
    { id: 'about', label: 'Our Mission' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1a1a1a]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="cursor-pointer group" 
            onClick={() => setActiveTab('home')}
          >
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#4a5d4e] group-hover:text-[#c96e58] transition-colors">
              Postmark Pals
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-[13px] uppercase tracking-widest font-semibold transition-colors hover:text-[#c96e58] ${
                  activeTab === item.id ? 'text-[#c96e58]' : 'text-gray-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-[13px] font-bold text-gray-400 hover:text-[#4a5d4e]">Sign In</button>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <button className="text-[13px] font-bold text-[#4a5d4e] hover:text-[#c96e58]">Join Now</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-[1px] w-full bg-gray-100"></div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h2 className="font-serif text-3xl text-[#4a5d4e]">Slow mail for a fast world.</h2>
            <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
              Discover the tactile joy of receiving something physical in your mailbox from a stranger across the globe.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Company</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><button onClick={() => setActiveTab('about')} className="hover:text-[#c96e58]">Our Mission</button></li>
              <li><button className="hover:text-[#c96e58]">Terms & Privacy</button></li>
              <li><button className="hover:text-[#c96e58]">Contact</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Community</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><button onClick={() => setActiveTab('faq')} className="hover:text-[#c96e58]">FAQ</button></li>
              <li><button className="hover:text-[#c96e58]">Member Stories</button></li>
              <li><button className="hover:text-[#c96e58]">Safety Guidelines</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-gray-50 text-center text-[11px] text-gray-400 uppercase tracking-widest">
          © 2024 Postmark Pals. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
