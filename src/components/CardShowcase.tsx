'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CardShowcase() {
  const [selectedRarity, setSelectedRarity] = useState('Common');

  const cardRarities = [
    {
      name: 'Common',
      color: 'from-gray-400 to-gray-600',
      borderColor: 'border-gray-400',
      glowColor: 'shadow-gray-400/50',
      icon: '⚪',
      description: 'Basic cards that form the foundation of your deck',
      dropRate: '8 per pack',
      totalSupply: '10,000 cards'
    },
    {
      name: 'Uncommon',
      color: 'from-blue-400 to-blue-600',
      borderColor: 'border-blue-400',
      glowColor: 'shadow-blue-400/50',
      icon: '🔵',
      description: 'Enhanced cards with improved abilities and stats',
      dropRate: '3 per pack',
      totalSupply: '3,750 cards'
    },
    {
      name: 'Rare',
      color: 'from-yellow-400 to-yellow-600',
      borderColor: 'border-yellow-400',
      glowColor: 'shadow-yellow-400/50',
      icon: '🟡',
      description: 'Powerful cards that can turn the tide of battle',
      dropRate: '1 per pack',
      totalSupply: '1,250 cards'
    },
    {
      name: 'Mystic',
      color: 'from-purple-400 to-purple-600',
      borderColor: 'border-purple-400',
      glowColor: 'shadow-purple-400/50',
      icon: '✨',
      description: 'Mystical cards that appear every 5th pack opened',
      dropRate: 'Every 5th pack',
      totalSupply: '250 cards'
    },
    {
      name: 'Legendary',
      color: 'from-orange-400 to-red-600',
      borderColor: 'border-orange-400',
      glowColor: 'shadow-orange-400/50',
      icon: '👑',
      description: 'Ultra-rare cards that appear every 20th pack opened',
      dropRate: 'Every 20th pack',
      totalSupply: '50 cards'
    }
  ];

  const selectedCard = cardRarities.find(card => card.name === selectedRarity);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Card Rarity Showcase
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Explore the different card rarities and their unique characteristics in the Genesis collection
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Rarity Selection */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Select Rarity</h3>
            {cardRarities.map((rarity, index) => (
              <motion.div
                key={rarity.name}
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedRarity(rarity.name)}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedRarity === rarity.name
                    ? `${rarity.borderColor} ${rarity.glowColor} shadow-lg`
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${rarity.color} rounded-lg flex items-center justify-center text-2xl`}>
                    {rarity.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white text-lg">{rarity.name}</div>
                    <div className="text-sm text-gray-400">{rarity.dropRate}</div>
                  </div>
                  <div className="text-white">
                    {selectedRarity === rarity.name ? '✓' : '→'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Card Display */}
          <div className="text-center">
            {selectedCard && (
              <motion.div
                key={selectedCard.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Card */}
                <div className={`relative w-80 h-[28rem] mx-auto bg-gradient-to-br ${selectedCard.color} rounded-2xl shadow-2xl border-4 ${selectedCard.borderColor} overflow-hidden`}>
                  {/* Card Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white/30 rounded-lg"></div>
                    <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-white/30 rounded-lg"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white/20 rounded-full"></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="relative z-10 p-8 h-full flex flex-col">
                    {/* Rarity Icon */}
                    <div className="text-6xl mb-4">{selectedCard.icon}</div>
                    
                    {/* Card Name */}
                    <h3 className="text-3xl font-bold text-white mb-4">{selectedCard.name}</h3>
                    
                    {/* Description */}
                    <p className="text-white/90 text-lg leading-relaxed mb-6 flex-1">
                      {selectedCard.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="space-y-3">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                        <div className="text-sm text-white/70">Drop Rate</div>
                        <div className="font-semibold text-white">{selectedCard.dropRate}</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                        <div className="text-sm text-white/70">Total Supply</div>
                        <div className="font-semibold text-white">{selectedCard.totalSupply}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedCard.color} rounded-2xl blur-3xl opacity-30 -z-10`}></div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Supply Information */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Genesis Collection Supply</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {cardRarities.map((rarity, index) => (
              <motion.div
                key={rarity.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black/30 border border-white/10 rounded-xl p-6"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${rarity.color} rounded-xl flex items-center justify-center text-3xl mx-auto mb-4`}>
                  {rarity.icon}
                </div>
                <div className="font-semibold text-white mb-2">{rarity.name}</div>
                <div className="text-2xl font-bold text-white mb-1">{rarity.totalSupply.split(' ')[0]}</div>
                <div className="text-sm text-gray-400">Total Cards</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
