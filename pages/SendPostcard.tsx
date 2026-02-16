
import React, { useState } from 'react';
import { generatePostcardMessage } from '../services/geminiService';

const SendPostcard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [recipient, setRecipient] = useState({
    name: 'Mateo Rossi',
    country: 'Italy',
    interests: ['Classical Music', 'Cooking', 'Mountain Biking'],
    address: 'Via della Conciliazione, 4\n00193 Roma RM\nItaly'
  });

  const handleRequestAddress = () => {
    // In real app, this would hit API
    setStep(2);
  };

  const handleGenerateInspiration = async () => {
    setIsGenerating(true);
    const msg = await generatePostcardMessage(recipient.country, recipient.interests);
    setGeneratedMessage(msg);
    setIsGenerating(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl text-[#4a5d4e] mb-4">Send a Postcard</h1>
        <p className="text-gray-500">Let the algorithm find your next connection.</p>
      </div>

      <div className="bg-white border border-[#e5e0d5] rounded-xl shadow-xl overflow-hidden">
        {step === 1 ? (
          <div className="p-12 text-center space-y-8">
            <div className="w-24 h-24 bg-[#f2efe8] rounded-full flex items-center justify-center text-4xl mx-auto">🎲</div>
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-[#4a5d4e] mb-4">Ready for a Random Act of Mail?</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                By requesting an address, you commit to sending a physical postcard within 5 days. 
                Our community relies on the honesty and excitement of every member!
              </p>
              <button 
                onClick={handleRequestAddress}
                className="w-full py-4 bg-[#c96e58] text-white rounded-md font-bold shadow-lg hover:bg-[#b85a44] transition-all"
              >
                Request a Random Address
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Address Info */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-gray-100 bg-[#fefcf8] paper-texture">
              <div className="mb-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#c96e58]">Your Match</span>
                <h3 className="text-2xl font-serif text-[#4a5d4e]">{recipient.name}</h3>
                <p className="text-gray-500">{recipient.country}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {recipient.interests.map(i => (
                      <span key={i} className="px-2 py-1 bg-white border border-gray-100 rounded text-[10px] text-gray-500">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Mailing Address</h4>
                  <div className="p-4 bg-white border-2 border-dashed border-[#e5e0d5] rounded-md font-serif text-gray-700 leading-relaxed">
                    {recipient.address.split('\n').map((line, i) => <div key={i}>{line}</div>)}
                  </div>
                  <button className="mt-2 text-xs text-[#c96e58] font-bold hover:underline">Copy Address</button>
                </div>
              </div>
            </div>

            {/* Right: AI Inspiration */}
            <div className="p-8 space-y-6 flex flex-col justify-center">
              <div className="bg-[#4a5d4e]/5 p-6 rounded-lg border border-[#4a5d4e]/10">
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#4a5d4e] mb-4">
                  <span className="text-lg">💡</span> Message Inspiration
                </h4>
                
                {generatedMessage ? (
                  <div className="space-y-4">
                    <p className="font-handwritten text-lg leading-relaxed text-gray-700 p-4 bg-white rounded shadow-sm">
                      "{generatedMessage}"
                    </p>
                    <button 
                      onClick={handleGenerateInspiration}
                      disabled={isGenerating}
                      className="text-xs font-bold text-[#c96e58] hover:underline flex items-center gap-1"
                    >
                      {isGenerating ? 'Drafting...' : '✨ Try another variation'}
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm text-gray-500 mb-6 italic">Don't know what to write? Our AI "Pal" can suggest a personalized message based on Mateo's interests.</p>
                    <button 
                      onClick={handleGenerateInspiration}
                      disabled={isGenerating}
                      className="px-6 py-3 bg-[#4a5d4e] text-white rounded-md text-sm font-medium hover:brightness-110 disabled:opacity-50"
                    >
                      {isGenerating ? 'Generating...' : 'Suggest a Message'}
                    </button>
                  </div>
                )}
              </div>

              <div className="text-[10px] text-gray-400 leading-relaxed">
                <p>Note: Once you've mailed the card, return to your dashboard and mark it as "Sent" to track its distance.</p>
              </div>

              <button 
                onClick={() => setStep(1)}
                className="text-sm text-gray-400 hover:text-gray-600 transition"
              >
                &larr; Go Back
              </button>
            </div>
          </div>
        )}
      </div>

      {step === 2 && (
        <div className="mt-12 p-6 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-4">
          <span className="text-2xl">⚠️</span>
          <div>
            <h5 className="font-bold text-amber-800 text-sm">Privacy & Safety</h5>
            <p className="text-xs text-amber-700 leading-relaxed mt-1">
              Please treat Mateo's address with the utmost privacy. Never share or publish addresses outside of this platform. 
              Only send appropriate, friendly material.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SendPostcard;
