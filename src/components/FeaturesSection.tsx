export default function FeaturesSection() {
  const features = [
    {
      icon: "🎴",
      title: "Booster Packs",
      description: "8 Common, 3 Uncommon, 1 Rare card per pack with special Mystic and Legendary cards",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: "🃏",
      title: "Starter Decks",
      description: "60 randomized cards drawn exclusively from the Common rarity pool",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: "🔒",
      title: "Provably Fair",
      description: "On-chain randomness using commit-reveal mechanism for transparent gameplay",
      color: "from-green-500/20 to-yellow-500/20"
    },
    {
      icon: "⚡",
      title: "Solana Powered",
      description: "Built on Solana blockchain for fast, low-cost transactions",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: "🎮",
      title: "Trading System",
      description: "Own, trade, and gift your NFT cards in a player-owned marketplace",
      color: "from-indigo-500/20 to-purple-500/20"
    },
    {
      icon: "🌟",
      title: "Rarity System",
      description: "Dynamic rarity pools with adjustable supply tracking and no unwanted duplicates",
      color: "from-teal-500/20 to-blue-500/20"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Game Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover what makes our Solana NFT trading card game truly revolutionary
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.color} backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/20 transition-all transform hover:scale-105`}
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Special Features Highlight */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-4">Smart Contract Features</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                Anchor + Metaplex integration
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                Minting and burning functionality
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                Advanced rarity logic implementation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                Supply tracking and management
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-500/20 to-yellow-500/20 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-4">Frontend Integration</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                React/Next.js ready components
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Wallet connection interface
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Animated pack opening
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Collection management tools
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
