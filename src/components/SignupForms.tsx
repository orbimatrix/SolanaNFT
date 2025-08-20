'use client';

import { useState } from 'react';

export default function SignupForms() {
  const [airdropEmail, setAirdropEmail] = useState('');
  const [affiliateEmail, setAffiliateEmail] = useState('');
  const [notificationEmail, setNotificationEmail] = useState('');
  const [airdropSubmitted, setAirdropSubmitted] = useState(false);
  const [affiliateSubmitted, setAffiliateSubmitted] = useState(false);
  const [notificationSubmitted, setNotificationSubmitted] = useState(false);

  const handleAirdropSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle airdrop signup logic here
    setAirdropSubmitted(true);
    setTimeout(() => setAirdropSubmitted(false), 3000);
  };

  const handleAffiliateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle affiliate signup logic here
    setAffiliateSubmitted(true);
    setTimeout(() => setAffiliateSubmitted(false), 3000);
  };

  const handleNotificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle notification signup logic here
    setNotificationSubmitted(true);
    setTimeout(() => setNotificationSubmitted(false), 3000);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join the Revolution
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Sign up for exclusive access to airdrops, affiliate programs, and launch notifications. 
            Be among the first to experience the future of NFT gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Airdrop Signup */}
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Airdrop Access</h3>
              <p className="text-gray-300">Get exclusive NFT cards and tokens before launch</p>
            </div>
            
            <form onSubmit={handleAirdropSubmit} className="space-y-4">
              <input
                type="email"
                value={airdropEmail}
                onChange={(e) => setAirdropEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                {airdropSubmitted ? 'Signed Up!' : 'Join Airdrop'}
              </button>
            </form>
          </div>

          {/* Affiliate Signup */}
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Affiliate Program</h3>
              <p className="text-gray-300">Earn rewards by promoting our game to your community</p>
            </div>
            
            <form onSubmit={handleAffiliateSubmit} className="space-y-4">
              <input
                type="email"
                value={affiliateEmail}
                onChange={(e) => setAffiliateEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                {affiliateSubmitted ? 'Signed Up!' : 'Join Affiliate Program'}
              </button>
            </form>
          </div>

          {/* Notification Signup */}
          <div className="bg-gradient-to-br from-green-500/20 to-yellow-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h6a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Launch Notifications</h3>
              <p className="text-gray-300">Be the first to know when the game goes live</p>
            </div>
            
            <form onSubmit={handleNotificationSubmit} className="space-y-4">
              <input
                type="email"
                value={notificationEmail}
                onChange={(e) => setNotificationEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                {notificationSubmitted ? 'Signed Up!' : 'Get Notified'}
              </button>
            </form>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm">
            By signing up, you agree to receive communications from SolanaNFT. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
