'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const launchDate = new Date('2024-11-11T00:00:00Z').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Launch Countdown
        </h2>
        <p className="text-xl text-gray-300 mb-12">
          Get ready for the most revolutionary NFT trading card game on Solana
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl md:text-6xl font-bold text-purple-400 mb-2">
              {timeLeft.days.toString().padStart(2, '0')}
            </div>
            <div className="text-gray-300 text-sm md:text-base">Days</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl md:text-6xl font-bold text-blue-400 mb-2">
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <div className="text-gray-300 text-sm md:text-base">Hours</div>
          </div>
          
          <div className="bg-gradient-to-br from-cyan-500/20 to-green-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl md:text-6xl font-bold text-cyan-400 mb-2">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <div className="text-gray-300 text-sm md:text-base">Minutes</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500/20 to-yellow-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl md:text-6xl font-bold text-green-400 mb-2">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <div className="text-gray-300 text-sm md:text-base">Seconds</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-4">November 11th, 2024</h3>
          <p className="text-gray-300">
            The future of blockchain gaming begins. Join thousands of players in the ultimate NFT trading card experience.
          </p>
        </div>
      </div>
    </section>
  );
}
