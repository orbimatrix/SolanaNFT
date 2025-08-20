'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Keep background black */}
        <div className="absolute inset-0 bg-black"></div>
        
        {/* Subtle accent elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-24 h-24 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        
        {/* Project Name and Beta Tag */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-wider">
            SolanaNFT
          </h1>
         
        </motion.div>

        {/* Video Player Placeholder (Game Card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative w-96 h-72 sm:w-[500px] sm:h-80 bg-gray-800 rounded-2xl overflow-hidden shadow-2xl cursor-pointer
                     flex items-center justify-center group mb-12
                     border-4 border-transparent transition-all duration-300
                     hover:border-purple-500 hover:shadow-purple-500/50"
          style={{
            boxShadow: '0 0 30px rgba(147, 51, 234, 0.3)' // Initial subtle glow
          }}
        >
          {/* Card Background with NFT Image */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <Image 
              src="/nft.png" 
              alt="NFT Card" 
              layout="fill"
              objectFit="cover"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30
                             group-hover:scale-110 transition-transform duration-300">
                <div className="w-0 h-0 border-l-[8px] border-l-white border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Play Now Button */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="codepen-button"
        >
          <span>PLAY NOW</span>
        </motion.button>
      </div>
    </section>
  );
}
