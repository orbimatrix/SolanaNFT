export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Simple dark background */}
        <div className="absolute inset-0 bg-black"></div>
        
        {/* Subtle accent elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-24 h-24 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side - Text Content */}
          <div className="space-y-6 lg:space-y-8 text-left order-2 lg:order-1">
            {/* Game Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                SOLANA
                <br />
                <span className="text-purple-400">NFT</span>
              </h1>
              
              {/* Beta Badge */}
              <div className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                OPEN BETA
              </div>
            </div>

            {/* Game Description */}
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-lg">
              Experience the future of trading card games with our revolutionary Solana NFT pack-opening system. 
              Own, trade, and gift your cards in a truly decentralized marketplace.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-bold transition-all transform hover:scale-105 shadow-lg">
                PLAY FREE
              </button>
              <button className="border-2 border-white/30 hover:border-white/50 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all hover:bg-white/10">
                LEARN MORE
              </button>
            </div>

            {/* Platform Downloads */}
            <div className="pt-4">
              <p className="text-gray-400 text-sm mb-4">Download now and play free anywhere:</p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  Windows
                </button>
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  Mac
                </button>
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  Linux
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Game Card Showcase */}
          <div className="relative order-1 lg:order-2 mb-8 lg:mb-0">
            {/* Featured Card */}
            <div className="relative mx-auto lg:mx-0 w-64 sm:w-72 lg:w-80 h-80 sm:h-88 lg:h-96">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                {/* Card Content */}
                <div className="absolute inset-2 bg-black/90 rounded-xl p-4 sm:p-6 flex flex-col">
                  {/* Cost */}
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-2">1</div>
                  
                  {/* Card Art */}
                  <div className="flex-1 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-4 flex items-center justify-center relative">
                    <div className="text-4xl sm:text-6xl">🎴</div>
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                        <div className="w-0 h-0 border-l-[6px] sm:border-l-[8px] border-l-white border-t-[4px] sm:border-t-[6px] border-t-transparent border-b-[4px] sm:border-b-[6px] border-b-transparent ml-0.5"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Name */}
                  <div className="text-lg sm:text-xl font-bold text-white mb-2">Pynter</div>
                  
                  {/* Keywords */}
                  <div className="flex gap-2 mb-3">
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">WITHER</span>
                    <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">BANNER</span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-gray-300 text-xs sm:text-sm mb-4">Death: Do 1 damage to the left-most enemy unit.</p>
                  
                  {/* Stats */}
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">1</span>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-white font-bold">2</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle accent dots */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-purple-500 rounded-full opacity-60"></div>
            <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-500 rounded-full opacity-60"></div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-purple-400 mb-2">8+</div>
            <div className="text-gray-300 text-sm sm:text-base">Common Cards per Pack</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-400 mb-2">3+</div>
            <div className="text-gray-300 text-sm sm:text-base">Uncommon Cards per Pack</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-2">1+</div>
            <div className="text-gray-300 text-sm sm:text-base">Rare Cards per Pack</div>
          </div>
        </div>
      </div>
    </section>
  );
}
