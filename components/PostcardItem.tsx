
import React, { useState } from 'react';
import { Postcard, PostcardStatus } from '../types';

interface PostcardItemProps {
  postcard: Postcard;
}

const PostcardItem: React.FC<PostcardItemProps> = ({ postcard }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full aspect-[3/2] cursor-pointer group perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front: Image */}
        <div className="absolute inset-0 backface-hidden shadow-lg rounded-sm overflow-hidden border-4 border-white">
          <img 
            src={postcard.imageUrl} 
            alt={`Postcard from ${postcard.senderCountry}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
            {postcard.senderCountry} &rarr; {postcard.receiverCountry}
          </div>
          {postcard.status === PostcardStatus.TRAVELING && (
            <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
              Traveling...
            </div>
          )}
        </div>

        {/* Back: Message & Address Section */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#fefcf8] paper-texture shadow-lg rounded-sm border-2 border-[#e5e0d5] flex p-4">
          {/* Left: Message */}
          <div className="w-1/2 border-r border-dotted border-gray-400 pr-4 flex flex-col justify-between">
            <p className="font-handwritten text-sm leading-relaxed text-gray-700 italic">
              {postcard.message || "A beautiful message is traveling through the post..."}
            </p>
            <div className="text-[10px] text-gray-400 mt-2">
              Sent {postcard.sentDate}
            </div>
          </div>

          {/* Right: Stamp & Address */}
          <div className="w-1/2 pl-4 flex flex-col relative">
            <div className="absolute top-0 right-0 w-12 h-14 border border-dashed border-gray-400 flex items-center justify-center text-[10px] text-gray-400 rotate-3 bg-gray-50">
              STAMP
            </div>
            <div className="mt-16 space-y-3">
              <div className="h-0.5 w-full bg-gray-200"></div>
              <p className="font-serif text-sm font-bold">{postcard.receiverName}</p>
              <div className="h-0.5 w-3/4 bg-gray-200"></div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">{postcard.receiverCountry}</p>
              <div className="h-0.5 w-full bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default PostcardItem;
