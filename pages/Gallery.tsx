
import React, { useState } from 'react';
import { MOCK_GALLERY } from '../constants';
import PostcardItem from '../components/PostcardItem';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Nature', 'Cities', 'Vintage', 'Art', 'Holiday'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h1 className="font-serif text-5xl text-[#4a5d4e] mb-4">The Gallery</h1>
          <p className="text-gray-600 max-w-lg">A wall of digital memories from postcards flying across the globe. Click to flip and read the messages.</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                filter === cat ? 'bg-[#c96e58] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {MOCK_GALLERY.concat(MOCK_GALLERY).map((pc, idx) => (
          <div key={`${pc.id}-${idx}`} className="animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
            <PostcardItem postcard={pc} />
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="px-8 py-3 bg-[#4a5d4e] text-white rounded-md font-medium hover:brightness-110 transition">
          Load More Memories
        </button>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
