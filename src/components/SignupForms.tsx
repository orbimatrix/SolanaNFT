'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function SignupForms() {
  const [airdropEmail, setAirdropEmail] = useState('');
  const [affiliateEmail, setAffiliateEmail] = useState('');
  const [notificationEmail, setNotificationEmail] = useState('');
  const [airdropSubmitted, setAirdropSubmitted] = useState(false);
  const [affiliateSubmitted, setAffiliateSubmitted] = useState(false);
  const [notificationSubmitted, setNotificationSubmitted] = useState(false);

  const handleAirdropSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAirdropSubmitted(true);
    setTimeout(() => setAirdropSubmitted(false), 3000);
  };

  const handleAffiliateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAffiliateSubmitted(true);
    setTimeout(() => setAffiliateSubmitted(false), 3000);
  };

  const handleNotificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotificationSubmitted(true);
    setTimeout(() => setNotificationSubmitted(false), 3000);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Join the Genesis Collection
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Be among the first to experience Callers of the Current and secure your place in the Genesis NFT collection.
          </p>
        </div>

        {/* Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {/* Airdrop Signup */}
          <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 hover:border-purple-500/50 transition-all duration-300">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-600/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎁</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Airdrop Access</h3>
              <p className="text-gray-300 text-sm sm:text-base">
                Get exclusive NFT cards and tokens when we launch
              </p>
            </div>

            <form onSubmit={handleAirdropSubmit} className="space-y-4">
              <input
                type="email"
                value={airdropEmail}
                onChange={(e) => setAirdropEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 bg-black/40 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={airdropSubmitted}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:transform-none"
              >
                {airdropSubmitted ? 'Signed Up!' : 'Join Airdrop'}
              </button>
            </form>
          </div>

          {/* Affiliate Program */}
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 sm:p-8 hover:border-blue-500/50 transition-all duration-300">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-600/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Affiliate Program</h3>
              <p className="text-gray-300 text-sm sm:text-base">
                Earn rewards by bringing friends to our platform
              </p>
            </div>

            <form onSubmit={handleAffiliateSubmit} className="space-y-4">
              <input
                type="email"
                value={affiliateEmail}
                onChange={(e) => setAffiliateEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 bg-black/40 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={affiliateSubmitted}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:transform-none"
              >
                {affiliateSubmitted ? 'Joined!' : 'Become Affiliate'}
              </button>
            </form>
          </div>

          {/* Launch Notifications */}
          <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 backdrop-blur-sm border border-green-500/30 rounded-2xl p-6 sm:p-8 hover:border-green-500/50 transition-all duration-300 md:col-span-2 lg:col-span-1">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-600/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Launch Notifications</h3>
              <p className="text-gray-300 text-sm sm:text-base">
                Be the first to know when we go live
              </p>
            </div>

            <form onSubmit={handleNotificationSubmit} className="space-y-4">
              <input
                type="email"
                value={notificationEmail}
                onChange={(e) => setNotificationEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 bg-black/40 border border-green-500/30 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={notificationSubmitted}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:transform-none"
              >
                {notificationSubmitted ? 'Subscribed!' : 'Get Notified'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <p className="text-gray-300 mb-6 text-sm sm:text-base">
            Already excited? Share this with your friends and build the community together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-6 rounded-lg transition-all hover:scale-105 flex items-center justify-center">
              <Image src="/x_logo.png" alt="Share on X (Twitter)" width={32} height={32} />
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-6 rounded-lg transition-all hover:scale-105 flex items-center justify-center">
              <Image src="/discord_logo.svg" alt="Share on Discord" width={32} height={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
