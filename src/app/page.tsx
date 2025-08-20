import CountdownTimer from '@/components/CountdownTimer';
import HeroSection from '@/components/HeroSection';
import SignupForms from '@/components/SignupForms';
import FeaturesSection from '@/components/FeaturesSection';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CountdownTimer />
      <SignupForms />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
