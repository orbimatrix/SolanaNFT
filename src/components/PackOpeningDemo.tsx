'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PackOpeningDemo() {
  const [isOpening, setIsOpening] = useState(false);
  const [openedCards, setOpenedCards] = useState<any[]>([]);
  const [packCount, setPackCount] = useState(0);

  const cardTypes = [
    { rarity: 'Common', color: 'from-gray-400 to-gray-600', count: 8, icon: '⚪' },
    { rarity: 'Uncommon', color: 'from-blue-400 to-blue-600', count: 3, icon: '🔵' },
    { rarity: 'Rare', color: 'from-yellow-400 to-yellow-600', count: 1, icon: '🟡' },
    { rarity: 'Mystic', color: 'from-purple-400 to-purple-600', count: 0, icon: '✨', special: 'Every 5th pack' },
    { rarity: 'Legendary', color: 'from-orange-400 to-red-600', count: 0, icon: '👑', special: 'Every 20th pack' }
  ];

  const simulatePackOpening = () => {
    setIsOpening(true);
    setPackCount(prev => prev + 1);
    
    // Simulate pack opening animation
    setTimeout(() => {
      const newCards = [];
      
      // Generate cards based on 8-3-1 system
      for (let i = 0; i < 8; i++) {
        newCards.push({ ...cardTypes[0], id: `common-${Date.now()}-${i}` });
      }
      for (let i = 0; i < 3; i++) {
        newCards.push({ ...cardTypes[1], id: `uncommon-${Date.now()}-${i}` });
      }
      newCards.push({ ...cardTypes[2], id: `rare-${Date.now()}` });
      
      // Check for Mystic upgrade (every 5th pack)
      if (packCount % 5 === 4) {
        newCards[0] = { ...cardTypes[3], id: `mystic-${Date.now()}` };
      }
      
      // Check for Legendary upgrade (every 20th pack)
      if (packCount % 20 === 19) {
        newCards[8] = { ...cardTypes[4], id: `legendary-${Date.now()}` };
      }
      
      setOpenedCards(newCards);
      setIsOpening(false);
    }, 2000);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Experience Pack Opening
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Try our interactive demo and see what cards you can pull from a Genesis Booster Pack
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Pack Opening Demo */}
          <div className="text-center">
            <div className="relative mb-8">
              {/* Booster Pack */}
              <motion.div
                animate={isOpening ? { scale: [1, 1.1, 0.8, 1] } : {}}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="relative w-64 h-80 mx-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl shadow-2xl">
                  <div className="absolute inset-2 bg-black/90 rounded-xl p-6 flex flex-col">
                    <div className="text-2xl font-bold text-white mb-2">Genesis Pack</div>
                    <div className="text-sm text-gray-400 mb-4">Pack #{packCount + 1}</div>
                    
                    {!isOpening && openedCards.length === 0 && (
                      <div className="flex-1 flex items-center justify-center">
                        <div className="text-6xl">🎴</div>
                      </div>
                    )}
                    
                    {isOpening && (
                      <div className="flex-1 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="text-6xl"
                        >
                          ⚡
                        </motion.div>
                      </div>
                    )}
                    
                    <button
                      onClick={simulatePackOpening}
                      disabled={isOpening}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 text-white py-3 px-6 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:transform-none"
                    >
                      {isOpening ? 'Opening...' : 'Open Pack'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <p className="text-gray-400 text-sm">
              Click to simulate opening a Genesis Booster Pack
            </p>
          </div>

          {/* Opened Cards Display */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 text-center lg:text-left">
              Your Opened Cards
            </h3>
            
            {openedCards.length === 0 ? (
              <div className="text-center lg:text-left">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-gray-400">Open a pack to see your cards!</p>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {openedCards.map((card, index) => (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`bg-gradient-to-r ${card.color} backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center justify-between`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{card.icon}</span>
                        <div>
                          <div className="font-semibold text-white">{card.rarity}</div>
                          {card.special && (
                            <div className="text-xs text-white/70">{card.special}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-white font-bold">
                        {card.count > 0 ? card.count : 1}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Rarity System Info */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Rarity System</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {cardTypes.map((type, index) => (
              <div key={index} className="bg-black/30 border border-white/10 rounded-lg p-4">
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="font-semibold text-white mb-1">{type.rarity}</div>
                <div className="text-sm text-gray-400">
                  {type.special || `${type.count} per pack`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
