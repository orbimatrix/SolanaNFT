# Callers of the Current - Genesis NFT Trading Card Game

> **Revolutionary Solana NFT booster pack system with provably fair randomness**

## 🎯 **Project Overview**

**Callers of the Current** is a cutting-edge NFT trading card game built on the Solana blockchain. Our Genesis collection features a unique 8-3-1 booster pack system with special Mystic and Legendary card upgrades, all powered by Chainlink VRF for provably fair randomness.

## 🚀 **Key Features**

### **Booster Pack Mechanics**
- **8-3-1 System**: Each pack contains 8 Common, 3 Uncommon, and 1 Rare card
- **Mystic Cards**: Every 5th pack opened gets a Mystic card upgrade
- **Legendary Cards**: Every 20th pack opened gets a Legendary card upgrade
- **Fixed Supply**: Limited Genesis set with no duplicates

### **Technology Stack**
- **Blockchain**: Solana (SPL Token Standard)
- **Randomness**: Chainlink VRF integration
- **Security**: Multi-audited smart contracts
- **Frontend**: Next.js 14 with React and TypeScript
- **Styling**: Tailwind CSS with Framer Motion animations

## 🎮 **Game Components**

### **1. Hero Section**
- Project branding: "Callers of the Current"
- Genesis NFT Trading Card Game subtitle
- Interactive booster pack showcase
- Call-to-action buttons for pack opening

### **2. Countdown Timer**
- Genesis launch countdown to November 11th, 2025
- Interactive hover animations
- Responsive design for all devices

### **3. Booster Pack Mechanics**
- Detailed explanation of the 8-3-1 system
- Visual representation of card distribution
- Special upgrade mechanics

### **4. Interactive Pack Opening Demo**
- Real-time pack opening simulation
- Dynamic card generation based on rarity
- Animated pack opening experience
- Rarity system visualization

### **5. Card Rarity Showcase**
- Interactive rarity selection
- Detailed card information display
- Supply tracking for each rarity
- Visual rarity indicators

### **6. Smart Contract Technology**
- Chainlink VRF integration details
- Security features and audits
- Automated systems overview
- DAO governance information
- Technical specifications

### **7. Card Collection Viewer** ✨ **NEW**
- Interactive card collection management
- Advanced filtering and sorting options
- Grid and list view modes
- Search functionality
- Collection statistics and analytics
- Card power/defense display
- Ownership tracking

### **8. Live Supply Tracker** ✨ **NEW**
- Real-time supply monitoring
- Live pack opening statistics
- Dynamic rarity supply breakdown
- Progress bars and visual indicators
- Market statistics and pricing
- Estimated completion times
- Opening rate analytics

### **9. Game Mechanics** ✨ **NEW**
- Comprehensive game rules
- Combat system explanation
- Deck building strategies
- Game economy overview
- Interactive demos for each section
- Quick reference guides
- Tabbed navigation system

### **10. Signup Forms**
- Airdrop access registration
- Affiliate program signup
- Launch notification subscription
- Social media sharing integration

## 🛠 **Technical Implementation**

### **Frontend Architecture**
- **Next.js 14**: App Router with TypeScript
- **React Components**: Modular, reusable components
- **Framer Motion**: Smooth animations and transitions
- **Tailwind CSS**: Responsive design system
- **Custom CSS**: Page-specific styling with CSS modules

### **Component Structure**
```
src/
├── components/
│   ├── HeroSection.tsx          # Main hero with booster pack showcase
│   ├── CountdownTimer.tsx       # Genesis launch countdown
│   ├── FeaturesSection.tsx      # Booster pack mechanics overview
│   ├── PackOpeningDemo.tsx     # Interactive pack opening demo
│   ├── CardShowcase.tsx        # Card rarity showcase
│   ├── SmartContractInfo.tsx   # Smart contract technology details
│   ├── SignupForms.tsx         # User registration forms
│   ├── Navigation.tsx          # Site navigation
│   └── Footer.tsx              # Site footer
├── app/
│   ├── page.tsx                # Main landing page
│   ├── layout.tsx              # Root layout with fonts
│   ├── globals.css             # Global styles and animations
│   ├── about/                  # About page
│   ├── contact/                # Contact page
│   ├── login/                  # Login/Wallet page
│   ├── signup/                 # Signup page
│   ├── privacy/                # Privacy policy
│   ├── terms/                  # Terms & conditions
│   └── cookies/                # Cookie policy
```

### **Font Integration**
- **Orbitron**: Applied to all h1, h2, and h3 tags via Next.js font optimization
- **Lato**: Body text font for optimal readability
- **CSS Variables**: Font families defined as CSS custom properties

### **Animation System**
- **Framer Motion**: Page transitions and component animations
- **Custom CSS**: Advanced button animations and hover effects
- **Responsive**: Optimized for all device sizes

## 📱 **Responsive Design**

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Optimized touch interactions
- **Performance**: Optimized animations and transitions

## 🔒 **Security Features**

- **Chainlink VRF**: Provably fair randomness
- **Smart Contract Audits**: Multi-firm security verification
- **Multi-Signature Wallets**: Treasury management
- **Emergency Pause**: Critical situation handling
- **Timelock Mechanisms**: Governance decision security

## 🎨 **Design System**

### **Color Palette**
- **Primary**: Purple (#8B5CF6) to Blue (#3B82F6) gradients
- **Background**: Black with subtle transparency layers
- **Accents**: Purple, Blue, Green, Yellow, Orange, Red for rarity
- **Text**: White, Gray-300, Gray-400 for hierarchy

### **Typography**
- **Headings**: Orbitron font (400-900 weights)
- **Body**: Lato font (100-900 weights, normal/italic)
- **Responsive**: Dynamic sizing based on screen size

### **Components**
- **Cards**: Rounded corners, subtle borders, backdrop blur
- **Buttons**: Gradient backgrounds, hover animations
- **Forms**: Clean inputs, validation states
- **Navigation**: Fixed header, mobile hamburger menu

## 🌐 **Pages Structure**

### **Main Landing Page** (`/`)
- Hero Section with Callers of the Current branding
- Interactive pack opening demo
- Card rarity showcase
- Smart contract technology section
- **Supply information overview with link to detailed tracker**
- Signup forms for airdrops, affiliates, and notifications
- Countdown timer to launch

### **Supply Tracker Page** (`/supply-tracker`) ✨ **NEW**
- **Live Supply Tracker** - Real-time monitoring of Genesis collection
- **Pack Opening Statistics** - Live updates and opening rates
- **Rarity Distribution** - Visual breakdown of card supply
- **Market Analytics** - Collection worth and market statistics
- **Progress Tracking** - Collection completion percentage
- **Interactive Elements** - Animated progress bars and live data

### **Game Mechanics Page** (`/game-mechanics`) ✨ **NEW**
- Dedicated page with full navigation and footer
- Comprehensive game rules and mechanics
- Combat system explanations
- Deck building strategies
- Game economy overview
- Interactive demos for each section
- Quick reference guides
- Custom styling and animations

### **Other Pages**
- **About Us** (`/about`) - Project information and team details
- **Contact Us** (`/contact`) - Contact forms and information
- **Sign Up** (`/signup`) - Combined signup forms
- **Login/Wallet** (`/login`) - Wallet connection interface
- **Privacy Policy** (`/privacy`) - Legal privacy information
- **Terms & Conditions** (`/terms`) - Legal terms information
- **Cookies Policy** (`/cookies`) - Legal cookies information

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**
```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### **Environment Setup**
```bash
# Create environment file
cp .env.example .env.local

# Configure environment variables
NEXT_PUBLIC_SOLANA_RPC_URL=your_rpc_url
NEXT_PUBLIC_CHAINLINK_VRF_ADDRESS=your_vrf_address
```

## 📊 **Project Status**

### **Completed Features** ✅
- Landing page with Callers of the Current branding
- Interactive pack opening demo
- Card rarity showcase system
- Smart contract technology section
- **Supply information overview on landing page**
- **Dedicated Supply Tracker page with live data**
- **Comprehensive Game Mechanics section**
- Responsive design implementation
- Font optimization and animations
- All core page components
- Real-time data simulation
- Interactive tabbed navigation

### **In Progress** 🔄
- Smart contract development
- Chainlink VRF integration
- NFT minting system

### **Planned** 📋
- **User Dashboard with Card Collection Viewer**
- Wallet integration (Phantom, Solflare)
- Pack purchasing system
- Card trading marketplace
- Community governance platform
- **Real blockchain integration**
- **Live multiplayer gameplay**
- **Advanced tournament systems**

## 🤝 **Contributing**

We welcome contributions from the community! Please read our contributing guidelines and submit pull requests for review.

## 📄 **License**

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 **Links**

- **Website**: [Callers of the Current](https://callersofthecurrent.com)
- **Documentation**: [Project Wiki](https://wiki.callersofthecurrent.com)
- **Discord**: [Community Server](https://discord.gg/callersofthecurrent)
- **Twitter**: [@CallersCurrent](https://twitter.com/CallersCurrent)

---

**Last Updated**: December 2024  
**Version**: 2.0.0 - Genesis Collection  
**Status**: Active Development
