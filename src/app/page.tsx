import HeroSection from '@/components/HeroSection';
import CountdownTimer from '@/components/CountdownTimer';
import FeaturesSection from '@/components/FeaturesSection';
import PackOpeningDemo from '@/components/PackOpeningDemo';
import CardShowcase from '@/components/CardShowcase';
import SmartContractInfo from '@/components/SmartContractInfo';
import SignupForms from '@/components/SignupForms';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <CountdownTimer />
      <FeaturesSection />
      <PackOpeningDemo />
      <CardShowcase />
      <SmartContractInfo />
      <SignupForms />
      <Footer />
    </main>
  );
}
