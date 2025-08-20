'use client';

import { motion } from 'framer-motion';

export default function FeaturesSection() {
  const features = [
    {
      icon: '📦',
      title: '8-3-1 System',
      description: 'Each pack contains 8 Common, 3 Uncommon, and 1 Rare card'
    },
    {
      icon: '✨',
      title: 'Mystic Cards',
      description: 'Every 5th pack contains a special Mystic card upgrade'
    },
    {
      icon: '👑',
      title: 'Legendary Cards',
      description: 'Every 20th pack contains an ultra-rare Legendary card'
    },
    {
      icon: '🔒',
      title: 'Provably Fair',
      description: 'Chainlink VRF ensures truly random card distribution'
    },
    {
      icon: '📊',
      title: 'Supply Management',
      description: 'Limited Genesis collection with only 10,000 packs'
    },
    {
      icon: '⚡',
      title: 'Solana Powered',
      description: 'Lightning-fast transactions and minimal gas fees'
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Booster Pack Mechanics
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the revolutionary 8-3-1 card system with special Mystic and Legendary upgrades
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Supply Info Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Genesis Collection Supply</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">10,000</div>
                <div className="text-gray-300">Total Packs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">120,000</div>
                <div className="text-gray-300">Total Cards</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">5</div>
                <div className="text-gray-300">Rarity Tiers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">Limited</div>
                <div className="text-gray-300">Edition</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Monitor real-time supply tracking and pack opening statistics
            </p>
            <a 
              href="/supply-tracker" 
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              View Live Supply Tracker
            </a>
          </motion.div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-6">
            Ready to Open Your First Pack?
          </h3>
          <div className="flex flex-col sm:flex-row gap-1 justify-center items-center">
            <button className="codepen-button">
              <span>OPEN PACK</span>
            </button>
            
          </div>
        </div>
      </div>
    </section>
  );
}
