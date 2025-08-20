'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function SmartContractInfo() {
  const [activeTab, setActiveTab] = useState(0);

  const contractFeatures = [
    {
      title: 'Security',
      description: 'Enterprise-grade security measures protecting your assets and transactions',
      details: [
        'Multi-signature wallet support',
        'Time-locked transactions',
        'Emergency pause functionality',
        'Comprehensive audit trail'
      ]
    },
    {
      title: 'Automation',
      description: 'Smart contract automation for seamless user experience',
      details: [
        'Automatic pack distribution',
        'Instant rarity verification',
        'Automated royalty distribution',
        'Smart contract upgrades'
      ]
    },
    {
      title: 'Governance',
      description: 'Community-driven governance and decision making',
      details: [
        'DAO voting mechanisms',
        'Proposal submission system',
        'Community treasury management',
        'Transparent governance processes'
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Smart Contract Technology
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Built on Solana with cutting-edge blockchain technology for maximum security and transparency
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {contractFeatures.map((feature, index) => (
            <motion.button
              key={feature.title}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(index)}
              className={`flex items-center space-x-3 px-8 py-4 rounded-xl border-2 transition-all duration-300 ${
                activeTab === index
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-500'
                  : 'border-white/20 hover:border-white/40 text-gray-400 hover:text-white'
              }`}
            >
              <span className="text-2xl">{index === 0 ? '🔒' : index === 1 ? '⚙️' : '🏛️'}</span>
              <div className="text-left">
                <div className="font-semibold text-lg">{feature.title}</div>
                <div className="text-sm opacity-80">{feature.description}</div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Main Content */}
          <div className="space-y-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-4">{contractFeatures[activeTab].title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">{contractFeatures[activeTab].description}</p>
              <ul className="space-y-3">
                {contractFeatures[activeTab].details.map((detail, detailIndex) => (
                  <motion.li
                    key={detailIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: detailIndex * 0.05 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-300 text-base">{detail}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Technical Specifications */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-black/30 border border-white/10 rounded-xl p-6 text-center"
              >
                <div className="text-3xl mb-3">⚡</div>
                <div className="font-semibold text-white mb-2">Blockchain</div>
                <div className="text-gray-400">Solana</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-black/30 border border-white/10 rounded-xl p-6 text-center"
              >
                <div className="text-3xl mb-3">📝</div>
                <div className="font-semibold text-white mb-2">Standard</div>
                <div className="text-gray-400">SPL Token</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-black/30 border border-white/10 rounded-xl p-6 text-center"
              >
                <div className="text-3xl mb-3">🔒</div>
                <div className="font-semibold text-white mb-2">Security</div>
                <div className="text-gray-400">Multi-Audit</div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Experience the Future?
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of collectors already building their Genesis card collections with provably fair technology
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center items-center mx-auto">
              <button className="codepen-button">
                <span>CONNECT WALLET</span>
              </button>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
