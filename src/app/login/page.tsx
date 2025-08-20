'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import './login.css';

export default function LoginPage() {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const wallets = [
    { id: 'phantom', name: 'Phantom', icon: '👻', description: 'Most popular Solana wallet' },
    { id: 'solflare', name: 'Solflare', icon: '🔥', description: 'Feature-rich Solana wallet' },
    { id: 'backpack', name: 'Backpack', icon: '🎒', description: 'Modern multi-chain wallet' },
    { id: 'slope', name: 'Slope', icon: '📱', description: 'Mobile-first Solana wallet' }
  ];

  const handleWalletConnect = async (walletId: string) => {
    setSelectedWallet(walletId);
    setIsConnecting(true);
    
    // Simulate wallet connection
    setTimeout(() => {
      setIsConnecting(false);
      // Handle actual wallet connection here
      console.log(`Connecting to ${walletId}...`);
    }, 2000);
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Connect Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Wallet</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Choose your preferred Solana wallet to start collecting and trading NFT cards
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wallet Selection Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Select Your Wallet</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {wallets.map((wallet, index) => (
                <motion.div
                  key={wallet.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer hover:scale-105 ${
                    selectedWallet === wallet.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-white/20 bg-black/30 hover:border-purple-400/50'
                  }`}
                  onClick={() => handleWalletConnect(wallet.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{wallet.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">{wallet.name}</h3>
                      <p className="text-gray-300 text-sm">{wallet.description}</p>
                    </div>
                    {selectedWallet === wallet.id && isConnecting && (
                      <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {selectedWallet && !isConnecting && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-8 text-center"
              >
                <p className="text-green-400 mb-4">✓ Wallet connected successfully!</p>
                <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Continue to Dashboard
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Why Connect Your Wallet?</h2>
            <p className="text-xl text-gray-300">Unlock the full potential of our platform</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎴', title: 'Open Booster Packs', description: 'Access our provably fair pack opening system' },
              { icon: '💰', title: 'Trade Cards', description: 'Buy, sell, and trade NFT cards on the marketplace' },
              { icon: '🏆', title: 'Earn Rewards', description: 'Participate in tournaments and earn exclusive rewards' }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-black/20 backdrop-blur-md rounded-xl p-6 border border-white/10 text-center hover:bg-black/30 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center"
          >
            <div className="text-6xl mb-6">🔒</div>
            <h3 className="text-2xl font-bold text-white mb-4">Your Security is Our Priority</h3>
            <p className="text-gray-300 leading-relaxed">
              We never store your private keys or seed phrases. Your wallet connection is secure and encrypted. 
              You maintain full control of your assets at all times.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
