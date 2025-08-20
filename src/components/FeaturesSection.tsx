export default function FeaturesSection() {
  const features = [
    {
      icon: "🎴",
      title: "Booster Packs",
      description: "8 Common, 3 Uncommon, 1 Rare card per pack with special Mystic and Legendary cards",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30"
    },
    {
      icon: "🃏",
      title: "Starter Decks",
      description: "60 randomized cards drawn exclusively from the Common rarity pool",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30"
    },
    {
      icon: "🔒",
      title: "Provably Fair",
      description: "On-chain randomness using commit-reveal mechanism for transparent gameplay",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30"
    },
    {
      icon: "💎",
      title: "NFT Ownership",
      description: "True ownership of your cards with ability to trade, sell, or gift them",
      color: "from-yellow-500/20 to-orange-500/20",
      borderColor: "border-yellow-500/30"
    },
    {
      icon: "🌐",
      title: "Cross-Platform",
      description: "Play on Windows, Mac, Linux, and mobile devices seamlessly",
      color: "from-indigo-500/20 to-purple-500/20",
      borderColor: "border-indigo-500/30"
    },
    {
      icon: "⚡",
      title: "Solana Speed",
      description: "Lightning-fast transactions and minimal fees on the Solana blockchain",
      color: "from-red-500/20 to-pink-500/20",
      borderColor: "border-red-500/30"
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Game Features
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Discover what makes our Solana NFT trading card game truly revolutionary
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.color} backdrop-blur-sm border ${feature.borderColor} rounded-2xl p-6 sm:p-8 hover:border-opacity-50 transition-all duration-300 group hover:transform hover:scale-105`}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl sm:text-4xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16 lg:mt-20">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Start Your Collection?
            </h3>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              Join thousands of players already building their NFT card collections
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all transform hover:scale-105">
                Start Playing
              </button>
              <button className="border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all hover:bg-purple-500/10">
                View Cards
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
