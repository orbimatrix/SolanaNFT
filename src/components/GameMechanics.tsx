'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import '../app/game-mechanics/game-mechanics.css';

export default function GameMechanics() {
  const [activeTab, setActiveTab] = useState('rules');

  const gameTabs = [
    {
      id: 'rules',
      title: 'Game Rules',
      icon: '📖',
      description: 'Core gameplay mechanics and rules'
    },
    {
      id: 'combat',
      title: 'Combat System',
      icon: '⚔️',
      description: 'Battle mechanics and card interactions'
    },
    {
      id: 'deckbuilding',
      title: 'Deck Building',
      icon: '🃏',
      description: 'Strategy and deck construction'
    },
    {
      id: 'economy',
      title: 'Game Economy',
      icon: '💰',
      description: 'In-game currency and trading'
    }
  ];

  const gameRules = [
    {
      title: 'Turn Structure',
      description: 'Each player takes turns playing cards and attacking. Turn order is determined by coin flip.',
      details: ['Draw 1 card per turn', 'Play cards up to your mana limit', 'Attack with creatures once per turn', 'End turn when ready']
    },
    {
      title: 'Mana System',
      description: 'Mana is generated each turn and used to play cards. Mana increases by 1 each turn up to 10.',
      details: ['Start with 1 mana', 'Gain +1 mana per turn', 'Maximum of 10 mana', 'Unused mana is lost']
    },
    {
      title: 'Card Types',
      description: 'Three main card types: Creatures, Spells, and Artifacts. Each has unique properties and effects.',
      details: ['Creatures: Attack and defend', 'Spells: One-time effects', 'Artifacts: Persistent bonuses', 'Special: Mystic and Legendary cards']
    },
    {
      title: 'Victory Conditions',
      description: 'Win by reducing your opponent\'s health to 0 or by achieving special win conditions.',
      details: ['Standard: Reduce health to 0', 'Alternative: Mill opponent\'s deck', 'Special: Complete quest objectives', 'Draw: After 30 turns']
    }
  ];

  const combatSystem = [
    {
      title: 'Attack Mechanics',
      description: 'Creatures can attack opponents directly or block incoming attacks.',
      details: ['Declare attackers at start of combat', 'Opponent may block with creatures', 'Unblocked damage goes to player', 'Blocked creatures deal damage to each other']
    },
    {
      title: 'Damage Calculation',
      description: 'Damage is calculated based on power vs. defense, with special effects modifying outcomes.',
      details: ['Power vs. Defense comparison', 'Excess damage carries over', 'Special abilities modify damage', 'Status effects change outcomes']
    },
    {
      title: 'Combat Abilities',
      description: 'Special abilities that trigger during combat phases.',
      details: ['First Strike: Deal damage first', 'Double Strike: Attack twice', 'Trample: Excess damage to player', 'Lifelink: Gain health from damage']
    }
  ];

  const deckBuilding = [
    {
      title: 'Deck Size',
      description: 'Standard deck size is 60 cards with specific rarity restrictions.',
      details: ['Minimum: 60 cards', 'Maximum: 60 cards', 'No duplicates allowed', 'Rarity distribution matters']
    },
    {
      title: 'Mana Curve',
      description: 'Balance your deck with cards of different mana costs for consistent gameplay.',
      details: ['Low cost: 1-3 mana (40%)', 'Mid cost: 4-6 mana (35%)', 'High cost: 7+ mana (25%)', 'Adjust based on strategy']
    },
    {
      title: 'Strategy Types',
      description: 'Different deck archetypes for various play styles and strategies.',
      details: ['Aggro: Fast, aggressive play', 'Control: Defensive, reactive', 'Combo: Synergistic card combinations', 'Midrange: Balanced approach']
    }
  ];

  const gameEconomy = [
    {
      title: 'Currency System',
      description: 'In-game currency earned through gameplay and used for various purposes.',
      details: ['Earn currency by winning games', 'Spend on card packs and cosmetics', 'Trade with other players', 'Participate in tournaments']
    },
    {
      title: 'Trading System',
      description: 'Trade cards with other players in a secure marketplace.',
      details: ['Direct player-to-player trading', 'Marketplace with price discovery', 'Secure escrow system', 'Trading fees support platform']
    },
    {
      title: 'Tournament Rewards',
      description: 'Compete in tournaments for exclusive rewards and recognition.',
      details: ['Weekly tournaments with prizes', 'Seasonal championships', 'Exclusive card variants', 'Leaderboard rankings']
    }
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case 'rules':
        return gameRules;
      case 'combat':
        return combatSystem;
      case 'deckbuilding':
        return deckBuilding;
      case 'economy':
        return gameEconomy;
      default:
        return gameRules;
    }
  };

  const activeContent = getTabContent();

  return (
    <div className="game-mechanics-page">
      {/* Hero Section */}
      <section className="game-mechanics-hero py-20 sm:py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Game Mechanics
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Master the strategic depth and tactical gameplay of Callers of the Current. 
              Learn the rules, combat system, deck building strategies, and game economy.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm">
                📖 Game Rules
              </span>
              <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm">
                ⚔️ Combat System
              </span>
              <span className="px-4 py-2 bg-green-600/20 border border-green-500/30 rounded-full text-green-300 text-sm">
                🃏 Deck Building
              </span>
              <span className="px-4 py-2 bg-yellow-600/20 border border-yellow-500/30 rounded-full text-yellow-300 text-sm">
                💰 Game Economy
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 lg:py-24 bg-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="mechanics-tab-container flex flex-wrap justify-center gap-4 mb-16">
            {gameTabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`mechanics-tab mechanics-tab-hover flex items-center space-x-3 px-8 py-4 rounded-xl border-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'mechanics-tab-active text-white'
                    : 'border-white/20 hover:border-white/40 text-gray-400 hover:text-white'
                }`}
              >
                <span className="text-2xl">{tab.icon}</span>
                <div className="text-left">
                  <div className="font-semibold text-lg">{tab.title}</div>
                  <div className="text-sm opacity-80">{tab.description}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Content Display */}
          <div className="mechanics-content-grid grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Main Content */}
            <div className="space-y-8">
              <AnimatePresence mode="wait">
                {activeContent.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="mechanics-content-card rounded-2xl p-8"
                  >
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed text-lg">{item.description}</p>
                    <ul className="space-y-3">
                      {item.details.map((detail, detailIndex) => (
                        <motion.li
                          key={detailIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 + detailIndex * 0.05 }}
                          className="flex items-start space-x-4"
                        >
                          <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 text-base">{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Interactive Demo */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="mechanics-demo-section rounded-2xl p-8 h-full"
              >
                <h3 className="text-2xl font-bold text-white mb-6">Interactive Demo</h3>
                
                {activeTab === 'rules' && (
                  <div className="space-y-6">
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">🎯</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Turn Structure</div>
                      <div className="text-gray-400 text-center">Click to see turn flow</div>
                    </div>
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">⚡</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Mana System</div>
                      <div className="text-gray-400 text-center">Visualize mana progression</div>
                    </div>
                  </div>
                )}

                {activeTab === 'combat' && (
                  <div className="space-y-6">
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">⚔️</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Combat Simulator</div>
                      <div className="text-gray-400 text-center">Practice battle scenarios</div>
                    </div>
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">🛡️</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Defense Tutorial</div>
                      <div className="text-gray-400 text-center">Learn blocking strategies</div>
                    </div>
                  </div>
                )}

                {activeTab === 'deckbuilding' && (
                  <div className="space-y-6">
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">🃏</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Deck Builder</div>
                      <div className="text-gray-400 text-center">Create your perfect deck</div>
                    </div>
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">📊</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Mana Curve</div>
                      <div className="text-gray-400 text-center">Analyze your deck balance</div>
                    </div>
                  </div>
                )}

                {activeTab === 'economy' && (
                  <div className="space-y-6">
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">💰</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Market Tracker</div>
                      <div className="text-gray-400 text-center">Monitor card prices</div>
                    </div>
                    <div className="mechanics-demo-item rounded-lg p-6">
                      <div className="text-center text-5xl mb-4">🏆</div>
                      <div className="text-white font-semibold text-center text-lg mb-2">Tournament Info</div>
                      <div className="text-gray-400 text-center">View upcoming events</div>
                    </div>
                  </div>
                )}

                <div className="mt-8 text-center">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 text-lg">
                    Try Demo
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Quick Reference */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-white mb-12 text-center">Quick Reference</h3>
            <div className="mechanics-reference-grid">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-black/30 border border-white/10 rounded-xl p-8 text-center"
              >
                <div className="text-4xl mb-4">🎴</div>
                <div className="font-semibold text-white mb-3 text-lg">Starting Hand</div>
                <div className="text-gray-400 text-xl">7 cards</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-black/30 border border-white/10 rounded-xl p-8 text-center"
              >
                <div className="text-4xl mb-4">❤️</div>
                <div className="font-semibold text-white mb-3 text-lg">Starting Health</div>
                <div className="text-gray-400 text-xl">20 HP</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-black/30 border border-white/10 rounded-xl p-8 text-center"
              >
                <div className="text-4xl mb-4">⏰</div>
                <div className="font-semibold text-white mb-3 text-lg">Turn Limit</div>
                <div className="text-gray-400 text-xl">30 turns</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-black/30 border border-white/10 rounded-xl p-8 text-center"
              >
                <div className="text-4xl mb-4">🎯</div>
                <div className="font-semibold text-white mb-3 text-lg">Win Condition</div>
                <div className="text-gray-400 text-xl">0 HP or Mill</div>
              </motion.div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-20 text-center">
            <div className="mechanics-cta-section rounded-2xl p-12 max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-6">
                Ready to Master the Game?
              </h3>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Start building your collection and learn advanced strategies with our comprehensive guides. 
                Join thousands of players already mastering the art of Callers of the Current.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="codepen-button text-lg">
                  <span>START PLAYING</span>
                </button>
                <button className="border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 px-10 py-4 rounded-lg text-lg font-semibold transition-all hover:bg-purple-500/10">
                  VIEW GUIDES
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
