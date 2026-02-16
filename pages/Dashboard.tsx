
import React from 'react';
import { MOCK_USER, MOCK_GALLERY } from '../constants';
import PostcardItem from '../components/PostcardItem';
import { PostcardStatus } from '../types';

const Dashboard: React.FC = () => {
  const travelingCards = MOCK_GALLERY.filter(pc => pc.status === PostcardStatus.TRAVELING);
  const registeredCards = MOCK_GALLERY.filter(pc => pc.status === PostcardStatus.REGISTERED);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Profile Header */}
      <div className="bg-white border border-[#e5e0d5] rounded-lg overflow-hidden shadow-sm mb-12">
        <div className="h-32 bg-[#4a5d4e] relative">
          <div className="absolute -bottom-12 left-8 w-24 h-24 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg">
            <img src={`https://picsum.photos/seed/${MOCK_USER.id}/100/100`} alt="Avatar" />
          </div>
        </div>
        <div className="pt-16 pb-8 px-8 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex-grow">
            <h1 className="text-3xl font-serif font-bold text-[#4a5d4e]">{MOCK_USER.username}</h1>
            <p className="text-gray-500 font-medium mb-4">{MOCK_USER.country}</p>
            <p className="text-gray-600 max-w-xl leading-relaxed">{MOCK_USER.bio}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {MOCK_USER.interests.map(interest => (
                <span key={interest} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                  {interest}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 w-full md:w-auto text-center border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-10">
            <div>
              <div className="text-2xl font-serif font-bold text-[#c96e58]">{MOCK_USER.postcardsSent}</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest">Sent</div>
            </div>
            <div>
              <div className="text-2xl font-serif font-bold text-[#c96e58]">{MOCK_USER.postcardsReceived}</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest">Received</div>
            </div>
            <div>
              <div className="text-2xl font-serif font-bold text-[#c96e58]">{Math.round(MOCK_USER.distanceTravelled / 1000)}k</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest">km Total</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: List of cards */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#4a5d4e]">Traveling Cards</h2>
              <span className="text-sm text-gray-400">{travelingCards.length} in transit</span>
            </div>
            <div className="space-y-4">
              {travelingCards.length > 0 ? (
                travelingCards.map(pc => (
                  <div key={pc.id} className="p-4 bg-white border border-[#e5e0d5] rounded-md flex items-center justify-between group hover:border-[#c96e58] transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-amber-50 rounded flex items-center justify-center text-xl">🛫</div>
                      <div>
                        <div className="font-bold text-sm">To: {pc.receiverName}</div>
                        <div className="text-xs text-gray-500">{pc.receiverCountry}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-amber-600 uppercase">En Route</div>
                      <div className="text-[10px] text-gray-400">Sent {pc.sentDate}</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 italic py-4">No cards traveling right now. Time to request an address!</p>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#4a5d4e]">Recent Favorites</h2>
              <button className="text-sm text-[#c96e58] font-bold hover:underline">View All Gallery</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {registeredCards.map(pc => (
                <PostcardItem key={pc.id} postcard={pc} />
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Actions & Stats */}
        <div className="space-y-8">
          <div className="p-6 bg-[#4a5d4e] rounded-lg text-white space-y-6 shadow-md">
            <h3 className="font-serif text-xl">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full py-3 bg-[#c96e58] rounded-md text-sm font-bold shadow-sm hover:brightness-110 transition">Send a Postcard</button>
              <button className="w-full py-3 bg-white/10 rounded-md text-sm font-bold hover:bg-white/20 transition">Register Received Card</button>
              <button className="w-full py-3 bg-white/10 rounded-md text-sm font-bold hover:bg-white/20 transition">Postcard Store</button>
            </div>
          </div>

          <div className="p-6 bg-white border border-[#e5e0d5] rounded-lg space-y-4">
            <h3 className="font-serif text-xl text-[#4a5d4e]">Community Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-gray-50">
                <span className="text-sm text-gray-500">Global Rank</span>
                <span className="font-bold text-[#c96e58]">#1,245</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-50">
                <span className="text-sm text-gray-500">Active Countries</span>
                <span className="font-bold text-[#c96e58]">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Badges</span>
                <div className="flex gap-1">
                  <span title="Early Adopter">🏷️</span>
                  <span title="10+ Sent">📮</span>
                  <span title="International">🌍</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
