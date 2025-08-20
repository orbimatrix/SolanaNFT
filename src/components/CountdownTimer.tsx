'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set launch date to November 11th, 2025 at 00:00:00 UTC
    const launchDate = new Date('2025-11-11T00:00:00Z').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Launch date has passed
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // Update immediately
    updateTimer();
    
    // Then update every second
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Genesis Launch Countdown
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Get ready for the revolution! Callers of the Current Genesis collection launches on November 11th, 2025.
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* Days */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.2 }
            }}
            className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-4 sm:p-6 cursor-pointer group hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors duration-300">
              {timeLeft.days.toString().padStart(2, '0')}
            </div>
            <div className="text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors duration-300">Days</div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.2 }
            }}
            className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-4 sm:p-6 cursor-pointer group hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-400 mb-2 group-hover:text-blue-300 transition-colors duration-300">
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <div className="text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors duration-300">Hours</div>
          </motion.div>

          {/* Minutes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.2 }
            }}
            className="bg-gradient-to-br from-green-600/20 to-green-800/20 backdrop-blur-sm border border-green-500/30 rounded-2xl p-4 sm:p-6 cursor-pointer group hover:border-green-400/60 hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-400 mb-2 group-hover:text-green-300 transition-colors duration-300">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <div className="text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors duration-300">Minutes</div>
          </motion.div>

          {/* Seconds */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.2 }
            }}
            className="bg-gradient-to-br from-red-600/20 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-2xl p-4 sm:p-6 cursor-pointer group hover:border-red-400/60 hover:shadow-2xl hover:shadow-red-500/25 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-400 mb-2 group-hover:text-red-300 transition-colors duration-300">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <div className="text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors duration-300">Seconds</div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 sm:mt-16"
        >
          <p className="text-gray-300 mb-6 text-sm sm:text-base">
            Don&apos;t miss out! Sign up now for early access and exclusive rewards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all transform hover:scale-105">
              Join Waitlist
            </button>
            <button className="border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all hover:bg-purple-500/10">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
