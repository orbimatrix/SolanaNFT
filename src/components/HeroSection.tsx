'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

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
          <div className="inline-block bg-gradient-to-br from-purple-900 to-purple-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-widest border border-purple-600/30">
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
          {/* NFT Background Image */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl">
            <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
            <Image 
              src="/nft.png" 
              alt="NFT Background" 
              fill
              className="object-cover rounded-2xl opacity-60"
            />
          </div>
          
          {/* Video Placeholder */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30
                           group-hover:scale-110 transition-transform duration-300">
              <div className="w-0 h-0 border-l-[6px] sm:border-l-[7px] md:border-l-[8px] border-l-white border-t-[4px] sm:border-t-[5px] md:border-t-[6px] border-t-transparent border-b-[4px] sm:border-b-[5px] md:border-b-[6px] border-b-transparent ml-1"></div>
            </div>
          </div>
          
          {/* Video Overlay Text */}
          <div className="absolute bottom-4 left-4 right-4 text-center z-10">
            <div className="text-sm sm:text-base text-white font-semibold">Click to Play Video</div>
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
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
