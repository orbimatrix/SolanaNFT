'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16 sm:pt-20 lg:pt-24">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Keep background black */}
        <div className="absolute inset-0 bg-black"></div>
        
        {/* Subtle accent elements - hidden on very small screens */}
        <div className="absolute top-20 left-4 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-4 sm:right-20 w-16 h-16 sm:w-24 sm:h-24 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        
        {/* Project Name and Genesis Badge */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 sm:mb-10 lg:mb-12"
        >
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 lg:mb-6 tracking-wider leading-tight">
            Callers of the Current
          </h1>
          <div className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-widest">
            Genesis NFT Trading Card Game
          </div>
        </motion.div>

        {/* Game Description */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mb-8 sm:mb-10 lg:mb-12 max-w-3xl"
        >
          <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2">
            Experience the future of trading card games with our revolutionary Solana NFT booster pack system. 
            Each pack contains 8 Common, 3 Uncommon, and 1 Rare card with special Mystic and Legendary upgrades.
          </p>
        </motion.div>

        {/* Booster Pack Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative w-80 h-64 sm:w-96 sm:h-72 md:w-[450px] md:h-76 lg:w-[500px] lg:h-80 bg-gray-800 rounded-2xl overflow-hidden shadow-2xl cursor-pointer
                     flex items-center justify-center group mb-8 sm:mb-10 lg:mb-12
                     border-4 border-transparent transition-all duration-300
                     hover:border-purple-500 hover:shadow-purple-500/50
                     mx-auto"
          style={{
            boxShadow: '0 0 30px rgba(147, 51, 234, 0.3)' // Initial subtle glow
          }}
        >
          {/* Booster Pack Design */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl">
            {/* Pack Content */}
            <div className="absolute inset-2 bg-black/90 rounded-xl p-3 sm:p-4 md:p-6 flex flex-col">
              {/* Pack Title */}
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 text-center">Genesis Booster Pack</div>
              
              {/* Card Counts */}
              <div className="flex-1 flex items-center justify-center space-x-2 sm:space-x-3 md:space-x-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-gray-300">8</div>
                  <div className="text-xs sm:text-sm text-gray-400">Common</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-400">3</div>
                  <div className="text-xs sm:text-sm text-blue-300">Uncommon</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-yellow-400">1</div>
                  <div className="text-xs sm:text-sm text-yellow-300">Rare</div>
                </div>
              </div>
              
              {/* Special Cards Info */}
              <div className="text-center text-xs sm:text-sm text-gray-400">
                <div>Mystic: Every 5th pack</div>
                <div>Legendary: Every 20th pack</div>
              </div>
            </div>
          </div>
          
          {/* Open Pack Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30
                           group-hover:scale-110 transition-transform duration-300">
              <div className="w-0 h-0 border-l-[6px] sm:border-l-[7px] md:border-l-[8px] border-l-white border-t-[4px] sm:border-t-[5px] md:border-t-[6px] border-t-transparent border-b-[4px] sm:border-b-[5px] md:border-b-[6px] border-b-transparent ml-1"></div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="space-y-4 sm:space-y-6"
        >
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 px-2">
            Join the Genesis collection and be among the first to experience provably fair NFT gaming
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-1 justify-center items-center px-4">
            <button className="codepen-button w-full sm:w-auto text-sm sm:text-base">
              <span>OPEN PACK</span>
            </button>
            <button className="border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-sm sm:text-base lg:text-lg font-semibold transition-all hover:bg-purple-500/10 w-full sm:w-auto">
              VIEW COLLECTION
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
