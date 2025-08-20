# 🎴 SolanaNFT - Revolutionary Trading Card Game Platform

A cutting-edge digital trading card game built on the Solana blockchain, featuring provably fair mechanics, NFT collectibles, and an immersive gaming experience.

## 🚀 Features

### **Core Platform**
- **Blockchain Integration**: Built on Solana for fast, low-cost transactions
- **NFT Trading Cards**: Unique digital collectibles with provably fair distribution
- **Booster Pack System**: Randomized card packs with on-chain randomness
- **Marketplace**: Buy, sell, and trade NFT cards
- **Wallet Integration**: Support for popular Solana wallets (Phantom, Solflare, Backpack, Slope)

### **User Experience**
- **Responsive Design**: Modern, mobile-first interface
- **Smooth Animations**: Framer Motion-powered interactions
- **Dark Theme**: Eye-friendly dark mode with gradient accents
- **Real-time Updates**: Live countdown timer to launch date

### **Signup & Engagement**
- **Airdrop Access**: Exclusive NFT cards and tokens before launch
- **Affiliate Program**: Earn rewards by promoting the platform
- **Launch Notifications**: Stay updated on platform releases
- **Community Building**: Discord and social media integration

## 📱 Pages

### **Main Pages**
- **Landing Page** (`/`) - Hero section, features, countdown timer, and signup forms
- **About Us** (`/about`) - Company mission, team, and statistics
- **Contact** (`/contact`) - Contact form and support information
- **Sign Up** (`/signup`) - Combined airdrop, affiliate, and notification signups
- **Login/Wallet** (`/login`) - Wallet connection and security features

### **Legal Pages**
- **Privacy Policy** (`/privacy`) - Data collection and usage policies
- **Terms & Conditions** (`/terms`) - Platform usage terms
- **Cookie Policy** (`/cookies`) - Cookie usage and management

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom CSS modules
- **Animations**: Framer Motion
- **Blockchain**: Solana integration
- **Deployment**: Vercel-ready

## 🎨 Design Features

- **Glassmorphism Effects**: Backdrop blur and transparency
- **Gradient Accents**: Purple to blue color schemes
- **Hover Animations**: Interactive card and button effects
- **Responsive Layout**: Mobile-first design approach
- **Custom CSS**: Page-specific styling for unique experiences

## 🚀 Getting Started

### **Prerequisites**
- Node.js 18+ 
- npm, yarn, or pnpm
- Solana wallet (Phantom, Solflare, etc.)

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/solananft.git
   cd solananft
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
solananft/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── about/             # About page + CSS
│   │   ├── contact/           # Contact page + CSS
│   │   ├── login/             # Wallet login page + CSS
│   │   ├── signup/            # Signup page + CSS
│   │   ├── privacy/           # Privacy policy + CSS
│   │   ├── terms/             # Terms & conditions + CSS
│   │   ├── cookies/           # Cookie policy + CSS
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/            # Reusable components
│   │   ├── Navigation.tsx     # Navigation bar
│   │   ├── Footer.tsx         # Footer component
│   │   ├── HeroSection.tsx    # Hero section
│   │   ├── CountdownTimer.tsx # Launch countdown
│   │   ├── SignupForms.tsx    # Signup forms
│   │   └── FeaturesSection.tsx # Features showcase
│   └── styles/                # Additional styles
├── public/                    # Static assets
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🎯 Key Components

### **Countdown Timer**
- Real-time countdown to November 11th, 2024 launch
- Animated display with days, hours, minutes, and seconds
- Responsive design for all screen sizes

### **Navigation System**
- Fixed navigation bar with smooth scrolling
- Mobile-responsive hamburger menu
- Active page highlighting

### **Form Systems**
- Email validation and submission handling
- Success states and loading animations
- Responsive form layouts

### **Animation System**
- Framer Motion integration
- Staggered animations for content sections
- Hover effects and micro-interactions

## 🔧 Configuration

### **Environment Variables**
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_APP_NAME=SolanaNFT
NEXT_PUBLIC_LAUNCH_DATE=2024-11-11T00:00:00Z
```

### **Customization**
- Update company information in page components
- Modify color schemes in CSS files
- Adjust launch date in `CountdownTimer.tsx`
- Customize wallet options in `login/page.tsx`

## 🚀 Deployment

### **Vercel (Recommended)**
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### **Other Platforms**
- **Netlify**: Compatible with Next.js static export
- **AWS Amplify**: Full-stack deployment
- **Self-hosted**: Docker containerization support

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Project Wiki](link-to-wiki)
- **Issues**: [GitHub Issues](link-to-issues)
- **Discord**: [Community Server](link-to-discord)
- **Email**: support@solananft.com

## 🗓️ Changelog

### **Latest Update - November 1, 2024**
- ✨ Added complete page structure with 8 new pages
- 🎨 Implemented custom CSS for each page
- 🚀 Added Framer Motion animations throughout
- 📱 Enhanced responsive design and mobile experience
- 🔗 Updated navigation and footer links
- 🎯 Integrated countdown timer to launch date
- 📝 Added comprehensive legal pages
- 💼 Created wallet connection system
- 📧 Built signup forms for airdrops, affiliates, and notifications

### **Previous Updates**
- Initial project setup with Next.js 14
- Basic landing page structure
- Component architecture foundation

## 🌟 Acknowledgments

- **Solana Foundation** for blockchain infrastructure
- **Next.js Team** for the amazing framework
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Community Contributors** for feedback and testing

---

**Built with ❤️ by the SolanaNFT Team**

*Last Updated: November 1, 2024*
