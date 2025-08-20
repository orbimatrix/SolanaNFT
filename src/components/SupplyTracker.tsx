'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../app/supply-tracker/supply-tracker.css';

export default function SupplyTracker() {
  const [supplyData, setSupplyData] = useState({
    totalPacks: 10000,
    openedPacks: 0,
    remainingPacks: 10000,
    lastOpened: null as string | null,
    openingRate: 0,
    estimatedCompletion: null as string | null
  });

  const [raritySupply, setRaritySupply] = useState({
    Common: { total: 10000, remaining: 10000, percentage: 100 },
    Uncommon: { total: 3750, remaining: 3750, percentage: 100 },
    Rare: { total: 1250, remaining: 1250, percentage: 100 },
    Mystic: { total: 250, remaining: 250, percentage: 100 },
    Legendary: { total: 50, remaining: 50, percentage: 100 }
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate pack openings
      if (supplyData.openedPacks < supplyData.totalPacks) {
        const newOpened = Math.min(supplyData.openedPacks + Math.floor(Math.random() * 3), supplyData.totalPacks);
        const newRemaining = supplyData.totalPacks - newOpened;
        
        setSupplyData(prev => ({
          ...prev,
          openedPacks: newOpened,
          remainingPacks: newRemaining,
          lastOpened: new Date().toLocaleTimeString(),
          openingRate: Math.floor(Math.random() * 10) + 1,
          estimatedCompletion: newRemaining > 0 ? calculateEstimatedCompletion(newRemaining, prev.openingRate) : 'Complete'
        }));

        // Update rarity supply
        updateRaritySupply(newOpened);
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [supplyData.openedPacks, supplyData.totalPacks]);

  const calculateEstimatedCompletion = (remaining: number, rate: number) => {
    if (rate === 0) return 'Unknown';
    const hours = Math.ceil(remaining / rate);
    const days = Math.ceil(hours / 24);
    if (days > 1) return `${days} days`;
    if (hours > 1) return `${hours} hours`;
    return `${remaining} minutes`;
  };

  const updateRaritySupply = (openedPacks: number) => {
    const newRaritySupply = { ...raritySupply };
    
    // Simulate card distribution
    Object.keys(newRaritySupply).forEach(rarity => {
      const total = newRaritySupply[rarity as keyof typeof newRaritySupply].total;
      const opened = Math.floor(openedPacks * (total / supplyData.totalPacks));
      const remaining = Math.max(0, total - opened);
      const percentage = Math.round((remaining / total) * 100);
      
      newRaritySupply[rarity as keyof typeof newRaritySupply] = {
        total,
        remaining,
        percentage
      };
    });
    
    setRaritySupply(newRaritySupply);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'from-gray-400 to-gray-600';
      case 'Uncommon': return 'from-blue-400 to-blue-600';
      case 'Rare': return 'from-yellow-400 to-yellow-600';
      case 'Mystic': return 'from-purple-400 to-purple-600';
      case 'Legendary': return 'from-orange-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'Common': return '⚪';
      case 'Uncommon': return '🔵';
      case 'Rare': return '🟡';
      case 'Mystic': return '✨';
      case 'Legendary': return '👑';
      default: return '⚪';
    }
  };

  return (
    <div className="supply-tracker-page">
      {/* Hero Section */}
      <section className="supply-tracker-hero py-20 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Live Supply Tracker
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Monitor the Genesis collection supply in real-time as packs are opened worldwide. 
              Track rarity distribution, opening rates, and market statistics.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm">
                📦 Total Packs: 10,000
              </span>
              <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm">
                ⚡ Live Updates
              </span>
              <span className="px-4 py-2 bg-green-600/20 border border-green-500/30 rounded-full text-green-300 text-sm">
                📊 Real-time Stats
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 lg:py-24 bg-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Supply Overview */}
          <div className="supply-stats-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="supply-stat-card rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-4">📦</div>
              <div className="text-3xl font-bold text-white mb-3">{supplyData.totalPacks.toLocaleString()}</div>
              <div className="text-gray-300 text-lg">Total Packs</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="supply-stat-card rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-4">🎴</div>
              <div className="text-3xl font-bold text-white mb-3">{supplyData.openedPacks.toLocaleString()}</div>
              <div className="text-gray-300 text-lg">Opened Packs</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="supply-stat-card rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-4">⏳</div>
              <div className="text-3xl font-bold text-white mb-3">{supplyData.remainingPacks.toLocaleString()}</div>
              <div className="text-gray-300 text-lg">Remaining Packs</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="supply-stat-card rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-4">⚡</div>
              <div className="text-3xl font-bold text-white mb-3">{supplyData.openingRate}</div>
              <div className="text-gray-300 text-lg">Packs/Hour</div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <span className="text-white font-semibold text-xl">Collection Progress</span>
              <span className="text-gray-400 text-lg">
                {Math.round((supplyData.openedPacks / supplyData.totalPacks) * 100)}% Complete
              </span>
            </div>
            <div className="supply-progress-bar h-6 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(supplyData.openedPacks / supplyData.totalPacks) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="supply-progress-fill"
              />
            </div>
          </div>

          {/* Live Updates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="live-activity-card rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Live Activity</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Last Pack Opened:</span>
                  <span className="text-white font-mono text-lg">
                    {supplyData.lastOpened || 'Waiting...'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Opening Rate:</span>
                  <span className="text-green-400 font-semibold text-lg">
                    {supplyData.openingRate} packs/hour
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Estimated Completion:</span>
                  <span className="text-yellow-400 font-semibold text-lg">
                    {supplyData.estimatedCompletion || 'Calculating...'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Market Statistics */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="market-stats-card rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Market Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Total Cards Minted:</span>
                  <span className="text-white font-semibold text-lg">
                    {(supplyData.openedPacks * 12).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Average Pack Value:</span>
                  <span className="text-green-400 font-semibold text-lg">$24.50</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Collection Worth:</span>
                  <span className="text-purple-400 font-semibold text-lg">
                    ${(supplyData.openedPacks * 24.50).toLocaleString()}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Rarity Supply Breakdown */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-12 text-center">Rarity Supply Breakdown</h3>
            <div className="rarity-supply-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {Object.entries(raritySupply).map(([rarity, data], index) => (
                <motion.div
                  key={rarity}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`rarity-supply-card rounded-2xl p-6 text-center`}
                >
                  <div className="text-5xl mb-4">{getRarityIcon(rarity)}</div>
                  <div className="font-semibold text-white mb-3 text-lg">{rarity}</div>
                  <div className="text-3xl font-bold text-white mb-3">{data.remaining.toLocaleString()}</div>
                  <div className="text-sm text-gray-300 mb-4">Remaining</div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-black/20 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.percentage}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-white/60 rounded-full"
                    />
                  </div>
                  <div className="text-xs text-gray-400 mt-2">{data.percentage}%</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="supply-cta-section rounded-2xl p-12 max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-6">
                Don&apos;t Miss Out!
              </h3>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                With only {supplyData.remainingPacks.toLocaleString()} packs remaining, secure your Genesis collection now. 
                Monitor the supply in real-time and make informed decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="codepen-button text-lg">
                  <span>BUY PACKS</span>
                </button>
                <button className="border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 px-10 py-4 rounded-lg text-lg font-semibold transition-all hover:bg-purple-500/10">
                  VIEW MARKETPLACE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
