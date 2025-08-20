'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CardCollectionViewer() {
  const [selectedRarity, setSelectedRarity] = useState('All');
  const [sortBy, setSortBy] = useState('rarity');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('');

  // Mock card collection data
  const cardCollection = useMemo(() => [
    { id: 1, name: 'Ancient Guardian', rarity: 'Legendary' as const, type: 'Creature', power: 8, defense: 6, image: '👑', owned: 1, total: 50 },
    { id: 2, name: 'Mystic Shaman', rarity: 'Mystic' as const, type: 'Spell', power: 5, defense: 3, image: '✨', owned: 2, total: 250 },
    { id: 3, name: 'Thunder Drake', rarity: 'Rare' as const, type: 'Creature', power: 6, defense: 4, image: '🟡', owned: 3, total: 1250 },
    { id: 4, name: 'Frost Giant', rarity: 'Uncommon' as const, type: 'Creature', power: 4, defense: 3, image: '🔵', owned: 5, total: 3750 },
    { id: 5, name: 'Forest Sprite', rarity: 'Common' as const, type: 'Creature', power: 2, defense: 1, image: '⚪', owned: 8, total: 10000 },
    { id: 6, name: 'Fire Elemental', rarity: 'Uncommon' as const, type: 'Creature', power: 5, defense: 2, image: '🔵', owned: 4, total: 3750 },
    { id: 7, name: 'Water Spirit', rarity: 'Common' as const, type: 'Spell', power: 1, defense: 1, image: '⚪', owned: 6, total: 10000 },
    { id: 8, name: 'Earth Golem', rarity: 'Rare' as const, type: 'Creature', power: 7, defense: 5, image: '🟡', owned: 2, total: 1250 },
    { id: 9, name: 'Wind Rider', rarity: 'Common' as const, type: 'Creature', power: 3, defense: 2, image: '⚪', owned: 7, total: 10000 },
    { id: 10, name: 'Lightning Bolt', rarity: 'Uncommon' as const, type: 'Spell', power: 4, defense: 0, image: '🔵', owned: 3, total: 3750 }
  ], []);

  const rarities = ['All', 'Common', 'Uncommon', 'Rare', 'Mystic', 'Legendary'];

  // Filter and sort cards
  const filteredAndSortedCards = useMemo(() => {
    let filtered = cardCollection;
    
    // Filter by rarity
    if (selectedRarity !== 'All') {
      filtered = filtered.filter(card => card.rarity === selectedRarity);
    }
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(card => 
        card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Sort cards
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rarity':
          const rarityOrder = { 'Common': 1, 'Uncommon': 2, 'Rare': 3, 'Mystic': 4, 'Legendary': 5 };
          return rarityOrder[a.rarity] - rarityOrder[b.rarity];
        case 'name':
          return a.name.localeCompare(b.name);
        case 'power':
          return b.power - a.power;
        case 'owned':
          return b.owned - a.owned;
        default:
          return 0;
      }
    });
    
    return filtered;
  }, [selectedRarity, sortBy, searchQuery, cardCollection]);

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

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'border-gray-400';
      case 'Uncommon': return 'border-blue-400';
      case 'Rare': return 'border-yellow-400';
      case 'Mystic': return 'border-purple-400';
      case 'Legendary': return 'border-orange-400';
      default: return 'border-gray-400';
    }
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Your Card Collection
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Manage and view your Genesis collection with advanced filtering and sorting
          </p>
        </div>

        {/* Controls */}
        <div className="mb-8 space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 bg-black/40 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
              
              <select
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="px-4 py-2 bg-black/40 border border-white/20 rounded-lg text-white focus:border-purple-500 focus:outline-none"
              >
                {rarities.map(rarity => (
                  <option key={rarity} value={rarity}>{rarity}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-black/40 text-gray-400 hover:text-white'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  viewMode === 'list' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-black/40 text-gray-400 hover:text-white'
                }`}
              >
                List
              </button>
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-4">
            <span className="text-gray-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-black/40 border border-white/20 rounded-lg text-white focus:border-purple-500 focus:outline-none"
            >
              <option value="rarity">Rarity</option>
              <option value="name">Name</option>
              <option value="power">Power</option>
              <option value="owned">Owned</option>
            </select>
          </div>
        </div>

        {/* Collection Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {rarities.slice(1).map(rarity => {
            const count = cardCollection.filter(card => card.rarity === rarity).length;
            const owned = cardCollection.filter(card => card.rarity === rarity).reduce((sum, card) => sum + card.owned, 0);
            return (
              <motion.div
                key={rarity}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-black/30 border border-white/10 rounded-xl p-4 text-center"
              >
                <div className="text-2xl mb-2">{rarity === 'Common' ? '⚪' : rarity === 'Uncommon' ? '🔵' : rarity === 'Rare' ? '🟡' : rarity === 'Mystic' ? '✨' : '👑'}</div>
                <div className="font-semibold text-white mb-1">{rarity}</div>
                <div className="text-sm text-gray-400">{owned} / {count}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Cards Display */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredAndSortedCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`bg-gradient-to-br ${getRarityColor(card.rarity)} backdrop-blur-sm border-2 ${getRarityBorder(card.rarity)} rounded-2xl p-4 cursor-pointer transition-all duration-300`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-3">{card.image}</div>
                    <h3 className="font-bold text-white mb-2 text-lg">{card.name}</h3>
                    <div className="text-sm text-gray-300 mb-2">{card.type}</div>
                    
                    {card.type === 'Creature' && (
                      <div className="flex justify-center gap-4 mb-3">
                        <div className="text-center">
                          <div className="text-xs text-gray-400">Power</div>
                          <div className="font-bold text-white">{card.power}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs text-gray-400">Defense</div>
                          <div className="font-bold text-white">{card.defense}</div>
                        </div>
                      </div>
                    )}
                    
                    <div className="bg-black/20 rounded-lg p-2">
                      <div className="text-xs text-gray-400">Owned</div>
                      <div className="font-bold text-white">{card.owned}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filteredAndSortedCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`bg-gradient-to-r ${getRarityColor(card.rarity)} backdrop-blur-sm border-l-4 ${getRarityBorder(card.rarity)} rounded-r-xl p-4`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{card.image}</div>
                      <div>
                        <h3 className="font-bold text-white text-lg">{card.name}</h3>
                        <div className="text-sm text-gray-300">{card.type} • {card.rarity}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      {card.type === 'Creature' && (
                        <div className="flex space-x-4 text-center">
                          <div>
                            <div className="text-xs text-gray-400">Power</div>
                            <div className="font-bold text-white">{card.power}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">Defense</div>
                            <div className="font-bold text-white">{card.defense}</div>
                          </div>
                        </div>
                      )}
                      
                      <div className="text-center">
                        <div className="text-xs text-gray-400">Owned</div>
                        <div className="font-bold text-white">{card.owned}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty State */}
        {filteredAndSortedCards.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-white mb-2">No Cards Found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
