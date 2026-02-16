
import React from 'react';

const Home: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-24 lg:pt-32">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-xl space-y-10 text-center lg:text-left">
            <div className="space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#1a1a1a] leading-[1.1]">
                Connect Through the <span className="italic">Lost Art</span> of Postcards
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed font-light">
                Exchange physical mail with people around the globe. Rediscover the magic of a handwritten note and a distant stamp.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <button 
                onClick={onGetStarted}
                className="bg-[#4a5d4e] text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase shadow-md hover:bg-[#3d4d40] transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                Send Your First Card
              </button>
              <button className="text-[#4a5d4e] border-b-2 border-[#4a5d4e] px-2 py-1 text-sm font-bold tracking-widest uppercase hover:text-[#c96e58] hover:border-[#c96e58] transition-all">
                How It Works
              </button>
            </div>
          </div>

          <div className="relative w-full max-w-lg aspect-square lg:aspect-auto h-auto flex items-center justify-center">
            {/* Floating Postcard Mockups */}
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-64 h-40 bg-white shadow-2xl rounded-sm transform -rotate-6 -translate-x-12 -translate-y-8 overflow-hidden border-4 border-white">
                <img src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale-[0.2]" alt="Card 1" />
              </div>
              <div className="absolute w-64 h-40 bg-white shadow-2xl rounded-sm transform rotate-12 translate-x-16 translate-y-4 overflow-hidden border-4 border-white z-10">
                <img src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="Card 2" />
              </div>
              <div className="absolute w-64 h-40 bg-white shadow-xl rounded-sm transform rotate-3 -translate-y-24 translate-x-4 overflow-hidden border-4 border-white opacity-40 blur-[1px]">
                <img src="https://images.unsplash.com/photo-1520641328485-eec80d17f7b7?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="Card 3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Simple Steps Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-y border-gray-50">
        <div className="text-center space-y-4 mb-20">
          <span className="text-[11px] font-bold text-[#c96e58] uppercase tracking-[0.3em]">The Process</span>
          <h2 className="font-serif text-4xl text-[#1a1a1a]">Three Simple Steps</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 text-center">
          {[
            {
              title: 'Sign Up',
              desc: 'Create your profile, set your interests, and tell us where you are in the world.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )
            },
            {
              title: 'Write & Stamp',
              desc: 'Request an address, handwrite a warm message, and drop it in your local post box.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              )
            },
            {
              title: 'Wait for Magic',
              desc: 'For every card you send, you\'ll receive one back from a random pal elsewhere.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              )
            }
          ].map((step, idx) => (
            <div key={idx} className="space-y-6">
              <div className="w-14 h-14 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto transition-colors hover:bg-[#4a5d4e] hover:text-white">
                {step.icon}
              </div>
              <h3 className="font-serif text-2xl text-[#1a1a1a]">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Arrivals (Gallery Preview) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-serif text-4xl text-[#1a1a1a]">Recent Arrivals</h2>
          <p className="text-gray-400 text-sm font-light">Glimpses into stories traveling across borders.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { from: 'Japan', to: 'USA', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop', likes: 12, dist: '9,500km', days: 14 },
            { from: 'UK', to: 'Spain', img: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=600&auto=format&fit=crop', likes: 8, dist: '1,200km', days: 5 },
            { from: 'France', to: 'Australia', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop', likes: 24, dist: '16,000km', days: 21 },
          ].map((item, idx) => (
            <div key={idx} className="group bg-white rounded-sm overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Postcard" />
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-xs text-[#c96e58] shadow-sm hover:bg-[#c96e58] hover:text-white transition-colors cursor-pointer">
                  ❤️
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#4a5d4e] uppercase tracking-widest">{item.from}</span>
                    <span className="text-gray-300">→</span>
                    <span className="text-xs font-bold text-[#4a5d4e] uppercase tracking-widest">{item.to}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.likes} Likes</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium border-t border-gray-50 pt-4">
                  <span>{item.dist} travelled</span>
                  <span>{item.days} days in post</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="text-[12px] font-bold text-[#4a5d4e] uppercase tracking-widest border-b border-[#4a5d4e] pb-1 hover:text-[#c96e58] hover:border-[#c96e58] transition-all">
            Enter the Gallery
          </button>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="bg-gray-50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="font-serif text-4xl text-[#1a1a1a]">Why Join Our Community?</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
            {[
              { title: 'Global Community', desc: 'Reach pals in over 190 countries and islands.', icon: '🌍' },
              { title: 'Privacy Protected', desc: 'Your address is only shared with your direct match.', icon: '🛡️' },
              { title: 'Meaningful Connections', desc: 'Build lasting friendships through tactile art.', icon: '💌' },
              { title: 'Collect & Share', desc: 'Build a digital wall of your physical treasures.', icon: '🏛️' }
            ].map((feature, idx) => (
              <div key={idx} className="space-y-4">
                <div className="text-2xl">{feature.icon}</div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#1a1a1a]">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Story (KEEPING THIS SECTION AS REQUESTED) */}
      <section className="max-w-4xl mx-auto px-4 text-center py-20">
        <div className="font-serif text-3xl italic text-[#4a5d4e] mb-6">
          "I received a postcard from a small village in Iceland today. It felt like holding a piece of someone else's quiet morning in my hands."
        </div>
        <div className="font-bold text-[#c96e58]">— Thomas, Denmark</div>
      </section>
    </div>
  );
};

export default Home;
